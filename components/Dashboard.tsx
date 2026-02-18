
import React from 'react';
import { DocumentRecord } from '../types';
import { COLORS } from '../constants';

interface DashboardProps {
  documents: DocumentRecord[];
}

const StatCard = ({ label, value, subtext }: { label: string, value: string | number, subtext?: string }) => (
  <div 
    className="border border-gray-200 p-6 rounded-md flex flex-col justify-between h-40 transition-all hover:border-black group relative bg-white shadow-sm"
  >
    <div className="space-y-1">
      <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-black transition-colors">{label}</span>
      <h3 className="text-4xl font-bold tracking-tighter leading-tight group-hover:translate-x-1 transition-transform">{value}</h3>
      {subtext && <p className="text-[9px] uppercase mt-2 text-gray-400 font-bold tracking-widest">{subtext}</p>}
    </div>
    <div className="mt-auto pt-4 border-t border-gray-50">
        <div className="h-0.5 w-full bg-gray-100">
            <div className="h-full bg-black group-hover:w-full transition-all duration-700 w-1/4"></div>
        </div>
    </div>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ documents }) => {
  const stats = {
    totalQuotations: documents.filter(d => d.type === 'Quotation').length,
    totalInvoices: documents.filter(d => d.type === 'Invoice').length,
    pendingInvoices: documents.filter(d => d.type === 'Invoice' && d.status !== 'Paid').length,
    totalRevenue: documents.filter(d => d.status === 'Paid').reduce((acc, curr) => acc + curr.amount, 0),
    avgDealSize: documents.length ? Math.round(documents.reduce((acc, curr) => acc + curr.amount, 0) / documents.length) : 0
  };

  const recentDocs = [...documents].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div className="p-4 md:p-10 space-y-10 animate-in fade-in duration-700 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase">Operations</h2>
          <p className="text-gray-400 mt-2 uppercase text-[10px] font-bold tracking-[0.3em]">Live Enterprise Feed</p>
        </div>
        <div className="hidden md:block h-px w-32 bg-black"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Gross Revenue" value={`$${stats.totalRevenue.toLocaleString()}`} subtext="Audit: Finalized" />
        <StatCard label="Outstanding" value={stats.pendingInvoices} subtext="Task: Follow-up" />
        <StatCard label="Pipeline Qty" value={stats.totalQuotations} subtext="Market: Active" />
        <StatCard label="Mean Val" value={`$${stats.avgDealSize.toLocaleString()}`} subtext="Unit: Composite" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center px-2">
            <h3 className="font-bold uppercase text-[11px] tracking-[0.2em] text-black">Ledger Stream</h3>
            <button className="text-[10px] font-bold uppercase underline decoration-2 underline-offset-4 hover:text-gray-400 transition-colors">Open Vault</button>
          </div>
          <div className="border border-gray-200 rounded-md overflow-x-auto bg-white shadow-sm no-scrollbar">
            <table className="w-full text-left text-sm min-w-[600px]">
              <thead className="bg-black text-white text-[9px] uppercase tracking-[0.2em]">
                <tr>
                  <th className="px-6 py-4">UID</th>
                  <th className="px-6 py-4">Counterparty</th>
                  <th className="px-6 py-4">Valuation</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Logged</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentDocs.map(doc => (
                  <tr key={doc.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-5 font-mono text-[10px] font-bold text-gray-400 group-hover:text-black">{doc.id}</td>
                    <td className="px-6 py-5 font-bold text-black uppercase tracking-tight">{doc.client}</td>
                    <td className="px-6 py-5 font-bold text-black">${doc.amount.toLocaleString()}</td>
                    <td className="px-6 py-5">
                      <span className={`text-[9px] font-bold uppercase px-2 py-1 rounded-sm border ${doc.status === 'Paid' ? 'bg-black text-white border-black' : 'bg-white text-black border-black'}`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-gray-400 font-bold text-[10px] uppercase">{new Date(doc.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold uppercase text-[11px] tracking-[0.2em] text-black px-2">Status Matrix</h3>
          <div className="border border-gray-200 rounded-md p-8 space-y-8 bg-white shadow-sm">
            {[
              { label: 'Settled Assets', count: documents.filter(d => d.status === 'Paid').length, color: 'bg-black' },
              { label: 'Market Pending', count: documents.filter(d => d.status === 'Pending').length, color: 'bg-gray-300' },
              { label: 'Draft Schemes', count: documents.filter(d => d.status === 'Draft').length, color: 'bg-gray-100 border border-gray-200' }
            ].map((item, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                  <span className="text-black">{item.label}</span>
                  <span className="text-gray-400">{item.count}</span>
                </div>
                <div className="h-2 bg-gray-50 w-full rounded-sm overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${item.color}`} 
                    style={{ width: `${(item.count / documents.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
