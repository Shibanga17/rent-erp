'use client';

import {
  User,
  Shield,
  FileText,
  UploadCloud,
  Eye,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Briefcase,
  Globe,
  CheckCircle2,
  Clock3,
  Trash2,
  BadgeCheck,
} from 'lucide-react';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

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
    identityVerified?: boolean;
  };

  owner: {
    _id: string;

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

interface OwnerDocument {
  _id: string;
  userId: string;

  type: string;
  originalName: string;
  mimeType: string;
  size: number;

  url: string;
  publicId: string;

  verified: boolean;
  verifiedAt?: string;
  createdAt?: string;
}

/* ============================================================
   HELPERS
   ============================================================ */

function redact(value?: string) {
  if (!value) return 'Not provided';

  if (value.length <= 4) {
    return '••••';
  }

  return `${value.slice(0, 2)}${'•'.repeat(
    Math.max(3, value.length - 4),
  )}${value.slice(-2)}`;
}

function formatDate(date?: string) {
  if (!date) return 'Not provided';

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return 'Not provided';
  }

  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function formatFileSize(size: number) {
  if (!size) return '';

  if (size < 1024) {
    return `${size} B`;
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

/* ============================================================
   VERIFICATION BADGE
   ============================================================ */

function VerificationBadge({
  verified,
}: {
  verified?: boolean;
}) {
  if (verified) {
    return (
      <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full text-[10px] uppercase font-bold">
        <CheckCircle2 size={12} />
        Verified
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full text-[10px] uppercase font-bold">
      <Clock3 size={12} />
      Pending
    </span>
  );
}

/* ============================================================
   PAGE
   ============================================================ */

export default function OwnerProfilePage() {
  const router = useRouter();

  const [profile, setProfile] =
    useState<ProfileResponse | null>(null);

  const [identityDocument, setIdentityDocument] =
    useState<OwnerDocument | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [uploadingIdentity, setUploadingIdentity] =
    useState(false);

  const [error, setError] =
    useState('');

  const [uploadError, setUploadError] =
    useState('');

  /* ============================================================
     LOAD DATA
     ============================================================ */

  useEffect(() => {
    async function initialize() {
      try {
        const profileData =
          await api<ProfileResponse>(
            '/owners/profile',
          );

        console.log(
          'OWNER PROFILE RESPONSE:',
          profileData,
        );

        setProfile(profileData);
      } catch (err) {
        console.error(
          'Failed to load owner profile:',
          err,
        );

        setError(
          'Failed to load owner profile.',
        );

        setLoading(false);
        return;
      }

      try {
        const documentData =
          await api<OwnerDocument | null>(
            '/owner_docs',
          );

        setIdentityDocument(
          documentData,
        );
      } catch (err) {
        console.error(
          'Failed to load identification:',
          err,
        );

        setIdentityDocument(null);
      }

      setLoading(false);
    }

    initialize();
  }, []);

  /* ============================================================
     UPLOAD IDENTIFICATION
     ============================================================ */

  async function handleIdentityUpload(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file =
      event.target.files?.[0];

    if (!file) return;

    setUploadingIdentity(true);
    setUploadError('');

    try {
      const formData = new FormData();

      formData.append(
        'file',
        file,
      );

      const uploaded =
        await api<OwnerDocument>(
          '/owner_docs/upload',
          {
            method: 'POST',
            body: formData,
          },
        );

      setIdentityDocument(
        uploaded,
      );

      event.target.value = '';
    } catch (err) {
      console.error(err);

      setUploadError(
        err instanceof Error
          ? err.message
          : 'Failed to upload identification.',
      );
    } finally {
      setUploadingIdentity(false);
    }
  }

  /* ============================================================
     DELETE IDENTIFICATION
     ============================================================ */

  async function handleDeleteIdentity() {
    if (!identityDocument) return;

    const confirmed =
      window.confirm(
        'Delete your identification document?',
      );

    if (!confirmed) return;

    try {
      await api(
        `/owner_docs/${identityDocument._id}`,
        {
          method: 'DELETE',
        },
      );

      setIdentityDocument(null);
    } catch (err) {
      console.error(err);

      alert(
        'Failed to delete identification document.',
      );
    }
  }

  /* ============================================================
     LOADING
     ============================================================ */

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">

        <div className="text-center">

          <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-[#5b52f6] animate-spin mx-auto mb-5" />

          <p className="text-slate-500">
            Loading profile...
          </p>

        </div>

      </div>
    );
  }

  /* ============================================================
     ERROR
     ============================================================ */

  if (error || !profile) {
    return (
      <div className="max-w-5xl mx-auto">

        <div className="bg-red-50 border border-red-200 rounded-2xl p-8">

          <h2 className="text-red-700 text-xl font-bold">
            Failed to load profile
          </h2>

          <p className="text-red-600 mt-2">
            {error}
          </p>

        </div>

      </div>
    );
  }

  const { user, owner } = profile;

  /* ============================================================
     PAGE
     ============================================================ */

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">

      {/* ======================================================
          PAGE HEADER
          ====================================================== */}

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-2xl font-bold text-slate-800">
            Owner Profile
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Your personal information and
            identification verification.
          </p>

        </div>

        <button
          type="button"
          onClick={() =>
            router.push(
              '/owner/profile/edit',
            )
          }
          className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-50 transition shadow-sm"
        >
          Edit Profile
        </button>

      </div>

      {/* ======================================================
          OWNER INFORMATION
          ====================================================== */}

      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="h-36 bg-gradient-to-r from-[#5b52f6] to-indigo-400" />

        <div className="px-8 pb-10 relative">

          {/* PROFILE HEADER */}

          <div className="flex flex-col sm:flex-row sm:items-end gap-6 -mt-14 mb-10">

            <div className="w-28 h-28 rounded-2xl bg-white p-1.5 shadow-sm border border-slate-100">

              <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl flex items-center justify-center text-5xl font-bold text-[#5b52f6] overflow-hidden">

                {user.profilePicture ? (
                  <img
                    src={user.profilePicture}
                    alt={user.name}
                    className="w-full h-full rounded-xl object-cover"
                  />
                ) : (
                  user.name
                    ?.charAt(0)
                    .toUpperCase()
                )}

              </div>

            </div>

            <div className="pb-2">

              <div className="flex items-center gap-3">

                <h3 className="text-3xl font-extrabold text-slate-900">
                  {user.name}
                </h3>

                {user.identityVerified && (
                  <BadgeCheck
                    size={22}
                    className="text-emerald-500"
                  />
                )}

              </div>

              <p className="text-slate-500 font-medium mt-1">
                Property Owner
              </p>

            </div>

          </div>

          {/* PERSONAL INFORMATION */}

          <div className="space-y-8">

            <div>

              <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 text-slate-700">

                <User
                  size={16}
                  className="text-[#5b52f6]"
                />

                Personal Information

              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7 mt-6">

                {/* NAME */}

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1">
                    Full Name
                  </p>

                  <p className="text-sm font-medium text-slate-900">
                    {user.name ||
                      'Not provided'}
                  </p>

                </div>

                {/* NATIONALITY */}

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">
                    <Globe size={14} />
                    Nationality
                  </p>

                  <p className="text-sm font-medium text-slate-900">
                    {owner.nationality ||
                      'Not provided'}
                  </p>

                </div>

                {/* DOB */}

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">
                    <Calendar size={14} />
                    Date of Birth
                  </p>

                  <p className="text-sm font-medium text-slate-900">
                    {formatDate(owner.dob)}
                  </p>

                </div>

                {/* GENDER */}

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1">
                    Gender
                  </p>

                  <p className="text-sm font-medium text-slate-900">
                    {owner.gender ||
                      'Not provided'}
                  </p>

                </div>

                {/* OCCUPATION */}

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">
                    <Briefcase size={14} />
                    Occupation
                  </p>

                  <p className="text-sm font-medium text-slate-900">
                    {owner.occupation ||
                      'Not provided'}
                  </p>

                </div>

                {/* OCCUPATION DETAIL */}

                {owner.occupationDetail && (
                  <div>

                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">
                      Occupation Details
                    </p>

                    <p className="text-sm font-medium text-slate-900">
                      {owner.occupationDetail}
                    </p>

                  </div>
                )}

                {/* COMPANY */}

                {owner.companyName && (
                  <div>

                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">
                      Company / Business
                    </p>

                    <p className="text-sm font-medium text-slate-900">
                      {owner.companyName}
                    </p>

                  </div>
                )}

                {/* COMPANY ADDRESS */}

                {owner.companyAddress && (
                  <div>

                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">
                      Company Address
                    </p>

                    <p className="text-sm font-medium text-slate-900">
                      {owner.companyAddress}
                    </p>

                  </div>
                )}

              </div>

            </div>

            {/* EMERGENCY CONTACT */}

            {(owner.emergencyContactName ||
              owner.emergencyContactPhone ||
              owner.emergencyRelationship) && (

              <div>

                <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 text-slate-700">

                  <Phone
                    size={16}
                    className="text-[#5b52f6]"
                  />

                  Emergency Contact

                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-7 mt-6">

                  <div>

                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">
                      Name
                    </p>

                    <p className="text-sm font-medium text-slate-900">
                      {owner.emergencyContactName ||
                        'Not provided'}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">
                      Relationship
                    </p>

                    <p className="text-sm font-medium text-slate-900">
                      {owner.emergencyRelationship ||
                        'Not provided'}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">
                      Phone
                    </p>

                    <p className="text-sm font-medium text-slate-900">
                      {redact(
                        owner.emergencyContactPhone,
                      )}
                    </p>

                  </div>

                </div>

              </div>

            )}

            {/* CONTACT */}

            <div>

              <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 text-slate-700">

                <Phone
                  size={16}
                  className="text-[#5b52f6]"
                />

                Contact Information

              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7 mt-6">

                {/* EMAIL */}

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">
                    <Mail size={14} />
                    Email
                  </p>

                  <div className="flex items-center gap-2">

                    <p className="text-sm font-medium text-slate-900">
                      {user.email}
                    </p>

                    <VerificationBadge
                      verified={
                        user.emailVerified
                      }
                    />

                  </div>

                </div>

                {/* PHONE */}

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">
                    <Phone size={14} />
                    Phone
                  </p>

                  <div className="flex items-center gap-2">

                    <p className="text-sm font-medium text-slate-900">
                      {redact(user.phone)}
                    </p>

                    <VerificationBadge
                      verified={
                        user.phoneVerified
                      }
                    />

                  </div>

                </div>

              </div>

            </div>

            {/* ADDRESS */}

            <div>

              <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3 text-slate-700">

                <MapPin
                  size={16}
                  className="text-[#5b52f6]"
                />

                Address

              </h4>

              <div className="mt-6 bg-slate-50 rounded-2xl p-5">

                <p className="text-sm font-medium text-slate-800">
                  {owner.address ||
                    'Address not provided'}
                </p>

                <p className="text-sm text-slate-500 mt-1">

                  {[
                    owner.city,
                    owner.state,
                  ]
                    .filter(Boolean)
                    .join(', ')}

                  {owner.pincode && (
                    <>
                      {' '}
                      • {redact(owner.pincode)}
                    </>
                  )}

                </p>

              </div>

            </div>

          </div>

          {/* PASSWORD */}

          <div className="pt-8 mt-8 border-t border-slate-100">

            <button
              type="button"
              className="text-[#5b52f6] text-sm font-semibold hover:underline flex items-center gap-2"
            >
              <Shield size={16} />
              Change Account Password
            </button>

          </div>

        </div>

      </section>

      {/* ======================================================
          IDENTIFICATION
          ====================================================== */}

      <section className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="p-6 md:px-8 border-b border-slate-100 bg-slate-50/50">

          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

            <div>

              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">

                <FileText
                  className="text-[#5b52f6]"
                  size={20}
                />

                Identification

              </h3>

              <p className="text-sm text-slate-500 mt-1">
                Your government-issued
                identification document.
              </p>

            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500">

              <Shield size={15} />

              Sensitive information is protected.

            </div>

          </div>

        </div>

        {uploadError && (
          <div className="px-8 pt-5">

            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">
              {uploadError}
            </div>

          </div>
        )}

        <div className="p-6 md:p-8">

          <div className="flex justify-between items-start mb-5">

            <div>

              <h4 className="font-bold text-slate-800">
                Government Identification
              </h4>

              <p className="text-sm text-slate-500 mt-1">
                One government-issued
                identification document.
              </p>

            </div>

            {!identityDocument && (
              <label
                htmlFor="owner-id-upload"
                className={`flex items-center gap-2 bg-[#5b52f6] text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition ${
                  uploadingIdentity
                    ? 'opacity-50 cursor-not-allowed'
                    : 'hover:bg-indigo-600 cursor-pointer'
                }`}
              >

                <UploadCloud size={17} />

                {uploadingIdentity
                  ? 'Uploading...'
                  : 'Upload ID'}

              </label>
            )}

            <input
              id="owner-id-upload"
              type="file"
              disabled={uploadingIdentity}
              onChange={
                handleIdentityUpload
              }
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
            />

          </div>

          {identityDocument ? (

            <div className="border border-slate-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-5">

              <div className="flex items-center gap-4 min-w-0">

                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-[#5b52f6] flex items-center justify-center flex-shrink-0">

                  <FileText size={22} />

                </div>

                <div className="min-w-0">

                  <div className="flex items-center gap-2 flex-wrap">

                    <p className="font-bold text-slate-900">
                      Government ID
                    </p>

                    <VerificationBadge
                      verified={
                        identityDocument.verified
                      }
                    />

                  </div>

                  <p className="text-sm text-slate-500 truncate mt-1">
                    {identityDocument.originalName}
                  </p>

                  <p className="text-xs text-slate-400 mt-1">

                    {formatFileSize(
                      identityDocument.size,
                    )}

                    {' • '}

                    Uploaded{' '}

                    {formatDate(
                      identityDocument.createdAt,
                    )}

                  </p>

                </div>

              </div>

              <div className="flex items-center gap-2 flex-shrink-0">

                <button
                  type="button"
                  onClick={() =>
                    window.open(
                      identityDocument.url,
                      '_blank',
                    )
                  }
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 text-sm font-medium"
                >
                  <Eye size={17} />
                  View
                </button>

                <button
                  type="button"
                  onClick={
                    handleDeleteIdentity
                  }
                  className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                  title="Delete"
                >
                  <Trash2 size={17} />
                </button>

              </div>

            </div>

          ) : (

            <div className="border border-dashed border-slate-300 rounded-2xl py-12 text-center">

              <FileText
                size={42}
                className="mx-auto text-slate-300 mb-3"
              />

              <p className="font-semibold text-slate-700">
                No identification uploaded
              </p>

              <p className="text-sm text-slate-500 mt-1">
                Upload Aadhaar, Passport, Voter ID,
                or another accepted government ID.
              </p>

            </div>

          )}

        </div>

        {/* PRIVACY */}

        <div className="border-t border-slate-100 bg-slate-50 px-6 md:px-8 py-5">

          <div className="flex gap-3">

            <Shield
              size={18}
              className="text-[#5b52f6] mt-0.5 flex-shrink-0"
            />

            <div>

              <p className="text-sm font-semibold text-slate-700">
                Verification & Privacy
              </p>

              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Your submitted identification document
                may be reviewed by RentERP administrators
                for verification. Sensitive information is
                not displayed publicly.
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}