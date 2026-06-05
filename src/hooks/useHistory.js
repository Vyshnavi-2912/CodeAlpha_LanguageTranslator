import { useState, useEffect, useMemo } from 'react';

export const useHistory = () => {
    const [history, setHistory] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const saved = localStorage.getItem('translation-history-v2');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) setHistory(parsed);
            } catch (e) {
                console.error("Failed to parse history", e);
            }
        }
    }, []);

    const filteredHistory = useMemo(() => {
        if (!searchQuery.trim()) return history;
        return history.filter(item =>
            item.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.translatedText.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.sourceLang.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.targetLang.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [history, searchQuery]);

    const addToHistory = (item) => {
        const newItem = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            isFavorite: false,
            ...item
        };
        const updated = [newItem, ...history].slice(0, 100);
        setHistory(updated);
        localStorage.setItem('translation-history-v2', JSON.stringify(updated));
    };

    const toggleFavorite = (id) => {
        const updated = history.map(item =>
            item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
        );
        setHistory(updated);
        localStorage.setItem('translation-history-v2', JSON.stringify(updated));
    };

    const clearHistory = () => {
        setHistory([]);
        localStorage.removeItem('translation-history-v2');
    };

    const deleteHistoryItem = (id) => {
        const updated = history.filter(item => item.id !== id);
        setHistory(updated);
        localStorage.setItem('translation-history-v2', JSON.stringify(updated));
    };

    return {
        history: filteredHistory,
        allHistory: history,
        searchQuery,
        setSearchQuery,
        addToHistory,
        toggleFavorite,
        clearHistory,
        deleteHistoryItem
    };
};
