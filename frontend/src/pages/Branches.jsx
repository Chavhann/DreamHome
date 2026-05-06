import React from 'react';
import { BuildingOffice2Icon } from '@heroicons/react/24/outline';
import EntityPage from '../components/EntityPage';
import BranchForm from '../components/BranchForm';
import BranchList from '../components/BranchList';

const Branches = () => {
  return (
    <EntityPage
      title="Branches"
      subtitle="Manage branch locations and contact info"
      entityLabel="Branch"
      icon={BuildingOffice2Icon}
      ListComponent={BranchList}
      FormComponent={BranchForm}
      importDescription="Upload branch names, addresses, and phone details from a CSV or JSON export."
      formMaxWidth="max-w-3xl"
    />
  );
};

export default Branches;
