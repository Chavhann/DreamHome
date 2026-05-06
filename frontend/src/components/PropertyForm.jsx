import React, { useState } from 'react';
import { createProperty, updateProperty } from '../services/api';

const PropertyForm = ({ property, onSuccess }) => {
  const [formData, setFormData] = useState({
    Address: property?.Address || '',
    Rent: property?.Rent || '',
    OwnerID: property?.OwnerID || '',
    BranchID: property?.BranchID || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (property) {
        await updateProperty(property.PropertyID, formData);
      } else {
        await createProperty(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving property:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-shell">
      <div>
        <h2 className="form-title">{property ? 'Edit Property' : 'Add Property'}</h2>
        <p className="form-subtitle">Enter the property details below.</p>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="address">
          Address
        </label>
        <input
          id="address"
          name="Address"
          value={formData.Address}
          onChange={handleChange}
          className="field-control"
          placeholder="Enter property address"
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field-group">
          <label className="field-label" htmlFor="rent">
            Rent
          </label>
          <input
            id="rent"
            name="Rent"
            type="number"
            value={formData.Rent}
            onChange={handleChange}
            className="field-control"
            placeholder="Monthly rent"
            required
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="owner">
            Owner ID
          </label>
          <input
            id="owner"
            name="OwnerID"
            type="number"
            value={formData.OwnerID}
            onChange={handleChange}
            className="field-control"
            placeholder="Owner reference"
            required
          />
        </div>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="branch">
          Branch ID
        </label>
        <input
          id="branch"
          name="BranchID"
          type="number"
          value={formData.BranchID}
          onChange={handleChange}
          className="field-control"
          placeholder="Branch reference"
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-cta btn-primary rounded-lg px-4 py-2.5 text-sm font-medium">
          {property ? 'Update Property' : 'Create Property'}
        </button>
      </div>
    </form>
  );
};

export default PropertyForm;
