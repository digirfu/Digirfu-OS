
import React from 'react';
import { ICONS, COLORS } from '../constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: any;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, user, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: ICONS.Dashboard },
    { id: 'documents', label: 'Documents', icon: ICONS.Documents },
    { id: 'history', label: 'History', icon: ICONS.History },
    { id: 'settings', label: 'Settings', icon: ICONS.Settings },
  ];

  return (
    <div className="w-64 border-r border-gray-200 h-screen flex flex-col bg-white shadow-2xl md:shadow-none">
      <div className="p-8 pb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-black flex items-center justify-center shadow-lg">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter leading-none">DIGIRFU</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold mt-1">OPERATING SYSTEM</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 text-[13px] font-bold transition-all rounded-md group ${
                isActive 
                ? 'bg-black text-white' 
                : 'text-gray-500 hover:bg-gray-100 hover:text-black'
              }`}
            >
              <div className={`${isActive ? 'text-white' : 'group-hover:text-black transition-colors'}`}>
                <item.icon />
              </div>
              <span className="uppercase tracking-wide">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-1 h-3 bg-white rounded-full"></div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-md bg-white border border-gray-200 flex items-center justify-center shadow-sm">
            <span className="text-sm font-bold">{user?.name?.[0] || 'A'}</span>
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate text-black leading-none">{user?.name || 'Administrator'}</p>
            <p className="text-[9px] text-gray-400 truncate uppercase tracking-tighter font-bold mt-1.5">Internal Auth</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="w-full py-2.5 rounded-md border-2 border-black text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all active:scale-95 btn-shadow"
        >
          End Session
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
