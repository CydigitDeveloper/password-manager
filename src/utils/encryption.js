// Basit XOR şifreleme
const SECRET_KEY = 'S1fr3Y0n3t1c1s1-2024-G1zl1-Anahtar';

/**
 * XOR tabanlı şifreleme fonksiyonu
 * @param {string} text - Şifrelenecek metin
 * @returns {string} Şifrelenmiş metin (Base64)
 */
export function encrypt(text) {
  if (!text) return '';
  
  let encrypted = '';
  for (let i = 0; i < text.length; i++) {
    const charCode = text.charCodeAt(i) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length);
    encrypted += String.fromCharCode(charCode);
  }
  
  return btoa(unescape(encodeURIComponent(encrypted)));
}

/**
 * XOR tabanlı şifre çözme fonksiyonu
 * @param {string} encryptedText - Şifresi çözülecek metin (Base64)
 * @returns {string} Çözülmüş metin
 */
export function decrypt(encryptedText) {
  if (!encryptedText) return '';
  
  try {
    const decoded = decodeURIComponent(escape(atob(encryptedText)));
    let decrypted = '';
    for (let i = 0; i < decoded.length; i++) {
      const charCode = decoded.charCodeAt(i) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length);
      decrypted += String.fromCharCode(charCode);
    }
    return decrypted;
  } catch (e) {
    console.error('Şifre çözme hatası:', e);
    return '';
  }
}

/**
 * Veriyi şifreleyerek JSON string'e çevirir
 * @param {any} data - Şifrelenecek veri
 * @returns {string} Şifrelenmiş JSON string
 */
export function encryptData(data) {
  const jsonString = JSON.stringify(data);
  return encrypt(jsonString);
}

/**
 * Şifrelenmiş JSON string'i çözüp objeye çevirir
 * @param {string} encryptedData - Şifrelenmiş veri
 * @returns {any} Çözülmüş veri
 */
export function decryptData(encryptedData) {
  const jsonString = decrypt(encryptedData);
  try {
    return JSON.parse(jsonString);
  } catch (e) {
    console.error('JSON parse hatası:', e);
    return null;
  }
}
