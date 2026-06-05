import React, { useState, useMemo } from 'react';
import { ChevronDown, Globe, Search, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { allLanguages, languageGroups } from '../../constants/languages';

const LanguageSelector = ({ selected, onChange, label, className, showAuto = false }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const displayLanguages = useMemo(() => {
        let list = [...allLanguages];
        if (showAuto) {
            list = [{ code: 'auto', name: 'Auto Detect', native: 'Detect Language' }, ...list];
        }

        if (!searchQuery.trim()) return list;

        const query = searchQuery.toLowerCase();
        return list.filter(l =>
            l.name.toLowerCase().includes(query) ||
            l.native.toLowerCase().includes(query) ||
            l.code.toLowerCase().includes(query)
        );
    }, [searchQuery, showAuto]);

    const selectedLang = allLanguages.find(l => l.code === selected) ||
        (selected === 'auto' ? { code: 'auto', name: 'Auto Detect', native: 'Auto Detect' } : { code: 'en', name: 'English', native: 'English' });

    return (
        <div className={cn('relative w-full', className)}>
            {label && (
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block ml-1">
                    {label}
                </label>
            )}

            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-between w-full px-5 py-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary-500/50 rounded-2xl transition-all shadow-sm"
            >
                <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                        <Globe size={16} className="text-primary-500" />
                    </div>
                    <div className="flex flex-col items-start">
                        <span className="text-xs font-black uppercase tracking-tighter dark:text-white leading-tight">
                            {selectedLang.name}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold">
                            {selectedLang.native}
                        </span>
                    </div>
                </div>
                <ChevronDown
                    size={18}
                    className={cn('transition-transform duration-300 text-slate-400', isOpen && 'rotate-180')}
                />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-3 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl z-[100] animate-in fade-in slide-in-from-top-2 duration-300 overflow-hidden">
                    {/* Search Bar */}
                    <div className="relative mb-3">
                        <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search languages..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            autoFocus
                            className="w-full pl-10 pr-10 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm font-medium outline-none ring-2 ring-transparent focus:ring-primary-500/20 transition-all dark:text-white"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-slate-400"
                            >
                                <X size={14} />
                            </button>
                        )}
                    </div>

                    <div className="max-h-[320px] overflow-y-auto custom-scrollbar pr-1">
                        {displayLanguages.length === 0 ? (
                            <div className="py-10 text-center text-slate-400 text-sm font-medium">
                                No languages found for "{searchQuery}"
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-1">
                                {displayLanguages.map((lang) => (
                                    <button
                                        key={lang.code}
                                        onClick={() => {
                                            onChange(lang.code);
                                            setIsOpen(false);
                                            setSearchQuery('');
                                        }}
                                        className={cn(
                                            'group flex items-center justify-between px-4 py-3 rounded-xl transition-all',
                                            selected === lang.code
                                                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg'
                                                : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                                        )}
                                    >
                                        <div className="flex flex-col items-start">
                                            <span className="text-sm font-bold tracking-tight">
                                                {lang.name}
                                            </span>
                                            <span className={cn(
                                                "text-[10px] font-medium opacity-60",
                                                selected === lang.code ? "text-white dark:text-slate-900" : ""
                                            )}>
                                                {lang.native}
                                            </span>
                                        </div>
                                        <div className={cn(
                                            "px-2 py-0.5 rounded text-[10px] font-black uppercase transition-colors",
                                            selected === lang.code
                                                ? "bg-white/20 text-white"
                                                : "bg-slate-100 dark:bg-slate-700 text-slate-400 group-hover:bg-primary-500/10 group-hover:text-primary-500"
                                        )}>
                                            {lang.code}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Backdrop for closing */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-[90]"
                    onClick={() => { setIsOpen(false); setSearchQuery(''); }}
                />
            )}
        </div>
    );
};

export default LanguageSelector;
