import { send } from '@emailjs/browser';
import { PUBLIC_KEY, SERVICE_ID } from './bookingEmail.js';

// The Contact Us template in EmailJS.
const TEMPLATE_ID = 'template_m0vs7pu';

// The keys match the placeholders in the EmailJS template. Rejects if the email was not accepted.
export function sendInquiry({ name, email, organisation, phone, message }) {
  return send(SERVICE_ID, TEMPLATE_ID, {
    name: name.trim(),
    email: email.trim(),
    // Empty values can hide their rows in the template.
    organisation: organisation.trim(),
    phone: phone.trim(),
    message: message.trim(),
  }, { publicKey: PUBLIC_KEY, blockHeadless: true });
}
