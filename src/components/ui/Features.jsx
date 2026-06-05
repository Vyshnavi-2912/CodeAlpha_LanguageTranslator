import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, ShieldCheck, Sparkles } from 'lucide-react';

const features = [
    {
        title: 'Neural Processors',
        desc: 'Advanced deep learning models that understand linguistic nuances and regional context.',
        icon: Cpu,
        color: 'text-blue-500',
        bg: 'bg-blue-500/10'
    },
    {
        title: 'Instant Sync',
        desc: 'Seamlessly broadcast your saved transmissions across all your authenticated devices.',
        icon: Zap,
        color: 'text-amber-500',
        bg: 'bg-amber-500/10'
    },
    {
        title: 'Military Grade Security',
        desc: 'Enterprise-standard encryption ensures your data remains private and confidential.',
        icon: ShieldCheck,
        color: 'text-emerald-500',
        bg: 'bg-emerald-500/10'
    }
];

const Features = () => {
    return (
        <section className="py-24 bg-white dark:bg-[#080808]">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 font-bold text-xs uppercase tracking-widest mb-6"
                    >
                        <Sparkles size={14} className="text-primary-500" />
                        <span>Innovation First</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black tracking-tight dark:text-white mb-6"
                    >
                        The Future of Global <br /> Communication<span className="text-primary-600">.</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-500 dark:text-slate-400 font-medium"
                    >
                        We’ve combined cutting-edge artificial intelligence with an intuitive interface to deliver the world’s most powerful translation engine.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group p-8 rounded-[3rem] bg-[#fafafa] dark:bg-[#0a0a0a] border border-slate-100 dark:border-slate-900 hover:border-primary-500/20 hover:shadow-2xl hover:shadow-primary-500/5 transition-all duration-500"
                        >
                            <div className={`w-16 h-16 ${f.bg} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                                <f.icon className={`${f.color}`} size={32} />
                            </div>
                            <h3 className="text-2xl font-black tracking-tight dark:text-white mb-4">{f.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                {f.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
