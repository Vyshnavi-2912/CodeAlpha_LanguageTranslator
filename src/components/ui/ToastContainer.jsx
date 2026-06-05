import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { cn } from '../../utils/cn';

const ToastContainer = ({ toasts, onRemove }) => {
    return (
        <div className="fixed bottom-8 right-8 z-[1000] flex flex-col gap-3 pointer-events-none">
            <AnimatePresence>
                {toasts.map((toast) => (
                    <motion.div
                        key={toast.id}
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                        className={cn(
                            "pointer-events-auto flex items-center gap-3 px-6 py-4 rounded-2xl glass shadow-2xl min-w-[300px]",
                            toast.type === 'error' ? 'border-red-500/20' : 'border-primary-500/20'
                        )}
                    >
                        {toast.type === 'error' ? (
                            <AlertCircle className="text-red-500" size={20} />
                        ) : (
                            <CheckCircle2 className="text-primary-500" size={20} />
                        )}
                        <p className="text-sm font-semibold dark:text-white flex-1">{toast.message}</p>
                        <button
                            onClick={() => onRemove(toast.id)}
                            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                        >
                            <X size={14} className="text-slate-400" />
                        </button>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default ToastContainer;
