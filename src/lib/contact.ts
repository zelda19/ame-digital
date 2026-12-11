export const contactConfig = {
  messengerHandle: 'amedigital.ph',
  messengerUrl: 'https://m.me/amedigital.ph',
  email: 'hello@amedigital.ph',
  emailSubject: 'Free One-Page Website Preview Request',
};

export function buildMailtoHref(message: string): string {
  const subject = encodeURIComponent(contactConfig.emailSubject);
  const body = encodeURIComponent(message);
  return `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
}
