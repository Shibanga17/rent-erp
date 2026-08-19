'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  GraduationCap, 
  ShieldAlert, 
  FileText, 
  CheckCircle2, 
  UploadCloud,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  ShieldCheck
} from 'lucide-react';

export default function TenantOnboarding() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [occupation, setOccupation] = useState<'student' | 'professional'>('student');
  
  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const steps = [
    { num: 1, title: 'Personal Details', icon: User, desc: 'Basic contact information' },
    { num: 2, title: 'Occupation Info', icon: GraduationCap, desc: 'Work or study details' },
    { num: 3, title: 'Emergency Contact', icon: ShieldAlert, desc: 'Who to call in an emergency' },
    { num: 4, title: 'Document Vault', icon: FileText, desc: 'Verify your identity' },
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
    else router.push('/tenants');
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
            <h1 className="text-2xl font-extrabold text-slate-900">Complete Profile</h1>
            <p className="text-sm text-slate-500 mt-2">Let's get you rent-ready in just a few steps.</p>
          </div>

          <div className="space-y-8 flex-1">
            {steps.map((step) => {
              const isActive = currentStep === step.num;
              const isCompleted = currentStep > step.num;

              return (
                <div key={step.num} className="flex gap-4 relative">
                  {/* Connector Line */}
                  {step.num !== totalSteps && (
                    <div className={`absolute top-10 left-5 w-[2px] h-12 -ml-[1px] ${isCompleted ? 'bg-[#5b52f6]' : 'bg-slate-200'}`}></div>
                  )}
                  
                  {/* Step Icon / Number */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 transition-colors ${
                    isActive ? 'bg-[#5b52f6] text-white shadow-md shadow-indigo-200' : 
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
              className="h-full bg-[#5b52f6] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="flex-1 p-8 md:p-12 overflow-y-auto">
            
            {/* --- STEP 1: PERSONAL DETAILS --- */}
            {currentStep === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Personal Details</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
                    <input type="text" defaultValue="Shibanga" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number</label>
                    <input type="tel" placeholder="+91 00000 00000" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Date of Birth</label>
                    <input type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Gender</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700">
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Blood Group (Optional)</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700">
                      <option value="">Select</option>
                      <option value="A+">A+</option>
                      <option value="O+">O+</option>
                      <option value="B+">B+</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* --- STEP 2: OCCUPATION INFO --- */}
            {currentStep === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Occupation Information</h2>
                
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Current Status</label>
                  <div className="flex gap-4">
                    <button 
                      onClick={() => setOccupation('student')}
                      className={`flex-1 flex items-center justify-center gap-2 p-4 border rounded-xl transition ${
                        occupation === 'student' 
                          ? 'border-[#5b52f6] bg-indigo-50/50 ring-1 ring-[#5b52f6] text-[#5b52f6] font-bold' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold'
                      }`}
                    >
                      Student
                    </button>
                    <button 
                      onClick={() => setOccupation('professional')}
                      className={`flex-1 flex items-center justify-center gap-2 p-4 border rounded-xl transition ${
                        occupation === 'professional' 
                          ? 'border-[#5b52f6] bg-indigo-50/50 ring-1 ring-[#5b52f6] text-[#5b52f6] font-bold' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold'
                      }`}
                    >
                      Working Professional
                    </button>
                  </div>
                </div>

                {occupation === 'student' ? (
                  <div className="grid grid-cols-1 gap-6 animate-in fade-in duration-300">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Institution / University Name</label>
                      <input type="text" placeholder="Enter university name" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Course / Degree</label>
                      <input type="text" defaultValue="Computer Science" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 animate-in fade-in duration-300">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Company Name</label>
                      <input type="text" placeholder="Enter your company name" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Job Title</label>
                      <input type="text" placeholder="e.g. Software Engineer" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1.5">Monthly Income Range</label>
                      <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700">
                        <option value="">Select an income range</option>
                        <option value="below-30k">Below ₹30,000</option>
                        <option value="30k-60k">₹30,000 - ₹60,000</option>
                        <option value="60k-1L">₹60,000 - ₹1,00,000</option>
                        <option value="above-1L">Above ₹1,00,000</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* --- STEP 3: EMERGENCY CONTACT --- */}
            {currentStep === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <h2 className="text-2xl font-bold text-slate-800 border-b border-slate-100 pb-4 mb-6">Emergency Contact</h2>
                <p className="text-sm text-slate-500 mb-6">Please provide details of someone we can contact in case of an emergency.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Contact Name</label>
                    <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Relationship</label>
                    <input type="text" defaultValue="Mother" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number</label>
                    <input type="tel" placeholder="+91 00000 00000" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                  </div>
                </div>
              </div>
            )}

            {/* --- STEP 4: PRODUCTION-READY DOCUMENT VAULT --- */}
            {currentStep === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="border-b border-slate-100 pb-4 mb-6">
                  <h2 className="text-2xl font-bold text-slate-800">Document Verification</h2>
                  <p className="text-sm text-slate-500 mt-1">Upload required documents to complete background verification.</p>
                </div>
                
                <div className="space-y-4">
                  {/* Document 1: Government Identity Proof */}
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 flex items-center justify-between hover:border-[#5b52f6]/50 hover:bg-slate-50/80 transition cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 bg-indigo-50 text-[#5b52f6] rounded-xl flex items-center justify-center shrink-0">
                        <ShieldCheck size={22} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm group-hover:text-[#5b52f6] transition">Government ID Proof <span className="text-red-500">*</span></h4>
                        <p className="text-xs text-slate-500 mt-0.5">Aadhaar Card, PAN Card, or Passport (PDF / JPG)</p>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-[#5b52f6] hover:text-white transition shrink-0">
                      <UploadCloud size={16} /> Upload
                    </button>
                  </div>

                  {/* Document 2: Dynamic Occupation Verification */}
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 flex items-center justify-between hover:border-[#5b52f6]/50 hover:bg-slate-50/80 transition cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 bg-indigo-50 text-[#5b52f6] rounded-xl flex items-center justify-center shrink-0">
                        {occupation === 'student' ? <GraduationCap size={22} /> : <Briefcase size={22} />}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm group-hover:text-[#5b52f6] transition">
                          {occupation === 'student' ? 'Student Proof (University ID)' : 'Employment Proof (Work ID / Payslip)'} <span className="text-red-500">*</span>
                        </h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {occupation === 'student' 
                            ? 'University ID Card, Fee Receipt, or Admission Letter' 
                            : 'Employee ID Card, Recent Salary Slip, or Offer Letter'}
                        </p>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-[#5b52f6] hover:text-white transition shrink-0">
                      <UploadCloud size={16} /> Upload
                    </button>
                  </div>

                  {/* Document 3: Profile Photo / Selfie */}
                  <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 flex items-center justify-between hover:border-[#5b52f6]/50 hover:bg-slate-50/80 transition cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 bg-indigo-50 text-[#5b52f6] rounded-xl flex items-center justify-center shrink-0">
                        <User size={22} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm group-hover:text-[#5b52f6] transition">Profile Picture / Live Selfie <span className="text-red-500">*</span></h4>
                        <p className="text-xs text-slate-500 mt-0.5">Clear front-facing passport style photo for tenant records</p>
                      </div>
                    </div>
                    <button className="flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-bold hover:bg-[#5b52f6] hover:text-white transition shrink-0">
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
                onClick={() => router.push('/tenants')}
                className="text-sm font-medium text-slate-400 hover:text-slate-600 transition underline-offset-4 hover:underline"
              >
                Skip for now
              </button>
            </div>
            
            <button 
              onClick={handleNext}
              className="flex items-center gap-2 bg-[#5b52f6] text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200"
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