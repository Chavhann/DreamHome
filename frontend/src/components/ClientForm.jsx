import React, { useState } from 'react';
import { createClient, updateClient } from '../services/api';

const ClientForm = ({ client, onSuccess }) => {
  const [formData, setFormData] = useState({
    Name: client?.Name || '',
    ContactInfo: client?.ContactInfo || '',
    Preferences: client?.Preferences || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (client) {
        await updateClient(client.ClientID, formData);
      } else {
        await createClient(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving client:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-shell">
      <div>
        <h2 className="form-title">{client ? 'Edit Client' : 'Add Client'}</h2>
        <p className="form-subtitle">Save the client details and any preferences they shared.</p>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="Name"
          value={formData.Name}
          onChange={handleChange}
          className="field-control"
          placeholder="Enter client name"
          required
        />
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="contactInfo">
          Contact Info
        </label>
        <input
          id="contactInfo"
          name="ContactInfo"
          value={formData.ContactInfo}
          onChange={handleChange}
          className="field-control"
          placeholder="Email or phone number"
          required
        />
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="preferences">
          Preferences
        </label>
        <textarea
          id="preferences"
          name="Preferences"
          value={formData.Preferences}
          onChange={handleChange}
          rows="4"
          className="field-control"
          placeholder="Optional notes or preferences"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-cta btn-primary rounded-lg px-4 py-2.5 text-sm font-medium">
          {client ? 'Update Client' : 'Create Client'}
        </button>
      </div>
    </form>
  );
};

export default ClientForm;
