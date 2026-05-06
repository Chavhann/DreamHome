import React from 'react';
import { DocumentTextIcon } from '@heroicons/react/24/outline';
import EntityPage from '../components/EntityPage';
import LeaseForm from '../components/LeaseForm';
import LeaseList from '../components/LeaseList';

const Leases = () => {
  return (
    <EntityPage
      title="Leases"
      subtitle="Review and manage lease agreements"
      entityLabel="Lease"
      icon={DocumentTextIcon}
      ListComponent={LeaseList}
      FormComponent={LeaseForm}
      importDescription="Upload lease dates, client assignments, property IDs, and rent values as CSV or JSON."
      formMaxWidth="max-w-3xl"
    />
  );
};

export default Leases;
