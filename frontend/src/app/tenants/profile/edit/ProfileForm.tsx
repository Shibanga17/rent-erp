"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    User,
    Briefcase,
    Calendar,
    Droplets,
    Loader2,
    Save,
} from "lucide-react";

import { api } from "@/lib/api";

interface ProfileResponse {
    user: {
        _id: string;
        name: string;
        email: string;
        phone: string;
        profilePicture?: string;
    };

    tenant: {
        aadhaar?: string;
        dob?: string;
        gender?: string;
        bloodGroup?: string;
        nationality?: string;

        occupationType?: string;
        occupationDetail?: string;

        companyCollegeName?: string;
        companyCollegeAddress?: string;

        emergencyContactName?: string;
        emergencyRelationship?: string;
        emergencyContactPhone?: string;

        address?: string;
        city?: string;
        state?: string;
        pincode?: string;
    };
}

export default function ProfileForm() {

    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState({

        // User

        name: "",
        email: "",
        phone: "",
        profilePicture: "",

        // Tenant

        aadhaar: "",
        dob: "",

        gender: "",

        bloodGroup: "",

        nationality: "Indian",

        occupationType: "",

        occupationDetail: "",

        companyCollegeName: "",

        companyCollegeAddress: "",

        emergencyContactName: "",

        emergencyRelationship: "",

        emergencyContactPhone: "",

        address: "",

        city: "",

        state: "",

        pincode: "",

    });

    useEffect(() => {

        async function loadProfile() {

            try {

                const data =
                    await api<ProfileResponse>(
                        "/tenants/profile"
                    );

                setForm({

                    name: data.user.name ?? "",
                    email: data.user.email ?? "",
                    phone: data.user.phone ?? "",
                    profilePicture:
                        data.user.profilePicture ?? "",

                    aadhaar:
                        data.tenant.aadhaar ?? "",

                    dob: data.tenant.dob
                        ? data.tenant.dob.substring(0, 10)
                        : "",

                    gender:
                        data.tenant.gender ?? "",

                    bloodGroup:
                        data.tenant.bloodGroup ?? "",

                    nationality:
                        data.tenant.nationality ??
                        "Indian",

                    occupationType:
                        data.tenant.occupationType ??
                        "",

                    occupationDetail:
                        data.tenant
                            .occupationDetail ?? "",

                    companyCollegeName:
                        data.tenant
                            .companyCollegeName ?? "",

                    companyCollegeAddress:
                        data.tenant
                            .companyCollegeAddress ??
                        "",

                    emergencyContactName:
                        data.tenant
                            .emergencyContactName ??
                        "",

                    emergencyRelationship:
                        data.tenant
                            .emergencyRelationship ??
                        "",

                    emergencyContactPhone:
                        data.tenant
                            .emergencyContactPhone ??
                        "",

                    address:
                        data.tenant.address ?? "",

                    city:
                        data.tenant.city ?? "",

                    state:
                        data.tenant.state ?? "",

                    pincode:
                        data.tenant.pincode ?? "",

                });

            } finally {

                setLoading(false);

            }

        }

        loadProfile();

    }, []);

    function handleChange(
        e: React.ChangeEvent<
            HTMLInputElement |
            HTMLSelectElement |
            HTMLTextAreaElement
        >
    ) {

        setForm({

            ...form,

            [e.target.name]:
                e.target.value,

        });

    }

    async function handleSubmit(
        e: React.FormEvent
    ) {

        e.preventDefault();

        setSaving(true);

        try {

            await api(
                "/tenants/profile",
                {
                    method: "PATCH",
                    body: JSON.stringify(form),
                }
            );

            router.push(
                "/tenants/profile"
            );

        } finally {

            setSaving(false);

        }

    }

    if (loading) {

        return (

            <div className="flex justify-center py-20">

                <Loader2
                    className="animate-spin"
                    size={36}
                />

            </div>

        );

    }

    return (

<form
onSubmit={handleSubmit}
className="space-y-8"
>

<div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">

<div className="bg-gradient-to-r from-[#5b52f6] to-indigo-400 h-32"/>

<div className="px-8 pb-8 -mt-12">

<div className="w-24 h-24 rounded-2xl bg-white shadow border p-1">

<div className="w-full h-full rounded-xl bg-indigo-100 flex items-center justify-center text-4xl font-bold text-[#5b52f6]">

{form.name.charAt(0).toUpperCase()}

</div>

</div>

<h2 className="text-3xl font-bold mt-5">

Complete Profile

</h2>

<p className="text-slate-500">

Fill in your details below.

</p>

</div>

</div>

{/* PERSONAL */}

<div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

<h3 className="font-bold text-lg mb-6 flex items-center gap-2">

<User
size={20}
className="text-[#5b52f6]"
/>

Personal Information

</h3>

<div className="grid md:grid-cols-2 gap-6">

<div>

<label className="text-sm font-medium">

Full Name

</label>

<input

name="name"

value={form.name}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div>

<label className="text-sm font-medium">

Email

</label>

<input

name="email"

value={form.email}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div>

<label className="text-sm font-medium">

Phone

</label>

<input

name="phone"

value={form.phone}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div>

<label className="text-sm font-medium">

Aadhaar

</label>

<input

name="aadhaar"

value={form.aadhaar}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div>

<label className="text-sm font-medium">

Date of Birth

</label>

<input

type="date"

name="dob"

value={form.dob}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div>

<label className="text-sm font-medium">

Gender

</label>

<select

name="gender"

value={form.gender}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

>

<option value="">

Select

</option>

<option>

Male

</option>

<option>

Female

</option>

<option>

Other

</option>

</select>

</div>

<div>

<label className="text-sm font-medium">

Blood Group

</label>

<select

name="bloodGroup"

value={form.bloodGroup}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

>

<option value="">

Select

</option>

{[
"A+",
"A-",
"B+",
"B-",
"AB+",
"AB-",
"O+",
"O-",
].map(bg=>(

<option
key={bg}
value={bg}
>

{bg}

</option>

))}

</select>

</div>

<div>

<label className="text-sm font-medium">

Nationality

</label>

<input

name="nationality"

value={form.nationality}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

</div>

</div>

{/* OCCUPATION */}

<div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

<h3 className="font-bold text-lg mb-6 flex items-center gap-2">

<Briefcase
size={20}
className="text-[#5b52f6]"
/>

Occupation

</h3>

<div className="grid md:grid-cols-2 gap-6">

<div>

<label>

Occupation

</label>

<select

name="occupationType"

value={form.occupationType}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

>

<option value="">

Select

</option>

<option>

Student

</option>

<option>

Employed

</option>

<option>

Self_employed

</option>

<option>

Unemployed

</option>

<option>

Other

</option>

</select>

</div>

<div>

<label>

Occupation Detail

</label>

<input

name="occupationDetail"

value={form.occupationDetail}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>
<div>

<label>

Company / College

</label>

<input

name="companyCollegeName"

value={form.companyCollegeName}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div>

<label>

Company / College Address

</label>

<input

name="companyCollegeAddress"

value={form.companyCollegeAddress}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

</div>

</div>

{/* EMERGENCY CONTACT */}

<div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

<h3 className="font-bold text-lg mb-6 flex items-center gap-2">

<User
size={20}
className="text-[#5b52f6]"
/>

Emergency Contact

</h3>

<div className="grid md:grid-cols-2 gap-6">

<div>

<label>

Contact Name

</label>

<input

name="emergencyContactName"

value={form.emergencyContactName}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div>

<label>

Relationship

</label>

<input

name="emergencyRelationship"

value={form.emergencyRelationship}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div className="md:col-span-2">

<label>

Emergency Phone

</label>

<input

name="emergencyContactPhone"

value={form.emergencyContactPhone}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

</div>

</div>

{/* ADDRESS */}

<div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

<h3 className="font-bold text-lg mb-6 flex items-center gap-2">

<Calendar
size={20}
className="text-[#5b52f6]"
/>

Address

</h3>

<div className="grid md:grid-cols-2 gap-6">

<div className="md:col-span-2">

<label>

Street Address

</label>

<textarea

name="address"

rows={3}

value={form.address}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3 resize-none"

/>

</div>

<div>

<label>

City

</label>

<input

name="city"

value={form.city}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div>

<label>

State

</label>

<input

name="state"

value={form.state}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

<div>

<label>

Pincode

</label>

<input

name="pincode"

value={form.pincode}

onChange={handleChange}

className="w-full mt-2 border rounded-xl px-4 py-3"

/>

</div>

</div>

</div>

{/* ACTIONS */}

<div className="flex justify-end gap-4 pb-8">

<button

type="button"

onClick={() => router.back()}

className="px-6 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 transition"

>

Cancel

</button>

<button

type="submit"

disabled={saving}

className="bg-[#5b52f6] hover:bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center gap-2 transition disabled:opacity-60"

>

{saving ? (

<>

<Loader2
size={18}
className="animate-spin"
/>

Saving...

</>

) : (

<>

<Save size={18}/>

Save Profile

</>

)}

</button>

</div>

</form>

    );

}