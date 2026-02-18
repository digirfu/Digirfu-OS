
import React, { useState } from 'react';
import { DocumentRecord, DocType } from '../types';
import { ICONS, COLORS } from '../constants';

interface HistoryProps {
  documents: DocumentRecord[];
  onUpdateStatus: (id: string, status: DocumentRecord['status']) => void;
}

const PreviewModal: React.FC<{ doc: DocumentRecord, onClose: () => void }> = ({ doc, onClose }) => {
  const logoUrl = localStorage.getItem('digirfu_logo');
  const signatureUrl = localStorage.getItem('digirfu_signature');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-0 cursor-pointer" onClick={onClose}></div>
      <div className="relative w-full max-w-5xl h-full bg-white rounded-md shadow-2xl overflow-hidden flex flex-col scale-in-center animate-in zoom-in-95 duration-300">
        <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-4">
             <span className="text-[10px] font-bold uppercase tracking-[0.2em] bg-black text-white px-3 py-1 rounded-sm">Record Preview</span>
             <span className="text-xs font-mono font-bold text-gray-400">{doc.id}</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-black">
            <ICONS.Close />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto grid-pattern p-8 md:p-12">
          <div className="a4-preview bg-white shadow-2xl relative flex flex-col mx-auto mb-12">
            {/* Header */}
            <div className="flex justify-between items-start border-b-4 border-black pb-8 mb-10">
              <div className="space-y-4">
                {logoUrl ? <img src={logoUrl} className="max-h-16 object-contain" /> : <h1 className="text-3xl font-bold tracking-tighter">DIGIRFU</h1>}
                <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-gray-400 leading-relaxed">
                  <p>123 Digital Core Avenue</p>
                  <p>os@digirfu.com | +254 700 000 000</p>
                </div>
              </div>
              <div className="text-right">
                <h2 className="text-3xl font-bold uppercase tracking-[0.1em] text-black leading-none">{doc.type}</h2>
                <p className="text-[10px] font-mono mt-2 font-bold text-gray-400">#{doc.id}</p>
                <p className="text-[9px] font-bold uppercase tracking-widest mt-1">DATED: {doc.date}</p>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 space-y-10">
              <div className="grid grid-cols-2 gap-10">
                <div className="space-y-4">
                  <p className="text-[10px] font-bold uppercase text-gray-300 tracking-widest">Target Entity</p>
                  <p className="font-bold text-lg uppercase tracking-tight">{doc.client}</p>
                </div>
                <div className="space-y-4 text-right">
                  <p className="text-[10px] font-bold uppercase text-gray-300 tracking-widest">Document Status</p>
                  <div className={`p-3 inline-block rounded-sm ${doc.status === 'Paid' ? 'bg-black text-white' : 'border border-black'}`}>
                    <p className="text-[8px] font-bold uppercase tracking-widest opacity-50">State</p>
                    <p className="text-sm font-bold">{doc.status.toUpperCase()}</p>
                  </div>
                </div>
              </div>

              <table className="w-full text-left">
                <thead className="border-b-2 border-black">
                  <tr className="text-[10px] font-bold uppercase tracking-widest">
                    <th className="py-4">Allocation</th>
                    <th className="py-4 text-center">Unit</th>
                    <th className="py-4 text-right">Rate</th>
                    <th className="py-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {doc.items.map((item, i) => (
                    <tr key={i} className="text-[11px]">
                      <td className="py-6 font-bold uppercase">{item.description}</td>
                      <td className="py-6 text-center font-bold text-gray-400">{item.quantity}</td>
                      <td className="py-6 text-right text-gray-400">${item.price.toLocaleString()}</td>
                      <td className="py-6 text-right font-bold">${(item.quantity * item.price).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-end pt-10 border-t-2 border-black">
                <div className="w-1/3">
                  <div className="flex justify-between font-bold text-xl px-1">
                    <span className="uppercase text-[10px] self-center tracking-[0.4em]">Valuation</span>
                    <span className="tracking-tighter">${doc.amount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {doc.notes && (
                <div className="mt-auto border-l-2 border-black pl-8 py-4">
                  <p className="text-[10px] font-bold uppercase text-gray-400 mb-2 tracking-[0.3em]">Protocol Notes</p>
                  <p className="text-[11px] whitespace-pre-line leading-relaxed text-gray-600 italic">
                    {doc.notes}
                  </p>
                </div>
              )}
            </div>

            {/* Footer / Signature */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between items-end">
               <div className="text-[8px] font-bold text-gray-300 uppercase tracking-[0.2em] leading-relaxed">
                  <p>CERTIFIED DIGIRFU OS SYSTEM OUTPUT</p>
                  <p>DIGIRFU GROUP | GLOBAL OPS CENTER</p>
                  <p>© 2024 ALL RIGHTS RESERVED</p>
               </div>
               <div className="w-48 text-center">
                  <div className="h-16 flex items-center justify-center mb-2">
                     {signatureUrl && <img src={signatureUrl} className="max-h-full grayscale contrast-125" />}
                  </div>
                  <div className="border-t border-black pt-2">
                     <p className="text-[9px] font-bold uppercase tracking-widest">Authorized Validation</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const History: React.FC<HistoryProps> = ({ documents, onUpdateStatus }) => {
  const [filterType, setFilterType] = useState<DocType | 'All'>('All');
  const [search, setSearch] = useState('');
  const [previewDoc, setPreviewDoc] = useState<DocumentRecord | null>(null);

  const filtered = documents.filter(doc => {
    const matchesType = filterType === 'All' || doc.type === filterType;
    const matchesSearch = doc.client.toLowerCase().includes(search.toLowerCase()) || doc.id.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="p-4 md:p-10 space-y-10 animate-in fade-in duration-700 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">Ledger History</h2>
          <p className="text-gray-400 mt-2 uppercase text-[10px] font-bold tracking-[0.3em]">Historical Archive & Audit</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="border border-gray-200 rounded-md flex items-center px-4 bg-white shadow-sm focus-within:border-black transition-all flex-1 md:w-64">
            <div className="text-gray-400">
                <ICONS.Search />
            </div>
            <input 
              placeholder="Query identifier..."
              className="p-3 text-xs outline-none font-bold placeholder:text-gray-300 w-full uppercase tracking-widest"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select 
            className="border-2 border-black rounded-md p-3 px-5 text-[10px] bg-white font-bold uppercase tracking-[0.2em] outline-none cursor-pointer hover:bg-black hover:text-white transition-all shadow-sm"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
          >
            <option value="All">Scope: Global</option>
            <option value="Proposal">Scope: Proposals</option>
            <option value="Quotation">Scope: Quotations</option>
            <option value="Invoice">Scope: Invoices</option>
          </select>
        </div>
      </div>

      <div className="border border-gray-200 rounded-md overflow-x-auto bg-white shadow-xl no-scrollbar">
        <table className="w-full text-left min-w-[800px]">
          <thead className="bg-black text-white text-[9px] uppercase tracking-[0.3em]">
            <tr>
              <th className="px-8 py-5">Index</th>
              <th className="px-8 py-5">Class</th>
              <th className="px-8 py-5">Entity</th>
              <th className="px-8 py-5 text-right">Valuation</th>
              <th className="px-8 py-5">Timestamp</th>
              <th className="px-8 py-5">State</th>
              <th className="px-8 py-5 text-center">Protocol</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(doc => (
              <tr key={doc.id} className="hover:bg-gray-50 text-[11px] transition-colors group">
                <td className="px-8 py-6 font-mono text-[10px] font-bold text-gray-400 group-hover:text-black">{doc.id}</td>
                <td className="px-8 py-6">
                  <span className="text-[9px] font-bold border border-black px-2 py-1 uppercase tracking-tighter">
                    {doc.type}
                  </span>
                </td>
                <td className="px-8 py-6 font-bold text-black uppercase">{doc.client}</td>
                <td className="px-8 py-6 text-right font-bold tracking-tighter text-black text-sm">${doc.amount.toLocaleString()}</td>
                <td className="px-8 py-6 text-gray-400 font-bold text-[10px] uppercase">{new Date(doc.date).toLocaleDateString()}</td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-3">
                    <input 
                      type="checkbox" 
                      className="accent-black w-4 h-4 cursor-pointer rounded-sm"
                      checked={doc.status === 'Paid'}
                      onChange={(e) => onUpdateStatus(doc.id, e.target.checked ? 'Paid' : 'Pending')}
                    />
                    <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm ${doc.status === 'Paid' ? 'bg-black text-white' : 'text-gray-300'}`}>
                      {doc.status}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                    <button 
                      onClick={() => setPreviewDoc(doc)}
                      className="p-2 rounded-sm border border-black hover:bg-black hover:text-white transition-all shadow-sm active:scale-90"
                      title="Preview Protocol"
                    >
                      <ICONS.Eye />
                    </button>
                    <button className="p-2 rounded-sm border border-black hover:bg-black hover:text-white transition-all shadow-sm active:scale-90">
                      <ICONS.Download />
                    </button>
                    <button className="p-2 rounded-sm border border-black hover:bg-black hover:text-white transition-all shadow-sm active:scale-90">
                      <ICONS.Upload />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-8 py-32 text-center text-gray-300 uppercase text-[11px] font-bold tracking-[0.5em] bg-gray-50/20">
                  <div className="flex flex-col items-center gap-6">
                      <div className="w-12 h-0.5 bg-gray-200"></div>
                      Empty Set Detected
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {previewDoc && <PreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />}
    </div>
  );
};

export default History;
