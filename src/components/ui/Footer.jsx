import React from 'react';
import { Languages, Globe, Star, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-[#050505] pt-24 pb-12 border-t border-slate-100 dark:border-slate-900">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="p-2 bg-slate-900 dark:bg-white rounded-lg">
                                <Languages className="text-white dark:text-slate-900" size={20} />
                            </div>
                            <span className="text-xl font-black tracking-tighter dark:text-white">GT.</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">
                            Breaking language barriers with advanced neural intelligence. The world's most trusted professional translation engine.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-black text-sm uppercase tracking-widest mb-6 dark:text-white">Platform</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors text-sm font-medium">Cloud Interface</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors text-sm font-medium">Desktop App</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors text-sm font-medium">Mobile Core</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black text-sm uppercase tracking-widest mb-6 dark:text-white">Resources</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors text-sm font-medium">Documentation</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors text-sm font-medium">API Support</a></li>
                            <li><a href="#" className="text-slate-500 hover:text-primary-600 transition-colors text-sm font-medium">Changelog</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black text-sm uppercase tracking-widest mb-6 dark:text-white">Connect</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-900 transition-all text-slate-400 hover:text-primary-500">
                                <Star size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-900 transition-all text-slate-400 hover:text-primary-500">
                                <Mail size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-slate-100 dark:border-slate-800 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-900 transition-all text-slate-400 hover:text-primary-500">
                                <Globe size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:row items-center justify-between gap-4">
                    <p className="text-slate-400 text-xs font-medium">
                        © 2026 GT Neural. All rights reserved. Built by Antigravity.
                    </p>
                    <div className="flex gap-8">
                        <a href="#" className="text-slate-400 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-colors">Privacy Policy</a>
                        <a href="#" className="text-slate-400 hover:text-slate-900 dark:hover:text-white text-xs font-medium transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
