import { useState } from 'react';
import { LogOut, Plus, Pencil, Trash2, ChevronUp, ChevronDown, Save, Copy } from 'lucide-react';
import { getRestaurantData, saveRestaurantData, ADMIN_PASSWORD, DEFAULT_DATA } from '../data/store';
import '../styles/admin.css';

export default function AdminDashboard() {
  const [auth, setAuth] = useState(localStorage.getItem('adminAuth') === 'true');
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState('menu');
  const [data, setData] = useState<any>(getRestaurantData());

  const handleLogin = () => {
    if (pwd === ADMIN_PASSWORD) {
      localStorage.setItem('adminAuth', 'true');
      setAuth(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 400);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    setAuth(false);
  };

  const saveData = (newData: any) => {
    setData(newData);
    saveRestaurantData(newData);
  };

  if (!auth) {
    return (
      <div className="admin-login">
        <div className="admin-login-card">
          <h1 className="admin-login-title">SUYA GRILL — ADMIN</h1>
          <div>
            <input 
              type="password" 
              className="admin-input" 
              placeholder="Mot de passe"
              value={pwd}
              onChange={e => setPwd(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
            />
            {error && <div className="admin-error mt-2">Mot de passe incorrect</div>}
          </div>
          <button className="admin-btn" onClick={handleLogin}>ACCÉDER</button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1 className="admin-header-title">SUYA GRILL — ADMINISTRATION</h1>
        <button className="admin-logout" onClick={handleLogout}>
          Déconnexion
          <LogOut size={16} />
        </button>
      </header>

      <div className="admin-tabs">
        <button className={`admin-tab ${activeTab === 'menu' ? 'active' : ''}`} onClick={() => setActiveTab('menu')}>MENU</button>
        <button className={`admin-tab ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => setActiveTab('categories')}>CATÉGORIES</button>
        <button className={`admin-tab ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>PARAMÈTRES</button>
        <button className={`admin-tab ${activeTab === 'export' ? 'active' : ''}`} onClick={() => setActiveTab('export')}>EXPORT / CONFIG</button>
      </div>

      <main className="admin-content">
        {activeTab === 'menu' && (
          <MenuTab data={data} saveData={saveData} />
        )}
        {activeTab === 'categories' && (
          <CategoriesTab data={data} saveData={saveData} />
        )}
        {activeTab === 'settings' && (
          <SettingsTab data={data} saveData={saveData} />
        )}
        {activeTab === 'export' && (
          <ExportTab data={data} saveData={saveData} />
        )}
      </main>
    </div>
  );
}

// Subcomponents for tabs
function MenuTab({ data, saveData }: any) {
  const toggleAvailable = (itemId: string) => {
    const newData = { ...data };
    const item = newData.items.find((i: any) => i.id === itemId);
    if (item) {
      item.available = !item.available;
      saveData(newData);
    }
  };

  const deleteItem = (itemId: string) => {
    if (window.confirm('Supprimer ce plat ?')) {
      const newData = { ...data, items: data.items.filter((i: any) => i.id !== itemId) };
      saveData(newData);
    }
  };

  return (
    <>
      <button className="admin-btn secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        <Plus size={16} /> Ajouter un plat
      </button>

      {data.categories.map((cat: any) => (
        <div className="admin-card" key={cat.id}>
          <div className="admin-card-header">
            <span className="admin-card-title">{cat.name}</span>
          </div>
          <div>
            {data.items.filter((i: any) => i.categoryId === cat.id).map((item: any) => (
              <div className="admin-item-row" key={item.id}>
                <div className="admin-item-info">
                  <span className="admin-item-name">{item.name}</span>
                  <span className="admin-item-price">{item.price} FCFA</span>
                </div>
                <div className="admin-actions">
                  <label className="switch">
                    <input type="checkbox" checked={item.available} onChange={() => toggleAvailable(item.id)} />
                    <span className="slider"></span>
                  </label>
                  <button className="admin-icon-btn"><Pencil size={18} /></button>
                  <button className="admin-icon-btn danger" onClick={() => deleteItem(item.id)}><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function CategoriesTab({ data, saveData }: any) {
  const moveUp = (index: number) => {
    if (index === 0) return;
    const newCats = [...data.categories];
    const temp = newCats[index - 1];
    newCats[index - 1] = newCats[index];
    newCats[index] = temp;
    saveData({ ...data, categories: newCats });
  };

  const moveDown = (index: number) => {
    if (index === data.categories.length - 1) return;
    const newCats = [...data.categories];
    const temp = newCats[index + 1];
    newCats[index + 1] = newCats[index];
    newCats[index] = temp;
    saveData({ ...data, categories: newCats });
  };

  return (
    <div className="admin-card">
      <div className="admin-card-header">
        <span className="admin-card-title">Catégories du menu</span>
        <button className="admin-btn secondary" style={{ padding: '6px 12px' }}><Plus size={14} /></button>
      </div>
      <div>
        {data.categories.map((cat: any, i: number) => (
          <div className="admin-item-row" key={cat.id}>
            <div className="admin-item-info">
              <span className="admin-item-name">{cat.name}</span>
              <span style={{ fontSize: '12px', color: '#6B7280' }}>
                {data.items.filter((item: any) => item.categoryId === cat.id).length} plats
              </span>
            </div>
            <div className="admin-actions">
              <button className="admin-icon-btn" onClick={() => moveUp(i)}><ChevronUp size={18} /></button>
              <button className="admin-icon-btn" onClick={() => moveDown(i)}><ChevronDown size={18} /></button>
              <button className="admin-icon-btn"><Pencil size={18} /></button>
              <button className="admin-icon-btn danger"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsTab({ data, saveData }: any) {
  const [rest, setRest] = useState(data.restaurant);

  const handleSave = () => {
    saveData({ ...data, restaurant: rest });
    alert('Paramètres sauvegardés');
  };

  return (
    <div className="admin-card">
      <div className="form-group">
        <label className="form-label">Nom du restaurant</label>
        <input className="admin-input" value={rest.name} onChange={e => setRest({...rest, name: e.target.value})} />
      </div>
      <div className="form-group">
        <label className="form-label">Tagline</label>
        <input className="admin-input" value={rest.tagline} onChange={e => setRest({...rest, tagline: e.target.value})} />
      </div>
      <div className="form-group">
        <label className="form-label">Numéro WhatsApp</label>
        <input className="admin-input" value={rest.whatsapp} onChange={e => setRest({...rest, whatsapp: e.target.value})} />
      </div>
      <div className="form-group">
        <label className="form-label">Adresse</label>
        <input className="admin-input" value={rest.address} onChange={e => setRest({...rest, address: e.target.value})} />
      </div>
      <div className="form-group">
        <label className="form-label">Horaires</label>
        <input className="admin-input" value={rest.hours} onChange={e => setRest({...rest, hours: e.target.value})} />
      </div>
      
      <button className="admin-btn" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '16px' }} onClick={handleSave}>
        <Save size={16} /> Sauvegarder
      </button>
    </div>
  );
}

function ExportTab({ data, saveData }: any) {
  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    alert('JSON copié dans le presse-papier');
  };

  const handleReset = () => {
    if (window.confirm('Voulez-vous vraiment réinitialiser toutes les données ? (Cette action est irréversible)')) {
      saveData(DEFAULT_DATA);
      alert('Données réinitialisées');
    }
  };

  return (
    <div className="admin-card">
      <p style={{ color: '#6B7280', fontSize: '14px', marginBottom: '24px' }}>
        Les modifications effectuées ici ne sont visibles que sur cet appareil et ce navigateur.
        Partagez ce JSON avec votre développeur pour mettre à jour les données par défaut du site.
      </p>
      <button className="admin-btn secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '16px' }} onClick={handleCopy}>
        <Copy size={16} /> Copier la configuration JSON
      </button>
      
      <button className="admin-btn danger" style={{ marginTop: '32px' }} onClick={handleReset}>
        Réinitialiser aux données par défaut
      </button>
    </div>
  );
}
