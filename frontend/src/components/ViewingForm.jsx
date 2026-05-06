import React, { useState, useEffect } from 'react';
import { createViewing, updateViewing } from '../services/api';
import { getClients, getProperties } from '../services/api';

const ViewingForm = ({ viewing, onSuccess }) => {
  const [formData, setFormData] = useState({
    ClientID: viewing?.ClientID || '',
    PropertyID: viewing?.PropertyID || '',
    Date: viewing?.Date || '',
    Comments: viewing?.Comments || ''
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
      if (viewing) {
        await updateViewing(viewing.ViewingID, formData);
      } else {
        await createViewing(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving viewing:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-shell">
      <div>
        <h2 className="form-title">{viewing ? 'Edit Viewing' : 'Add Viewing'}</h2>
        <p className="form-subtitle">Choose the client, property, and viewing date.</p>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="client">
          Client
        </label>
        <select
          id="client"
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
        <label className="field-label" htmlFor="property">
          Property
        </label>
        <select
          id="property"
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

      <div className="field-group">
        <label className="field-label" htmlFor="date">
          Date
        </label>
        <input
          id="date"
          name="Date"
          type="date"
          value={formData.Date}
          onChange={handleChange}
          className="field-control"
          required
        />
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="comments">
          Comments
        </label>
        <textarea
          id="comments"
          name="Comments"
          value={formData.Comments}
          onChange={handleChange}
          rows="4"
          className="field-control"
          placeholder="Optional notes"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-cta btn-primary rounded-lg px-4 py-2.5 text-sm font-medium">
          {viewing ? 'Update Viewing' : 'Create Viewing'}
        </button>
      </div>
    </form>
  );
};

export default ViewingForm;
