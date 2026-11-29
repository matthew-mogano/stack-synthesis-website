// Legal pages. A string is a paragraph and an array is a list. "consultation page" becomes a link.
// Put the public contact address here and it appears in both pages. The booking form also shows it when sending fails.
export const CONTACT_EMAIL = 'enquiry@stacksynthesis.website';

export const PRIVACY = {
  title: 'Privacy Policy',
  date: '29th November 2026',
  intro: 'Stack Synthesis (“we”, “us”, “our”) respects your privacy. This policy explains what information we collect, how we use it, and the choices you have.',
  sections: [
    ['Information we collect', 'We collect the information you choose to give us when you use our Contact Us or Book an Architect forms, or contact us by email or WhatsApp. This may include your name, email address, phone number, company name, and details about your inquiry or project.'],
    ['How we use your information', 'We use your information to:', ['respond to your inquiries', 'schedule and manage consultation requests', 'prepare quotations and provide our services', 'communicate with you about an existing or potential project', 'meet our legal and administrative obligations']],
    ['Sharing your information', 'We do not sell your personal information, and we do not share it with other parties for their own marketing. We may use trusted service providers (such as website hosting, email or scheduling tools) to operate our business. They may handle your information only on our behalf. We may also disclose information where the law requires it.'],
    ['Security and storage', 'We take reasonable steps to store your information securely and protect it from unauthorised access, loss or misuse. However, no method of storage or transmission is completely secure, and we cannot guarantee absolute security.'],
    ['How long we keep your information', 'We keep personal information only for as long as we need it for the purposes above, or for as long as the law requires.'],
    ['Your rights', 'Under Botswana’s Data Protection Act, you may ask us to:', ['give you access to the personal information we hold about you', 'correct information that is inaccurate or out of date', 'delete your information, where we are not legally required to keep it', 'stop or limit how we use your information'], 'To make a request, contact us using the details below.'],
    ['Changes to this policy', 'We may update this policy from time to time. The updated version will be posted on this page with a new effective date.'],
    ['Contact', `For any privacy questions or requests, contact us ${CONTACT_EMAIL ? `at ${CONTACT_EMAIL} or ` : ''}through our consultation page.`],
  ],
};

export const TERMS = {
  title: 'Terms of Service',
  date: '29th November 2026',
  sections: [
    ['About these terms', 'These terms describe the basis on which Stack Synthesis provides technology consulting, products and services in Botswana. A specific quotation, scope of work or written agreement may add to or replace parts of these general terms. Where there is a conflict, the specific document applies.'],
    ['Inquiries and quotations', 'Inquiries made through our website, email, WhatsApp or other channels, and any quotations we provide, are not binding commitments. A service, price or timeline is confirmed only when Stack Synthesis gives written confirmation and any required deposit or acceptance has been received.'],
    ['Customer responsibilities', 'Customers agree to:', ['provide accurate and up-to-date contact and project information', 'keep appropriate backups of their own data and systems', 'make sure they have permission to share any information, data or materials they submit to Stack Synthesis']],
    ['Projects and deliverables', 'Delivery estimates are made in good faith but may vary. The scope, revisions, ownership of work, hosting and ongoing support for each project will be set out in the relevant quotation or agreement.'],
    ['Payments and cancellations', 'Prices, payment stages, cancellation terms and any refundable amounts will be stated in the applicable quotation, agreement or invoice. Work may be paused if an agreed payment or required customer input is overdue.'],
    ['Limitation of liability', 'To the extent permitted by applicable law, Stack Synthesis’s liability will be limited as set out in the applicable service agreement.'],
    ['Changes to these terms', 'Stack Synthesis may update these terms from time to time. Updated terms will be published on this page with their effective date.'],
    ['Governing law and contact', `Stack Synthesis operates from Botswana, and these terms are to be interpreted in line with the applicable laws of Botswana. Questions about these terms can be submitted through our consultation page${CONTACT_EMAIL ? ` or to ${CONTACT_EMAIL}` : ''}.`],
  ],
};
