
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  User,
  Briefcase,
  Loader2,
  Save,
  MapPin,
  Phone,
  Mail,
  Globe,
  Shield,
} from 'lucide-react';

import { api } from '@/lib/api';

/* ============================================================
   TYPES
   ============================================================ */

interface ProfileResponse {
  user: {
    _id: string;
    name: string;
    email: string;
    phone: string;
    profilePicture?: string;
    emailVerified?: boolean;
    phoneVerified?: boolean;
  };

  owner: {
    _id?: string;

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

interface ProfileFormState {
  name: string;
  email: string;
  phone: string;

  dob: string;
  gender: string;
  nationality: string;

  occupation: string;
  occupationDetail: string;
  companyName: string;
  companyAddress: string;

  emergencyContactName: string;
  emergencyRelationship: string;
  emergencyContactPhone: string;

  address: string;
  city: string;
  state: string;
  pincode: string;
}

/* ============================================================
   INPUT
   ============================================================ */

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none transition bg-white focus:border-[#5b52f6] focus:ring-2 focus:ring-indigo-100"
      />
    </div>
  );
}

/* ============================================================
   PAGE
   ============================================================ */

export default function ProfileForm() {
  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [error, setError] =
    useState('');

  const [success, setSuccess] =
    useState('');

  const [profile, setProfile] =
    useState<ProfileResponse | null>(null);

  const [form, setForm] =
    useState<ProfileFormState>({
      name: '',
      email: '',
      phone: '',

      dob: '',
      gender: '',
      nationality: 'Indian',

      occupation: '',
      occupationDetail: '',
      companyName: '',
      companyAddress: '',

      emergencyContactName: '',
      emergencyRelationship: '',
      emergencyContactPhone: '',

      address: '',
      city: '',
      state: '',
      pincode: '',
    });

  /* ============================================================
     LOAD PROFILE
     ============================================================ */

  useEffect(() => {
    async function loadProfile() {
      try {
        const data =
          await api<ProfileResponse>(
            '/owners/profile',
          );

        console.log(
          'PROFILE LOADED INTO FORM:',
          data,
        );

        setProfile(data);

        setForm({
          name:
            data.user?.name ?? '',

          email:
            data.user?.email ?? '',

          phone:
            data.user?.phone ?? '',

          dob:
            data.owner?.dob
              ? data.owner.dob.substring(0, 10)
              : '',

          gender:
            data.owner?.gender ?? '',

          nationality:
            data.owner?.nationality ??
            'Indian',

          occupation:
            data.owner?.occupation ?? '',

          occupationDetail:
            data.owner?.occupationDetail ?? '',

          companyName:
            data.owner?.companyName ?? '',

          companyAddress:
            data.owner?.companyAddress ?? '',

          emergencyContactName:
            data.owner?.emergencyContactName ?? '',

          emergencyRelationship:
            data.owner?.emergencyRelationship ?? '',

          emergencyContactPhone:
            data.owner?.emergencyContactPhone ?? '',

          address:
            data.owner?.address ?? '',

          city:
            data.owner?.city ?? '',

          state:
            data.owner?.state ?? '',

          pincode:
            data.owner?.pincode ?? '',
        });
      } catch (err) {
        console.error(
          'Failed to load owner profile:',
          err,
        );

        setError(
          'Failed to load your profile. Please try again.',
        );
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  /* ============================================================
     HANDLE INPUT
     ============================================================ */

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
        HTMLSelectElement |
        HTMLTextAreaElement
    >,
  ) {
    const {
      name,
      value,
    } = e.target;

    setForm(previous => ({
      ...previous,
      [name]: value,
    }));
  }

  /* ============================================================
     SAVE PROFILE
     ============================================================ */

  async function handleSubmit(
    e: React.FormEvent,
  ) {
    e.preventDefault();

    if (saving) return;

    setSaving(true);
    setError('');
    setSuccess('');

    /*
     * IMPORTANT:
     * Build the payload explicitly.
     *
     * Do NOT use Object.entries(form)
     * and do NOT remove empty fields.
     *
     * This guarantees that every field
     * from the form reaches the backend.
     */

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),

      dob: form.dob || '',
      gender: form.gender.trim(),
      nationality: form.nationality.trim(),

      occupation:
        form.occupation.trim(),

      occupationDetail:
        form.occupationDetail.trim(),

      companyName:
        form.companyName.trim(),

      companyAddress:
        form.companyAddress.trim(),

      emergencyContactName:
        form.emergencyContactName.trim(),

      emergencyRelationship:
        form.emergencyRelationship.trim(),

      emergencyContactPhone:
        form.emergencyContactPhone.trim(),

      address:
        form.address.trim(),

      city:
        form.city.trim(),

      state:
        form.state.trim(),

      pincode:
        form.pincode.trim(),
    };

    console.log(
      '====================================',
    );

    console.log(
      'PROFILE UPDATE PAYLOAD:',
      payload,
    );

    console.log(
      '====================================',
    );

    try {
      /*
       * Send update to backend.
       */

      const updated =
        await api<ProfileResponse>(
          '/owners/profile',
          {
            method: 'PATCH',

            headers: {
              'Content-Type':
                'application/json',
            },

            body: JSON.stringify(
              payload,
            ),
          },
        );

      console.log(
        'PROFILE UPDATE RESPONSE:',
        updated,
      );

      /*
       * If backend returned updated data,
       * immediately put it into the form.
       */

      if (updated) {
        setProfile(updated);

        setForm({
          name:
            updated.user?.name ?? '',

          email:
            updated.user?.email ?? '',

          phone:
            updated.user?.phone ?? '',

          dob:
            updated.owner?.dob
              ? updated.owner.dob.substring(
                  0,
                  10,
                )
              : '',

          gender:
            updated.owner?.gender ?? '',

          nationality:
            updated.owner?.nationality ??
            'Indian',

          occupation:
            updated.owner?.occupation ?? '',

          occupationDetail:
            updated.owner?.occupationDetail ??
            '',

          companyName:
            updated.owner?.companyName ?? '',

          companyAddress:
            updated.owner?.companyAddress ??
            '',

          emergencyContactName:
            updated.owner
              ?.emergencyContactName ?? '',

          emergencyRelationship:
            updated.owner
              ?.emergencyRelationship ?? '',

          emergencyContactPhone:
            updated.owner
              ?.emergencyContactPhone ?? '',

          address:
            updated.owner?.address ?? '',

          city:
            updated.owner?.city ?? '',

          state:
            updated.owner?.state ?? '',

          pincode:
            updated.owner?.pincode ?? '',
        });
      }

      setSuccess(
        'Profile updated successfully.',
      );

      /*
       * Give us time to see the success message.
       * Then reload the actual profile page.
       */

      setTimeout(() => {
        router.push(
          '/owner/profile',
        );
      }, 1000);
    } catch (err) {
      console.error(
        'PROFILE UPDATE FAILED:',
        err,
      );

      setError(
        err instanceof Error
          ? err.message
          : 'Failed to update profile.',
      );
    } finally {
      setSaving(false);
    }
  }

  /* ============================================================
     LOADING
     ============================================================ */

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2
          className="animate-spin text-[#5b52f6]"
          size={38}
        />
      </div>
    );
  }

  /* ============================================================
     ERROR
     ============================================================ */

  if (!profile) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
        <h2 className="font-bold text-red-700">
          Unable to load profile
        </h2>

        <p className="text-sm text-red-600 mt-2">
          {error}
        </p>

        <button
          type="button"
          onClick={() =>
            router.push(
              '/owner/profile',
            )
          }
          className="mt-4 text-sm font-semibold text-red-700 underline"
        >
          Back to profile
        </button>
      </div>
    );
  }

  /* ============================================================
     FORM
     ============================================================ */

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

          <div className="w-24 h-24 rounded-2xl bg-white shadow border border-slate-100 p-1">

            <div className="w-full h-full rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center text-4xl font-bold text-[#5b52f6] overflow-hidden">

              {profile.user.profilePicture ? (
                <img
                  src={
                    profile.user.profilePicture
                  }
                  alt={
                    profile.user.name
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                form.name
                  .charAt(0)
                  .toUpperCase()
              )}

            </div>

          </div>

          <h2 className="text-3xl font-bold mt-5 text-slate-900">
            Edit Profile
          </h2>

          <p className="text-slate-500 mt-1">
            Update your personal and owner
            information.
          </p>

        </div>

      </div>

      {/* ======================================================
          MESSAGES
          ====================================================== */}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-5 py-4 text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-5 py-4 text-sm">
          {success}
        </div>
      )}

      {/* ======================================================
          PERSONAL INFORMATION
          ====================================================== */}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

        <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-slate-800">
          <User
            size={20}
            className="text-[#5b52f6]"
          />

          Personal Information
        </h3>

        <p className="text-sm text-slate-500 mb-6">
          Basic information associated with
          your owner account.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <Field
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
          />

          <div>
            <label
              htmlFor="email"
              className="text-sm font-medium text-slate-700 flex items-center gap-2"
            >
              <Mail size={14} />
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#5b52f6] focus:ring-2 focus:ring-indigo-100"
            />

            {profile.user.emailVerified && (
              <p className="text-xs text-emerald-600 mt-2">
                ✓ Email verified
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="text-sm font-medium text-slate-700 flex items-center gap-2"
            >
              <Phone size={14} />
              Phone
            </label>

            <input
              id="phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#5b52f6] focus:ring-2 focus:ring-indigo-100"
            />

            {profile.user.phoneVerified && (
              <p className="text-xs text-emerald-600 mt-2">
                ✓ Phone verified
              </p>
            )}
          </div>

          <Field
            label="Date of Birth"
            name="dob"
            type="date"
            value={form.dob}
            onChange={handleChange}
          />

          <div>
            <label
              htmlFor="gender"
              className="text-sm font-medium text-slate-700"
            >
              Gender
            </label>

            <select
              id="gender"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 bg-white outline-none focus:border-[#5b52f6] focus:ring-2 focus:ring-indigo-100"
            >
              <option value="">
                Select gender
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

          <div>
            <label
              htmlFor="nationality"
              className="text-sm font-medium text-slate-700 flex items-center gap-2"
            >
              <Globe size={14} />
              Nationality
            </label>

            <input
              id="nationality"
              name="nationality"
              value={form.nationality}
              onChange={handleChange}
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#5b52f6] focus:ring-2 focus:ring-indigo-100"
            />
          </div>

        </div>

        <div className="mt-7 bg-indigo-50 border border-indigo-100 rounded-2xl p-4 flex gap-3">

          <Shield
            size={18}
            className="text-[#5b52f6] mt-0.5 flex-shrink-0"
          />

          <div>
            <p className="text-sm font-semibold text-indigo-900">
              Identification is managed separately
            </p>

            <p className="text-xs text-indigo-700 mt-1">
              Your government identification
              document is uploaded and verified
              from your main profile page.
            </p>
          </div>

        </div>

      </div>

      {/* ======================================================
          PROFESSIONAL
          ====================================================== */}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

        <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-slate-800">
          <Briefcase
            size={20}
            className="text-[#5b52f6]"
          />

          Professional Information
        </h3>

        <p className="text-sm text-slate-500 mb-6">
          Information about your occupation or
          business.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <Field
            label="Occupation"
            name="occupation"
            value={form.occupation}
            onChange={handleChange}
            placeholder="e.g. Business Owner"
          />

          <Field
            label="Occupation Detail"
            name="occupationDetail"
            value={
              form.occupationDetail
            }
            onChange={handleChange}
            placeholder="Additional details"
          />

          <Field
            label="Company / Business Name"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="Company or business name"
          />

          <Field
            label="Company / Business Address"
            name="companyAddress"
            value={
              form.companyAddress
            }
            onChange={handleChange}
            placeholder="Company address"
          />

        </div>

      </div>

      {/* ======================================================
          EMERGENCY CONTACT
          ====================================================== */}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

        <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-slate-800">

          <User
            size={20}
            className="text-[#5b52f6]"
          />

          Emergency Contact

        </h3>

        <p className="text-sm text-slate-500 mb-6">
          Someone we can contact in case of an
          emergency.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <Field
            label="Contact Name"
            name="emergencyContactName"
            value={
              form.emergencyContactName
            }
            onChange={handleChange}
            placeholder="Full name"
          />

          <Field
            label="Relationship"
            name="emergencyRelationship"
            value={
              form.emergencyRelationship
            }
            onChange={handleChange}
            placeholder="e.g. Father, Mother, Spouse"
          />

          <div className="md:col-span-2">

            <Field
              label="Emergency Phone"
              name="emergencyContactPhone"
              value={
                form.emergencyContactPhone
              }
              onChange={handleChange}
              placeholder="Emergency contact number"
            />

          </div>

        </div>

      </div>

      {/* ======================================================
          ADDRESS
          ====================================================== */}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">

        <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-slate-800">

          <MapPin
            size={20}
            className="text-[#5b52f6]"
          />

          Address

        </h3>

        <p className="text-sm text-slate-500 mb-6">
          Your current residential address.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="md:col-span-2">

            <label
              htmlFor="address"
              className="text-sm font-medium text-slate-700"
            >
              Street Address
            </label>

            <textarea
              id="address"
              name="address"
              rows={3}
              value={form.address}
              onChange={handleChange}
              placeholder="House number, street, locality..."
              className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 resize-none outline-none focus:border-[#5b52f6] focus:ring-2 focus:ring-indigo-100"
            />

          </div>

          <Field
            label="City"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
          />

          <Field
            label="State"
            name="state"
            value={form.state}
            onChange={handleChange}
            placeholder="State"
          />

          <Field
            label="Pincode"
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            placeholder="Pincode"
          />

        </div>

      </div>

      {/* ======================================================
          ACTIONS
          ====================================================== */}

      <div className="flex flex-col sm:flex-row justify-end gap-3 pb-8">

        <button
          type="button"
          onClick={() =>
            router.push(
              '/owner/profile',
            )
          }
          className="px-6 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 transition font-medium text-slate-700"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="bg-[#5b52f6] hover:bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition disabled:opacity-60"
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
