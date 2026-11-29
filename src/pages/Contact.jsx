import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Field from '../components/Field.jsx';
import { CONTACT } from '../data/content.js';
import { CONTACT_EMAIL } from '../data/legal.js';
import { sendInquiry } from '../services/contactEmail.js';

const REQUIRED = {
  name: 'Enter your name so we know who is writing.',
  email: 'Enter an address like name@example.com.',
  message: 'Write your inquiry before sending.',
};
const check = (key, value) => {
  const v = value.trim();
  const ok = key === 'email' ? /^\S+@\S+\.\S+$/.test(v) : v !== '';
  return ok || !REQUIRED[key] ? '' : REQUIRED[key];
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', organisation: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const busy = useRef(false);
  const trap = useRef(null);
  const heading = useRef(null);

  useEffect(() => {
    if (status === 'sent') heading.current?.focus();
  }, [status]);

  const bind = (key) => ({
    id: key,
    name: key,
    value: form[key],
    onChange: (e) => {
      const { value } = e.target;
      setForm((f) => ({ ...f, [key]: value }));
      if (errors[key]) setErrors((x) => ({ ...x, [key]: check(key, value) }));
    },
    ...(REQUIRED[key] && {
      required: true,
      'aria-invalid': errors[key] ? true : undefined,
      'aria-describedby': `${key}-help`,
      onBlur: (e) => {
        const { value } = e.target;
        if (value) setErrors((x) => ({ ...x, [key]: check(key, value) }));
      },
    }),
  });

  const submit = async (e) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.keys(REQUIRED).map((k) => [k, check(k, form[k])]));
    setErrors(found);
    const first = Object.keys(found).find((k) => found[k]);
    if (first) { document.getElementById(first).focus(); return; }
    // A ref, because two quick clicks can both arrive before the button is redrawn as disabled.
    if (busy.current) return;
    busy.current = true;
    setStatus('sending');
    try {
      if (trap.current.value) throw new Error('Hidden field was filled in');
      await sendInquiry(form);
      setStatus('sent');
    } catch (error) {
      console.error('Inquiry not sent:', error?.status ?? '', error?.text ?? error?.message ?? error);
      setStatus('failed');
    } finally {
      busy.current = false;
    }
  };

  return (
    <section className="book">
      <div className="container book__grid">
        <div className="book__intro">
          <h1 className="display-s">{CONTACT.title}</h1>
          <p className="lead">{CONTACT.lead}</p>
          <dl className="contact__ways">
            <div><dt>Email</dt><dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd></div>
            <div><dt>Want to talk it through?</dt><dd><Link to="/book?type=consultation">Book a consultation</Link></dd></div>
          </dl>
        </div>

        <div className="book__panel sheet">
          {status === 'sent' ? (
            <div>
              <h2 className="contact__head" ref={heading} tabIndex={-1}>Your inquiry has been sent</h2>
              <p>Thank you, {form.name.trim()}. We will reply to {form.email.trim()}.</p>
              <div className="actions review__done"><Link className="btn btn--dark" to="/">Back to home</Link></div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 className="contact__head">Your inquiry</h2>
              <div className="fields">
                <Field id="name" label="Full name" error={errors.name ?? ''}><input type="text" autoComplete="name" {...bind('name')} /></Field>
                <Field id="email" label="Email" error={errors.email ?? ''}><input type="email" autoComplete="email" {...bind('email')} /></Field>
                <Field id="organisation" label="Organisation" optional><input type="text" autoComplete="organization" {...bind('organisation')} /></Field>
                <Field id="phone" label="Phone" optional><input type="tel" autoComplete="tel" {...bind('phone')} /></Field>
                <div className="fields__wide">
                  <Field id="message" label="How can we help?" error={errors.message ?? ''}><textarea rows="6" {...bind('message')} /></Field>
                </div>
              </div>
              {/* Bots fill this in. People never see it. */}
              <div className="visually-hidden" aria-hidden="true"><input ref={trap} type="text" name="leave_empty" tabIndex={-1} autoComplete="off" /></div>
              <p className="review__note">By sending, you agree to us using these details as described in our <Link to="/privacy">Privacy Policy</Link>.</p>
              <p className="review__error" role="alert">
                {status === 'failed' && <>We could not send your inquiry. Your details are still here, so please try again, or email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>}
              </p>
              <button className="btn btn--dark" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending your inquiry' : 'Send inquiry'}</button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
