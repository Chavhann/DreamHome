import React, { useState } from 'react';
import {
  Bars3Icon,
  BriefcaseIcon,
  BuildingOffice2Icon,
  DocumentTextIcon,
  EyeIcon,
  HomeIcon,
  HomeModernIcon,
  UserCircleIcon,
  UsersIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home', icon: HomeIcon },
    { to: '/properties', label: 'Properties', icon: HomeModernIcon },
    { to: '/branches', label: 'Branches', icon: BuildingOffice2Icon },
    { to: '/staff', label: 'Staff', icon: BriefcaseIcon },
    { to: '/owners', label: 'Owners', icon: UserCircleIcon },
    { to: '/clients', label: 'Clients', icon: UsersIcon },
    { to: '/viewings', label: 'Viewings', icon: EyeIcon },
    { to: '/leases', label: 'Leases', icon: DocumentTextIcon },
  ];

  const linkClassName = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
      isActive
        ? 'bg-[color:var(--dh-primary-soft)] text-[color:var(--dh-primary)] font-semibold'
        : 'text-[color:var(--dh-muted)] hover:bg-slate-50 hover:text-[color:var(--dh-ink)]'
    }`;

  return (
    <nav className="sticky top-0 z-40 border-b border-[color:var(--dh-border)] bg-white/95 backdrop-blur">
      <div className="container">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--dh-primary-soft)] text-[color:var(--dh-primary)]">
              <BuildingOffice2Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <span className="font-display block text-lg font-semibold text-[color:var(--dh-ink)]">DreamHome</span>
              <span className="block text-xs text-[color:var(--dh-muted)]">
                Property operations
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-2 lg:flex">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} className={linkClassName}>
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>

          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              aria-label="Toggle menu"
              className="inline-flex items-center justify-center rounded-lg border border-[color:var(--dh-border)] p-2 text-[color:var(--dh-ink)] transition hover:bg-slate-50"
            >
              {open ? (
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 lg:hidden ${
            open ? 'max-h-[32rem] pb-4' : 'max-h-0'
          }`}
        >
          <div className="grid gap-2 rounded-xl border border-[color:var(--dh-border)] bg-white p-3 shadow-sm">
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className={linkClassName}>
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
