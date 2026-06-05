import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import Button from './Button';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-32 overflow-hidden bg-[#fafafa] dark:bg-[#050505]">
            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-bold text-xs uppercase tracking-widest mb-10 shadow-sm"
                >
                    <Sparkles size={14} className="text-primary-500" />
                    <span>Next Generation Translation v2.0</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-6xl md:text-8xl font-black text-slate-900 dark:text-white tracking-tight mb-8 leading-[1.05]"
                >
                    Break Language <br />
                    Barriers with AI<span className="text-primary-600">.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="max-w-2xl mx-auto text-xl md:text-2xl text-slate-500 dark:text-slate-400 font-medium mb-16 leading-relaxed"
                >
                    Professional-grade neural translation with context awareness, real-time speech, and secure cloud storage.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Button
                        variant="primary"
                        className="rounded-full h-16 px-12 text-lg font-black bg-slate-900 text-white hover:bg-slate-800 transition-all shadow-2xl shadow-slate-900/20 active:scale-95"
                    >
                        Start Free Trial
                        <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                    <Button
                        variant="ghost"
                        className="rounded-full h-16 px-10 text-lg font-bold hover:bg-slate-100 dark:hover:bg-slate-900 transition-all border border-slate-200 dark:border-slate-800"
                    >
                        View API Docs
                    </Button>
                </motion.div>
            </div>

            {/* Subtle Hero Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] pointer-events-none -z-10 opacity-30">
                <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_center,_var(--color-primary-500)_0%,transparent_70%)] blur-[120px]" />
            </div>
        </section>
    );
};

export default Hero;
