
import React, { useState, useEffect, useRef } from 'react';
import { DocType, DocumentRecord, LineItem, Client } from '../types';
import { generateId } from '../lib/idGenerator';
import { ICONS, COLORS } from '../constants';

interface DocumentCreatorProps {
  onSave: (doc: DocumentRecord) => void;
  clients: Client[];
}

const LogoDi: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="diGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3794C4" />
          <stop offset="100%" stopColor="#82A332" />
        </linearGradient>
      </defs>
      <path d="M45 20 C25 20 20 40 20 50 C20 70 35 80 50 80 L50 70 C40 70 30 65 30 50 C30 35 35 30 45 30 Z" fill="url(#diGradient)" />
      <path d="M55 20 L55 80 L65 80 L65 35 C65 30 75 30 75 35 L75 80 L85 80 L85 30 C85 20 55 20 55 20 Z" fill="url(#diGradient)" />
      <circle cx="70" cy="15" r="5" fill="#82A332" />
    </svg>
  );
};

const DocumentCreator: React.FC<DocumentCreatorProps> = ({ onSave, clients }) => {
  const [activeTab, setActiveTab] = useState<DocType>('Invoice');
  const [showPreviewOnMobile, setShowPreviewOnMobile] = useState(false);
  const [logoUrl, setLogoUrl] = useState<string | null>(localStorage.getItem('digirfu_logo'));
  const [signatureUrl, setSignatureUrl] = useState<string | null>(localStorage.getItem('digirfu_signature'));

  const fileInputRef = useRef<HTMLInputElement>(null);
  const signatureInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    businessName: 'Digirfu – Business Growth Partner',
    geographicArea: 'Tenkasi, Tamil Nadu',
    mobileNo: '+91 86084 70520',
    email: 'connect@digirfu.com',
    instagram: 'hello_digirfu',

    client: '',
    clientName: '',
    clientAddress: '',
    clientPhone: '',
    clientLocation: '',

    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    validUntil: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],

    subject: '',
    deliveryTime: '14 working days',
    projectStart: 'After confirmation & advance payment',
    paymentTerms: [
      'Advance Payment: ₹1,200 (Non-refundable)',
      'Balance Payment: On project completion / milestone basis',
      'Payment Method: UPI / Bank Transfer'
    ],

    items: [{ id: '1', description: '', quantity: 1, price: 0, isOptional: false }] as LineItem[],

    bankName: 'Canara Bank',
    accountName: 'Abdul Salam Irfan A',
    accountNumber: '110066856667',
    ifscCode: 'CNRB0002998',
    panNumber: 'EPDPA8246C',
    gpayNumber: '88387 70520',
    upiId: 'abdulirfan2003@okhdfcbank',

    notes: '',
  });

  const [previewId, setPreviewId] = useState('');

  useEffect(() => {
    const prefix = activeTab === 'Invoice' ? 'DIG-INV' : activeTab === 'Quotation' ? 'QDIR' : activeTab === 'Proposal' ? 'PRO' : 'LTR';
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
      items: [...prev.items, { id: Math.random().toString(), description: '', quantity: 1, price: 0, isOptional: false }]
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
      ...formData,
      id: previewId,
      type: activeTab,
      amount: total,
      status: activeTab === 'Invoice' ? 'Pending' : 'Draft',
      createdAt: new Date().toISOString(),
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
                className={`flex-1 py-2 text-[10px] font-bold uppercase tracking-widest transition-all rounded-md ${activeTab === type ? 'bg-black text-white' : 'text-gray-400 hover:text-black'
                  }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            <section className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Business Details</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-gray-400">Business Name</label>
                  <input type="text" value={formData.businessName} onChange={(e) => setFormData(p => ({ ...p, businessName: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-gray-400">Mobile No</label>
                  <input type="text" value={formData.mobileNo} onChange={(e) => setFormData(p => ({ ...p, mobileNo: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-bold uppercase text-gray-400">Geographic Area</label>
                <input type="text" value={formData.geographicArea} onChange={(e) => setFormData(p => ({ ...p, geographicArea: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
              </div>
            </section>

            <section className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Customer Details</h4>
              <div className="space-y-1">
                <label className="text-[8px] font-bold uppercase text-gray-400">Select Client Template</label>
                <select
                  className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none focus:border-black"
                  value={formData.client}
                  onChange={(e) => {
                    const c = clients.find(cl => cl.name === e.target.value);
                    if (c) {
                      setFormData(p => ({
                        ...p,
                        client: c.name,
                        clientName: c.name,
                        clientAddress: c.address,
                        clientPhone: c.phone || '',
                        clientLocation: c.location || ''
                      }));
                    } else {
                      setFormData(p => ({ ...p, client: e.target.value }));
                    }
                  }}
                >
                  <option value="">Manual Entry</option>
                  {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-bold uppercase text-gray-400">Client Name</label>
                <input type="text" value={formData.clientName} onChange={(e) => setFormData(p => ({ ...p, clientName: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-bold uppercase text-gray-400">Company / Address</label>
                <input type="text" value={formData.clientAddress} onChange={(e) => setFormData(p => ({ ...p, clientAddress: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-gray-400">Phone</label>
                  <input type="text" value={formData.clientPhone} onChange={(e) => setFormData(p => ({ ...p, clientPhone: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-gray-400">Location</label>
                  <input type="text" value={formData.clientLocation} onChange={(e) => setFormData(p => ({ ...p, clientLocation: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Document Dates</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-gray-400">Issue Date</label>
                  <input type="date" value={formData.date} onChange={(e) => setFormData(p => ({ ...p, date: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                </div>
                {activeTab === 'Invoice' ? (
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold uppercase text-gray-400">Due Date</label>
                    <input type="date" value={formData.dueDate} onChange={(e) => setFormData(p => ({ ...p, dueDate: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                  </div>
                ) : (
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold uppercase text-gray-400">Valid Until</label>
                    <input type="date" value={formData.validUntil} onChange={(e) => setFormData(p => ({ ...p, validUntil: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 no-scrollbar">
          <section className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Line Items</h4>
              <button onClick={addItem} className="text-[9px] font-bold uppercase underline">Add Item</button>
            </div>
            {formData.items.map((item) => (
              <div key={item.id} className="border border-gray-100 rounded-md p-4 space-y-3 relative group bg-gray-50/50">
                <input
                  placeholder="Service Description"
                  className="w-full text-xs font-bold outline-none bg-transparent border-b border-gray-200 pb-1"
                  value={item.description}
                  onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                />
                <div className="flex gap-4">
                  <div className="w-1/4">
                    <label className="text-[8px] uppercase text-gray-400 font-bold block">Qty</label>
                    <input type="number" className="w-full text-xs font-bold bg-transparent outline-none" value={item.quantity} onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))} />
                  </div>
                  <div className="w-1/2">
                    <label className="text-[8px] uppercase text-gray-400 font-bold block">Rate (₹)</label>
                    <input type="number" className="w-full text-xs font-bold bg-transparent outline-none" value={item.price} onChange={(e) => updateItem(item.id, 'price', Number(e.target.value))} />
                  </div>
                  <div className="w-1/4 flex items-center pt-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={item.isOptional} onChange={(e) => updateItem(item.id, 'isOptional', e.target.checked)} className="rounded border-gray-300" />
                      <span className="text-[8px] font-bold uppercase text-gray-400">Opt.</span>
                    </label>
                  </div>
                </div>
                <button onClick={() => removeItem(item.id)} className="absolute right-2 top-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ICONS.Trash />
                </button>
              </div>
            ))}
          </section>

          {activeTab === 'Quotation' && (
            <>
              <section className="space-y-3">
                <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Time Line</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold uppercase text-gray-400">Delivery Time</label>
                    <input type="text" value={formData.deliveryTime} onChange={(e) => setFormData(p => ({ ...p, deliveryTime: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[8px] font-bold uppercase text-gray-400">Project Start</label>
                    <input type="text" value={formData.projectStart} onChange={(e) => setFormData(p => ({ ...p, projectStart: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Payment Terms</h4>
                {formData.paymentTerms?.map((term, i) => (
                  <input
                    key={i}
                    type="text"
                    value={term}
                    onChange={(e) => {
                      const newTerms = [...(formData.paymentTerms || [])];
                      newTerms[i] = e.target.value;
                      setFormData(p => ({ ...p, paymentTerms: newTerms }));
                    }}
                    className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none mb-2"
                  />
                ))}
              </section>
            </>
          )}

          {activeTab === 'Invoice' && (
            <section className="space-y-3">
              <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Account Details for Payment</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-gray-400">Gpay Number</label>
                  <input type="text" value={formData.gpayNumber} onChange={(e) => setFormData(p => ({ ...p, gpayNumber: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-gray-400">UPI ID</label>
                  <input type="text" value={formData.upiId} onChange={(e) => setFormData(p => ({ ...p, upiId: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[8px] font-bold uppercase text-gray-400">Bank Name</label>
                <input type="text" value={formData.bankName} onChange={(e) => setFormData(p => ({ ...p, bankName: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-gray-400">Account No</label>
                  <input type="text" value={formData.accountNumber} onChange={(e) => setFormData(p => ({ ...p, accountNumber: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-[8px] font-bold uppercase text-gray-400">IFSC Code</label>
                  <input type="text" value={formData.ifscCode} onChange={(e) => setFormData(p => ({ ...p, ifscCode: e.target.value }))} className="w-full border border-gray-200 rounded-md p-2 text-[10px] font-bold outline-none" />
                </div>
              </div>
            </section>
          )}

          <section className="space-y-3">
            <h4 className="text-[10px] font-bold uppercase text-gray-400 tracking-widest">Additional Notes & Conditions</h4>
            <textarea
              className="w-full border border-gray-200 rounded-md p-3 text-xs min-h-[100px] outline-none"
              placeholder="Terms and conditions, GST info, etc..."
              value={formData.notes}
              onChange={(e) => setFormData(p => ({ ...p, notes: e.target.value }))}
            />
          </section>
        </div>

        <div className="p-6 md:p-8 border-t border-gray-100 bg-white">
          <div className="flex justify-between items-center mb-6">
            <div>
              <span className="text-[9px] font-bold uppercase text-gray-400 block mb-1">Estimated Value</span>
              <span className="text-3xl font-bold tracking-tighter">₹{total.toLocaleString()}</span>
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
      <div className={`flex-1 bg-gray-100 overflow-y-auto p-4 md:p-12 justify-center grid-pattern ${showPreviewOnMobile ? 'flex' : 'hidden lg:flex'}`}>
        <div className="a4-preview bg-white shadow-lg mx-auto w-full max-w-[900px] rounded-[16px] overflow-hidden flex flex-col font-inter">
          {/* Header */}
          <div className="w-full">
            <img src="/header.png" alt="Header" className="w-full h-auto block" />
          </div>

          <div className="p-10 pt-8 flex-1 flex flex-col relative">
            {/* Watermark Logo */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.2]">
              <img src="/favicon.png" alt="Watermark" className="w-[400px] h-[400px] object-contain" />
            </div>

            {(activeTab === 'Proposal' || activeTab === 'Letterhead') ? (
              <div className="relative z-10 font-inter space-y-12 animate-in fade-in duration-700">
                <div className="flex flex-col items-center gap-2 mb-8">
                  <div className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">{activeTab} DOCUMENT</div>
                  <div className="flex justify-between items-center text-[13px] text-gray-500 gap-4">
                    <span>Date: {formData.date.split('-').reverse().join('-')}</span>
                    <span>Reference ID: {previewId}</span>
                  </div>
                </div>

                {/* 1. Executive Summary */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6B8E23] pl-4">1. Executive Summary</h2>
                  <p className="text-[15px] text-gray-700 leading-relaxed text-justify">
                    Digirfu is a growth-focused digital solutions partner dedicated to helping startups, established businesses, and students scale their impact. We bridge the gap between vision and execution by integrating cutting-edge technology including branding, advanced web and mobile development, strategic digital marketing, AI workflow integration, and professional consulting. Our mission is to provide structured, scalable, and future-ready solutions that drive measurable business results.
                  </p>
                </section>

                {/* 2. About Digirfu */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6B8E23] pl-4">2. About Digirfu</h2>
                  <p className="text-[15px] text-gray-700 mb-4">We are a collaborative team of experts delivering specialized services across the digital spectrum:</p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-[14px] text-gray-700">
                    {[
                      'Branding & Visual Identity',
                      'Web & Mobile Application Development',
                      'Digital Marketing & Social Media Management',
                      'AI Workflow Integration',
                      'Final Year Project Development',
                      'Portfolio Development',
                      'Internship & Skill Training Programs',
                      'Business Growth Consulting'
                    ].map((service, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-[#6B8E23] rounded-sm transform rotate-45"></span>
                        {service}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 3. Our Services & Indicative Charges */}
                <section className="space-y-8">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6B8E23] pl-4">3. Our Services & Indicative Charges</h2>
                    <p className="text-[12px] text-gray-500 italic pl-5">(Pricing may vary depending on scope and customization requirements.)</p>
                  </div>

                  <div className="space-y-10">
                    {[
                      {
                        title: 'A. Branding & Creative Design',
                        rows: [
                          ['Logo Design', '₹2,500'],
                          ['Complete Brand Identity', '₹7,500'],
                          ['Marketing Creatives (Monthly)', '₹3,000'],
                          ['Brochure / Company Profile', '₹4,000']
                        ]
                      },
                      {
                        title: 'B. Website & Application Development',
                        rows: [
                          ['Basic Business Website', '₹8,000'],
                          ['Dynamic Website', '₹12,000'],
                          ['E-commerce Website', '₹18,000'],
                          ['Custom Web Application', '₹25,000+'],
                          ['Mobile Application (Basic)', '₹30,000+']
                        ]
                      },
                      {
                        title: 'C. Digital Marketing',
                        rows: [
                          ['Social Media Management (Monthly)', '₹5,000'],
                          ['Paid Ads Management', '₹4,000 + Ad Budget'],
                          ['SEO Optimization', '₹6,000'],
                          ['Content Strategy & Planning', '₹4,000']
                        ]
                      },
                      {
                        title: 'D. AI Integration & Workflow Optimization',
                        rows: [
                          ['AI Workflow Consultation', '₹3,000'],
                          ['AI Tool Setup & Automation', '₹6,000'],
                          ['AI Training & Updates Session', '₹2,000 per session']
                        ]
                      },
                      {
                        title: 'E. Student Services',
                        rows: [
                          ['Final Year Project Development', '₹6,000+'],
                          ['Project Documentation & Explanation', '₹2,000'],
                          ['Portfolio Website Development', '₹4,000'],
                          ['Internship Programs', 'Custom Pricing']
                        ]
                      },
                      {
                        title: 'F. Business Strategy & Consulting',
                        rows: [
                          ['Startup Consultation Session', '₹2,000'],
                          ['Business Growth Strategy Plan', '₹8,000'],
                          ['Digital System Setup', '₹10,000+']
                        ]
                      }
                    ].map((table, idx) => (
                      <div key={idx} className="space-y-3">
                        <h4 className="text-[14px] font-bold text-[#6B8E23] uppercase tracking-wider">{table.title}</h4>
                        <div className="overflow-hidden rounded-lg border border-gray-100 shadow-sm">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-[#6B8E23] text-white text-[13px] font-bold">
                                <th className="p-3">Service</th>
                                <th className="p-3 text-right">Starting Price</th>
                              </tr>
                            </thead>
                            <tbody className="text-[13px] text-gray-700">
                              {table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                                  <td className="p-3 font-medium">{row[0]}</td>
                                  <td className="p-3 text-right font-bold text-gray-900">{row[1]}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 4. Execution Model */}
                <section className="space-y-6">
                  <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6B8E23] pl-4">4. Execution Model</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-50 p-5 rounded-xl border-t-4 border-[#6B8E23]">
                      <h4 className="font-bold text-gray-900 mb-3">Phase 1 – Analysis & Planning</h4>
                      <ul className="text-[13px] text-gray-600 space-y-2">
                        <li>• Requirement understanding</li>
                        <li>• Scope finalization</li>
                        <li>• Timeline planning</li>
                      </ul>
                    </div>
                    <div className="bg-gray-50 p-5 rounded-xl border-t-4 border-[#6B8E23]">
                      <h4 className="font-bold text-gray-900 mb-3">Phase 2 – Execution</h4>
                      <ul className="text-[13px] text-gray-600 space-y-2">
                        <li>• Design / Development</li>
                        <li>• Review & optimization</li>
                        <li>• Feedback implementation</li>
                      </ul>
                    </div>
                    <div className="bg-gray-50 p-5 rounded-xl border-t-4 border-[#6B8E23]">
                      <h4 className="font-bold text-gray-900 mb-3">Phase 3 – Delivery & Support</h4>
                      <ul className="text-[13px] text-gray-600 space-y-2">
                        <li>• Final deployment</li>
                        <li>• Documentation & guidance</li>
                        <li>• Ongoing support</li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* 5. Payment Structure */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6B8E23] pl-4">5. Payment Structure</h2>
                  <ul className="text-[14px] text-gray-700 space-y-2 pl-5 list-disc">
                    <li>50% advance payment to initiate project</li>
                    <li>Remaining payment upon milestone or completion</li>
                    <li>Custom milestone structure available for larger projects</li>
                  </ul>
                </section>

                {/* 6. Timeline */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6B8E23] pl-4">6. Timeline</h2>
                  <p className="text-[14px] text-gray-700 leading-relaxed pl-5">
                    Timelines are project-specific and depend on the scope and complexity. A detailed timeline will be shared alongside individual quotations after the initial analysis phase.
                  </p>
                </section>

                {/* 7. Why Choose Digirfu */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6B8E23] pl-4">7. Why Choose Digirfu</h2>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px] text-gray-700 pl-5">
                    {[
                      'End-to-end service ecosystem',
                      'Strategy-first mindset',
                      'Future-ready AI integration',
                      'Startup-friendly pricing',
                      'Transparent communication',
                      'Long-term growth focus'
                    ].map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 bg-[#6B8E23] rounded-full"></span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <p className="text-[14px] font-bold text-[#6B8E23] mt-4 pl-5">Digirfu operates as your structured growth partner, not just a service provider.</p>
                </section>

                {/* 8. Terms & Conditions */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6B8E23] pl-4">8. Terms & Conditions</h2>
                  <ul className="text-[13px] text-gray-600 space-y-2 pl-5 list-disc">
                    <li>Pricing may vary based on project scope</li>
                    <li>Additional revisions beyond scope will be charged separately</li>
                    <li>Third-party costs (hosting, domain, tools) not included</li>
                    <li>GST not applicable if not registered</li>
                  </ul>
                </section>

                {/* 9. Next Steps */}
                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 border-l-4 border-[#6B8E23] pl-4">9. Next Steps</h2>
                  <div className="flex flex-wrap gap-4 pl-5">
                    {['Requirement discussion', 'Scope confirmation', 'Detailed quotation issuance', 'Project kickoff'].map((step, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100">
                        <span className="text-[#6B8E23] font-black">{sIdx + 1}.</span>
                        <span className="text-[13px] font-medium text-gray-700">{step}</span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Closing Statement */}
                <section className="bg-[#6B8E23]/5 p-8 rounded-2xl border border-[#6B8E23]/10 space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900">Closing Statement</h2>
                  <p className="text-[15px] text-gray-700 italic leading-relaxed">
                    At Digirfu, we are committed to delivering structured, scalable, and growth-oriented solutions that empower your brand to thrive in a competitive digital landscape. We look forward to a successful collaboration.
                  </p>
                </section>

                {/* Signature Area */}
                <div className="pt-20 flex justify-between items-end border-t border-gray-100">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-[16px] font-black text-gray-900">For Digirfu</p>
                      <p className="text-[14px] font-medium text-gray-500">Authorized Signatory</p>
                    </div>
                    <div className="space-y-0.5 text-[12px] text-gray-400">
                      <p>Email: connect@digirfu.com</p>
                      <p>Website: www.digirfu.com</p>
                    </div>
                  </div>
                  <div className="w-48 border-b-2 border-gray-900 pb-2 text-center">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-300">SIGNATURE</span>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-start mb-10 relative z-10 font-inter">
                  <div className="flex-1">
                    <h3 className="text-[16px] font-bold text-gray-900 mb-4">From:</h3>
                    <div className="space-y-1 text-[13px]">
                      <div className="flex gap-x-2">
                        <span className="font-bold text-gray-900 min-w-[120px]">Business Name:</span>
                        <span className="text-gray-700">{formData.businessName}</span>
                      </div>
                      <div className="flex gap-x-2">
                        <span className="font-bold text-gray-900 min-w-[120px]">Geographic Area:</span>
                        <span className="text-gray-700">{formData.geographicArea}</span>
                      </div>
                      <div className="flex gap-x-2">
                        <span className="font-bold text-gray-900 min-w-[120px]">Mobile no:</span>
                        <span className="text-gray-700">{formData.mobileNo}</span>
                      </div>
                      <div className="flex gap-x-2">
                        <span className="font-bold text-gray-900 min-w-[120px]">Email:</span>
                        <span className="text-gray-700 lowercase">{formData.email}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right flex flex-col items-end">
                    <h1 className="text-6xl font-serif font-black tracking-tighter text-gray-900 mb-8 uppercase leading-none">
                      {activeTab === 'Quotation' ? 'QUOTATION' : 'INVOICE'}
                    </h1>
                    <div className="space-y-0 w-full max-w-[280px]">
                      <div className="flex justify-between items-center text-[13px] border-b border-gray-100 py-1.5">
                        <span className="text-gray-900 font-bold">{activeTab} ID</span>
                        <span className="text-gray-700 font-medium uppercase">{previewId}</span>
                      </div>
                      <div className="flex justify-between items-center text-[13px] border-b border-gray-100 py-1.5">
                        <span className="text-gray-900 font-bold">{activeTab} Date</span>
                        <span className="text-gray-700 font-medium">{formData.date.split('-').reverse().join('-')}</span>
                      </div>
                      <div className="flex justify-between items-center text-[13px] border-b border-gray-100 py-1.5">
                        <span className="text-gray-900 font-bold">{activeTab === 'Invoice' ? 'Due Date' : 'Validity'}</span>
                        <span className="text-gray-700 font-medium">{activeTab === 'Invoice' ? formData.dueDate?.split('-').reverse().join('-') : formData.validUntil?.split('-').reverse().join('-')}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Customer Details */}
                <div className="mb-10 relative z-10 font-inter">
                  <h3 className="text-[16px] font-bold text-gray-900 mb-4">Customer Details:</h3>
                  <div className="grid grid-cols-2 gap-x-12 gap-y-1 text-[13px]">
                    <div className="flex gap-x-2">
                      <span className="font-bold text-gray-900 min-w-[100px]">Client Name:</span>
                      <span className="text-gray-700 font-medium">{formData.clientName}</span>
                    </div>
                    <div className="flex gap-x-2">
                      <span className="font-bold text-gray-900 min-w-[100px]">Phone Number:</span>
                      <span className="text-gray-700 font-medium">{formData.clientPhone}</span>
                    </div>
                    <div className="flex gap-x-2">
                      <span className="font-bold text-gray-900 min-w-[100px]">Business:</span>
                      <span className="text-gray-700 font-medium">{formData.clientAddress}</span>
                    </div>
                    <div className="flex gap-x-2">
                      <span className="font-bold text-gray-900 min-w-[100px]">Email Address:</span>
                      <span className="text-gray-700 lowercase font-medium">{formData.email}</span>
                    </div>
                    <div className="flex gap-x-2">
                      <span className="font-bold text-gray-900 min-w-[100px]">Location:</span>
                      <span className="text-gray-700 font-medium">{formData.clientLocation}</span>
                    </div>
                  </div>
                </div>

                {/* Table */}
                <div className="mb-8 relative z-10 font-inter">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#6B8E23] text-white text-[13px] font-bold uppercase tracking-wider">
                        <th className="p-3 text-center w-16">S.No</th>
                        <th className="p-3">Service</th>
                        <th className="p-3 text-center w-32">Quantity</th>
                        <th className="p-3 text-right w-32">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="text-[13px] text-gray-800">
                      {formData.items.map((item, i) => (
                        <tr key={item.id} className="border-b border-gray-100">
                          <td className="p-3 text-center font-medium">{i + 1}</td>
                          <td className="p-3 font-medium">{item.description} {item.isOptional && '(OPTIONAL)'}</td>
                          <td className="p-3 text-center font-medium">{item.quantity}</td>
                          <td className="p-3 text-right font-bold text-gray-900">₹{item.price.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="flex justify-end mt-4">
                    <div className="bg-[#6B8E23] text-white px-6 py-2 flex items-center gap-8 rounded-md shadow-md min-w-[200px] justify-between">
                      <span className="text-[14px] font-bold uppercase tracking-wider">TOTAL :</span>
                      <span className="text-[16px] font-black">₹{total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Content Section */}
                <div className="flex flex-row gap-12 relative z-10 flex-1 mt-6 font-inter">
                  <div className="flex-1 space-y-8">
                    {activeTab === 'Quotation' && (
                      <>
                        <div className="space-y-4">
                          <h3 className="text-[16px] font-bold text-gray-900 border-b border-gray-100 pb-1 w-fit pr-4">Time Line</h3>
                          <ul className="space-y-2 text-[13px] text-gray-700">
                            <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#6B8E23] rounded-full"></span> <strong>Estimated Delivery Time:</strong> {formData.deliveryTime}</li>
                            <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#6B8E23] rounded-full"></span> <strong>Project Start:</strong> {formData.projectStart}</li>
                          </ul>
                        </div>
                        <div className="space-y-4">
                          <h3 className="text-[16px] font-bold text-gray-900 border-b border-gray-100 pb-1 w-fit pr-4">Payment Terms</h3>
                          <ul className="space-y-2 text-[13px] text-gray-700">
                            {formData.paymentTerms?.map((term, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-[#6B8E23] rounded-full"></span>
                                {term}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}

                    <div className="space-y-4">
                      <h3 className="text-[16px] font-bold text-gray-900 border-b border-gray-100 pb-1 w-fit pr-4">Terms & Conditions</h3>
                      <ul className="space-y-1.5 text-[12px] text-gray-600 font-medium">
                        <li className="flex gap-2"><span>•</span> This quotation is valid only till the date mentioned above</li>
                        <li className="flex gap-2"><span>•</span> Any additional work beyond the scope will be charged separately</li>
                        <li className="flex gap-2"><span>•</span> Prices are subject to change after quotation expiry</li>
                        <li className="flex gap-2"><span>•</span> Project will commence upon approval and advance payment</li>
                        <li className="flex gap-2"><span>•</span> Government fees and third-party charges (if any) are not included</li>
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-[16px] font-bold text-gray-900 border-b border-gray-100 pb-1 w-fit pr-4">Notes</h3>
                      <div className="text-[13px] text-gray-700 space-y-2 font-medium">
                        <p>We at Digirfu focus on long-term business growth, not just service delivery.</p>
                        <p>This quotation is prepared based on your current requirements.</p>
                      </div>
                    </div>

                    <div className="pt-12 flex justify-between gap-20">
                      <div className="flex-1 border-t border-gray-900 pt-2">
                        <p className="text-[14px] font-bold text-gray-900">Date</p>
                      </div>
                      <div className="flex-1 border-t border-gray-900 pt-2 text-right">
                        <p className="text-[14px] font-bold text-gray-900">Signature</p>
                      </div>
                    </div>
                  </div>

                  <div className="w-[200px] flex flex-col items-center pt-8">
                    <div className="w-full aspect-square border border-gray-200 p-3 rounded-xl bg-white shadow-sm flex flex-col items-center justify-center overflow-hidden">
                      <img src="/gpay.png" alt="QR Code" className="w-full h-full object-contain" />
                    </div>
                    <p className="text-[10px] text-center text-gray-500 font-bold mt-3 tracking-tight">SCAN TO PAY</p>
                    <p className="text-[9px] text-center text-gray-400 mt-1">{formData.upiId}</p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer Section */}
          <div className="mt-auto w-full">
            <img src="/footer.png" alt="Footer Logo" className="w-full h-auto block" />
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @media (max-width: 1024px) {
          .a4-preview {
            max-width: 100%;
            border-radius: 0;
            box-shadow: none;
          }
          .a4-preview table {
            display: block;
            overflow-x: auto;
          }
        }
      `}} />
    </div>
  );
};

export default DocumentCreator;
