'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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
  FileText,
  Briefcase,
  ShieldAlert,
  MapPin
} from 'lucide-react';

export default function AddTenantPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [properties, setProperties] = useState<any[]>([]);
  
  // Base rent updates dynamically based on the selected property
  const [baseRent, setBaseRent] = useState(15000); 
  const [agreedRent, setAgreedRent] = useState<number | ''>(baseRent);
  const [electricityType, setElectricityType] = useState('per_unit');

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    idType: "aadhar",
    idNumber: "",
    nationality: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    companyCollegeName: "",
    occupationDetail: "",
    companyCollegeAddress: "",
    emergencyContactName: "",
    emergencyRelationship: "",
    emergencyContactPhone: "",
    propertyId: "",
    roomNumber: "",
    moveInDate: "",
    leaseEndDate: "",
    securityDepositPaid: "",
    electricityRate: "",
    startingMeter: "",
    fixedElectricity: "",
    waterCharges: "",
    parkingFee: ""
  });

  // Check if the owner gave a discount
  const isDiscounted = agreedRent !== '' && Number(agreedRent) < baseRent;
  const isIncreased = agreedRent !== '' && Number(agreedRent) > baseRent;

  // 1. Fetch properties on page load
  useEffect(() => {
    const fetchProperties = async () => {
      try {
       const token = localStorage.getItem("access_token");
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/property`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.ok) {
          const data = await response.json();
          setProperties(data);
        }
      } catch (err) {
        console.error("Failed to fetch properties:", err);
      }
    };
    fetchProperties();
  }, []);

  // 2. Handle generic input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // If they change the property, update the base rent automatically!
    if (name === "propertyId") {
      const selectedProp = properties.find(p => p._id === value);
      if (selectedProp && selectedProp.monthlyRent) {
        setBaseRent(selectedProp.monthlyRent);
        setAgreedRent(selectedProp.monthlyRent); // Reset agreed rent to the new base
      }
    }
  };

  // 3. Submit to the new owner-tenant backend
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Split full name into first and last name for the database
    const nameParts = formData.fullName.split(' ');
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ');

    const payload = {
      firstName,
      lastName,
      email: formData.email,
      phone: formData.phone,
      governmentId: `${formData.idType.toUpperCase()} - ${formData.idNumber}`,
      nationality: formData.nationality,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      companyCollegeName: formData.companyCollegeName,
      occupationDetail: formData.occupationDetail,
      companyCollegeAddress: formData.companyCollegeAddress,
      emergencyContactName: formData.emergencyContactName,
      emergencyRelationship: formData.emergencyRelationship,
      emergencyContactPhone: formData.emergencyContactPhone,
      propertyId: formData.propertyId,
      roomNumber: formData.roomNumber,
      moveInDate: formData.moveInDate,
      leaseEndDate: formData.leaseEndDate,
      monthlyRent: Number(agreedRent),
      securityDepositPaid: formData.securityDepositPaid ? Number(formData.securityDepositPaid) : (Number(agreedRent) * 2),
      utilities: {
        electricityType,
        electricityRate: Number(formData.electricityRate) || 0,
        startingMeter: Number(formData.startingMeter) || 0,
        fixedElectricity: Number(formData.fixedElectricity) || 0,
        waterCharge: Number(formData.waterCharges) || 0,
        parkingCharge: Number(formData.parkingFee) || 0,
      }
    };

    try {
      const token = localStorage.getItem("access_token");
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/owner-tenant`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to create tenant");
      
      router.push("/owner/tenants"); // Redirect on success
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-6 pb-12">
      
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
          <button type="submit" disabled={isLoading} className="px-5 py-2.5 bg-[#5b52f6] text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200 disabled:opacity-70">
            {isLoading ? "Saving..." : "Save & Create Lease"}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 mb-6 text-sm text-red-600 border border-red-200 bg-red-50 rounded-xl">
          {error}
        </div>
      )}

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
                  <input required name="fullName" value={formData.fullName} onChange={handleChange} type="text" placeholder="e.g. Rahul Sharma" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number <span className="text-red-500">*</span></label>
                  <input required name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="+91" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                  <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="rahul@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Government ID Type</label>
                  <select name="idType" value={formData.idType} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700">
                    <option value="aadhar">Aadhar Card</option>
                    <option value="pan">PAN Card</option>
                    <option value="passport">Passport</option>
                    <option value="dl">Driving License</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">ID Number</label>
                  <input required name="idNumber" value={formData.idNumber} onChange={handleChange} type="text" placeholder="Enter ID number" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nationality</label>
                  <input name="nationality" value={formData.nationality} onChange={handleChange} type="text" placeholder="e.g. Indian" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>

                {/* Permanent Address Block */}
                <div className="md:col-span-2 pt-4 border-t border-slate-100">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <MapPin size={16} className="text-slate-500" /> Permanent Address
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-3">
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Street Address</label>
                      <input name="address" value={formData.address} onChange={handleChange} type="text" placeholder="123 Main St, Apt 4B" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">City</label>
                      <input name="city" value={formData.city} onChange={handleChange} type="text" placeholder="City" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">State</label>
                      <input name="state" value={formData.state} onChange={handleChange} type="text" placeholder="State" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Pincode</label>
                      <input name="pincode" value={formData.pincode} onChange={handleChange} type="text" placeholder="Zip/Pin" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Occupation & Emergency Details */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <Briefcase className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Background & Emergency</h3>
            </div>
            <div className="p-6 md:p-8 space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Company / College Name</label>
                  <input name="companyCollegeName" value={formData.companyCollegeName} onChange={handleChange} type="text" placeholder="e.g. TechCorp Solutions" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Occupation Details</label>
                  <input name="occupationDetail" value={formData.occupationDetail} onChange={handleChange} type="text" placeholder="e.g. Software Engineer" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Company / College Address</label>
                  <input name="companyCollegeAddress" value={formData.companyCollegeAddress} onChange={handleChange} type="text" placeholder="Office or Campus location" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                </div>
              </div>

              {/* Emergency Contact Block */}
              <div className="pt-6 border-t border-slate-100">
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ShieldAlert size={16} className="text-slate-500" /> Emergency Contact
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Contact Name</label>
                    <input name="emergencyContactName" value={formData.emergencyContactName} onChange={handleChange} type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Relationship</label>
                    <input name="emergencyRelationship" value={formData.emergencyRelationship} onChange={handleChange} type="text" placeholder="e.g. Mother" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Phone Number</label>
                    <input name="emergencyContactPhone" value={formData.emergencyContactPhone} onChange={handleChange} type="tel" placeholder="+91" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50" />
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* 3. Financial Agreements */}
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
                      required
                      type="number" 
                      value={agreedRent}
                      onChange={(e) => setAgreedRent(e.target.value === '' ? '' : Number(e.target.value))}
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 font-bold text-slate-900" 
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">Base property rent was ₹{baseRent}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Security Deposit</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="text-slate-500 font-bold">₹</span>
                    </div>
                    <input 
                      name="securityDepositPaid"
                      type="number" 
                      value={formData.securityDepositPaid}
                      onChange={handleChange}
                      placeholder={agreedRent ? String(Number(agreedRent) * 2) : ''} 
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 font-bold text-slate-900" 
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">Leave blank for default (2 months rent)</p>
                </div>
              </div>

              {/* Configure Additional Bills */}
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
                            <input name="electricityRate" value={formData.electricityRate} onChange={handleChange} type="number" placeholder="e.g. 8.5" className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">Starting Meter Reading</label>
                            <input name="startingMeter" value={formData.startingMeter} onChange={handleChange} type="number" placeholder="e.g. 1450" className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
                          </div>
                        </>
                      ) : (
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-slate-600 mb-1">Fixed Amount (₹)</label>
                          <input name="fixedElectricity" value={formData.fixedElectricity} onChange={handleChange} type="number" placeholder="e.g. 1000" className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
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
                      <input name="waterCharges" value={formData.waterCharges} onChange={handleChange} type="number" placeholder="Fixed Monthly" className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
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
                      <input name="parkingFee" value={formData.parkingFee} onChange={handleChange} type="number" placeholder="Monthly Fee" className="w-full pl-7 pr-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-white" />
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
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Select Property <span className="text-red-500">*</span></label>
                <select required name="propertyId" value={formData.propertyId} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700 font-bold">
                  <option value="">Choose a property...</option>
                  {properties.map((prop) => (
                    <option key={prop._id} value={prop._id}>
                      {prop.title} - {prop.city}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Room / Unit Number <span className="text-red-500">*</span></label>
                <input required name="roomNumber" value={formData.roomNumber} onChange={handleChange} type="text" placeholder="e.g. 101 or Unit A" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700" />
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
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Start Date <span className="text-red-500">*</span></label>
                <input required name="moveInDate" value={formData.moveInDate} onChange={handleChange} type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">End Date <span className="text-red-500">*</span></label>
                <input required name="leaseEndDate" value={formData.leaseEndDate} onChange={handleChange} type="date" className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700" />
              </div>
            </div>
          </div>

          {/* Document Uploads (UI Only for now) */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden opacity-70">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <FileText className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Documents</h3>
            </div>
            <div className="p-6">
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition cursor-not-allowed">
                <div className="w-10 h-10 bg-indigo-50 text-[#5b52f6] rounded-full flex items-center justify-center mb-3">
                  <FileText size={20} />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Upload Lease & ID</h4>
                <p className="text-xs text-slate-500 mt-1">Coming Soon</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </form>
  );
}