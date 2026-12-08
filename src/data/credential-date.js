const monthNumbers = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const months = /^(\w+) (?:(\d{1,2}), )?(\d{4})$/;

export function credentialTimestamp(value) {
  if (/^\d{4}$/.test(value)) return Date.UTC(Number(value), 0);
  const match = months.exec(value);
  if (!match) return Number.NEGATIVE_INFINITY;
  const [, name, day = '1', year] = match;
  const month = monthNumbers.indexOf(name.slice(0, 3));
  if (month < 0) return Number.NEGATIVE_INFINITY;
  return Date.UTC(Number(year), month, Number(day));
}

export function formatCredentialDate(value, language) {
  if (/^\d{4}$/.test(value)) return value;
  const timestamp = credentialTimestamp(value);
  if (!Number.isFinite(timestamp)) return value;
  return new Intl.DateTimeFormat(language === 'fr' ? 'fr-FR' : 'en-GB', {
    day: value.includes(',') ? 'numeric' : undefined,
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(timestamp);
}
