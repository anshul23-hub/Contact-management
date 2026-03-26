import { useState, useContext } from 'react';
import { Users, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import ContactForm from '../components/ContactForm';
import ContactList from '../components/ContactList';

const Dashboard = () => {
  const [currentContact, setCurrentContact] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const { user, logout } = useContext(AuthContext);

  const handleRefresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  const handleEdit = (contact) => {
    setCurrentContact(contact);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      <header className="header" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Users size={32} style={{ color: 'var(--primary-color)' }} />
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>ContactManager</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <span style={{ color: 'var(--text-secondary)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--success-color)' }}></span>
            {user?.name || 'User'}
          </span>
          <button onClick={logout} className="btn btn-ghost" title="Logout" style={{ padding: '0.5rem' }}>
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <div className="grid-layout">
        <div>
          <ContactForm 
            currentContact={currentContact} 
            setCurrentContact={setCurrentContact} 
            onSuccess={handleRefresh} 
          />
        </div>
        <div>
          <ContactList 
            refreshTrigger={refreshTrigger} 
            onEdit={handleEdit} 
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
