'use client';
import { useState } from 'react';
import Link from 'next/link';
import { 
  User, 
  Building2, 
  IndianRupee, 
  ArrowLeft, 
  Zap, 
  Droplets, 
  Car,
  CalendarDays,
  FileText
} from 'lucide-react';

export default function AddTenantPage() {
  // Mocking the base rent that comes from the property database
  const BASE_RENT = 15000;
  
  const [agreedRent, setAgreedRent] = useState<number | ''>(BASE_RENT);
  const [electricityType, setElectricityType] = useState('per_unit');

  // Check if the owner gave a discount
  const isDiscounted = agreedRent !== '' && Number(agreedRent) < BASE_RENT;
  const isIncreased = agreedRent !== '' && Number(agreedRent) > BASE_RENT;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/owner/tenants" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Add New Tenant</h2>
            <p className="text-sm text-slate-500 mt-1">Register a tenant and finalize their lease financials.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Link href="/owner/tenants" className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition shadow-sm">
            Cancel
          </Link>
          <button className="px-5 py-2.5 bg-[#5b52f6] text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200">
            Save & Create Lease
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column - Main Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 1. Tenant Personal Info */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <User className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Personal Details</h3>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
                  <input type="text" placeholder="e.g. Rahul Sharma" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number <span className="text-red-500">*</span></label>
                  <input type="tel" placeholder="+91" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                  <input type="email" placeholder="rahul@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Government ID Type</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700">
                    <option value="aadhar">Aadhar Card</option>
                    <option value="pan">PAN Card</option>
                    <option value="passport">Passport</option>
                    <option value="dl">Driving License</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">ID Number</label>
                  <input type="text" placeholder="Enter ID number" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
              </div>
            </div>
          </div>

          {/* 2. Financial Agreements (The Core Magic) */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <IndianRupee className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Finalize Financial Terms</h3>
            </div>
            
            <div className="p-6 md:p-8 space-y-8">
              
              {/* Rent & Deposit Setup */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8 border-b border-slate-100">
                <div>
                  <div className="flex justify-between items-end mb-1.5">
                    <label className="block text-sm font-semibold text-slate-700">Final Agreed Rent <span className="text-red-500">*</span></label>
                    {isDiscounted && <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">Discount Applied</span>}
                    {isIncreased && <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">Premium Applied</span>}
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="text-slate-500 font-bold">₹</span>
                    </div>
                    <input 
                      type="number" 
                      value={agreedRent}
                      onChange={(e) => setAgreedRent(e.target.value === '' ? '' : Number(e.target.value))}
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 font-bold text-slate-900" 
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">Base property rent was ₹{BASE_RENT}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Security Deposit</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="text-slate-500 font-bold">₹</span>
                    </div>
                    {/* Auto-filling to 2x rent just as a smart default, but fully editable */}
                    <input 
                      type="number" 
                      defaultValue={agreedRent ? Number(agreedRent) * 2 : ''} 
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 font-bold text-slate-900" 
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">Default is 2 months rent</p>
                </div>
              </div>

              {/* Configure Additional Bills (Dynamic based on Property) */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  Configure Utility Bills
                </h4>
                
                <div className="space-y-4">
                  {/* Electricity Setup */}
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-2 mb-4">
                      <Zap className="text-amber-500" size={18} />
                      <span className="font-bold text-slate-800">Electricity</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Billing Type</label>
                        <select 
                          value={electricityType}
                          onChange={(e) => setElectricityType(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white"
                        >
                          <option value="per_unit">Per Unit (Metered)</option>
                          <option value="fixed">Fixed Monthly</option>
                        </select>
                      </div>
                      
                      {electricityType === 'per_unit' ? (
                        <>
                          <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">Rate per Unit (₹)</label>
                            <input type="number" placeholder="e.g. 8.5" className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">Starting Meter Reading</label>
                            <input type="number" placeholder="e.g. 1450" className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
                          </div>
                        </>
                      ) : (
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-600 mb-1">Fixed Amount (₹)</label>
                          <input type="number" placeholder="e.g. 1000" className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Water Setup */}
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <Droplets className="text-blue-500" size={18} />
                      <span className="font-bold text-slate-800">Water Charges</span>
                    </div>
                    <div className="w-full sm:w-1/3 relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-slate-500 font-bold text-sm">₹</span>
                      </div>
                      <input type="number" placeholder="Fixed Monthly (e.g. 500)" className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
                    </div>
                  </div>

                  {/* Parking Setup */}
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <Car className="text-slate-600" size={18} />
                      <span className="font-bold text-slate-800">Parking Space</span>
                    </div>
                    <div className="w-full sm:w-1/3 relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-slate-500 font-bold text-sm">₹</span>
                      </div>
                      <input type="number" placeholder="Monthly Fee (e.g. 1000)" className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Right Column - Property Assignment & Docs */}
        <div className="space-y-6">
          
          {/* Property Selection */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <Building2 className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Assign Property</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Select Property</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700 font-bold">
                  <option value="trident">Trident Hostel</option>
                  <option value="sunrise">Sunrise Apartments</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Select Room / Unit</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700">
                  <option value="101">Room 101</option>
                  <option value="102">Room 102 (Occupied)</option>
                  <option value="205">Room 205</option>
                </select>
              </div>
            </div>
          </div>

          {/* Lease Dates */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <CalendarDays className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Lease Duration</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Start Date</label>
                <input type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">End Date</label>
                <input type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700" />
              </div>
            </div>
          </div>

          {/* Document Uploads */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <FileText className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Documents</h3>
            </div>
            <div className="p-6">
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition cursor-pointer">
                <div className="w-10 h-10 bg-indigo-50 text-[#5b52f6] rounded-full flex items-center justify-center mb-3">
                  <FileText size={20} />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Upload Lease & ID</h4>
                <p className="text-xs text-slate-500 mt-1">PDF, JPG, or PNG</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}