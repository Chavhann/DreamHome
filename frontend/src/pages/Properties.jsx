import React from 'react';
import { HomeModernIcon } from '@heroicons/react/24/outline';
import EntityPage from '../components/EntityPage';
import PropertyForm from '../components/PropertyForm';
import PropertyList from '../components/PropertyList';

const Properties = () => {
  return (
    <EntityPage
      title="Properties"
      subtitle="List, add, and manage property listings"
      entityLabel="Property"
      icon={HomeModernIcon}
      ListComponent={PropertyList}
      FormComponent={PropertyForm}
      importDescription="Upload address, rent, owner, and branch details as CSV or JSON to stage new property records."
      formMaxWidth="max-w-3xl"
    />
  );
};

export default Properties;
