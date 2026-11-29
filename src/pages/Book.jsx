import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BOOKING, LIMITS, ORG_SIZES, TIMES } from '../data/content.js';

// The next ten weekdays, starting tomorrow.
function nextWeekdays(count = 10) {
  const days = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6 !== 0) days.push(new Date(d));
  }
  return days;
}
const shortDay = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
const longDay = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

const REQUIRED = {
  name: 'Enter your name so your architect knows who to expect.',
  email: 'Enter an address like name@example.com.',
  organisation: 'Enter the name of your organisation.',
};
const check = (key, value) => {
  const v = value.trim();
  const ok = key === 'email' ? /^\S+@\S+\.\S+$/.test(v) : v !== '';
  return ok || !REQUIRED[key] ? '' : REQUIRED[key];
};

function Field({ id, label, optional, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional && <span> (optional)</span>}</label>
      {children}
      {error !== undefined && <p className="field__help" id={`${id}-help`} aria-live="polite">{error}</p>}
    </div>
  );
}

export default function Book() {
  const [params, setParams] = useSearchParams();
  const type = params.get('type') === 'demo' ? 'demo' : 'consultation';
  const copy = BOOKING[type];
  const [step, setStep] = useState(1);
  const [days] = useState(() => nextWeekdays());
  const [form, setForm] = useState({
    name: '', email: '', organisation: '', role: '', phone: '', size: '', message: '',
    topic: LIMITS.some((l) => l.id === params.get('topic')) ? params.get('topic') : 'other',
  });
  const [errors, setErrors] = useState({});
  const [day, setDay] = useState(null);
  const [time, setTime] = useState(null);
  const [slotError, setSlotError] = useState('');
  const heading = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const go = (n) => { moved.current = true; setStep(n); };
  const pickType = (t) => setParams((p) => { p.set('type', t); return p; }, { replace: true, preventScrollReset: true });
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

  const submitDetails = (e) => {
    e.preventDefault();
    const found = Object.fromEntries(Object.keys(REQUIRED).map((k) => [k, check(k, form[k])]));
    setErrors(found);
    const first = Object.keys(found).find((k) => found[k]);
    if (first) document.getElementById(first).focus();
    else go(2);
  };
  const submitTime = (e) => {
    e.preventDefault();
    if (day === null || !time) setSlotError('Choose a day and a time to continue.');
    else { setSlotError(''); go(3); }
  };

  const list = [
    ['Share a few details', 'So your architect arrives prepared.'],
    ['Pick a time', 'Choose a day and an hour that suit you.'],
    copy.last,
  ];
  const topicLabel = LIMITS.find((l) => l.id === form.topic)?.label ?? 'Something else';

  return (
    <section className="book">
      <div className="container book__grid">
        <div className="book__intro">
          <h1 className="display-s">{copy.title}</h1>
          <p className="lead">{copy.lead}</p>
          <ol className="book__steps">
            {list.map(([t, d], i) => (
              <li key={i} aria-current={Math.min(step, 2) === i + 1 ? 'step' : undefined}><div><b>{t}</b><p>{d}</p></div></li>
            ))}
          </ol>
        </div>

        <div className="book__panel sheet">
          <fieldset className="seg">
            <legend className="visually-hidden">What are you booking?</legend>
            {Object.entries(BOOKING).map(([k, v]) => (
              <span key={k}>
                <input type="radio" name="type" id={`type-${k}`} checked={type === k} onChange={() => pickType(k)} />
                <label htmlFor={`type-${k}`}>{v.tab}</label>
              </span>
            ))}
          </fieldset>

          {step === 1 && (
            <form onSubmit={submitDetails} noValidate>
              <h2 ref={heading} tabIndex={-1}>Your details</h2>
              <div className="fields">
                <Field id="name" label="Full name" error={errors.name ?? ''}><input type="text" autoComplete="name" {...bind('name')} /></Field>
                <Field id="email" label="Work email" error={errors.email ?? ''}><input type="email" autoComplete="email" {...bind('email')} /></Field>
                <Field id="organisation" label="Organisation" error={errors.organisation ?? ''}><input type="text" autoComplete="organization" {...bind('organisation')} /></Field>
                <Field id="role" label="Role" optional><input type="text" autoComplete="organization-title" {...bind('role')} /></Field>
                <Field id="phone" label="Phone" optional><input type="tel" autoComplete="tel" {...bind('phone')} /></Field>
                <Field id="size" label="Organisation size" optional>
                  <select {...bind('size')}><option value="">Choose one</option>{ORG_SIZES.map((s) => <option key={s}>{s}</option>)}</select>
                </Field>
                {type === 'consultation' && (
                  <div className="fields__wide">
                    <Field id="topic" label="What holds your software back?">
                      <select {...bind('topic')}>{LIMITS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}<option value="other">Something else</option></select>
                    </Field>
                  </div>
                )}
                <div className="fields__wide">
                  <Field id="message" label="Anything we should know?" optional><textarea rows="3" {...bind('message')} /></Field>
                </div>
              </div>
              <button className="btn btn--dark" type="submit">Continue to pick a time</button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={submitTime} noValidate>
              <h2 ref={heading} tabIndex={-1}>Pick a time</h2>
              <fieldset className="slots"><legend>Day</legend>
                {days.map((d, i) => (
                  <span key={i}>
                    <input type="radio" name="day" id={`day-${i}`} checked={day === i} onChange={() => { setDay(i); setSlotError(''); }} />
                    <label htmlFor={`day-${i}`}>{shortDay(d)}</label>
                  </span>
                ))}
              </fieldset>
              <fieldset className="slots slots--time"><legend>Time (Botswana, CAT)</legend>
                {TIMES.map((t) => (
                  <span key={t}>
                    <input type="radio" name="time" id={`time-${t}`} checked={time === t} onChange={() => { setTime(t); setSlotError(''); }} />
                    <label htmlFor={`time-${t}`}>{t}</label>
                  </span>
                ))}
              </fieldset>
              <p className="field__help" role="alert">{slotError}</p>
              <div className="actions">
                <button className="btn btn--dark" type="submit">Review your booking</button>
                <button className="btn btn--line" type="button" onClick={() => go(1)}>Back to details</button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div>
              <h2 ref={heading} tabIndex={-1}>Your booking, not yet sent</h2>
              <p>This is a test site with no calendar or inbox behind it, so nothing has been sent or reserved.</p>
              <dl className="review">
                <div><dt>Session</dt><dd>{copy.tab}</dd></div>
                <div><dt>When</dt><dd>{longDay(days[day])}, {time} CAT</dd></div>
                <div><dt>Name</dt><dd>{form.name}</dd></div>
                <div><dt>Email</dt><dd>{form.email}</dd></div>
                <div><dt>Organisation</dt><dd>{form.organisation}</dd></div>
                {type === 'consultation' && <div><dt>Topic</dt><dd>{topicLabel}</dd></div>}
              </dl>
              <div className="actions">
                <button className="btn btn--line" type="button" onClick={() => go(2)}>Change the time</button>
                <button className="btn btn--line" type="button" onClick={() => go(1)}>Change details</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
