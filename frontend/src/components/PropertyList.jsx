import React, { useEffect, useState } from 'react';
import { getProperties, deleteProperty } from '../services/api';

const PropertyList = ({ refresh }) => {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetchProperties();
  }, [refresh]);

  const fetchProperties = async () => {
    try {
      const response = await getProperties();
      setProperties(response.data || []);
    } catch (error) {
      console.error('Error fetching properties:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProperty(id);
      fetchProperties();
    } catch (error) {
      console.error('Error deleting property:', error);
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Properties</h3>
        <div className="text-sm muted">{properties.length} listings</div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rent</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Owner</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Branch</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {properties.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center muted">No properties found.</td>
              </tr>
            )}
            {properties.map((property) => (
              <tr key={property.PropertyID} className="hover:bg-gray-50">
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{property.Address}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">${property.Rent}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{property.OwnerName || 'N/A'}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-700">{property.BranchName || 'N/A'}</td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-right">
                  <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                  <button onClick={() => handleDelete(property.PropertyID)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PropertyList;
