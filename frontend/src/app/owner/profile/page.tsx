'use client';

import {
  User,
  Shield,
  FileText,
  Download,
  UploadCloud,
  Eye,
  Phone,
  Mail,
  AlertTriangle,
} from 'lucide-react';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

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
    _id: string;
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

export default function OwnerProfilePage() {
  const router = useRouter();

  const [profile, setProfile] =
    useState<ProfileResponse | null>(null);

  const [document, setDocument] =
    useState<OwnerDocument | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [uploading, setUploading] =
    useState(false);

  const [error, setError] =
    useState('');

  const [uploadError, setUploadError] =
    useState('');

  // ============================================================
  // LOAD PROFILE
  // ============================================================

  useEffect(() => {
   async function initialize() {
  try {
    const profileData =
      await api<ProfileResponse>(
        '/owners/profile',
      );

    setProfile(profileData);

  } catch (err) {
    console.error(
      'Failed to load owner profile:',
      err,
    );

    setError(
      'Failed to load profile.',
    );

    setLoading(false);

    return;
  }

  try {
    const documentData =
      await api<OwnerDocument | null>(
        '/owner_docs',
      );

    setDocument(documentData);

  } catch (err) {
    console.error(
      'Failed to load owner identification:',
      err,
    );

    // A document failure should NOT
    // break the profile page.
    setDocument(null);

  } finally {
    setLoading(false);
  }
}

    initialize();
  }, []);

  // ============================================================
  // UPLOAD DOCUMENT
  // ============================================================

  async function handleUpload(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file =
      event.target.files?.[0];

    if (!file) {
      return;
    }

    setUploading(true);
    setUploadError('');

    try {
      const formData =
        new FormData();

      formData.append(
        'file',
        file,
      );

      const API_URL =
        process.env.NEXT_PUBLIC_API_URL;

      const token =
        localStorage.getItem(
          'token',
        );

      const response =
        await fetch(
          `${API_URL}/owner_docs/upload`,
          {
            method: 'POST',

            headers: token
              ? {
                  Authorization:
                    `Bearer ${token}`,
                }
              : undefined,

            body: formData,
          },
        );

      if (!response.ok) {
        const data =
          await response
            .json()
            .catch(() => null);

        throw new Error(
          data?.message ||
            'Failed to upload identification document.',
        );
      }

      const uploaded =
        await response.json();

      setDocument(uploaded);

      event.target.value = '';
    } catch (err) {
      console.error(err);

      setUploadError(
        err instanceof Error
          ? err.message
          : 'Failed to upload document.',
      );
    } finally {
      setUploading(false);
    }
  }

  // ============================================================
  // DELETE DOCUMENT
  // ============================================================

  async function handleDelete() {
    if (!document) {
      return;
    }

    const confirmed =
      window.confirm(
        'Delete your identification document?',
      );

    if (!confirmed) {
      return;
    }

    try {
      await api(
        `/owner_docs/${document._id}`,
        {
          method: 'DELETE',
        },
      );

      setDocument(null);
    } catch (err) {
      console.error(
        'Failed to delete document:',
        err,
      );

      alert(
        'Failed to delete document.',
      );
    }
  }

  // ============================================================
  // LOADING
  // ============================================================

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

  // ============================================================
  // ERROR
  // ============================================================

  if (error || !profile) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
        <h2 className="text-red-700 text-xl font-bold">
          Failed to load profile
        </h2>

        <p className="text-red-600 mt-2">
          {error}
        </p>
      </div>
    );
  }

  const { user } = profile;

  // ============================================================
  // PAGE
  // ============================================================

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">

      {/* ======================================================
          HEADER
          ====================================================== */}

      <div className="flex justify-between items-center">

        <h2 className="text-2xl font-bold text-slate-800">
          My Profile
        </h2>

        <button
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
          PROFILE CARD
          ====================================================== */}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="h-36 bg-gradient-to-r from-[#5b52f6] to-indigo-400" />

        <div className="px-8 pb-10 relative">

          <div className="flex flex-col sm:flex-row sm:items-end gap-6 -mt-14 mb-10">

            {/* PROFILE IMAGE */}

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
                    .charAt(0)
                    .toUpperCase()
                )}

              </div>

            </div>

            {/* NAME */}

            <div className="pb-2">

              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                {user.name}
              </h3>

              <p className="text-slate-500 font-medium mt-1">
                Property Owner
              </p>

            </div>

          </div>

          {/* ==================================================
              BASIC INFORMATION
              ================================================== */}

          <div className="space-y-6">

            <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">

              <User
                size={16}
                className="text-[#5b52f6]"
              />

              Account Information

            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

              {/* EMAIL */}

              <div>

                <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">

                  <Mail size={14} />

                  Email

                </p>

                <p className="text-sm font-medium text-slate-900 flex items-center gap-2">

                  {user.email}

                  {user.emailVerified && (
                    <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold">
                      Verified
                    </span>
                  )}

                </p>

              </div>

              {/* PHONE */}

              <div>

                <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">

                  <Phone size={14} />

                  Phone

                </p>

                <p className="text-sm font-medium text-slate-900 flex items-center gap-2">

                  {user.phone}

                  {user.phoneVerified && (
                    <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[10px] uppercase font-bold">
                      Verified
                    </span>
                  )}

                </p>

              </div>

            </div>

          </div>

          {/* ==================================================
              PASSWORD
              ================================================== */}

          <div className="pt-8 mt-8 border-t border-slate-100">

            <button
              className="text-[#5b52f6] text-sm font-semibold hover:underline flex items-center gap-2"
            >
              <Shield size={16} />

              Change Account Password
            </button>

          </div>

        </div>

      </div>

      {/* ======================================================
          IDENTIFICATION DOCUMENT
          ====================================================== */}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

        {/* HEADER */}

        <div className="p-6 md:px-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">

          <div>

            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">

              <FileText
                className="text-[#5b52f6]"
                size={20}
              />

              Identification

            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Upload one identification document
              associated with your owner account.
            </p>

          </div>

          {/* UPLOAD */}

          {!document && (
            <label
              htmlFor="owner-id-upload"
              className={`flex items-center gap-2 bg-[#5b52f6] text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition ${
                uploading
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:bg-indigo-600 cursor-pointer'
              }`}
            >

              <UploadCloud size={17} />

              {uploading
                ? 'Uploading...'
                : 'Upload ID'}

            </label>
          )}

          <input
            id="owner-id-upload"
            type="file"
            disabled={uploading}
            onChange={handleUpload}
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
          />

        </div>

        {/* UPLOAD ERROR */}

        {uploadError && (
          <div className="px-8 pt-5">

            <p className="text-sm text-red-600">
              {uploadError}
            </p>

          </div>
        )}

        {/* DOCUMENT */}

        {document ? (

          <div className="p-6 md:p-8">

            <div className="border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-4 hover:bg-slate-50 transition">

              <div className="flex items-center gap-4 min-w-0">

                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-[#5b52f6] flex items-center justify-center flex-shrink-0">

                  <FileText size={22} />

                </div>

                <div className="min-w-0">

                  <div className="flex items-center gap-2">

                    <p className="font-bold text-slate-900">
                      Aadhaar
                    </p>

                    {document.verified && (
                      <span className="text-[10px] uppercase font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">
                        Verified
                      </span>
                    )}

                  </div>

                  <p className="text-sm text-slate-500 truncate mt-1">
                    {document.originalName}
                  </p>

                  {document.createdAt && (
                    <p className="text-xs text-slate-400 mt-1">
                      Uploaded{' '}
                      {new Date(
                        document.createdAt,
                      ).toLocaleDateString(
                        'en-IN',
                      )}
                    </p>
                  )}

                </div>

              </div>

              {/* ACTIONS */}

              <div className="flex items-center gap-2 flex-shrink-0">

                <button
                  onClick={() =>
                    window.open(
                      document.url,
                      '_blank',
                    )
                  }
                  className="p-2 rounded-lg hover:bg-slate-100 transition"
                  title="View"
                >
                  <Eye size={18} />
                </button>

                <button
                  onClick={() =>
                    window.open(
                      document.url,
                      '_blank',
                    )
                  }
                  className="p-2 rounded-lg hover:bg-slate-100 transition"
                  title="Download"
                >
                  <Download size={18} />
                </button>

                <button
                  onClick={handleDelete}
                  className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition"
                  title="Delete"
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        ) : (

          /* EMPTY STATE */

          <div className="py-20 px-8 text-center">

            <FileText
              size={52}
              className="mx-auto text-slate-300 mb-4"
            />

            <h4 className="text-lg font-semibold text-slate-700">
              No identification document
            </h4>

            <p className="text-slate-500 mt-2 max-w-md mx-auto">
              Upload your Aadhaar or other
              identification document to
              associate it with your owner
              account.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}