import { useState, useCallback } from 'react';
import './PasswordList.css';

const CATEGORY_INFO = {
  sosyal: { icon: '🌐', label: 'Sosyal Medya' },
  email: { icon: '📧', label: 'E-posta' },
  banka: { icon: '🏦', label: 'Banka / Finans' },
  alisveris: { icon: '🛒', label: 'Alışveriş' },
  is: { icon: '💼', label: 'İş / Kurumsal' },
  oyun: { icon: '🎮', label: 'Oyun' },
  diger: { icon: '📁', label: 'Diğer' },
};

export default function PasswordList({ passwords, onDelete, onEdit }) {
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [copiedId, setCopiedId] = useState(null);
  const [viewMode, setViewMode] = useState('card');

  const toggleVisibility = (id) => {
    setVisiblePasswords(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopy = useCallback(async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  }, []);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  if (passwords.length === 0) {
    return (
      <div className="password-list-empty">
        <div className="empty-icon">🔐</div>
        <h3>Henüz kayıtlı şifre yok</h3>
        <p>Şifre üretici ile yeni şifreler oluşturun ve kaydedin.</p>
        <div className="empty-terminal">
          <span className="terminal-line">$ vault --status</span>
          <span className="terminal-line output">{'>'} Kasada kayıtlı giriş: 0</span>
          <span className="terminal-line output">{'>'} Güvenlik durumu: BEKLEME</span>
          <span className="terminal-cursor">█</span>
        </div>
      </div>
    );
  }

  return (
    <div className="password-list">
      <div className="list-header">
        <h2>🗄️ Şifre Kasası</h2>
        <div className="list-header-right">
          <span className="entry-count">{passwords.length} kayıt</span>
          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'card' ? 'active' : ''}`}
              onClick={() => setViewMode('card')}
              title="Kart görünümü"
              id="view-card-btn"
            >
              ▦
            </button>
            <button
              className={`view-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Tablo görünümü"
              id="view-table-btn"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'card' ? (
        <div className="password-cards">
          {passwords.map((entry) => {
            const cat = CATEGORY_INFO[entry.category] || CATEGORY_INFO.diger;
            return (
              <div key={entry.id} className="password-card">
                <div className="card-top">
                  <div className="card-site">
                    <span className="card-category-icon">{cat.icon}</span>
                    <div>
                      <div className="card-site-name">{entry.siteName}</div>
                      <div className="card-username">{entry.username || '—'}</div>
                    </div>
                  </div>
                  <span className={`category-badge cat-${entry.category}`}>
                    {cat.label}
                  </span>
                </div>

                <div className="card-password-row">
                  <span className={`card-password ${!visiblePasswords[entry.id] ? 'masked' : ''}`}>
                    {visiblePasswords[entry.id] ? entry.password : '•'.repeat(Math.min(entry.password.length, 20))}
                  </span>
                  <div className="card-password-actions">
                    <button
                      className="icon-btn-sm"
                      onClick={() => toggleVisibility(entry.id)}
                      title={visiblePasswords[entry.id] ? 'Gizle' : 'Göster'}
                    >
                      {visiblePasswords[entry.id] ? '👁️' : '🔒'}
                    </button>
                    <button
                      className={`icon-btn-sm ${copiedId === entry.id ? 'copied' : ''}`}
                      onClick={() => handleCopy(entry.password, entry.id)}
                      title="Kopyala"
                    >
                      {copiedId === entry.id ? '✅' : '📋'}
                    </button>
                  </div>
                </div>

                {entry.notes && (
                  <div className="card-notes">
                    <span className="notes-icon">📝</span> {entry.notes}
                  </div>
                )}

                <div className="card-footer">
                  <span className="card-date">{formatDate(entry.updatedAt || entry.createdAt)}</span>
                  <div className="card-actions">
                    <button className="action-btn edit-btn" onClick={() => onEdit(entry)} title="Düzenle">
                      ✏️
                    </button>
                    <button className="action-btn delete-btn" onClick={() => onDelete(entry.id)} title="Sil">
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="password-table-wrapper">
          <table className="password-table">
            <thead>
              <tr>
                <th>Site</th>
                <th>Kullanıcı</th>
                <th>Şifre</th>
                <th>Kategori</th>
                <th>Tarih</th>
                <th>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {passwords.map((entry) => {
                const cat = CATEGORY_INFO[entry.category] || CATEGORY_INFO.diger;
                return (
                  <tr key={entry.id}>
                    <td className="table-site">{entry.siteName}</td>
                    <td className="table-username">{entry.username || '—'}</td>
                    <td className="table-password">
                      <span className={!visiblePasswords[entry.id] ? 'masked' : 'visible-pw'}>
                        {visiblePasswords[entry.id] ? entry.password : '••••••••'}
                      </span>
                      <button className="icon-btn-xs" onClick={() => toggleVisibility(entry.id)}>
                        {visiblePasswords[entry.id] ? '👁️' : '🔒'}
                      </button>
                      <button
                        className={`icon-btn-xs ${copiedId === entry.id ? 'copied' : ''}`}
                        onClick={() => handleCopy(entry.password, entry.id)}
                      >
                        {copiedId === entry.id ? '✅' : '📋'}
                      </button>
                    </td>
                    <td><span className={`category-badge-sm cat-${entry.category}`}>{cat.icon} {cat.label}</span></td>
                    <td className="table-date">{formatDate(entry.updatedAt || entry.createdAt)}</td>
                    <td>
                      <div className="table-actions">
                        <button className="icon-btn-xs" onClick={() => onEdit(entry)} title="Düzenle">✏️</button>
                        <button className="icon-btn-xs delete" onClick={() => onDelete(entry.id)} title="Sil">🗑️</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
