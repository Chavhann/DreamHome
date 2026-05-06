import React, { useEffect, useId, useState } from 'react';
import { DocumentArrowUpIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import ModalShell from './ModalShell';

const formatFileSize = (size) => {
  if (!size) {
    return '0 KB';
  }

  if (size < 1024) {
    return `${size} B`;
  }

  return `${(size / 1024).toFixed(1)} KB`;
};

const ImportModal = ({ open, onClose, entityLabel, description, acceptedFiles = '.csv,.json', onSubmit }) => {
  const inputId = useId();
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    if (!open) {
      setSelectedFile(null);
    }
  }, [open]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedFile) {
      return;
    }

    onSubmit?.(selectedFile);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={`Import ${entityLabel}`}
      description={
        description || `Select a CSV or JSON file to prepare ${entityLabel.toLowerCase()} records for import.`
      }
      label={`Import ${entityLabel}`}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <label
          htmlFor={inputId}
          className="group block cursor-pointer rounded-xl border border-dashed border-[color:var(--dh-border)] bg-slate-50 p-8 text-center transition hover:border-[color:var(--dh-primary)] hover:bg-white"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-[color:var(--dh-primary-soft)] text-[color:var(--dh-primary)]">
            <DocumentArrowUpIcon className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-[color:var(--dh-ink)]">Choose a file</h3>
          <p className="mt-2 text-sm text-[color:var(--dh-muted)]">Supported formats: CSV and JSON</p>
          <p className="mt-4 inline-flex rounded-lg border border-[color:var(--dh-border)] bg-white px-4 py-2 text-sm font-medium text-[color:var(--dh-ink)]">
            Browse files
          </p>
          <input
            id={inputId}
            type="file"
            accept={acceptedFiles}
            className="sr-only"
            onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
          />
        </label>

        {selectedFile && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[color:var(--dh-border)] bg-white px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-[color:var(--dh-ink)]">{selectedFile.name}</p>
              <p className="text-xs text-[color:var(--dh-muted)]">File selected and ready for the next import step.</p>
            </div>
            <span className="rounded-lg bg-[color:var(--dh-primary-soft)] px-3 py-1 text-xs font-medium text-[color:var(--dh-primary)]">
              {formatFileSize(selectedFile.size)}
            </span>
          </div>
        )}

        <div className="rounded-xl border border-[color:var(--dh-border)] bg-slate-50 px-4 py-3 text-sm text-[color:var(--dh-muted)]">
          <div className="flex items-start gap-3">
            <InformationCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--dh-primary)]" aria-hidden="true" />
            <p>
              This keeps the import flow simple for now. You can connect file mapping and backend upload later.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="btn-cta btn-secondary rounded-lg px-4 py-2.5 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!selectedFile}
            className="btn-cta btn-primary rounded-lg px-4 py-2.5 text-sm font-medium disabled:pointer-events-none disabled:opacity-50"
          >
            Review Import
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

export default ImportModal;
