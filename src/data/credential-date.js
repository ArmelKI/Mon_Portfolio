export function formatCredentialDate(value, language) {
  if (/^\d{4}$/.test(value)) return value;
  const date = new Date(`${value} UTC`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en-GB', {
    day: value.includes(',') ? 'numeric' : undefined,
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
