import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'de', name: 'Deutsch' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'it', name: 'Italiano' },
  { code: 'lb', name: 'Lëtzebuergesch' }
];

export const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  return (
    <div className="relative group">
      <div className="flex items-center gap-2 px-3 py-2 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-colors backdrop-blur-md">
        <Globe className="w-4 h-4 text-indigo-400" />
        <span className="text-sm font-medium text-gray-300">
          {languages.find(l => l.code === i18n.language)?.name || 'Language'}
        </span>
      </div>
      
      <div className="absolute top-full right-0 mt-2 w-48 bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden">
        {languages.map((lng) => (
          <button
            key={lng.code}
            onClick={() => i18n.changeLanguage(lng.code)}
            className={`w-full text-left px-4 py-3 text-sm transition-colors ${
              i18n.language === lng.code 
                ? 'bg-indigo-500/20 text-indigo-300 font-medium' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {lng.name}
          </button>
        ))}
      </div>
    </div>
  );
};
