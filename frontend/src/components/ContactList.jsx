import { useState, useEffect, useCallback } from 'react';
import { Search, Edit2, Trash2, Mail, Phone, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { getContactsList, deleteContactById } from '../services/api';

const ContactList = ({ refreshTrigger, onEdit }) => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchContacts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, totalPages, currentPage } = await getContactsList(page, 5, search);
      setContacts(data);
      setTotalPages(totalPages || 1);
      if (currentPage && currentPage !== page) {
        setPage(currentPage); // Sync page if API adjusts it out of bounds
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch contacts. Please try again.');
      toast.error('Failed to fetch contacts');
    } finally {
      setIsLoading(false);
    }
  }, [page, search, refreshTrigger]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchContacts();
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [fetchContacts]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        await deleteContactById(id);
        toast.success('Contact deleted successfully');
        if (contacts.length === 1 && page > 1) {
          setPage(page - 1);
        } else {
          fetchContacts();
        }
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to delete contact');
      }
    }
  };

  return (
    <div className="card" style={{ minHeight: '500px', display: 'flex', flexDirection: 'column' }}>
      <div className="search-bar">
        <div className="search-input-wrapper">
          <Search className="search-icon" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or email..." 
            className="form-control search-input"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1); 
            }}
          />
        </div>
      </div>

      {error ? (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--danger-color)' }}>
          <AlertCircle size={32} style={{ marginBottom: '0.5rem', display: 'inline-block' }} />
          <p>{error}</p>
          <button className="btn btn-ghost" onClick={fetchContacts} style={{ marginTop: '1rem' }}>
            Try Again
          </button>
        </div>
      ) : isLoading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          <div className="spinner"></div> Loading contacts...
        </div>
      ) : contacts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
          <p>No contacts found.</p>
        </div>
      ) : (
        <div className="contact-list" style={{ flex: 1 }}>
          {contacts.map((contact) => (
            <div key={contact._id} className="contact-item">
              <div className="contact-info">
                <h3>{contact.name}</h3>
                <div className="contact-details">
                  <span className="contact-detail-item">
                    <Mail size={14} /> {contact.email}
                  </span>
                  <span className="contact-detail-item">
                    <Phone size={14} /> {contact.phone}
                  </span>
                </div>
              </div>
              <div className="contact-actions">
                <button 
                  className="action-btn edit" 
                  onClick={() => onEdit(contact)}
                  title="Edit Contact"
                >
                  <Edit2 size={18} />
                </button>
                <button 
                  className="action-btn delete" 
                  onClick={() => handleDelete(contact._id)}
                  title="Delete Contact"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !error && totalPages > 0 && (
        <div className="pagination">
          <button 
            className="btn btn-ghost" 
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{ padding: '0.5rem', opacity: page === 1 ? 0.3 : 1, cursor: page === 1 ? 'not-allowed' : 'pointer' }}
          >
            <ChevronLeft size={20} />
          </button>
          <span className="page-info">
            Page <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{page}</span> of {totalPages}
          </span>
          <button 
            className="btn btn-ghost" 
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            style={{ padding: '0.5rem', opacity: page === totalPages ? 0.3 : 1, cursor: page === totalPages ? 'not-allowed' : 'pointer' }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ContactList;
