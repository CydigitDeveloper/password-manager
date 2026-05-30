const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';
const SPECIAL = '!@#$%^&*()_+-=[]{}|;:,.<>?';

/**
 * Güvenli rastgele şifre üretir
 * @param {object} options - Şifre seçenekleri
 * @param {number} options.length - Şifre uzunluğu (8-64)
 * @param {boolean} options.lowercase - Küçük harf dahil
 * @param {boolean} options.uppercase - Büyük harf dahil
 * @param {boolean} options.digits - Rakam dahil
 * @param {boolean} options.special - Özel karakter dahil
 * @returns {string} Üretilen şifre
 */
export function generatePassword(options = {}) {
  const {
    length = 16,
    lowercase = true,
    uppercase = true,
    digits = true,
    special = true
  } = options;

  let charset = '';
  const required = [];

  if (lowercase) {
    charset += LOWERCASE;
    required.push(LOWERCASE[Math.floor(Math.random() * LOWERCASE.length)]);
  }
  if (uppercase) {
    charset += UPPERCASE;
    required.push(UPPERCASE[Math.floor(Math.random() * UPPERCASE.length)]);
  }
  if (digits) {
    charset += DIGITS;
    required.push(DIGITS[Math.floor(Math.random() * DIGITS.length)]);
  }
  if (special) {
    charset += SPECIAL;
    required.push(SPECIAL[Math.floor(Math.random() * SPECIAL.length)]);
  }

  if (charset === '') {
    charset = LOWERCASE;
    required.push(LOWERCASE[Math.floor(Math.random() * LOWERCASE.length)]);
  }

  // Rastgele şifre üret
  let password = '';
  const actualLength = Math.max(length, required.length);
  
  for (let i = 0; i < actualLength; i++) {
    if (i < required.length) {
      password += required[i];
    } else {
      password += charset[Math.floor(Math.random() * charset.length)];
    }
  }

  // Karakterleri karıştır (Fisher-Yates shuffle)
  const arr = password.split('');
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr.join('');
}
