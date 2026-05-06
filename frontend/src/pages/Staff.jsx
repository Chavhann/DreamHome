import React from 'react';
import { BriefcaseIcon } from '@heroicons/react/24/outline';
import EntityPage from '../components/EntityPage';
import StaffForm from '../components/StaffForm';
import StaffList from '../components/StaffList';

const Staff = () => {
  return (
    <EntityPage
      title="Staff"
      subtitle="Manage employees and assignments"
      entityLabel="Staff member"
      icon={BriefcaseIcon}
      ListComponent={StaffList}
      FormComponent={StaffForm}
      importDescription="Upload staff names, positions, salaries, and branch assignments as CSV or JSON."
      formMaxWidth="max-w-3xl"
    />
  );
};

export default Staff;
