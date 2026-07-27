import React, { useEffect, useState } from 'react';
import { FiSearch, FiChevronDown } from 'react-icons/fi';
import api from '../../lib/axios';

/**
 * Search + select control for choosing which link's analytics to view.
 * Includes basic sort (most clicks / most recent / alphabetical).
 */
const LinkSelector = ({ onSelect, selectedId }) => {
  const [links, setLinks] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('recent');
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLinks = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get('/links/lightweight');
        setLinks(data.data.links);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLinks();
  }, []);

  const filtered = links
    .filter(
      (l) =>
        l.title?.toLowerCase().includes(search.toLowerCase()) ||
        l.shortCode.toLowerCase().includes(search.toLowerCase()) ||
        l.originalUrl.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === 'clicks') return b.clicksCount - a.clicksCount;
      if (sort === 'alpha') return (a.title || a.shortCode).localeCompare(b.title || b.shortCode);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  const selected = links.find((l) => l.id === selectedId);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-sm"
      >
        <span className="truncate">
          {selected ? selected.title || selected.shortCode : isLoading ? 'Loading links...' : 'Select a link'}
        </span>
        <FiChevronDown className={`transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-20 mt-2 w-full rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
          <div className="p-2 border-b border-slate-100 dark:border-slate-800 flex gap-2">
            <div className="relative flex-1">
              <FiSearch className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" size={13} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search links..."
                className="w-full pl-7 pr-2 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent outline-none"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-1.5"
            >
              <option value="recent">Recent</option>
              <option value="clicks">Most Clicks</option>
              <option value="alpha">A-Z</option>
            </select>
          </div>
          <div className="max-h-56 overflow-y-auto">
            {filtered.length === 0 && <p className="text-xs text-slate-400 text-center py-6">No links found</p>}
            {filtered.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onSelect(link.id);
                  setIsOpen(false);
                }}
                className="w-full text-left px-3.5 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-2"
              >
                <span className="truncate">{link.title || link.shortCode}</span>
                <span className="text-xs text-slate-400 flex-shrink-0">{link.clicksCount} clicks</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LinkSelector;