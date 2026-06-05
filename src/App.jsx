import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeftRight,
  ChevronRight,
  Trash2,
  Volume2,
  Copy,
  Star,
  Globe,
  Sparkles,
  ShieldCheck,
  Monitor,
  Fingerprint
} from 'lucide-react';
import { cn } from './utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

// Components
import Card from './components/ui/Card';
import Button from './components/ui/Button';
import TextArea from './components/ui/TextArea';
import LanguageSelector from './components/ui/LanguageSelector';
import { allLanguages } from './constants/languages';
import HistoryPanel from './components/ui/HistoryPanel';
import Toggle from './components/ui/Toggle';
import Navbar from './components/ui/Navbar';
import Hero from './components/ui/Hero';
import Features from './components/ui/Features';
import Footer from './components/ui/Footer';
import Skeleton from './components/ui/Skeleton';
import ToastContainer from './components/ui/ToastContainer';

// Hooks & Services
import { useTranslate } from './hooks/useTranslate';
import { useHistory } from './hooks/useHistory';
import useToasts from './hooks/useToasts';
import { speakText, copyToClipboard } from './services/translationService';

const languages = [{ code: 'auto', name: 'Auto Detect', native: 'Detect Language' }, ...allLanguages];

function App() {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('es');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAiOptimized, setIsAiOptimized] = useState(true);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [speakingSide, setSpeakingSide] = useState(null);

  const { translate, loading, error } = useTranslate();
  const {
    history,
    allHistory,
    searchQuery,
    setSearchQuery,
    addToHistory,
    toggleFavorite,
    clearHistory,
    deleteHistoryItem
  } = useHistory();
  const { toasts, addToast, removeToast } = useToasts();

  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleTranslate = useCallback(async () => {
    if (!sourceText.trim()) return;
    try {
      const result = await translate(sourceText, sourceLang, targetLang, isAiOptimized);
      setTranslatedText(result);

      addToHistory({
        text: sourceText,
        translatedText: result,
        sourceLang: languages.find(l => l.code === sourceLang)?.name || sourceLang,
        targetLang: languages.find(l => l.code === targetLang)?.name || targetLang,
        rawSource: sourceLang,
        rawTarget: targetLang
      });
      addToast('Translation complete');
    } catch (err) {
      addToast(err.message, 'error');
    }
  }, [sourceText, sourceLang, targetLang, isAiOptimized, translate, addToHistory, addToast]);

  const swapLanguages = () => {
    if (sourceLang === 'auto') {
      addToast('Cannot swap with auto-detect', 'error');
      return;
    }
    const prevSource = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(prevSource);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
    addToast('Languages swapped');
  };

  const handleCopy = async () => {
    const success = await copyToClipboard(translatedText);
    if (success) {
      addToast('Copied to clipboard');
    }
  };

  const handleSpeak = async (text, lang, side) => {
    if (!text) return;
    setSpeakingSide(side);
    try {
      await speakText(text, lang);
    } catch (err) {
      console.error('Speech error:', err);
      addToast('Speech synthesis unavailable', 'error');
    } finally {
      setSpeakingSide(null);
    }
  };

  const restoreHistory = (item) => {
    setSourceText(item.text);
    setTranslatedText(item.translatedText);
    setSourceLang(item.rawSource || 'en');
    setTargetLang(item.rawTarget || 'es');
    setIsHistoryOpen(false);
    addToast('Session restored');
  };

  return (
    <div className="min-h-screen transition-colors duration-500 bg-[#fafafa] dark:bg-[#050505] selection:bg-primary-500/20 font-sans">

      <Navbar
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={allHistory.filter(i => i.isFavorite).length}
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <HistoryPanel
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        items={history}
        onSelect={restoreHistory}
        onDelete={deleteHistoryItem}
        onClear={clearHistory}
        onToggleFavorite={toggleFavorite}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <Hero />

      <Features />

      {/* Main Workspace Section */}
      <section id="workspace" className="py-24 bg-slate-50/30 dark:bg-[#060606]">
        <div className="container mx-auto px-6 max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 flex flex-col sm:flex-row items-center justify-between gap-6 p-2 bg-white dark:bg-slate-900/50 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-sm backdrop-blur-sm"
          >
            <div className="flex items-center gap-2 pl-4">
              <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">AI Translator Workspace</span>
            </div>

            <div className="flex items-center gap-3 pr-2">
              <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center gap-6">
                <Toggle
                  enabled={isAiOptimized}
                  onChange={setIsAiOptimized}
                  label="Neural AI"
                  icon={Sparkles}
                />
                <div className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <ShieldCheck size={14} className="text-primary-500" />
                  <span>Secure Node</span>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-[1fr_80px_1fr] gap-8 items-start">

            {/* Source Panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="min-h-[500px] p-8 flex flex-col bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:shadow-primary-500/5 transition-all">
                <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-100 dark:border-slate-800">
                  <LanguageSelector
                    selected={sourceLang}
                    onChange={setSourceLang}
                    showAuto={true}
                    className="bg-slate-50 dark:bg-slate-800 border-none px-4 rounded-2xl h-12"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => { setSourceText(''); setTranslatedText(''); }}
                    className="rounded-full w-10 h-10 p-0 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10"
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>

                <TextArea
                  value={sourceText}
                  onChange={setSourceText}
                  placeholder="Paste or type text to translate..."
                  className="flex-1 bg-transparent text-lg font-medium outline-none text-slate-700 dark:text-slate-200"
                />

                <div className="mt-8 flex justify-between items-center">
                  <Button
                    variant="secondary"
                    className={cn(
                      "rounded-full w-14 h-14 p-0 shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50",
                      speakingSide === 'source' && "ring-4 ring-primary-500/20 text-primary-500 animate-pulse"
                    )}
                    onClick={() => handleSpeak(sourceText, sourceLang === 'auto' ? 'en' : sourceLang, 'source')}
                    disabled={!sourceText}
                  >
                    <Volume2 size={24} />
                  </Button>

                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                      <Monitor size={18} className="text-slate-400" />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Controls */}
            <div className="flex lg:flex-col items-center justify-center gap-8 py-4 lg:pt-32">
              <Button
                variant="secondary"
                className="rounded-2xl shadow-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 h-14 w-14 p-0 group hover:scale-110 active:scale-95 transition-all"
                onClick={swapLanguages}
              >
                <ArrowLeftRight className="rotate-90 lg:rotate-0 transition-transform group-hover:rotate-180" size={24} />
              </Button>

              <div className="hidden lg:block w-px h-32 bg-slate-200 dark:bg-slate-800" />

              <Button
                variant="primary"
                className="h-20 w-20 rounded-full shadow-2xl shadow-primary-500/30 hover:scale-105 active:scale-95 transition-all p-0 flex items-center justify-center bg-slate-900 hover:bg-slate-800 border-none group"
                onClick={handleTranslate}
                loading={loading}
              >
                {!loading && <ChevronRight size={32} className="text-white group-hover:translate-x-1 transition-transform" />}
              </Button>
            </div>

            {/* Target Panel */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className={cn(
                "min-h-[500px] p-8 flex flex-col relative transition-all duration-500 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 rounded-[2.5rem] shadow-sm",
                loading && "opacity-50 blur-[2px]"
              )}>
                <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-100 dark:border-slate-800">
                  <LanguageSelector
                    selected={targetLang}
                    onChange={setTargetLang}
                    className="bg-slate-50 dark:bg-slate-800 border-none px-4 rounded-2xl h-12"
                  />
                  <div className="p-3 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-xl">
                    <Globe size={18} />
                  </div>
                </div>

                <div className="flex-1">
                  {loading ? (
                    <div className="space-y-4">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-6 w-1/2" />
                      <Skeleton className="h-6 w-2/3" />
                    </div>
                  ) : (
                    <TextArea
                      value={translatedText}
                      readOnly
                      placeholder="Neural processing output..."
                      className="bg-transparent text-lg font-medium outline-none text-slate-700 dark:text-slate-200"
                    />
                  )}
                </div>

                <div className="mt-8 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50 p-4 rounded-3xl">
                  <div className="flex items-center gap-3">
                    <Button
                      variant="secondary"
                      className={cn(
                        "rounded-full w-14 h-14 p-0 shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300",
                        speakingSide === 'target' && "ring-4 ring-primary-500/20 text-primary-500 animate-pulse"
                      )}
                      onClick={() => handleSpeak(translatedText, targetLang, 'target')}
                      disabled={!translatedText}
                    >
                      <Volume2 size={24} />
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={handleCopy}
                      disabled={!translatedText}
                      className="rounded-2xl h-14 w-14 p-0 shadow-sm border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 text-slate-400 hover:text-primary-500"
                    >
                      <Copy size={20} />
                    </Button>
                  </div>

                  {translatedText && (
                    <button
                      onClick={() => {
                        toggleFavorite(allHistory.find(i => i.translatedText === translatedText)?.id);
                        addToast('Transmision saved');
                      }}
                      className="p-4 bg-slate-900 dark:bg-primary-600 rounded-2xl text-white shadow-xl hover:scale-110 transition-all active:scale-95"
                    >
                      <Star size={18} />
                    </button>
                  )}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
