import React from 'react';
import { ArrowUpTrayIcon, PlusIcon } from '@heroicons/react/24/outline';

const actionButtonClass = 'btn-cta inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium';

const PageHeader = ({ title, subtitle, icon: Icon, onImportClick, onNewClick }) => {
  const hasActions = Boolean(onImportClick || onNewClick);

  return (
    <div className="mb-8 flex flex-col gap-5 border-b border-[color:var(--dh-border)] pb-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[color:var(--dh-primary-soft)] text-[color:var(--dh-primary)]">
          {Icon && <Icon className="h-7 w-7" aria-hidden="true" />}
        </div>
        <div>
          <p className="text-sm font-medium text-[color:var(--dh-primary)]">DreamHome</p>
          <h1 className="mt-2 text-3xl font-semibold text-[color:var(--dh-ink)] md:text-4xl">{title}</h1>
          {subtitle && (
            <p className="mt-2 max-w-2xl text-sm text-[color:var(--dh-muted)] md:text-base">{subtitle}</p>
          )}
        </div>
      </div>

      {hasActions && (
        <div className="flex flex-wrap gap-3 lg:justify-end">
          {onImportClick && (
            <button type="button" onClick={onImportClick} className={`${actionButtonClass} btn-secondary`}>
              <ArrowUpTrayIcon className="h-4 w-4" aria-hidden="true" />
              <span>Import</span>
            </button>
          )}
          {onNewClick && (
            <button type="button" onClick={onNewClick} className={`${actionButtonClass} btn-primary`}>
              <PlusIcon className="h-4 w-4" aria-hidden="true" />
              <span>New</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default PageHeader;
