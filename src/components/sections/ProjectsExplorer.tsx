'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, MapPin, Wrench } from 'lucide-react';
import { projects, projectCategories, type ProjectRecord } from '@/config/projects';
import { CountUp } from '@/components/ui/motion/CountUp';
import { cn } from '@/lib/utils';

type Filter = 'All' | ProjectRecord['category'];

export function ProjectsExplorer() {
  const [filter, setFilter] = useState<Filter>('All');
  const list = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const clientCount = new Set(projects.map((p) => p.client.replace(/\s*[–-]\s*Sharjah$/, ''))).size;
  const locations = new Set(projects.map((p) => p.location.split(',').pop()!.trim())).size;

  const stats = [
    { value: projects.length, label: 'Completed Projects', icon: Wrench },
    { value: clientCount, label: 'Client Companies', icon: Building2 },
    { value: locations, label: 'UAE Locations', icon: MapPin },
  ];

  return (
    <div>
      {/* Stats */}
      <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
        {stats.map(({ value, label, icon: Icon }) => (
          <div key={label} className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-petro-navy text-white">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <span>
              <CountUp to={value} className="block font-heading text-3xl font-bold text-petro-navy" />
              <span className="text-xs font-semibold uppercase tracking-wider text-petro-steel">{label}</span>
            </span>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter projects">
        {(['All', ...projectCategories] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              'min-h-[42px] shrink-0 rounded-full border px-5 text-xs font-semibold uppercase tracking-wider transition-all duration-300',
              filter === f
                ? 'border-petro-navy bg-petro-navy text-white'
                : 'border-slate-200 bg-white text-petro-steel hover:border-petro-steel-blue hover:text-petro-navy'
            )}
          >
            {f}
            {f !== 'All' && (
              <span className="ml-2 opacity-60">{projects.filter((p) => p.category === f).length}</span>
            )}
          </button>
        ))}
      </div>

      {/* Desktop table */}
      <div className="mt-6 hidden overflow-hidden rounded-3xl border border-slate-200 bg-white lg:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-petro-navy text-xs uppercase tracking-wider text-[#B8D0DE]">
            <tr>
              <th className="px-5 py-4 font-semibold">#</th>
              <th className="px-5 py-4 font-semibold">Client</th>
              <th className="px-5 py-4 font-semibold">Location</th>
              <th className="px-5 py-4 font-semibold">Main Client</th>
              <th className="px-5 py-4 font-semibold">Scope of Work</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {list.map((p, i) => (
                <motion.tr
                  key={`${filter}-${p.no}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(i * 0.025, 0.4) }}
                  className="border-t border-slate-100 align-top transition-colors hover:bg-petro-light-grey/70"
                >
                  <td className="px-5 py-4 font-heading font-bold text-petro-steel-blue">{String(p.no).padStart(2, '0')}</td>
                  <td className="px-5 py-4 font-semibold text-petro-navy">{p.client}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-petro-steel">{p.location}</td>
                  <td className="px-5 py-4 text-petro-steel">{p.mainClient ?? '—'}</td>
                  <td className="px-5 py-4 text-petro-navy">
                    {p.scope}
                    <span className="mt-1.5 block text-[11px] font-semibold uppercase tracking-wider text-petro-steel-blue">
                      {p.category}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Mobile / tablet cards */}
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:hidden">
        {list.map((p, i) => (
          <motion.li
            key={`${filter}-${p.no}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: Math.min((i % 6) * 0.05, 0.3) }}
            className="rounded-3xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="rounded-full bg-petro-light-grey px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-petro-steel">
                {p.category}
              </span>
              <span className="font-heading text-sm font-bold text-petro-steel-blue">{String(p.no).padStart(2, '0')}</span>
            </div>
            <p className="mt-3 font-heading text-base font-bold text-petro-navy">{p.scope}</p>
            <dl className="mt-3 space-y-1 text-sm text-petro-steel">
              <div><dt className="inline font-semibold text-petro-navy">Client: </dt><dd className="inline">{p.client}</dd></div>
              {p.mainClient && (
                <div><dt className="inline font-semibold text-petro-navy">Main client: </dt><dd className="inline">{p.mainClient}</dd></div>
              )}
              <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{p.location}</div>
            </dl>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
