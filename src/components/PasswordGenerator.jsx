import { useState, useCallback } from 'react';
import { generatePassword } from '../utils/generatePassword';
import { analyzePassword } from '../utils/passwordStrength';
import StrengthMeter from './StrengthMeter';
import './PasswordGenerator.css';

export default function PasswordGenerator({ onUsePassword }) {
  const [password, setPassword] = useState('');
  const [copied, setCopied] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [options, setOptions] = useState({
    length: 16,
    lowercase: true,
    uppercase: true,
    digits: true,
    special: true,
  });

  const strength = analyzePassword(password);

  const handleGenerate = useCallback(() => {
    const newPassword = generatePassword(options);
    setPassword(newPassword);
    setCopied(false);
  }, [options]);

  const handleCopy = useCallback(async () => {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      const textarea = document.createElement('textarea');
      textarea.value = password;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [password]);

  const handleOptionChange = (key, value) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="password-generator">
      <div className="generator-header">
        <h2>🔑 Şifre Üreteci</h2>
        <span className="terminal-badge">generator_v1.0</span>
      </div>

      <div className="password-display">
        <div className="password-output">
          <span className={`password-text ${!showPassword ? 'hidden-password' : ''}`}>
            {password || 'Şifre üretmek için butona tıklayın...'}
          </span>
          <div className="password-actions">
            <button
              className="icon-btn"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? 'Gizle' : 'Göster'}
              id="toggle-password-visibility"
            >
              {showPassword ? '👁️' : '🔒'}
            </button>
            <button
              className={`icon-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
              title="Kopyala"
              disabled={!password}
              id="copy-password-btn"
            >
              {copied ? '✅' : '📋'}
            </button>
          </div>
        </div>
        {password && <StrengthMeter strength={strength} />}
      </div>

      <div className="generator-options">
        <div className="option-row slider-row">
          <label htmlFor="password-length">Uzunluk: <span className="length-value">{options.length}</span></label>
          <input
            type="range"
            id="password-length"
            min="8"
            max="64"
            value={options.length}
            onChange={(e) => handleOptionChange('length', parseInt(e.target.value))}
            className="length-slider"
          />
          <div className="slider-labels">
            <span>8</span>
            <span>64</span>
          </div>
        </div>

        <div className="option-toggles">
          <label className={`toggle-option ${options.lowercase ? 'active' : ''}`}>
            <input
              type="checkbox"
              checked={options.lowercase}
              onChange={(e) => handleOptionChange('lowercase', e.target.checked)}
              id="option-lowercase"
            />
            <span className="toggle-switch"></span>
            <span className="toggle-label">abc Küçük Harf</span>
          </label>

          <label className={`toggle-option ${options.uppercase ? 'active' : ''}`}>
            <input
              type="checkbox"
              checked={options.uppercase}
              onChange={(e) => handleOptionChange('uppercase', e.target.checked)}
              id="option-uppercase"
            />
            <span className="toggle-switch"></span>
            <span className="toggle-label">ABC Büyük Harf</span>
          </label>

          <label className={`toggle-option ${options.digits ? 'active' : ''}`}>
            <input
              type="checkbox"
              checked={options.digits}
              onChange={(e) => handleOptionChange('digits', e.target.checked)}
              id="option-digits"
            />
            <span className="toggle-switch"></span>
            <span className="toggle-label">123 Rakamlar</span>
          </label>

          <label className={`toggle-option ${options.special ? 'active' : ''}`}>
            <input
              type="checkbox"
              checked={options.special}
              onChange={(e) => handleOptionChange('special', e.target.checked)}
              id="option-special"
            />
            <span className="toggle-switch"></span>
            <span className="toggle-label">!@# Özel Karakterler</span>
          </label>
        </div>
      </div>

      <div className="generator-actions">
        <button className="btn btn-primary generate-btn" onClick={handleGenerate} id="generate-password-btn">
          ⚡ Şifre Üret
        </button>
        {password && onUsePassword && (
          <button
            className="btn btn-secondary use-btn"
            onClick={() => onUsePassword(password)}
            id="use-password-btn"
          >
            📥 Bu Şifreyi Kullan
          </button>
        )}
      </div>
    </div>
  );
}
