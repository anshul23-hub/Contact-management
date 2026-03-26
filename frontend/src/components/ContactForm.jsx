import { useState, useEffect } from 'react';
import { UserPlus, Save, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { addContact, editContact } from '../services/api';

const ContactForm = ({ currentContact, setCurrentContact, onSuccess }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (currentContact) {
      setFormData({
        name: currentContact.name,
        email: currentContact.email,
        phone: currentContact.phone,
      });
    } else {
      setFormData({ name: '', email: '', phone: '' });
    }
  }, [currentContact]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (currentContact) {
        await editContact(currentContact._id, formData);
        toast.success('Contact updated successfully');
      } else {
        await addContact(formData);
        toast.success('Contact added successfully');
      }
      clearForm();
      onSuccess();
    } catch (error) {
      const message = error.response?.data?.message || 'Something went wrong';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const clearForm = () => {
    setCurrentContact(null);
    setFormData({ name: '', email: '', phone: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 600 }}>
        {currentContact ? 'Edit Contact' : 'Add New Contact'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            className="form-control" 
            required 
            placeholder="John Doe"
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email} 
            onChange={handleChange} 
            className="form-control" 
            required 
            placeholder="john@example.com"
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input 
            type="text" 
            name="phone" 
            value={formData.phone} 
            onChange={handleChange} 
            className="form-control" 
            required 
            placeholder="+1 234 567 890"
          />
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={isLoading}>
            {currentContact ? <Save size={18} /> : <UserPlus size={18} />}
            {isLoading ? 'Saving...' : currentContact ? 'Update' : 'Add Contact'}
          </button>
          {currentContact && (
            <button type="button" className="btn btn-ghost" onClick={clearForm} disabled={isLoading}>
              <X size={18} /> Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
