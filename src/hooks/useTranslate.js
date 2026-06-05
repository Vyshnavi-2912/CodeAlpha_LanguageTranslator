import { useState, useCallback } from 'react';
import { translateText } from '../services/translationService';

export const useTranslate = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const translate = useCallback(async (text, source, target, aiOptimized) => {
        if (!text.trim()) return '';

        setLoading(true);
        setError(null);

        try {
            const result = await translateText(text, source, target, aiOptimized);
            return result;
        } catch (err) {
            setError(err.message);
            return '';
        } finally {
            setLoading(false);
        }
    }, []);

    return { translate, loading, error };
};
