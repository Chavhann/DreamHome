import React from 'react';
import { UserCircleIcon } from '@heroicons/react/24/outline';
import EntityPage from '../components/EntityPage';
import OwnerForm from '../components/OwnerForm';
import OwnerList from '../components/OwnerList';

const Owners = () => {
  return (
    <EntityPage
      title="Owners"
      subtitle="Manage property owners and contact details"
      entityLabel="Owner"
      icon={UserCircleIcon}
      ListComponent={OwnerList}
      FormComponent={OwnerForm}
      importDescription="Upload owner names and contact details from an existing CSV or JSON file."
      formMaxWidth="max-w-3xl"
    />
  );
};

export default Owners;
