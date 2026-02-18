
import React from 'react';
import { ICONS, COLORS } from '../constants';

interface HeaderProps {
  isSyncing: boolean;
  onRefresh: () => void;
  onToggleMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ isSyncing, onRefresh, onToggleMenu }) => {
  return (
    <header className="h-16 border-b border-gray-200 flex items-center justify-between px-4 md:px-8 bg-white/80 backdrop-blur-md sticky top-0 z-20">
      <div className="flex items-center gap-4 flex-1">
        <button 
          onClick={onToggleMenu}
          className="md:hidden p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <ICONS.Menu />
        </button>
        
        <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 border border-gray-100 rounded-md bg-gray-50/50 w-full max-w-md group focus-within:border-black transition-all">
          <div className="text-gray-400 group-focus-within:text-black">
            <ICONS.Search />
          </div>
          <input 
            type="text" 
            placeholder="Search enterprise ledger..." 
            className="bg-transparent border-none outline-none text-xs w-full placeholder:text-gray-400 font-bold uppercase tracking-tight"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6 ml-4">
        <div className="hidden xs:flex items-center gap-2 px-3 py-1.5 bg-black rounded-md text-white border border-black">
          <span className={`w-1.5 h-1.5 rounded-full ${isSyncing ? 'animate-pulse' : ''} bg-white`}></span>
          <span className="text-[9px] font-bold uppercase tracking-widest">
            {isSyncing ? 'Syncing' : 'Encrypted'}
          </span>
        </div>
        
        <button 
          onClick={onRefresh}
          className="p-2 hover:bg-gray-100 rounded-md transition-all active:scale-90 text-gray-500 hover:text-black border border-gray-100"
          title="Manual Force Sync"
        >
          <ICONS.Sync />
        </button>

        <div className="hidden md:block h-6 w-px bg-gray-200"></div>

        <div className="text-[10px] font-bold uppercase tracking-tighter text-gray-400 border border-gray-200 px-3 py-1.5 rounded-md bg-white">
          {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default Header;
