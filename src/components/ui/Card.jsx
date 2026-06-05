import React from 'react';
import { cn } from '../../utils/cn';

const Card = ({ children, className, hover = true }) => {
    return (
        <div className={cn(
            'glass rounded-3xl p-6 transition-all duration-300',
            hover && 'hover:shadow-2xl hover:border-white/40 dark:hover:border-slate-700/50',
            className
        )}>
            {children}
        </div>
    );
};

export default Card;
