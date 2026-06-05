import React from 'react';
import { Languages, Menu, Moon, Sun, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = ({ isDarkMode, toggleDarkMode, onOpenHistory, historyCount }) => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="sticky top-0 z-50 glass dark:glass-dark"
        >
            <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                <div className="flex items-center gap-2 group cursor-pointer">
                    <div className="p-2 transition-transform group-hover:scale-110">
                        <Languages className="text-slate-900 dark:text-white" size={24} />
                    </div>
                    <span className="text-xl font-black tracking-tighter dark:text-white">
                        GT<span className="text-primary-500">.</span>
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-10">
                    <a href="#" className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors dark:text-slate-400 dark:hover:text-white border-b-2 border-transparent hover:border-primary-500 pb-1">Product</a>
                    <a href="#" className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors dark:text-slate-400 dark:hover:text-white border-b-2 border-transparent hover:border-primary-500 pb-1">Features</a>
                    <a href="#" className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors dark:text-slate-400 dark:hover:text-white border-b-2 border-transparent hover:border-primary-500 pb-1">Pricing</a>
                    <a href="#" className="text-sm font-semibold text-slate-500 hover:text-slate-900 transition-colors dark:text-slate-400 dark:hover:text-white border-b-2 border-transparent hover:border-primary-500 pb-1">API</a>
                </div>

                <div className="flex items-center gap-5">
                    <button
                        onClick={() => onOpenHistory()}
                        className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                    >
                        <Star size={20} className="text-slate-500 dark:text-slate-400" />
                        {historyCount > 0 && (
                            <span className="absolute top-0 right-0 w-4 h-4 bg-primary-500 text-[10px] text-white flex items-center justify-center rounded-full ring-2 ring-white dark:ring-[#0a0a0a]">
                                {historyCount}
                            </span>
                        )}
                    </button>

                    <button
                        onClick={toggleDarkMode}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                    >
                        {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-slate-500" />}
                    </button>

                    <button className="md:hidden p-2 text-slate-500">
                        <Menu size={24} />
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
