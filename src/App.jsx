import { useState, useMemo, useCallback } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import PasswordGenerator from './components/PasswordGenerator';
import PasswordForm from './components/PasswordForm';
import PasswordList from './components/PasswordList';
import SearchBar from './components/SearchBar';

function App() {
  const [passwords, setPasswords] = useLocalStorage('vault_passwords', []);
  const [activeTab, setActiveTab] = useState('generator');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [editingEntry, setEditingEntry] = useState(null);
  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const filteredPasswords = useMemo(() => {
    return passwords.filter(entry => {
      const matchesSearch = !searchTerm ||
        entry.siteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.username?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !categoryFilter || entry.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [passwords, searchTerm, categoryFilter]);

  const handleSavePassword = useCallback((entry) => {
    setPasswords(prev => {
      const existing = prev.findIndex(p => p.id === entry.id);
      if (existing >= 0) {
        const updated = [...prev];
        updated[existing] = entry;
        return updated;
      }
      return [...prev, entry];
    });
    setEditingEntry(null);
    setGeneratedPassword('');
    setActiveTab('list');
    showNotification(
      editingEntry ? '✅ Şifre başarıyla güncellendi!' : '🛡️ Şifre kasaya eklendi!'
    );
  }, [setPasswords, editingEntry, showNotification]);

  const handleDeletePassword = useCallback((id) => {
    if (window.confirm('Bu şifreyi silmek istediğinize emin misiniz?')) {
      setPasswords(prev => prev.filter(p => p.id !== id));
      showNotification('🗑️ Şifre silindi.', 'warning');
    }
  }, [setPasswords, showNotification]);

  const handleEdit = useCallback((entry) => {
    setEditingEntry(entry);
    setActiveTab('save');
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingEntry(null);
  }, []);

  const handleUsePassword = useCallback((password) => {
    setGeneratedPassword(password);
    setActiveTab('save');
  }, []);

  const handleExport = useCallback(() => {
    const data = JSON.stringify(passwords, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sifre-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification('📦 Şifreler başarıyla dışa aktarıldı!');
  }, [passwords, showNotification]);

  const handleImport = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target.result);
          if (Array.isArray(imported)) {
            setPasswords(prev => {
              const existingIds = new Set(prev.map(p => p.id));
              const newEntries = imported.filter(p => !existingIds.has(p.id));
              return [...prev, ...newEntries];
            });
            showNotification(`📥 ${imported.length} şifre içe aktarıldı!`);
          } else {
            showNotification('❌ Geçersiz dosya formatı.', 'error');
          }
        } catch (err) {
          showNotification('❌ Dosya okunamadı.', 'error');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }, [setPasswords, showNotification]);

  return (
    <div className="app">
      {/* Animated background */}
      <div className="bg-grid"></div>
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      {/* Notification */}
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">🛡️</div>
            <div>
              <h1>Şifre Yöneticisi</h1>
              <p className="header-subtitle">
                <span className="terminal-prefix">$</span> secure_vault --status <span className="status-ok">ACTIVE</span>
              </p>
            </div>
          </div>
          <div className="header-actions">
            <button className="btn btn-ghost" onClick={handleImport} id="import-btn" title="İçe Aktar">
              📥 İçe Aktar
            </button>
            <button
              className="btn btn-ghost"
              onClick={handleExport}
              disabled={passwords.length === 0}
              id="export-btn"
              title="Dışa Aktar"
            >
              📦 Dışa Aktar
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="app-nav">
        <div className="nav-content">
          <button
            className={`nav-tab ${activeTab === 'generator' ? 'active' : ''}`}
            onClick={() => setActiveTab('generator')}
            id="tab-generator"
          >
            <span className="nav-icon">⚡</span>
            <span className="nav-label">Şifre Üreteci</span>
          </button>
          <button
            className={`nav-tab ${activeTab === 'save' ? 'active' : ''}`}
            onClick={() => { setActiveTab('save'); setEditingEntry(null); }}
            id="tab-save"
          >
            <span className="nav-icon">💾</span>
            <span className="nav-label">Kaydet</span>
          </button>
          <button
            className={`nav-tab ${activeTab === 'list' ? 'active' : ''}`}
            onClick={() => setActiveTab('list')}
            id="tab-list"
          >
            <span className="nav-icon">🗄️</span>
            <span className="nav-label">Kasa</span>
            {passwords.length > 0 && (
              <span className="nav-badge">{passwords.length}</span>
            )}
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="app-main">
        <div className="main-content">
          {activeTab === 'generator' && (
            <div className="tab-content fade-in">
              <PasswordGenerator onUsePassword={handleUsePassword} />
            </div>
          )}

          {activeTab === 'save' && (
            <div className="tab-content fade-in">
              <PasswordForm
                onSave={handleSavePassword}
                initialPassword={generatedPassword}
                editingEntry={editingEntry}
                onCancelEdit={handleCancelEdit}
              />
            </div>
          )}

          {activeTab === 'list' && (
            <div className="tab-content fade-in">
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                categoryFilter={categoryFilter}
                onCategoryChange={setCategoryFilter}
              />
              <PasswordList
                passwords={filteredPasswords}
                onDelete={handleDeletePassword}
                onEdit={handleEdit}
              />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="footer-content">
          <span className="footer-left">
            🔐 Şifre Yöneticisi v1.0
          </span>
          <span className="footer-right">
            <span className="footer-dot"></span>
            Tüm veriler yerel olarak şifrelenerek saklanır
          </span>
        </div>
      </footer>
    </div>
  );
}

export default App;
