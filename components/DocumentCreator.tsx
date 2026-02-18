
import React, { useState, useEffect, useRef } from 'react';
import { DocType, DocumentRecord, LineItem, Client } from '../types';
import { generateId } from '../lib/idGenerator';
import { ICONS, COLORS } from '../constants';

interface DocumentCreatorProps {
  onSave: (doc: DocumentRecord) => void;
  clients: Client[];
}

const DocumentCreator: React.FC<DocumentCreatorProps> = ({ onSave, clients }) => {
  const [activeTab, setActiveTab] = useState<DocType>('Invoice');
  const [showPreviewOnMobile, setShowPreviewOnMobile] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(localStorage.getItem('digirfu_logo'));
  const [signatureUrl, setSignatureUrl] = useState<string | null>(localStorage.getItem('digirfu_signature'));
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const signatureInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    client: '',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    subject: '',
    intro: '',
    approach: '',
    timeline: '',
    items: [{ id: '1', description: '', quantity: 1, price: 0 }] as LineItem[],
    notes: '',
    paymentInstructions: 'Bank Transfer: DIGIRFU CORP\nAcc: 0098 7765 4432\nBank: International Business Bank',
  });

  const [previewId, setPreviewId] = useState('');

  useEffect(() => {
    const prefix = activeTab === 'Invoice' ? 'INV' : activeTab === 'Quotation' ? 'QUO' : activeTab === 'Proposal' ? 'PRO' : 'LTR';
    setPreviewId(generateId(prefix));
  }, [activeTab]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setLogoUrl(base64String);
        localStorage.setItem('digirfu_logo', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setSignatureUrl(base64String);
        localStorage.setItem('digirfu_signature', base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const addItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { id: Math.random().toString(), description: '', quantity: 1, price: 0 }]
    }));
  };

  const removeItem = (id: string) => {
    if (formData.items.length === 1) return;
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  const updateItem = (id: string, field: keyof LineItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const total = formData.items.reduce((acc, curr) => acc + (curr.quantity * curr.price), 0);

  const handleSave = () => {
    const newDoc: DocumentRecord = {
      id: previewId,
      type: activeTab,
      client: formData.client || 'Anonymous Client',
      amount: total,
      status: activeTab === 'Invoice' ? 'Pending' : 'Draft',
      date: formData.date,
      createdAt: new Date().toISOString(),
      items: formData.items,
      notes: formData.notes
    };
    onSave(newDoc);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full animate-in slide-in-from-right-4 duration-500 overflow-hidden relative">
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <button 
          onClick={() => setShowPreviewOnMobile(!showPreviewOnMobile)}
          className="bg-black text-white px-6 py-3 rounded-full font-bold uppercase text-[10px] tracking-[0.2em] shadow-2xl flex items-center gap-2 border border-white/10"
        >
          {showPreviewOnMobile ? 'Edit Details' : 'View Preview'}
        </button>
      </div>

      {/* Form Panel */}
      <div className={`w-full lg:w-[480px] border-r border-gray-200 flex flex-col bg-white z-10 ${showPreviewOnMobile ? 'hidden lg:flex' : 'flex'}`}>
        <div className="p-6 md:p-8 border-b border-gray-100 sticky top-0 bg-white z-20">
          <div className="flex bg-gray-100 rounded-md p-1 mb-8">
            {(['Proposal', 'Quotation', 'Invoice', 'Letterhead'] as DocType[]).map(type => (
              <button
                key={type}
                onClick={() => setActiveTab(type)}
                className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-md ${
                  activeTab === type ? 'bg-black text-white' : 'text-gray-400 hover:text-black'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase text-gray-400">Client</label>
                <select 
                  className="w-full border border-gray-200 rounded-md p-2 text-xs font-bold outline-none focus:border-black"
                  value={formData.client}
                  onChange={(e) => setFormData(p => ({...p, client: e.target.value}))}
                >
                  <option value="">Select Target</option>
                  {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase text-gray-400">Issue Date</label>
                <input 
                  type="date" 
                  value={formData.date}
                  onChange={(e) => setFormData(p => ({...p, date: e.target.value}))}
                  className="w-full border border-gray-200 rounded-md p-2 text-xs font-bold outline-none"
                />
              </div>
            </div>

            {activeTab === 'Invoice' && (
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase text-gray-400">Due Date</label>
                <input 
                  type="date" 
                  value={formData.dueDate}
                  onChange={(e) => setFormData(p => ({...p, dueDate: e.target.value}))}
                  className="w-full border border-gray-200 rounded-md p-2 text-xs font-bold outline-none"
                />
              </div>
            )}

            {activeTab === 'Quotation' && (
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase text-gray-400">Validity Period</label>
                <input 
                  type="date" 
                  value={formData.validUntil}
                  onChange={(e) => setFormData(p => ({...p, validUntil: e.target.value}))}
                  className="w-full border border-gray-200 rounded-md p-2 text-xs font-bold outline-none"
                />
              </div>
            )}

            {(activeTab === 'Proposal' || activeTab === 'Letterhead') && (
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase text-gray-400">Subject / Header</label>
                <input 
                  type="text" 
                  placeholder="Official Subject Line"
                  value={formData.subject}
                  onChange={(e) => setFormData(p => ({...p, subject: e.target.value}))}
                  className="w-full border border-gray-200 rounded-md p-2 text-xs font-bold outline-none"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 no-scrollbar">
          {activeTab === 'Proposal' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Executive Summary</label>
                <textarea 
                  className="w-full border border-gray-200 rounded-md p-3 text-xs min-h-[80px] outline-none"
                  placeholder="Summary of project goals and objectives..."
                  value={formData.intro}
                  onChange={(e) => setFormData(p => ({...p, intro: e.target.value}))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Solution Approach</label>
                <textarea 
                  className="w-full border border-gray-200 rounded-md p-3 text-xs min-h-[80px] outline-none"
                  placeholder="Description of strategic methodology..."
                  value={formData.approach}
                  onChange={(e) => setFormData(p => ({...p, approach: e.target.value}))}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Project Timeline</label>
                <textarea 
                  className="w-full border border-gray-200 rounded-md p-3 text-xs min-h-[60px] outline-none"
                  placeholder="Phases and milestones..."
                  value={formData.timeline}
                  onChange={(e) => setFormData(p => ({...p, timeline: e.target.value}))}
                />
              </div>
            </div>
          )}

          {activeTab !== 'Letterhead' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Pricing Structure</h4>
                <button onClick={addItem} className="text-[9px] font-bold uppercase underline">Add Line</button>
              </div>
              {formData.items.map((item) => (
                <div key={item.id} className="border border-gray-100 rounded-md p-4 space-y-2 relative group bg-gray-50/50">
                  <input 
                    placeholder="Item / Service"
                    className="w-full text-xs font-bold outline-none bg-transparent border-b border-gray-200"
                    value={item.description}
                    onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                  />
                  <div className="flex gap-4">
                    <div className="w-1/2">
                      <label className="text-[8px] uppercase text-gray-400 font-bold block">Qty</label>
                      <input type="number" className="w-full text-xs font-bold bg-transparent outline-none" value={item.quantity} onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))} />
                    </div>
                    <div className="w-1/2">
                      <label className="text-[8px] uppercase text-gray-400 font-bold block">Rate</label>
                      <input type="number" className="w-full text-xs font-bold bg-transparent outline-none" value={item.price} onChange={(e) => updateItem(item.id, 'price', Number(e.target.value))} />
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="absolute right-2 top-2 text-gray-300 hover:text-black opacity-0 group-hover:opacity-100">
                    <ICONS.Trash />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Letterhead' && (
             <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase text-gray-400">Correspondence Content</label>
                <textarea 
                  className="w-full border border-gray-200 rounded-md p-3 text-xs min-h-[300px] outline-none"
                  placeholder="Formal letter content..."
                  value={formData.notes}
                  onChange={(e) => setFormData(p => ({...p, notes: e.target.value}))}
                />
             </div>
          )}

          {activeTab !== 'Letterhead' && (
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase text-gray-400">Closing Statement / Terms</label>
              <textarea 
                className="w-full border border-gray-200 rounded-md p-3 text-xs min-h-[80px] outline-none"
                placeholder="Final remarks or commercial conditions..."
                value={formData.notes}
                onChange={(e) => setFormData(p => ({...p, notes: e.target.value}))}
              />
            </div>
          )}
        </div>

        <div className="p-6 md:p-8 border-t border-gray-100 bg-white">
          <div className="flex justify-between items-center mb-6">
             <div>
                <span className="text-[9px] font-bold uppercase text-gray-400 block mb-1">Estimated Value</span>
                <span className="text-3xl font-bold tracking-tighter">${total.toLocaleString()}</span>
             </div>
             <button 
                onClick={handleSave}
                className="bg-black text-white px-8 py-3 rounded-md text-[10px] font-bold uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] transition-transform"
             >
                Generate {activeTab}
             </button>
          </div>
        </div>
      </div>

      {/* Preview Panel */}
      <div className={`flex-1 bg-gray-50/50 overflow-y-auto p-4 md:p-12 justify-center grid-pattern ${showPreviewOnMobile ? 'flex' : 'hidden lg:flex'}`}>
        <div className="a4-preview bg-white shadow-2xl relative flex flex-col">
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
              <h2 className="text-3xl font-bold uppercase tracking-[0.1em] text-black leading-none">{activeTab}</h2>
              <p className="text-[10px] font-mono mt-2 font-bold text-gray-400">#{previewId}</p>
              <p className="text-[9px] font-bold uppercase tracking-widest mt-1">DATED: {formData.date}</p>
            </div>
          </div>

          {/* Dynamic Content */}
          <div className="flex-1">
            {activeTab === 'Invoice' && (
              <div className="space-y-10">
                <div className="grid grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold uppercase text-gray-300 tracking-widest">Billing Recipient</p>
                    <p className="font-bold text-lg uppercase tracking-tight">{formData.client || 'Pending Recipient'}</p>
                  </div>
                  <div className="space-y-4 text-right">
                    <p className="text-[10px] font-bold uppercase text-gray-300 tracking-widest">Settlement Detail</p>
                    <div className="bg-black text-white p-3 inline-block rounded-sm">
                      <p className="text-[8px] font-bold uppercase tracking-widest opacity-50">DUE DATE</p>
                      <p className="text-sm font-bold">{formData.dueDate}</p>
                    </div>
                  </div>
                </div>

                <table className="w-full text-left">
                  <thead className="border-b-2 border-black">
                    <tr className="text-[10px] font-bold uppercase tracking-widest">
                      <th className="py-4">Service Description</th>
                      <th className="py-4 text-center">Qty</th>
                      <th className="py-4 text-right">Rate</th>
                      <th className="py-4 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {formData.items.map((item, i) => (
                      <tr key={i} className="text-xs">
                        <td className="py-6 font-bold uppercase">{item.description || 'N/A Line Item'}</td>
                        <td className="py-6 text-center font-bold text-gray-400">{item.quantity}</td>
                        <td className="py-6 text-right text-gray-400">${item.price.toLocaleString()}</td>
                        <td className="py-6 text-right font-bold">${(item.quantity * item.price).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="flex justify-end pt-10 border-t-2 border-black">
                  <div className="w-1/3 space-y-2">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                      <span className="text-gray-400">Total Net</span>
                      <span>${total.toLocaleString()}</span>
                    </div>
                    <p className="text-[8px] text-gray-400 font-bold uppercase tracking-tighter mt-4">Payment Instructions</p>
                    <p className="text-[10px] whitespace-pre-line font-medium leading-relaxed">{formData.paymentInstructions}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Quotation' && (
              <div className="space-y-10">
                <div className="flex justify-between">
                  <div className="space-y-4">
                    <p className="text-[10px] font-bold uppercase text-gray-300 tracking-widest">Project Inquiry For</p>
                    <p className="font-bold text-lg uppercase tracking-tight">{formData.client || 'Prospective Entity'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase text-gray-300 tracking-widest">Quote Validity</p>
                    <p className="font-bold text-sm">UNTIL: {formData.validUntil}</p>
                  </div>
                </div>

                <div className="bg-gray-50 border border-black/5 p-8 rounded-sm">
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] mb-6 border-b border-black/10 pb-2">Proposed Commercial Structure</h4>
                  <table className="w-full text-left">
                    <tbody className="divide-y divide-black/5">
                      {formData.items.map((item, i) => (
                        <tr key={i} className="text-xs">
                          <td className="py-4 font-bold uppercase">{item.description || 'N/A Estimated Item'}</td>
                          <td className="py-4 text-right font-bold text-black/50">${item.price.toLocaleString()} x {item.quantity}</td>
                          <td className="py-4 text-right font-bold">${(item.quantity * item.price).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="border-t border-black">
                      <tr className="text-base font-bold">
                        <td colSpan={2} className="py-4 uppercase text-xs tracking-widest">Estimated Total Investment</td>
                        <td className="py-4 text-right">${total.toLocaleString()}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                <div className="space-y-4">
                  <p className="text-[9px] font-bold uppercase text-gray-300 tracking-widest">Terms of Engagement</p>
                  <p className="text-[11px] leading-relaxed text-gray-600 italic border-l-2 border-black pl-4">
                    {formData.notes || 'This quotation is a preliminary estimate and remains subject to finalize service level agreements. Pricing is fixed for the duration of the validity period stated.'}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'Proposal' && (
              <div className="space-y-12">
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-gray-300">Strategy Presentation</p>
                  <h3 className="text-4xl font-bold tracking-tighter uppercase leading-none">{formData.subject || 'Project Transformation Proposal'}</h3>
                </div>

                <div className="grid grid-cols-2 gap-12">
                   <div className="space-y-4">
                      <h4 className="text-[10px] font-bold uppercase border-b border-black pb-1 tracking-widest">Executive Intent</h4>
                      <p className="text-xs leading-relaxed text-gray-600">{formData.intro || 'Strategic overview pending development...'}</p>
                   </div>
                   <div className="space-y-4">
                      <h4 className="text-[10px] font-bold uppercase border-b border-black pb-1 tracking-widest">Core Methodology</h4>
                      <p className="text-xs leading-relaxed text-gray-600">{formData.approach || 'Solution framework pending alignment...'}</p>
                   </div>
                </div>

                <div className="space-y-4 bg-black text-white p-8">
                   <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">Operational Timeline</h4>
                   <p className="text-sm font-medium leading-relaxed">{formData.timeline || 'Phase mapping pending client consensus.'}</p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest">Scope of Deliverables</h4>
                  <ul className="grid grid-cols-2 gap-x-8 gap-y-3 list-none">
                    {formData.items.map((item, i) => (
                      <li key={i} className="text-xs font-bold border-l-2 border-black pl-3 py-1 flex justify-between">
                        <span className="uppercase">{item.description || 'Scope Item'}</span>
                        <span className="text-[9px] text-gray-400">INC.</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'Letterhead' && (
              <div className="space-y-8 pt-10">
                <div className="space-y-1">
                   <p className="text-[10px] font-bold uppercase text-gray-400">Re:</p>
                   <p className="text-xl font-bold uppercase tracking-tighter border-b border-gray-100 pb-2">{formData.subject || 'Official Business Communication'}</p>
                </div>
                
                <div className="text-xs leading-relaxed text-black/80 space-y-4">
                   <p className="font-bold">Attn: {formData.client || 'Respected Partner'},</p>
                   <div className="whitespace-pre-line min-h-[400px]">
                      {formData.notes || 'Please draft your formal correspondence content in the system control panel. This template serves as the official DIGIRFU communication medium.'}
                   </div>
                </div>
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
  );
};

export default DocumentCreator;
