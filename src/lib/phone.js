export const UZ_PHONE_PREFIX = '+998';

const UZ_PHONE_LOCAL_DIGITS = 9;

export function extractUzPhoneDigits(value = '') {
  let digits = String(value).replace(/\D/g, '');

  if (digits.startsWith('998') && digits.length > UZ_PHONE_LOCAL_DIGITS) {
    digits = digits.slice(3);
  }

  return digits.slice(0, UZ_PHONE_LOCAL_DIGITS);
}

export function formatUzPhoneInput(value = '') {
  const digits = extractUzPhoneDigits(value);
  const groups = [];

  if (digits.slice(0, 2)) groups.push(digits.slice(0, 2));
  if (digits.slice(2, 5)) groups.push(digits.slice(2, 5));
  if (digits.slice(5, 7)) groups.push(digits.slice(5, 7));
  if (digits.slice(7, 9)) groups.push(digits.slice(7, 9));

  return groups.join(' ');
}

export function isValidUzPhone(value = '') {
  return extractUzPhoneDigits(value).length === UZ_PHONE_LOCAL_DIGITS;
}

export function buildUzPhoneNumber(value = '') {
  const formatted = formatUzPhoneInput(value);
  return formatted ? `${UZ_PHONE_PREFIX} ${formatted}` : UZ_PHONE_PREFIX;
}
