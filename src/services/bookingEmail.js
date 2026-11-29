import { send } from '@emailjs/browser';

// These three are public by design: EmailJS expects them in the browser.
// The private key must never be added here. Anything in src/ can be read by every visitor.
export const SERVICE_ID = 'service_czg337o';
const TEMPLATE_ID = 'template_jczk6pa';
export const PUBLIC_KEY = '9d8gXeiwgT1LwmW5M';

// The keys match the placeholders in the EmailJS template. Rejects if the email was not accepted.
export function sendBookingRequest({ name, email, organisation, phone, role, size, topic, message, date, time }) {
  const clean = (v) => (v ?? '').trim();
  return send(SERVICE_ID, TEMPLATE_ID, {
    name: clean(name),
    email: clean(email),
    organisation: clean(organisation),
    // Empty values hide their rows in the template.
    phone: clean(phone),
    role: clean(role),
    size: clean(size),
    topic,
    message: clean(message),
    booking_date: date,
    booking_time: time,
  }, { publicKey: PUBLIC_KEY, blockHeadless: true });
}
