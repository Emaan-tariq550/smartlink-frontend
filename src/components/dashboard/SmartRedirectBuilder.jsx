import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const CONDITIONS = [
  { value: 'device', label: 'Device', options: ['Mobile', 'Desktop', 'Tablet'] },
  { value: 'os', label: 'Operating System', options: ['iOS', 'Android', 'Windows', 'Mac OS'] },
  { value: 'country', label: 'Country Code', options: [] },
];

/**
 * Rule builder for Smart Redirects. Manages local state; parent form
 * collects `enabled` + `rules` on submit via the passed setters.
 */
const SmartRedirectBuilder = ({ enabled, onToggle, rules, onChangeRules }) => {
  const addRule = () => {
    onChangeRules([...rules, { condition: 'device', value: 'Mobile', targetUrl: '' }]);
  };

  const updateRule = (index, field, value) => {
    const updated = rules.map((r, i) => (i === index ? { ...r, [field]: value } : r));
    onChangeRules(updated);
  };

  const removeRule = (index) => {
    onChangeRules(rules.filter((_, i) => i !== index));
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4">
      <label className="flex items-center justify-between cursor-pointer mb-3">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Enable Smart Redirects</span>
        <div
          onClick={() => onToggle(!enabled)}
          className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-700'}`}
        >
          <motion.div
            className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow"
            animate={{ x: enabled ? 20 : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
        </div>
      </label>

      <AnimatePresence>
        {enabled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden space-y-3"
          >
            {rules.map((rule, i) => {
              const conditionDef = CONDITIONS.find((c) => c.value === rule.condition);
              return (
                <div key={i} className="flex flex-col sm:flex-row gap-2 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <select
                    value={rule.condition}
                    onChange={(e) => updateRule(i, 'condition', e.target.value)}
                    className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-2"
                  >
                    {CONDITIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>

                  {conditionDef?.options.length > 0 ? (
                    <select
                      value={rule.value}
                      onChange={(e) => updateRule(i, 'value', e.target.value)}
                      className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-2"
                    >
                      {conditionDef.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      value={rule.value}
                      onChange={(e) => updateRule(i, 'value', e.target.value)}
                      placeholder="e.g. PK, US"
                      className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-2 w-20"
                    />
                  )}

                  <input
                    value={rule.targetUrl}
                    onChange={(e) => updateRule(i, 'targetUrl', e.target.value)}
                    placeholder="https://target-url.com"
                    className="flex-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-2"
                  />

                  <button
                    onClick={() => removeRule(i)}
                    className="text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg p-2 self-start sm:self-center"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              );
            })}

            <button
              onClick={addRule}
              className="flex items-center gap-1.5 text-xs font-medium text-primary-600 dark:text-primary-400"
            >
              <FiPlus size={13} /> Add Rule
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SmartRedirectBuilder;