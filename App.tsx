
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import DocumentCreator from './components/DocumentCreator';
import History from './components/History';
import { MOCK_DOCUMENTS, MOCK_CLIENTS, MOCK_LOGS } from './services/mockData';
import { DocumentRecord, AppState } from './types';
import { COLORS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [state, setState] = useState<AppState>({
    documents: MOCK_DOCUMENTS,
    clients: MOCK_CLIENTS,
    logs: MOCK_LOGS,
    isLoading: false,
    isAuthenticated: true,
    user: { name: 'Admin User', email: 'admin@digirfu.com' }
  });
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('digirfu_docs');
    if (saved) {
      setState(prev => ({ ...prev, documents: JSON.parse(saved) }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('digirfu_docs', JSON.stringify(state.documents));
  }, [state.documents]);

  const handleCreateDocument = (doc: DocumentRecord) => {
    setIsSyncing(true);
    setTimeout(() => {
      setState(prev => ({
        ...prev,
        documents: [doc, ...prev.documents]
      }));
      setIsSyncing(false);
      setActiveTab('history');
      setIsMobileMenuOpen(false);
    }, 800);
  };

  const handleUpdateStatus = (id: string, status: DocumentRecord['status']) => {
    setIsSyncing(true);
    setTimeout(() => {
      setState(prev => ({
        ...prev,
        documents: prev.documents.map(d => d.id === id ? { ...d, status } : d)
      }));
      setIsSyncing(false);
    }, 500);
  };

  const refreshData = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 1500);
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard documents={state.documents} />;
      case 'documents': return <DocumentCreator onSave={handleCreateDocument} clients={state.clients} />;
      case 'history': return <History documents={state.documents} onUpdateStatus={handleUpdateStatus} />;
      case 'settings': return (
        <div className="p-4 md:p-8 max-w-4xl animate-in fade-in duration-500">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-8 uppercase">System Control</h2>
          <div className="space-y-12">
            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Cloud Linkages</h3>
              <div className="border border-gray-200 rounded-md p-6 space-y-4 bg-white shadow-sm">
                <div className="flex justify-between items-center pb-4 border-b border-gray-50">
                  <div>
                    <p className="font-bold text-sm">Google Sheets Interface</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-tighter mt-1 font-bold">Status: Online</p>
                  </div>
                  <span className="bg-black text-white text-[9px] font-bold px-3 py-1 uppercase rounded-sm">Operational</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-sm">Drive Repository</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-tighter mt-1 font-bold">Path: /RECORDS</p>
                  </div>
                  <span className="bg-black text-white text-[9px] font-bold px-3 py-1 uppercase rounded-sm">Linked</span>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">Institutional Identity</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-md p-4 bg-white shadow-sm">
                  <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1 tracking-wider">Entity Name</label>
                  <input type="text" defaultValue="DIGIRFU" className="w-full font-bold outline-none text-sm" />
                </div>
                <div className="border border-gray-200 rounded-md p-4 bg-white shadow-sm">
                  <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1 tracking-wider">Fiscal Identifier</label>
                  <input type="text" defaultValue="KRA-992831-P" className="w-full font-bold outline-none text-sm" />
                </div>
              </div>
            </section>
          </div>
        </div>
      );
      default: return <Dashboard documents={state.documents} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* Sidebar Overlay for Mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Responsive Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 transform md:relative md:translate-x-0 transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setIsMobileMenuOpen(false);
          }} 
          user={state.user}
          onLogout={() => console.log('Logout')}
        />
      </div>
      
      <main className="flex-1 flex flex-col relative min-w-0">
        <Header 
          isSyncing={isSyncing} 
          onRefresh={refreshData} 
          onToggleMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
        
        <div className="flex-1 overflow-y-auto no-scrollbar grid-pattern">
          {renderContent()}
        </div>

        {/* Sync Indicator */}
        {isSyncing && (
          <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-black text-white px-5 py-3 border border-gray-800 rounded-md flex items-center gap-3 animate-in slide-in-from-bottom-4 shadow-xl z-50">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Synchronizing Records</span>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
