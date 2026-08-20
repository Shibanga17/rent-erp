"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  User,
  Briefcase,
  Calendar,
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

  owner: {
    aadhaar?: string;
    dob?: string;
    gender?: string;
    nationality?: string;

    occupation?: string;
    occupationDetail?: string;

    companyName?: string;
    companyAddress?: string;

    emergencyContactName?: string;
    emergencyRelationship?: string;
    emergencyContactPhone?: string;

    address?: string;
    city?: string;
    state?: string;
    pincode?: string;

    profileCompleted?: boolean;
  };
}

export default function ProfileForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    // ==========================
    // USER
    // ==========================

    name: "",
    email: "",
    phone: "",
    profilePicture: "",

    // ==========================
    // OWNER
    // ==========================

    aadhaar: "",
    dob: "",
    gender: "",
    nationality: "Indian",

    // ==========================
    // PROFESSIONAL
    // ==========================

    occupation: "",
    occupationDetail: "",
    companyName: "",
    companyAddress: "",

    // ==========================
    // EMERGENCY
    // ==========================

    emergencyContactName: "",
    emergencyRelationship: "",
    emergencyContactPhone: "",

    // ==========================
    // ADDRESS
    // ==========================

    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  // ============================================================
  // LOAD PROFILE
  // ============================================================

  useEffect(() => {
    async function loadProfile() {
      try {
        const data =
          await api<ProfileResponse>(
            "/owners/profile",
          );

        setForm({
          // USER

          name: data.user.name ?? "",
          email: data.user.email ?? "",
          phone: data.user.phone ?? "",
          profilePicture:
            data.user.profilePicture ?? "",

          // OWNER

          aadhaar:
            data.owner.aadhaar ?? "",

          dob: data.owner.dob
            ? data.owner.dob.substring(0, 10)
            : "",

          gender:
            data.owner.gender ?? "",

          nationality:
            data.owner.nationality ??
            "Indian",

          // PROFESSIONAL

          occupation:
            data.owner.occupation ?? "",

          occupationDetail:
            data.owner.occupationDetail ??
            "",

          companyName:
            data.owner.companyName ?? "",

          companyAddress:
            data.owner.companyAddress ??
            "",

          // EMERGENCY

          emergencyContactName:
            data.owner
              .emergencyContactName ?? "",

          emergencyRelationship:
            data.owner
              .emergencyRelationship ?? "",

          emergencyContactPhone:
            data.owner
              .emergencyContactPhone ?? "",

          // ADDRESS

          address:
            data.owner.address ?? "",

          city:
            data.owner.city ?? "",

          state:
            data.owner.state ?? "",

          pincode:
            data.owner.pincode ?? "",
        });
      } catch (error) {
        console.error(
          "Failed to load owner profile:",
          error,
        );
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  // ============================================================
  // HANDLE CHANGE
  // ============================================================

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
        HTMLSelectElement |
        HTMLTextAreaElement
    >,
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  // ============================================================
  // SAVE PROFILE
  // ============================================================

 async function handleSubmit(
  e: React.FormEvent,
) {
  e.preventDefault();

  setSaving(true);

  try {
    const payload: Record<string, string> = {};

    Object.entries(form).forEach(
      ([key, value]) => {
        // Only send fields that actually have a value
        if (
          typeof value === "string" &&
          value.trim() !== ""
        ) {
          payload[key] = value.trim();
        }
      },
    );

    await api(
      "/owners/profile",
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
    );

    router.push("/owner/profile");
  } catch (error) {
    console.error(
      "Failed to update owner profile:",
      error,
    );
  } finally {
    setSaving(false);
  }
}

  // ============================================================
  // LOADING
  // ============================================================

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

  // ============================================================
  // FORM
  // ============================================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      {/* ======================================================
          HEADER
      ====================================================== */}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-[#5b52f6] to-indigo-400 h-32" />

        <div className="px-8 pb-8 -mt-12">
          <div className="w-24 h-24 rounded-2xl bg-white shadow border p-1">
            <div className="w-full h-full rounded-xl bg-indigo-100 flex items-center justify-center text-4xl font-bold text-[#5b52f6]">
              {form.name
                .charAt(0)
                .toUpperCase()}
            </div>
          </div>

          <h2 className="text-3xl font-bold mt-5">
            Edit Profile
          </h2>

          <p className="text-slate-500">
            Update your owner information
            below.
          </p>
        </div>
      </div>

      {/* ======================================================
          PERSONAL INFORMATION
      ====================================================== */}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
          <User
            size={20}
            className="text-[#5b52f6]"
          />

          Personal Information
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {/* NAME */}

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

          {/* EMAIL */}

          <div>
            <label className="text-sm font-medium">
              Email
            </label>

            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />
          </div>

          {/* PHONE */}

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

          {/* AADHAAR */}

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

          {/* DOB */}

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

          {/* GENDER */}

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

              <option value="Male">
                Male
              </option>

              <option value="Female">
                Female
              </option>

              <option value="Other">
                Other
              </option>
            </select>
          </div>

          {/* NATIONALITY */}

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

      {/* ======================================================
          PROFESSIONAL INFORMATION
      ====================================================== */}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
          <Briefcase
            size={20}
            className="text-[#5b52f6]"
          />

          Professional Information
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {/* OCCUPATION */}

          <div>
            <label className="text-sm font-medium">
              Occupation
            </label>

            <input
              name="occupation"
              value={form.occupation}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
              placeholder="e.g. Business Owner"
            />
          </div>

          {/* OCCUPATION DETAIL */}

          <div>
            <label className="text-sm font-medium">
              Occupation Detail
            </label>

            <input
              name="occupationDetail"
              value={
                form.occupationDetail
              }
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />
          </div>

          {/* COMPANY */}

          <div>
            <label className="text-sm font-medium">
              Company Name
            </label>

            <input
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />
          </div>

          {/* COMPANY ADDRESS */}

          <div>
            <label className="text-sm font-medium">
              Company Address
            </label>

            <input
              name="companyAddress"
              value={
                form.companyAddress
              }
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />
          </div>
        </div>
      </div>

      {/* ======================================================
          EMERGENCY CONTACT
      ====================================================== */}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
          <User
            size={20}
            className="text-[#5b52f6]"
          />

          Emergency Contact
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {/* CONTACT NAME */}

          <div>
            <label className="text-sm font-medium">
              Contact Name
            </label>

            <input
              name="emergencyContactName"
              value={
                form.emergencyContactName
              }
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />
          </div>

          {/* RELATIONSHIP */}

          <div>
            <label className="text-sm font-medium">
              Relationship
            </label>

            <input
              name="emergencyRelationship"
              value={
                form.emergencyRelationship
              }
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />
          </div>

          {/* PHONE */}

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
              Emergency Phone
            </label>

            <input
              name="emergencyContactPhone"
              value={
                form.emergencyContactPhone
              }
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />
          </div>
        </div>
      </div>

      {/* ======================================================
          ADDRESS
      ====================================================== */}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
          <Calendar
            size={20}
            className="text-[#5b52f6]"
          />

          Address
        </h3>

        <div className="grid md:grid-cols-2 gap-6">
          {/* STREET */}

          <div className="md:col-span-2">
            <label className="text-sm font-medium">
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

          {/* CITY */}

          <div>
            <label className="text-sm font-medium">
              City
            </label>

            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />
          </div>

          {/* STATE */}

          <div>
            <label className="text-sm font-medium">
              State
            </label>

            <input
              name="state"
              value={form.state}
              onChange={handleChange}
              className="w-full mt-2 border rounded-xl px-4 py-3"
            />
          </div>

          {/* PINCODE */}

          <div>
            <label className="text-sm font-medium">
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

      {/* ======================================================
          ACTIONS
      ====================================================== */}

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
              <Save size={18} />

              Save Profile
            </>
          )}
        </button>
      </div>
    </form>
  );
}