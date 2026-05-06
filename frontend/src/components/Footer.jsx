import React from 'react';

const Footer = () => {
  return (
    <footer className="mt-10 border-t border-[color:var(--dh-border)] bg-white py-6">
      <div className="container flex flex-col gap-2 px-4 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <div>
          <p className="font-display text-lg font-semibold text-[color:var(--dh-ink)]">DreamHome</p>
          <p className="text-sm text-[color:var(--dh-muted)]">
            Copyright {new Date().getFullYear()} DreamHome. All rights reserved.
          </p>
        </div>
        <p className="text-xs text-[color:var(--dh-muted)]">
          Built with React and Vite
        </p>
      </div>
    </footer>
  );
};

export default Footer;
