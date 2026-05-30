import { useState } from 'react';
import './PasswordForm.css';

const CATEGORIES = [
  { value: 'sosyal', label: '🌐 Sosyal Medya' },
  { value: 'email', label: '📧 E-posta' },
  { value: 'banka', label: '🏦 Banka / Finans' },
  { value: 'alisveris', label: '🛒 Alışveriş' },
  { value: 'is', label: '💼 İş / Kurumsal' },
  { value: 'oyun', label: '🎮 Oyun' },
  { value: 'diger', label: '📁 Diğer' },
];

export default function PasswordForm({ onSave, initialPassword, editingEntry, onCancelEdit }) {
  const [formData, setFormData] = useState({
    siteName: editingEntry?.siteName || '',
    username: editingEntry?.username || '',
    password: initialPassword || editingEntry?.password || '',
    category: editingEntry?.category || 'diger',
    notes: editingEntry?.notes || '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.siteName.trim() || !formData.password.trim()) return;
    
    onSave({
      ...formData,
      id: editingEntry?.id || crypto.randomUUID(),
      createdAt: editingEntry?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });

    if (!editingEntry) {
      setFormData({
        siteName: '',
        username: '',
        password: '',
        category: 'diger',
        notes: '',
      });
    }
  };

  return (
    <div className="password-form-container">
      <div className="form-header">
        <h2>{editingEntry ? '✏️ Şifre Düzenle' : '💾 Şifre Kaydet'}</h2>
        <span className="terminal-badge">vault_entry</span>
      </div>

      <form onSubmit={handleSubmit} className="password-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="site-name">
              <span className="label-icon">🌐</span> Site Adı
            </label>
            <input
              type="text"
              id="site-name"
              value={formData.siteName}
              onChange={(e) => handleChange('siteName', e.target.value)}
              placeholder="örn: google.com"
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="username">
              <span className="label-icon">👤</span> Kullanıcı Adı
            </label>
            <input
              type="text"
              id="username"
              value={formData.username}
              onChange={(e) => handleChange('username', e.target.value)}
              placeholder="örn: user@email.com"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password-input">
              <span className="label-icon">🔑</span> Şifre
            </label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password-input"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder="Şifrenizi girin"
                required
                className="form-input password-field"
              />
              <button
                type="button"
                className="toggle-visibility"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '🔒'}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="category">
              <span className="label-icon">📂</span> Kategori
            </label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="form-input form-select"
            >
              {CATEGORIES.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="notes">
            <span className="label-icon">📝</span> Notlar
          </label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            placeholder="Ek notlarınızı buraya yazın..."
            className="form-input form-textarea"
            rows={3}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary save-btn" id="save-password-btn">
            {editingEntry ? '✅ Güncelle' : '🛡️ Kaydet'}
          </button>
          {editingEntry && (
            <button
              type="button"
              className="btn btn-ghost cancel-btn"
              onClick={onCancelEdit}
              id="cancel-edit-btn"
            >
              ❌ İptal
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
