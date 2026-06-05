import React from 'react';
import { cn } from '../../utils/cn';

const Toggle = ({ enabled, onChange, label, icon: Icon }) => {
    return (
        <div className="flex items-center gap-3">
            {Icon && <Icon size={18} className={enabled ? 'text-primary-500' : 'text-slate-400'} />}
            {label && <span className="text-sm font-semibold dark:text-slate-300">{label}</span>}
            <button
                onClick={() => onChange(!enabled)}
                className={cn(
                    'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none',
                    enabled ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-700'
                )}
            >
                <span
                    className={cn(
                        'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                        enabled ? 'translate-x-6' : 'translate-x-1'
                    )}
                />
            </button>
        </div>
    );
};

export default Toggle;
