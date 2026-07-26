// 'use client';
// import { useState } from 'react';
// import { useRouter } from 'next/navigation';

// import { useAuth } from '@/context/AuthContext';
// import Link from 'next/link';
// import { 
//   Building2, 
//   MapPin, 
//   Image as ImageIcon, 
//   ArrowLeft, 
//   UploadCloud,
//   BedDouble,
//   Users,
//   IndianRupee 
// } from 'lucide-react';

// export default function AddPropertyPage() {
//   const router = useRouter();

// const { token } = useAuth();

// const [loading, setLoading] = useState(false);

// const [form, setForm] = useState({
//   title: "",
//   description: "",

//   propertyType: "Apartment",
//   status: "Available",
//   availableFrom: "",

//   monthlyRent: "",
//   securityDeposit: "",

//   preferredTenantType: "Any",
//   preferredOccupation: "Any",

//   address: "",
//   city: "",
//   state: "",
//   pincode: "",

//   bedrooms: "",
//   bathrooms: "",
//   kitchens: "",

//   sizeSqFt: "",
//   floor: "",
//   furnishing: "Unfurnished",

//   parking: false,
//   balcony: false,
//   petsAllowed: false,
//   wifiIncluded: false,
//   powerBackup: false,
//   cctv: false,

//   additionalBills: [] as string[],

//   amenities: [] as string[],
//   images: [] as string[],
// });

// function handleChange(
//   e: React.ChangeEvent<
//     HTMLInputElement |
//     HTMLSelectElement |
//     HTMLTextAreaElement
//   >
// ) {
//   const { name, value, type } = e.target;

//   if (type === "checkbox") {
//     const checked = (e.target as HTMLInputElement).checked;

//     setForm((prev) => ({
//       ...prev,
//       [name]: checked,
//     }));

//     return;
//   }

//   setForm((prev) => ({
//     ...prev,
//     [name]: value,
//   }));
// }

// function toggleAdditionalBill(
//   bill: string,
//   checked: boolean,
// ) {
//   setForm((prev) => ({
//     ...prev,
//     additionalBills: checked
//       ? [...prev.additionalBills, bill]
//       : prev.additionalBills.filter(
//           (b) => b !== bill
//         ),
//   }));
// }
// async function handleSubmit(
//     e: React.FormEvent<HTMLFormElement>,
// ) {
//     e.preventDefault();

//     if (!token) {
//         alert("Please log in again.");
//         return;
//     }

//     setLoading(true);

//     try {
//         const response = await fetch(
//             `${process.env.NEXT_PUBLIC_API_URL}/property`,
//             {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                     Authorization: `Bearer ${token}`,
//                 },
//                 body: JSON.stringify({
//                     ...form,

//                     monthlyRent: Number(form.monthlyRent),
//                     securityDeposit: Number(form.securityDeposit),

//                     bedrooms: Number(form.bedrooms),
//                     bathrooms: Number(form.bathrooms),
//                     kitchens: Number(form.kitchens),

//                     sizeSqFt: Number(form.sizeSqFt),
//                 }),
//             },
//         );

//         if (!response.ok) {
//             const error = await response.json();
//             throw new Error(error.message || "Failed to create property.");
//         }

//         alert("Property created successfully!");

//         router.push("/owner/properties");
//     } catch (err) {
//         console.error(err);

//         alert(
//             err instanceof Error
//                 ? err.message
//                 : "Something went wrong.",
//         );
//     } finally {
//         setLoading(false);
//     }
// }


//   return (
//     <form
//     onSubmit={handleSubmit}
//     className="max-w-5xl mx-auto space-y-6 pb-12"
// >
//       {/* Page Header */}
//       <div className="flex items-center justify-between mb-8">
//         <div className="flex items-center gap-4">
//           <Link href="/owner/properties" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm">
//             <ArrowLeft size={20} />
//           </Link>
//           <div>
//             <h2 className="text-2xl font-bold text-slate-800">Add New Property</h2>
//             <p className="text-sm text-slate-500 mt-1">Enter the complete details of your unit to list it for tenants.</p>
//           </div>
//         </div>
//         <div className="flex gap-3">
//           <Link href="/owner/properties" className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition shadow-sm">
//             Cancel
//           </Link>
//           <button
//     type="submit"
//     disabled={loading}
//     className="px-5 py-2.5 bg-[#5b52f6] text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed"
// >
//     {loading ? "Saving..." : "Save Property"}
// </button>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Left Column - Main Form */}
//         <div className="lg:col-span-2 space-y-6">
          
//           {/* 1. Basic Details Section */}
//           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
//             <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
//               <Building2 className="text-slate-700" size={20} />
//               <h3 className="text-lg font-bold text-slate-800">Basic Details</h3>
//             </div>
//             <div className="p-6 md:p-8 space-y-6">
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1.5">Property Name <span className="text-red-500">*</span></label>
//                 <input
//   type="text"
//   name="title"
//   value={form.title}
//   onChange={handleChange}
//   placeholder="e.g. Trident Hostel"
//   className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Property Type <span className="text-red-500">*</span></label>
//                   <select
//   name="propertyType"
//   value={form.propertyType}
//   onChange={handleChange}
//                     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
//                   >
//                     <option value="hostel">Hostel / PG</option>
//                     <option value="apartment">Apartment</option>
//                     <option value="house">Independent House</option>
//                     <option value="commercial">Commercial</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Current Status <span className="text-red-500">*</span></label>
//                   <select
//   name="status"
//   value={form.status}
//   onChange={handleChange}
//   className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
// >
//                     <option value="Available">Available</option>
//                     <option value="Occupied">Occupied</option>
//                     <option value="Under maintenance">Under Maintenance</option>
//                     <option value="Inactive">Inactive</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Available From</label>
//                   <input
//   type="date"
//   name="availableFrom"
//   value={form.availableFrom}
//   onChange={handleChange}
//   className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
// />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description (Optional)</label>
//                  <input
//   type="text"
//   name="description"
//   value={form.description}
//   onChange={handleChange}
//   placeholder="Briefly describe the property..."
//   className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* 2. Property Specifications */}
//           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
//             <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
//               <BedDouble className="text-slate-700" size={20} />
//               <h3 className="text-lg font-bold text-slate-800">Specifications</h3>
//             </div>
//             <div className="p-6 md:p-8">
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Bedrooms</label>
//                   <input
//     type="number"
//     name="bedrooms"
//     min="0"
//     value={form.bedrooms}
//     onChange={handleChange}
//     placeholder="e.g. 2"
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Bathrooms</label>
//                   <input
//     type="number"
//     name="bathrooms"
//     min="0"
//     value={form.bathrooms}
//     onChange={handleChange}
//     placeholder="e.g. 2"
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kitchen</label>
//                   <input
//     type="number"
//     name="kitchens"
//     min="0"
//     value={form.kitchens}
//     onChange={handleChange}
//     placeholder="e.g. 1"
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Size (Sq. Feet)</label>
//                   <input
//     type="number"
//     name="sizeSqFt"
//     min="0"
//     value={form.sizeSqFt}
//     onChange={handleChange}
//     placeholder="e.g. 1200"
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Floor Location</label>
//                   <input
//     type="text"
//     name="floor"
//     value={form.floor}
//     onChange={handleChange}
//     placeholder="e.g. Ground, 4th"
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Furnishing</label>
//                   <select
//     name="furnishing"
//     value={form.furnishing}
//     onChange={handleChange}
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
// >
//                     <option value="furnished">Fully Furnished</option>
//                     <option value="semi">Semi-Furnished</option>
//                     <option value="not">Unfurnished</option>
//                   </select>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* 3. Rent & Bills Section */}
//           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
//             <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
//               <IndianRupee className="text-slate-700" size={20} />
//               <h3 className="text-lg font-bold text-slate-800">Rent & Applicable Bills</h3>
//             </div>
//             <div className="p-6 md:p-8 space-y-8">
              
//               {/* Rent Input */}
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-1.5">Monthly Rent <span className="text-red-500">*</span></label>
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                     <span className="text-slate-500 font-bold">₹</span>
//                   </div>
//                   <input
//     type="number"
//     name="monthlyRent"
//     min="0"
//     value={form.monthlyRent}
//     onChange={handleChange}
//     placeholder="e.g. 15000"
//     className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 font-medium"
// />
//                 </div>
//               </div>

// <div>
//     <label className="block text-sm font-semibold text-slate-700 mb-1.5">
//         Security Deposit
//     </label>

//     <div className="relative">
//         <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//             <span className="text-slate-500 font-bold">₹</span>
//         </div>

//         <input
//             type="number"
//             name="securityDeposit"
//             min="0"
//             value={form.securityDeposit}
//             onChange={handleChange}
//             placeholder="e.g. 30000"
//             className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 font-medium"
//         />
//     </div>
// </div>

//               {/* Additional Bills Checkboxes */}
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-3">Additional Bills (To be charged separately)</label>
//                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                   {[
//                     'Electricity', 
//                     'Water', 
//                     'Maintenance', 
//                     'Internet / WiFi', 
//                     'Gas / Cylinder',
//                     'Garbage Collection',
//                     'Parking' // Added Parking here
//                   ].map((bill, idx) => (
//                     <label key={idx} className="flex items-center gap-3 cursor-pointer group bg-slate-50 p-3 rounded-xl border border-slate-100 hover:border-[#5b52f6]/30 transition">
//                       <div className="relative flex items-center justify-center">
//                         <input
//     type="checkbox"
//     checked={form.additionalBills.includes(bill)}
//     onChange={(e) =>
//         toggleAdditionalBill(
//             bill,
//             e.target.checked
//         )
//     }
//     className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-0 checked:bg-[#5b52f6] checked:border-[#5b52f6] transition-all cursor-pointer"
// />
//                         <div className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none">
//                           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
//                         </div>
//                       </div>
//                       <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition">{bill}</span>
//                     </label>
//                   ))}
//                 </div>
//                 <p className="text-xs text-slate-500 mt-3">Select the bills that apply. You can set the specific amounts for these when billing the tenant.</p>
//               </div>

//             </div>
//           </div>

//           {/* 4. Tenant Preferences */}
//           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
//             <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
//               <Users className="text-slate-700" size={20} />
//               <h3 className="text-lg font-bold text-slate-800">Tenant Preferences</h3>
//             </div>
//             <div className="p-6 md:p-8 space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Preferred Tenant Type</label>
//                   <select
//     name="preferredTenantType"
//     value={form.preferredTenantType}
//     onChange={handleChange}
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
// >
//                     <option value="Any">Any</option>
//                     <option value="Bachelors">Bachelors</option>
//                     <option value="Bachelorettes">Bachelorettes</option>
//                     <option value="Family">Family</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Preferred Occupation</label>
//                   <select
//     name="preferredOccupation"
//     value={form.preferredOccupation}
//     onChange={handleChange}
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
// >
//                     <option value="Any">Any</option>
//                     <option value="Student">Student</option>
//                     <option value="Employed">Employed</option>
//                     <option value="Self_employed">Self Employed</option>
//                     <option value="Unemployed">Unemployed</option>
//                     <option value="Other">Other</option>
//                   </select>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* 5. Location Section */}
//           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
//             <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
//               <MapPin className="text-slate-700" size={20} />
//               <h3 className="text-lg font-bold text-slate-800">Location</h3>
//             </div>
//             <div className="p-6 md:p-8 space-y-6">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="md:col-span-2">
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">Street Address <span className="text-red-500">*</span></label>
//                   <input
//     type="text"
//     name="address"
//     value={form.address}
//     onChange={handleChange}
//     placeholder="123 Main Street"
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">City <span className="text-red-500">*</span></label>
//                   <input
//     type="text"
//     name="city"
//     value={form.city}
//     onChange={handleChange}
//     placeholder="City"
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">State <span className="text-red-500">*</span></label>
//                   <input
//     type="text"
//     name="state"
//     value={form.state}
//     onChange={handleChange}
//     placeholder="State"
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-semibold text-slate-700 mb-1.5">PIN Code <span className="text-red-500">*</span></label>
//                   <input
//     type="text"
//     name="pincode"
//     value={form.pincode}
//     onChange={handleChange}
//     placeholder="e.g. 110001"
//     className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
// />
//                 </div>
//               </div>
//             </div>
//           </div>

//         </div>

//         {/* Right Column - Media & Amenities */}
//         <div className="space-y-6">
          
//           {/* Photos Section */}
//           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
//             <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
//               <ImageIcon className="text-slate-700" size={20} />
//               <h3 className="text-lg font-bold text-slate-800">Media</h3>
//             </div>
//             <div className="p-6">
//               <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 hover:border-[#5b52f6]/50 transition cursor-pointer group">
//                 <div className="w-14 h-14 bg-indigo-50 text-[#5b52f6] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
//                   <UploadCloud size={28} />
//                 </div>
//                 <h4 className="font-bold text-slate-800 text-sm">Upload Photos</h4>
//                 <p className="text-xs text-slate-500 mt-1">Drag and drop exterior and interior photos here</p>
//                 <button className="mt-4 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-200 transition">
//                   Browse Files
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Quick Amenities & Features Status */}
//           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
//             <div className="p-6 border-b border-slate-100 bg-slate-50/50">
//               <h3 className="text-lg font-bold text-slate-800">Features & Amenities</h3>
//             </div>
//             <div className="p-6 space-y-4">
//               {[
//     {
//         label: "Parking Available",
//         field: "parking",
//     },
//     {
//         label: "Balcony Attached",
//         field: "balcony",
//     },
//     {
//         label: "Pets Allowed",
//         field: "petsAllowed",
//     },
//     {
//         label: "WiFi Included",
//         field: "wifiIncluded",
//     },
//     {
//         label: "Power Backup",
//         field: "powerBackup",
//     },
//     {
//         label: "CCTV Security",
//         field: "cctv",
//     },
// ].map((amenity, idx) => (
//                 <label key={idx} className="flex items-center gap-3 cursor-pointer group">
//                   <div className="relative flex items-center justify-center">
//                     <input
//     type="checkbox"
//     name={amenity.field}
//     checked={
//         form[
//             amenity.field as keyof typeof form
//         ] as boolean
//     }
//     onChange={handleChange}
//     className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-0 checked:bg-[#5b52f6] checked:border-[#5b52f6] transition-all cursor-pointer"
// />
//                     <div className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none">
//                       <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
//                     </div>
//                   </div>
//                   <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition">{amenity.label}</span>
//                 </label>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </form>
//   );
// }

'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { 
  Building2, 
  MapPin, 
  Image as ImageIcon, 
  ArrowLeft, 
  UploadCloud,
  BedDouble,
  Users,
  IndianRupee,
  X
} from 'lucide-react';

export default function AddPropertyPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);

  // Form State
  const [form, setForm] = useState({
    title: "",
    description: "",
    propertyType: "Apartment",
    status: "Available",
    availableFrom: "",
    monthlyRent: "",
    securityDeposit: "",
    preferredTenantType: "Any",
    preferredOccupation: "Any",
    address: "",
    city: "",
    state: "",
    pincode: "",
    bedrooms: "",
    bathrooms: "",
    kitchens: "",
    sizeSqFt: "",
    floor: "",
    furnishing: "Unfurnished",
    parking: false,
    balcony: false,
    petsAllowed: false,
    wifiIncluded: false,
    powerBackup: false,
    cctv: false,
    additionalBills: [] as string[],
    amenities: [] as string[],
    images: [] as string[],
  });

  // Image Upload State
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  // Standard Handlers
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setForm((prev) => ({
        ...prev,
        [name]: checked,
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function toggleAdditionalBill(bill: string, checked: boolean) {
    setForm((prev) => ({
      ...prev,
      additionalBills: checked
        ? [...prev.additionalBills, bill]
        : prev.additionalBills.filter((b) => b !== bill),
    }));
  }

  // Image Handlers
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    if (imageFiles.length + files.length > 5) {
      alert("You can only upload up to 5 images.");
      return;
    }

    setImageFiles((prev) => [...prev, ...files]);

    const newPreviews = files.map(file => URL.createObjectURL(file));
    setImagePreviews((prev) => [...prev, ...newPreviews]);
  };

  const removeImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit Handler
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!token) {
      alert("Please log in again.");
      return;
    }

    setLoading(true);

    try {
      let uploadedImageUrls: string[] = [];

      // 1. Upload Images to Cloudinary FIRST (if any exist)
      if (imageFiles.length > 0) {
        
        const CLOUDINARY_UPLOAD_PRESET = "rentERP"; 
        const CLOUDINARY_CLOUD_NAME = "s28vshvu";
        
        // Use standard quotes and a plus sign to guarantee it builds a valid, absolute web URL
        const CLOUDINARY_API_URL = "https://api.cloudinary.com/v1_1/" + CLOUDINARY_CLOUD_NAME + "/image/upload";

        // Upload all images in parallel for speed
        const uploadPromises = imageFiles.map(async (file) => {
          const formData = new FormData();
          formData.append("file", file);
          formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);

          const res = await fetch(CLOUDINARY_API_URL, {
            method: "POST",
            body: formData,
          });

          if (!res.ok) throw new Error("Failed to upload image to Cloudinary");
          
          const data = await res.json();
          return data.secure_url; // This is the permanent public URL
        });

        // Wait for all images to finish uploading
        uploadedImageUrls = await Promise.all(uploadPromises);
      }

      // 2. Send the complete data (WITH image URLs) to your NestJS Backend
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/property`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          images: uploadedImageUrls,
          monthlyRent: Number(form.monthlyRent),
          securityDeposit: Number(form.securityDeposit),
          bedrooms: Number(form.bedrooms),
          bathrooms: Number(form.bathrooms),
          kitchens: Number(form.kitchens),
          sizeSqFt: Number(form.sizeSqFt),
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to create property.");
      }

      alert("Property created successfully!");
      router.push("/owner/properties");
    } catch (err) {
      console.error(err);
      alert(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-6 pb-12">
      
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link href="/owner/properties" className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Add New Property</h2>
            <p className="text-sm text-slate-500 mt-1">Enter the complete details of your unit to list it for tenants.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Link href="/owner/properties" className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-50 transition shadow-sm">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 bg-[#5b52f6] text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition shadow-md shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : "Save Property"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Form */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 1. Basic Details Section */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <Building2 className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Basic Details</h3>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Property Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Trident Hostel"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Property Type <span className="text-red-500">*</span></label>
                  <select
                    name="propertyType"
                    value={form.propertyType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
                  >
                    <option value="hostel">Hostel / PG</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">Independent House</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Current Status <span className="text-red-500">*</span></label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
                  >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Under maintenance">Under Maintenance</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Available From</label>
                  <input
                    type="date"
                    name="availableFrom"
                    value={form.availableFrom}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description (Optional)</label>
                  <input
                    type="text"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Briefly describe the property..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2. Property Specifications */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <BedDouble className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Specifications</h3>
            </div>
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Bedrooms</label>
                  <input
                    type="number"
                    name="bedrooms"
                    min="0"
                    value={form.bedrooms}
                    onChange={handleChange}
                    placeholder="e.g. 2"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Bathrooms</label>
                  <input
                    type="number"
                    name="bathrooms"
                    min="0"
                    value={form.bathrooms}
                    onChange={handleChange}
                    placeholder="e.g. 2"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kitchen</label>
                  <input
                    type="number"
                    name="kitchens"
                    min="0"
                    value={form.kitchens}
                    onChange={handleChange}
                    placeholder="e.g. 1"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Size (Sq. Feet)</label>
                  <input
                    type="number"
                    name="sizeSqFt"
                    min="0"
                    value={form.sizeSqFt}
                    onChange={handleChange}
                    placeholder="e.g. 1200"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Floor Location</label>
                  <input
                    type="text"
                    name="floor"
                    value={form.floor}
                    onChange={handleChange}
                    placeholder="e.g. Ground, 4th"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Furnishing</label>
                  <select
                    name="furnishing"
                    value={form.furnishing}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
                  >
                    <option value="furnished">Fully Furnished</option>
                    <option value="semi">Semi-Furnished</option>
                    <option value="not">Unfurnished</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Rent & Bills Section */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <IndianRupee className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Rent & Applicable Bills</h3>
            </div>
            <div className="p-6 md:p-8 space-y-8">
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Monthly Rent <span className="text-red-500">*</span></label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-slate-500 font-bold">₹</span>
                  </div>
                  <input
                    type="number"
                    name="monthlyRent"
                    min="0"
                    value={form.monthlyRent}
                    onChange={handleChange}
                    placeholder="e.g. 15000"
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Security Deposit</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-slate-500 font-bold">₹</span>
                  </div>
                  <input
                    type="number"
                    name="securityDeposit"
                    min="0"
                    value={form.securityDeposit}
                    onChange={handleChange}
                    placeholder="e.g. 30000"
                    className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-3">Additional Bills (To be charged separately)</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    'Electricity', 
                    'Water', 
                    'Maintenance', 
                    'Internet / WiFi', 
                    'Gas / Cylinder',
                    'Garbage Collection',
                    'Parking'
                  ].map((bill, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer group bg-slate-50 p-3 rounded-xl border border-slate-100 hover:border-[#5b52f6]/30 transition">
                      <div className="relative flex items-center justify-center">
                        <input
                          type="checkbox"
                          checked={form.additionalBills.includes(bill)}
                          onChange={(e) => toggleAdditionalBill(bill, e.target.checked)}
                          className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-0 checked:bg-[#5b52f6] checked:border-[#5b52f6] transition-all cursor-pointer"
                        />
                        <div className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-slate-700 group-hover:text-slate-900 transition">{bill}</span>
                    </label>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-3">Select the bills that apply. You can set the specific amounts for these when billing the tenant.</p>
              </div>

            </div>
          </div>

          {/* 4. Tenant Preferences */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <Users className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Tenant Preferences</h3>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Preferred Tenant Type</label>
                  <select
                    name="preferredTenantType"
                    value={form.preferredTenantType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
                  >
                    <option value="Any">Any</option>
                    <option value="Bachelors">Bachelors</option>
                    <option value="Bachelorettes">Bachelorettes</option>
                    <option value="Family">Family</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Preferred Occupation</label>
                  <select
                    name="preferredOccupation"
                    value={form.preferredOccupation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50 text-slate-700"
                  >
                    <option value="Any">Any</option>
                    <option value="Student">Student</option>
                    <option value="Employed">Employed</option>
                    <option value="Self_employed">Self Employed</option>
                    <option value="Unemployed">Unemployed</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* 5. Location Section */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <MapPin className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Location</h3>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Street Address <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="123 Main Street"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">City <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="City"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">State <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    placeholder="State"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">PIN Code <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="pincode"
                    value={form.pincode}
                    onChange={handleChange}
                    placeholder="e.g. 110001"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 bg-slate-50/50"
                  />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column - Media & Amenities */}
        <div className="space-y-6">
          
          {/* Photos Section */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <ImageIcon className="text-slate-700" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Media</h3>
            </div>
            <div className="p-6">
              
              <input
                type="file"
                id="property-images"
                multiple
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />

              <label 
                htmlFor="property-images"
                className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 hover:border-[#5b52f6]/50 transition cursor-pointer group"
              >
                <div className="w-14 h-14 bg-indigo-50 text-[#5b52f6] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud size={28} />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">Upload Photos</h4>
                <p className="text-xs text-slate-500 mt-1">Click to browse exterior and interior photos</p>
              </label>

              {imagePreviews.length > 0 && (
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {imagePreviews.map((url, idx) => (
                    <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 group shadow-sm">
                      <img src={url} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                      
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-sm"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quick Amenities & Features Status */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-lg font-bold text-slate-800">Features & Amenities</h3>
            </div>
            <div className="p-6 space-y-4">
              {[
                { label: "Parking Available", field: "parking" },
                { label: "Balcony Attached", field: "balcony" },
                { label: "Pets Allowed", field: "petsAllowed" },
                { label: "WiFi Included", field: "wifiIncluded" },
                { label: "Power Backup", field: "powerBackup" },
                { label: "CCTV Security", field: "cctv" },
              ].map((amenity, idx) => (
                <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input
                      type="checkbox"
                      name={amenity.field}
                      checked={form[amenity.field as keyof typeof form] as boolean}
                      onChange={handleChange}
                      className="peer appearance-none w-5 h-5 border-2 border-slate-300 rounded focus:ring-0 checked:bg-[#5b52f6] checked:border-[#5b52f6] transition-all cursor-pointer"
                    />
                    <div className="absolute text-white opacity-0 peer-checked:opacity-100 pointer-events-none">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition">{amenity.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}