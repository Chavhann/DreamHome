import React, { useState, useEffect } from 'react';
import { createLease, updateLease, getClients, getProperties } from '../services/api';

const LeaseForm = ({ lease, onSuccess }) => {
  const [formData, setFormData] = useState({
    ClientID: lease?.ClientID || '',
    PropertyID: lease?.PropertyID || '',
    StartDate: lease?.StartDate || '',
    EndDate: lease?.EndDate || '',
    MonthlyRent: lease?.MonthlyRent || ''
  });

  const [clients, setClients] = useState([]);
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const clientsResponse = await getClients();
        const propertiesResponse = await getProperties();
        setClients(clientsResponse.data);
        setProperties(propertiesResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (lease) {
        await updateLease(lease.LeaseID, formData);
      } else {
        await createLease(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving lease:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-shell">
      <div>
        <h2 className="form-title">{lease ? 'Edit Lease' : 'Add Lease'}</h2>
        <p className="form-subtitle">Choose the client, property, dates, and monthly rent.</p>
      </div>

      <div className="field-group">
        <label htmlFor="ClientID" className="field-label">
          Client
        </label>
        <select
          id="ClientID"
          name="ClientID"
          value={formData.ClientID}
          onChange={handleChange}
          className="field-control"
          required
        >
          <option value="">Select a client</option>
          {clients.map((client) => (
            <option key={client.ClientID} value={client.ClientID}>
              {client.Name}
            </option>
          ))}
        </select>
      </div>

      <div className="field-group">
        <label htmlFor="PropertyID" className="field-label">
          Property
        </label>
        <select
          id="PropertyID"
          name="PropertyID"
          value={formData.PropertyID}
          onChange={handleChange}
          className="field-control"
          required
        >
          <option value="">Select a property</option>
          {properties.map((property) => (
            <option key={property.PropertyID} value={property.PropertyID}>
              {property.Address}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field-group">
          <label htmlFor="StartDate" className="field-label">
          Start Date
          </label>
          <input
            id="StartDate"
            name="StartDate"
            type="date"
            value={formData.StartDate}
            onChange={handleChange}
            className="field-control"
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="EndDate" className="field-label">
          End Date
          </label>
          <input
            id="EndDate"
            name="EndDate"
            type="date"
            value={formData.EndDate}
            onChange={handleChange}
            className="field-control"
            required
          />
        </div>
      </div>

      <div className="field-group">
        <label htmlFor="MonthlyRent" className="field-label">
          Monthly Rent
        </label>
        <input
          id="MonthlyRent"
          name="MonthlyRent"
          type="number"
          value={formData.MonthlyRent}
          onChange={handleChange}
          className="field-control"
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-cta btn-primary rounded-lg px-4 py-2.5 text-sm font-medium">
          {lease ? 'Update Lease' : 'Create Lease'}
        </button>
      </div>
    </form>
  );
};

export default LeaseForm;
