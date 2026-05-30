/**
 * Şifre gücünü analiz eder
 * @param {string} password - Analiz edilecek şifre
 * @returns {object} { score, level, label, color, suggestions }
 */
export function analyzePassword(password) {
  if (!password) {
    return {
      score: 0,
      level: 0,
      label: 'Şifre giriniz',
      color: '#555',
      suggestions: []
    };
  }

  let score = 0;
  const suggestions = [];

  // Uzunluk kontrolü
  if (password.length >= 8) score += 10;
  if (password.length >= 12) score += 10;
  if (password.length >= 16) score += 10;
  if (password.length >= 24) score += 10;
  if (password.length < 8) suggestions.push('En az 8 karakter kullanın');

  // Karakter çeşitliliği
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/.test(password);

  if (hasLower) score += 10;
  else suggestions.push('Küçük harf ekleyin');
  
  if (hasUpper) score += 10;
  else suggestions.push('Büyük harf ekleyin');
  
  if (hasDigit) score += 10;
  else suggestions.push('Rakam ekleyin');
  
  if (hasSpecial) score += 15;
  else suggestions.push('Özel karakter ekleyin (!@#$%)');

  // Karakter çeşitliliği bonusu
  const typesUsed = [hasLower, hasUpper, hasDigit, hasSpecial].filter(Boolean).length;
  if (typesUsed >= 3) score += 10;
  if (typesUsed === 4) score += 5;

  // Tekrarlayan karakter cezası
  const repeats = password.match(/(.)\\1{2,}/g);
  if (repeats) {
    score -= repeats.length * 5;
    suggestions.push('Tekrarlayan karakterlerden kaçının');
  }

  // Ardışık karakter cezası
  const sequential = /(?:abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz|012|123|234|345|456|567|678|789)/i;
  if (sequential.test(password)) {
    score -= 10;
    suggestions.push('Ardışık karakterlerden kaçının');
  }

  // Yaygın kalıplar cezası
  const commonPatterns = /(?:password|123456|qwerty|admin|letmein|welcome|monkey|master|dragon|login|abc123|111111|parola|sifre)/i;
  if (commonPatterns.test(password)) {
    score -= 20;
    suggestions.push('Yaygın şifre kalıplarından kaçının');
  }

  // Skor sınırlandırma
  score = Math.max(0, Math.min(100, score));

  // Seviye belirleme
  let level, label, color;
  if (score < 20) {
    level = 1;
    label = 'Çok Zayıf';
    color = '#ff1744';
  } else if (score < 40) {
    level = 2;
    label = 'Zayıf';
    color = '#ff6d00';
  } else if (score < 60) {
    level = 3;
    label = 'Orta';
    color = '#ffab00';
  } else if (score < 80) {
    level = 4;
    label = 'Güçlü';
    color = '#00e676';
  } else {
    level = 5;
    label = 'Çok Güçlü';
    color = '#00ff88';
  }

  return { score, level, label, color, suggestions };
}
