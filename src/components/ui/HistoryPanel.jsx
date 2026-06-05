import React from 'react';
import { History, X, Copy, RotateCcw, Trash2, Search, Star, ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from './Button';

const HistoryPanel = ({ isOpen, onClose, items, onSelect, onDelete, onClear, onToggleFavorite, searchQuery, onSearchChange }) => {
    return (
        <div className={cn(
            'fixed inset-y-0 right-0 w-full sm:w-[450px] glass z-[100] transform transition-transform duration-500 ease-out p-8 shadow-[-40px_0_80px_rgba(0,0,0,0.1)] flex flex-col',
            isOpen ? 'translate-x-0' : 'translate-x-full'
        )}>
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-primary-600 rounded-xl shadow-lg shadow-primary-500/20">
                        <History size={24} className="text-white" />
                    </div>
                    <h2 className="text-2xl font-black tracking-tighter dark:text-white">Workspace History</h2>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors text-slate-400"
                >
                    <X size={24} />
                </button>
            </div>

            {/* Search Bar */}
            <div className="relative mb-6">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search transmissions..."
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-sm focus:ring-2 ring-primary-500/20 outline-none transition-all dark:text-white"
                />
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4 scrollbar-thin">
                {items.length === 0 ? (
                    <div className="text-center py-24 opacity-30">
                        <Search size={48} className="mx-auto mb-4" />
                        <p className="font-bold">No results found</p>
                    </div>
                ) : items.map((item) => (
                    <div
                        key={item.id}
                        className="group p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-primary-500/30 hover:shadow-xl hover:shadow-primary-500/5 transition-all text-left"
                    >
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                                <span className="text-primary-600">{item.sourceLang}</span>
                                <ArrowRight size={10} className="text-slate-300" />
                                <span className="text-indigo-600">{item.targetLang}</span>
                            </div>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                <button
                                    onClick={() => onToggleFavorite(item.id)}
                                    className={cn(
                                        "p-1.5 rounded-lg transition-all",
                                        item.isFavorite ? "text-amber-400 bg-amber-50 dark:bg-amber-900/20" : "text-slate-300 hover:text-amber-400"
                                    )}
                                >
                                    <Star size={14} fill={item.isFavorite ? "currentColor" : "none"} />
                                </button>
                                <button
                                    onClick={() => onDelete(item.id)}
                                    className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>

                        <p className="text-sm dark:text-slate-200 font-bold mb-1 opacity-80 line-clamp-1">{item.text}</p>
                        <p className="text-sm text-slate-900 dark:text-white font-black line-clamp-2 leading-snug">{item.translatedText}</p>

                        <div className="mt-4 flex gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 px-4 text-[10px] uppercase font-black tracking-widest rounded-full bg-slate-50 dark:bg-slate-800"
                                onClick={() => onSelect(item)}
                            >
                                Restore
                            </Button>
                        </div>
                    </div>
                ))}
            </div>

            {items.length > 0 && (
                <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                    <Button
                        variant="danger"
                        className="w-full rounded-2xl h-12 font-black uppercase tracking-widest text-xs"
                        onClick={onClear}
                    >
                        Purge History
                    </Button>
                </div>
            )}
        </div>
    );
};

export default HistoryPanel;
