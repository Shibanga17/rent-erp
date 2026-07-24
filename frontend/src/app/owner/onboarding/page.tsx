'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Building2, 
  FileText, 
  IndianRupee, 
  ShieldCheck, 
  CheckCircle2, 
  UploadCloud,
  ArrowRight,
  ArrowLeft,
  User,
  Briefcase
} from 'lucide-react';

export default function OwnerOnboarding() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [accountType, setAccountType] = useState<'individual' | 'company'>('company');
  
  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const steps = [
    { num: 1, title: 'Business Identity', icon: Building2, desc: 'How you operate' },
    { num: 2, title: 'Legal & Tax', icon: FileText, desc: 'PAN and GST details' },
    { num: 3, title: 'Payout Details', icon: IndianRupee, desc: 'Where to deposit rent' },
    { num: 4, title: 'Document Vault', icon: ShieldCheck, desc: 'Verify your business' },
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
    else router.push('/owner'); // Send to owner dashboard when done
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex items-center justify-center p-6">
      <div className="max-w-5xl w-full bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[650px]">
        
        {/* Left Side - Vertical Stepper */}
        <div className="w-full md:w-80 bg-slate-50 border-r border-slate-200 p-8 flex flex-col">
          <div className="mb-10">
            <h1 className="text-2xl font-extrabold text-slate-900">Owner Setup</h1>
            <p className="text-sm text-slate-500 mt-2">Get verified to start collecting rent and managing properties.</p>
          </div>

          <div className="space-y-8 flex-1">
            {steps.map((step) => {
              const isActive = currentStep === step.num;
              const isCompleted = currentStep > step.num;

              return (
                <div key={step.num} className="flex gap-4 relative">
                  {/* Connector Line */}
                  {step.num !== totalSteps && (
                    <div className={`absolute top-10 left-5 w-[2px] h-12 -ml-[1px] ${isCompleted ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
                  )}
                  
                  {/* Step Icon / Number */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 transition-colors ${
                    isActive ? 'bg-slate-800 text-white shadow-md' : 
                    isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'
                  }`}>
                    {isCompleted ? <CheckCircle2 size={20} /> : <step.icon size={18} />}
                  </div>

                  {/* Step Text */}
                  <div>
                    <h3 className={`font-bold ${isActive ? 'text-slate-900' : isCompleted ? 'text-slate-700' : 'text-slate-400'}`}>
                      {step.title}
                    </h3>
                    <p className={`text-xs mt-0.5 ${isActive ? 'text-slate-500' : 'text-slate-400'}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side - Dynamic Form Area */}
        <div className="flex-1 flex flex-col relative bg-white">
          
          {/* Top Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-slate-100">
            <div 
              className="h-full bg-slate-800 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="flex-1 p-8 md:p-12 overflow-y-auto">
            
            {/* --- STEP 1: BUSINESS IDENTITY --- */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Business Identity</h2>
                
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Account Type</label>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setAccountType('individual')}
                      className={`flex-1 flex items-center justify-center gap-2 p-4 border rounded-xl transition ${
                        accountType === 'individual' 
                          ? 'border-slate-800 bg-slate-50 ring-1 ring-slate-800 text-slate-900 font-bold' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold'
                      }`}
                    >
                      <User size={18} /> Individual Landlord
                    </button>
                    <button 
                      onClick={() => setAccountType('company')}
                      className={`flex-1 flex items-center justify-center gap-2 p-4 border rounded-xl transition ${
                        accountType === 'company' 
                          ? 'border-slate-800 bg-slate-50 ring-1 ring-slate-800 text-slate-900 font-bold' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold'
                      }`}
                    >
                      <Briefcase size={18} /> Registered Company
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {accountType === 'company' ? (
                    <>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Registered Company Name</label>
                        <input type="text" defaultValue="Prime Realty" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">Primary Contact Person</label>
                        <input type="text" placeholder="Authorized Signatory Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                      </div>
                    </>
                  ) : (
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Legal Name</label>
                      <input type="text" placeholder="As per PAN Card" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Business Phone</label>
                    <input type="tel" placeholder="+91 00000 00000" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Business Email</label>
                    <input type="email" placeholder="admin@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Registered Address</label>
                    <textarea rows={2} placeholder="Full address including PIN code" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50 resize-none"></textarea>
                  </div>
                </div>
              </div>
            )}

            {/* --- STEP 2: LEGAL & TAX --- */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Legal & Tax Information</h2>
                <p className="text-sm text-slate-500 mb-6">This information is required to process automated rental invoices and receipts for your tenants.</p>
                
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">PAN Card Number <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="ABCDE1234F" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">GSTIN (Optional)</label>
                    <input type="text" placeholder="22AAAAA0000A1Z5" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                    <p className="text-xs text-slate-400 mt-1.5">Leave blank if you are not GST registered.</p>
                  </div>
                </div>
              </div>
            )}

            {/* --- STEP 3: PAYOUT DETAILS --- */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Payout Details</h2>
                <p className="text-sm text-slate-500 mb-6">Where should we route the rent payments collected from your tenants?</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Bank Account Holder Name</label>
                    <input type="text" placeholder="Exact name as per bank records" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Account Number</label>
                    <input type="password" placeholder="Enter Account Number" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Re-enter Account Number</label>
                    <input type="text" placeholder="Confirm Account Number" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">IFSC Code</label>
                    <input type="text" placeholder="e.g. SBIN0001234" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-slate-800/20 bg-slate-50/50" />
                  </div>
                </div>
              </div>
            )}

            {/* --- STEP 4: DOCUMENT VAULT --- */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="border-b border-slate-100 pb-4 mb-6">
                  <h2 className="text-2xl font-bold text-slate-800">Verify Your Business</h2>
                  <p className="text-sm text-slate-500 mt-1">Upload the final documents to complete your owner registration.</p>
                </div>
                
                <div className="space-y-4">
                  {/* Document 1: Legal ID */}
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 flex items-center justify-between hover:border-slate-800/50 hover:bg-slate-50/80 transition cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 bg-slate-100 text-slate-800 rounded-xl flex items-center justify-center shrink-0">
                        <ShieldCheck size={22} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm group-hover:text-slate-900 transition">
                          {accountType === 'company' ? 'Company Registration / Incorporation Certificate' : 'PAN Card'} <span className="text-red-500">*</span>
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">Required for legal and tax compliance (PDF / JPG)</p>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-slate-800 hover:text-white transition shrink-0">
                      <UploadCloud size={16} /> Upload
                    </button>
                  </div>

                  {/* Document 2: Bank Proof */}
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 flex items-center justify-between hover:border-slate-800/50 hover:bg-slate-50/80 transition cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 bg-slate-100 text-slate-800 rounded-xl flex items-center justify-center shrink-0">
                        <IndianRupee size={22} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm group-hover:text-slate-900 transition">Bank Proof <span className="text-red-500">*</span></h4>
                        <p className="text-xs text-slate-500 mt-0.5">Cancelled cheque or recent bank statement with IFSC</p>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-slate-800 hover:text-white transition shrink-0">
                      <UploadCloud size={16} /> Upload
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Bar */}
          <div className="p-6 md:px-12 border-t border-slate-100 bg-slate-50/50 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={handleBack}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition ${
                  currentStep === 1 ? 'opacity-0 cursor-default' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                <ArrowLeft size={16} /> Back
              </button>
              
              <button 
                onClick={() => router.push('/owner')}
                className="text-sm font-medium text-slate-400 hover:text-slate-600 transition underline-offset-4 hover:underline"
              >
                Skip for now
              </button>
            </div>
            
            <button 
              onClick={handleNext}
              className="flex items-center gap-2 bg-slate-800 text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-slate-900 transition shadow-md"
            >
              {currentStep === totalSteps ? 'Complete Profile' : 'Next Step'} 
              {currentStep !== totalSteps && <ArrowRight size={16} />}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}