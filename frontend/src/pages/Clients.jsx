import React from 'react';
import { UsersIcon } from '@heroicons/react/24/outline';
import EntityPage from '../components/EntityPage';
import ClientForm from '../components/ClientForm';
import ClientList from '../components/ClientList';

const Clients = () => {
  return (
    <EntityPage
      title="Clients"
      subtitle="Manage client profiles and contact details"
      entityLabel="Client"
      icon={UsersIcon}
      ListComponent={ClientList}
      FormComponent={ClientForm}
      importDescription="Upload client contact details and preference notes via CSV or JSON."
      formMaxWidth="max-w-3xl"
    />
  );
};

export default Clients;
