import React, { useState } from 'react';
import { createOwner, updateOwner } from '../services/api';

const OwnerForm = ({ owner, onSuccess }) => {
  const [formData, setFormData] = useState({
    Name: owner?.Name || '',
    ContactInfo: owner?.ContactInfo || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (owner) {
        await updateOwner(owner.OwnerID, formData);
      } else {
        await createOwner(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving owner:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-shell">
      <div>
        <h2 className="form-title">{owner ? 'Edit Owner' : 'Add Owner'}</h2>
        <p className="form-subtitle">Save the owner's name and contact details.</p>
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
          placeholder="Enter owner name"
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

      <div className="form-actions">
        <button type="submit" className="btn-cta btn-primary rounded-lg px-4 py-2.5 text-sm font-medium">
          {owner ? 'Update Owner' : 'Create Owner'}
        </button>
      </div>
    </form>
  );
};

export default OwnerForm;
