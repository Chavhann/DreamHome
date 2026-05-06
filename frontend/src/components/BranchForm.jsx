import React, { useState } from 'react';
import { createBranch, updateBranch } from '../services/api';

const BranchForm = ({ branch, onSuccess }) => {
  const [formData, setFormData] = useState({
    BranchName: branch?.BranchName || '',
    Address: branch?.Address || '',
    Phone: branch?.Phone || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (branch) {
        await updateBranch(branch.BranchID, formData);
      } else {
        await createBranch(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving branch:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-shell">
      <div>
        <h2 className="form-title">{branch ? 'Edit Branch' : 'Add Branch'}</h2>
        <p className="form-subtitle">Add the branch name, address, and phone number.</p>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="branchName">
          Branch Name
        </label>
        <input
          id="branchName"
          name="BranchName"
          value={formData.BranchName}
          onChange={handleChange}
          className="field-control"
          placeholder="Enter branch name"
          required
        />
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
          placeholder="Enter address"
          required
        />
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="phone">
          Phone
        </label>
        <input
          id="phone"
          name="Phone"
          value={formData.Phone}
          onChange={handleChange}
          className="field-control"
          placeholder="Enter phone number"
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-cta btn-primary rounded-lg px-4 py-2.5 text-sm font-medium">
          {branch ? 'Update Branch' : 'Create Branch'}
        </button>
      </div>
    </form>
  );
};

export default BranchForm;
