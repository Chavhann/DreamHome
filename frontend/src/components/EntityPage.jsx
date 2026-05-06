import React, { useState } from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import ImportModal from './ImportModal';
import ModalShell from './ModalShell';
import PageHeader from './PageHeader';

const formatFileSize = (size) => {
  if (!size) {
    return '0 KB';
  }

  if (size < 1024) {
    return `${size} B`;
  }

  return `${(size / 1024).toFixed(1)} KB`;
};

const EntityPage = ({
  title,
  subtitle,
  entityLabel,
  icon,
  ListComponent,
  FormComponent,
  importDescription,
  formMaxWidth = 'max-w-4xl',
}) => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [refreshToken, setRefreshToken] = useState(0);
  const [stagedImport, setStagedImport] = useState(null);

  const handleCreateSuccess = () => {
    setRefreshToken((current) => current + 1);
    setIsCreateOpen(false);
  };

  const handleImportSubmit = (file) => {
    setStagedImport({
      name: file.name,
      size: file.size,
    });
    setIsImportOpen(false);
  };

  return (
    <div className="container px-4 py-8">
      <PageHeader
        title={title}
        subtitle={subtitle}
        icon={icon}
        onImportClick={() => setIsImportOpen(true)}
        onNewClick={() => setIsCreateOpen(true)}
      />

      {stagedImport && (
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-emerald-200 bg-[color:var(--dh-success-soft)] px-4 py-3 text-sm text-emerald-900">
          <CheckCircleIcon className="h-5 w-5 text-[color:var(--dh-success)]" aria-hidden="true" />
          <span className="font-semibold">{stagedImport.name}</span>
          <span>is ready for the next {title.toLowerCase()} import step.</span>
          <span className="rounded-lg bg-white px-3 py-1 text-xs font-medium text-emerald-700">
            {formatFileSize(stagedImport.size)}
          </span>
        </div>
      )}

      <ListComponent refresh={refreshToken} />

      <ModalShell
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        label={`Create ${entityLabel}`}
        maxWidth={formMaxWidth}
      >
        <FormComponent onSuccess={handleCreateSuccess} />
      </ModalShell>

      <ImportModal
        open={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        entityLabel={title}
        description={importDescription}
        onSubmit={handleImportSubmit}
      />
    </div>
  );
};

export default EntityPage;
