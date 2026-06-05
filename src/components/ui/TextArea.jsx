import React from 'react';
import { cn } from '../../utils/cn';

const TextArea = ({ value, onChange, placeholder, readOnly = false, className }) => {
    const charCount = value.length;
    const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

    return (
        <div className={cn("flex flex-col h-full", className)}>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                readOnly={readOnly}
                className={cn(
                    "flex-1 bg-transparent border-none focus:ring-0 resize-none p-0 text-xl font-medium placeholder:text-slate-300 dark:placeholder:text-slate-700 dark:text-white leading-relaxed w-full",
                    readOnly && "opacity-80"
                )}
            />
            <div className="flex justify-between items-center mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/50">
                <div className="flex gap-4">
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Words</span>
                        <span className="text-sm font-bold dark:text-slate-200">{wordCount}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Characters</span>
                        <span className="text-sm font-bold dark:text-slate-200">{charCount} / 5000</span>
                    </div>
                </div>
                {!readOnly && charCount > 0 && (
                    <div className="flex items-center gap-2 px-3 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg text-[10px] font-black uppercase tracking-widest animate-fade-in">
                        Auto-Saving
                    </div>
                )}
            </div>
        </div>
    );
};

export default TextArea;
