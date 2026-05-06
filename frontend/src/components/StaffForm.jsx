import React, { useState } from 'react';
import { createStaff, updateStaff } from '../services/api';

const StaffForm = ({ staff, onSuccess }) => {
  const [formData, setFormData] = useState({
    Name: staff?.Name || '',
    Position: staff?.Position || '',
    Salary: staff?.Salary || '',
    BranchID: staff?.BranchID || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (staff) {
        await updateStaff(staff.StaffID, formData);
      } else {
        await createStaff(formData);
      }
      onSuccess();
    } catch (error) {
      console.error('Error saving staff:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-shell">
      <div>
        <h2 className="form-title">{staff ? 'Edit Staff Member' : 'Add Staff Member'}</h2>
        <p className="form-subtitle">Save the employee's role, salary, and branch assignment.</p>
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
          placeholder="Enter staff name"
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="field-group">
          <label className="field-label" htmlFor="position">
            Position
          </label>
          <input
            id="position"
            name="Position"
            value={formData.Position}
            onChange={handleChange}
            className="field-control"
            placeholder="Enter role"
            required
          />
        </div>

        <div className="field-group">
          <label className="field-label" htmlFor="salary">
            Salary
          </label>
          <input
            id="salary"
            name="Salary"
            type="number"
            value={formData.Salary}
            onChange={handleChange}
            className="field-control"
            placeholder="Enter salary"
            required
          />
        </div>
      </div>

      <div className="field-group">
        <label className="field-label" htmlFor="branchId">
          Branch ID
        </label>
        <input
          id="branchId"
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
          {staff ? 'Update Staff' : 'Create Staff'}
        </button>
      </div>
    </form>
  );
};

export default StaffForm;
