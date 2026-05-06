import React from 'react';
import { EyeIcon } from '@heroicons/react/24/outline';
import EntityPage from '../components/EntityPage';
import ViewingForm from '../components/ViewingForm';
import ViewingList from '../components/ViewingList';

const Viewings = () => {
  return (
    <EntityPage
      title="Viewings"
      subtitle="Schedule and track property viewings"
      entityLabel="Viewing"
      icon={EyeIcon}
      ListComponent={ViewingList}
      FormComponent={ViewingForm}
      importDescription="Upload scheduled tours, dates, and comments using CSV or JSON records."
      formMaxWidth="max-w-3xl"
    />
  );
};

export default Viewings;
