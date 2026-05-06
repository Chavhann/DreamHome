import React from 'react';
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  ChartBarSquareIcon,
  ChatBubbleLeftRightIcon,
  HomeModernIcon,
  KeyIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const quickActions = [
  {
    title: 'Add Property',
    description: 'Create a listing with pricing, owner, and branch details in one place.',
    to: '/properties',
    icon: HomeModernIcon,
  },
  {
    title: 'Schedule Viewing',
    description: 'Line up tours, clients, and notes without leaving the dashboard.',
    to: '/viewings',
    icon: CalendarDaysIcon,
  },
  {
    title: 'Manage Leases',
    description: 'Review lease activity, dates, and monthly rent before renewals pile up.',
    to: '/leases',
    icon: KeyIcon,
  },
];

const overviewCards = [
  {
    title: 'Properties',
    value: '27',
    detail: 'Listings currently tracked in the dashboard',
    icon: ChartBarSquareIcon,
  },
  {
    title: 'Viewings',
    value: '18',
    detail: 'Appointments scheduled for the week',
    icon: CalendarDaysIcon,
  },
  {
    title: 'Clients',
    value: '42',
    detail: 'Profiles with saved contact preferences',
    icon: ChatBubbleLeftRightIcon,
  },
];

const Home = () => {
  return (
    <div className="container px-4 py-10">
      <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="card fade-in">
          <p className="text-sm font-medium text-[color:var(--dh-primary)]">Welcome to DreamHome</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-[color:var(--dh-ink)] md:text-5xl">
            Manage properties, clients, and leases in one simple workspace.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[color:var(--dh-muted)] md:text-lg">
            Keep the daily work clear and easy to follow. Add listings, schedule viewings, review leases, and track client details without clutter.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/properties"
              className="btn-cta btn-primary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium"
            >
              Explore Properties
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/clients"
              className="btn-cta btn-secondary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium"
            >
              Browse Clients
              <UserGroupIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="card">
              <h4 className="text-base font-semibold">Listings</h4>
              <p className="muted mt-2 text-sm">Add and review available properties with owner and branch details.</p>
            </div>
            <div className="card">
              <h4 className="text-base font-semibold">Clients</h4>
              <p className="muted mt-2 text-sm">Keep contact information and preferences easy to find.</p>
            </div>
            <div className="card">
              <h4 className="text-base font-semibold">Leases</h4>
              <p className="muted mt-2 text-sm">Review active agreements, rent, and dates in one place.</p>
            </div>
          </div>
        </div>

        <div className="card fade-in">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--dh-primary-soft)] text-[color:var(--dh-primary)]">
              <HomeModernIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[color:var(--dh-ink)]">Overview</h2>
              <p className="text-sm text-[color:var(--dh-muted)]">A quick look at the workspace.</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {overviewCards.map(({ title, value, detail, icon: Icon }) => (
              <div key={title} className="flex items-start justify-between gap-4 rounded-xl border border-[color:var(--dh-border)] p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-lg bg-[color:var(--dh-primary-soft)] text-[color:var(--dh-primary)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[color:var(--dh-ink)]">{title}</p>
                    <p className="mt-1 text-sm text-[color:var(--dh-muted)]">{detail}</p>
                  </div>
                </div>
                <p className="text-2xl font-semibold text-[color:var(--dh-ink)]">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-16">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="mt-2 text-3xl font-semibold text-[color:var(--dh-ink)]">Quick actions</h2>
            <p className="mt-2 text-sm text-[color:var(--dh-muted)]">Common tasks your users can reach in one click.</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {quickActions.map(({ title, description, to, icon: Icon }) => (
            <Link key={title} to={to} className="card group block">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[color:var(--dh-primary-soft)] text-[color:var(--dh-primary)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[color:var(--dh-ink)]">{title}</h3>
              <p className="mt-3 text-sm text-[color:var(--dh-muted)]">{description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--dh-secondary)]">
                Open workspace
                <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
