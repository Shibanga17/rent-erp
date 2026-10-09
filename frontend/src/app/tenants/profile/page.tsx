'use client';

import {
  User,
  Shield,
  FileText,
  Download,
  UploadCloud,
  Eye,
  Droplet,
  Calendar,
  Briefcase,
  Phone,
  Mail,
  AlertTriangle,
} from 'lucide-react';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { TenantDocument } from '@/types/document';
import DocumentUploader from '@/components/profile/DocumentUploader';
import { useRouter } from 'next/navigation';

interface ProfileResponse {
  user: {
    _id: string;
    name: string;
    email: string;
    phone: string;
    profilePicture?: string;
    profileCompleted?: boolean;
    emailVerified?: boolean;
    phoneVerified?: boolean;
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
  } | null;
}

export default function ProfilePage() {
  const router = useRouter();

  const [profile, setProfile] =
    useState<ProfileResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState('');

  const [documents, setDocuments] =
    useState<TenantDocument[]>([]);

    async function loadDocuments() {

        try {

            const docs =
                await api<TenantDocument[]>(
                    "/tenant_docs"
                );

            setDocuments(docs);

        } catch (err) {

            console.error(err);

        }

    }

useEffect(() => {

    async function loadProfile() {

        try {

            const data =
                await api<ProfileResponse>(
                    "/tenants/profile"
                );

            setProfile(data);

        } catch {

            setError(
                "Failed to load profile."
            );

        }

    }



    async function initialize() {

        try {

            await Promise.all([
                loadProfile(),
                loadDocuments(),
            ]);

        } finally {

            setLoading(false);

        }

    }

    initialize();

}, []);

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
const tenant = profile.tenant ?? {};

  const formatDate = (
    date?: string,
  ) => {
    if (!date) return 'Not provided';

    return new Date(
      date,
    ).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const profileTitle =
    tenant.occupationType
      ? `${tenant.occupationType} • Tenant`
      : 'Tenant';

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* 
      {!user.profileCompleted && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-center justify-between">

          <div className="flex gap-4">

            <AlertTriangle className="text-amber-500 mt-1" />

            <div>

              <h3 className="font-bold text-amber-900">
                Complete your profile
              </h3>

              <p className="text-sm text-amber-700 mt-1">
                Your account is active,
                but some required profile
                information is still
                missing.
              </p>

            </div>

          </div>

          <Link
            href="/tenants/profile/edit"
            className="bg-[#5b52f6] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-600 transition"
          >
            Complete Profile
          </Link>

        </div>
      )}
*/}
      {/* Header */}

      <div className="flex justify-between items-center">

        <h2 className="text-2xl font-bold text-slate-800">
          My Profile
        </h2>

  <button
    onClick={() =>
      router.push("/tenants/profile/edit")
    }
    className="bg-white border border-slate-200 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-50 transition shadow-sm"
  >
    Edit Profile
  </button>

      </div>

      {/* Profile Card */}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="h-36 bg-gradient-to-r from-[#5b52f6] to-indigo-400" />

        <div className="px-8 pb-10 relative">

          <div className="flex flex-col sm:flex-row sm:items-end gap-6 -mt-14 mb-10">

            <div className="relative">

              <div className="w-28 h-28 rounded-2xl bg-white p-1.5 shadow-sm border border-slate-100">

                <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl flex items-center justify-center text-5xl font-bold text-[#5b52f6]">

                  {user.profilePicture ? (

                    <img
                      src={
                        user.profilePicture
                      }
                      alt={user.name}
                      className="w-full h-full rounded-xl object-cover"
                    />

                  ) : (

                    user.name.charAt(0).toUpperCase()

                  )}

                </div>

              </div>

            </div>

            <div className="pb-2">

              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">

                {user.name}

              </h3>

              <p className="text-slate-500 font-medium mt-1">

                {profileTitle}

              </p>

            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Personal */}

            <div className="space-y-6">

              <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">

                <User
                  size={16}
                  className="text-[#5b52f6]"
                />

                Personal Details

              </h4>

              <div className="grid grid-cols-2 gap-y-7 gap-x-4">

                <div className="col-span-2">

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

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">

                    <Phone size={14} />

                    Phone

                  </p>

                  <p className="text-sm font-medium">

                    {user.phone}

                  </p>

                </div>

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">

                    <Briefcase size={14} />

                    Occupation

                  </p>

                  <p className="text-sm font-medium">

                    {tenant.occupationType ??
                      'Not provided'}

                  </p>

                </div>

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">

                    <Calendar size={14} />

                    Date of Birth

                  </p>

                  <p className="text-sm font-medium">

                    {formatDate(
                      tenant.dob,
                    )}

                  </p>

                </div>

                <div>

                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1 flex items-center gap-2">

                    <Droplet size={14} />

                    Blood Group

                  </p>

                  <p className="text-sm font-bold text-red-500">

                    {tenant.bloodGroup ??
                      'Not provided'}

                  </p>

                </div>
                              </div>
            </div>

            {/* Emergency Contact */}

            <div className="space-y-6">

              <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">

                <Shield
                  size={16}
                  className="text-[#5b52f6]"
                />

                Emergency Contact

              </h4>

              <div className="space-y-6">

                <div className="bg-red-50/50 p-5 rounded-2xl border border-red-100">

                  <div className="grid grid-cols-2 gap-5">

                    <div>

                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">

                        Contact Name

                      </p>

                      <p className="text-sm font-bold text-slate-900">

                        {tenant.emergencyContactName ||
                          'Not provided'}

                      </p>

                    </div>

                    <div>

                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">

                        Relationship

                      </p>

                      <p className="text-sm font-medium text-slate-900">

                        {tenant.emergencyRelationship ||
                          'Not provided'}

                      </p>

                    </div>

                    <div className="col-span-2">

                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">

                        Emergency Phone

                      </p>

                      <p className="text-sm font-bold text-red-600">

                        {tenant.emergencyContactPhone ||
                          'Not provided'}

                      </p>

                    </div>

                  </div>

                </div>

                <div className="grid grid-cols-2 gap-5">

                  <div>

                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">

                      Gender

                    </p>

                    <p className="text-sm font-medium">

                      {tenant.gender ||
                        'Not provided'}

                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">

                      Nationality

                    </p>

                    <p className="text-sm font-medium">

                      {tenant.nationality ||
                        'Indian'}

                    </p>

                  </div>

                  <div className="col-span-2">

                    <p className="text-xs text-slate-500 font-semibold uppercase mb-1">

                      Aadhaar

                    </p>

                    <p className="text-sm font-medium">

                      {tenant.aadhaar
                        ? `XXXX XXXX ${tenant.aadhaar.slice(
                            -4,
                          )}`
                        : 'Not provided'}

                    </p>

                  </div>

                </div>

                <div className="pt-2">

                  <button className="text-[#5b52f6] text-sm font-semibold hover:underline flex items-center gap-2">

                    <Shield size={16} />

                    Change Account Password

                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Document Vault */}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

        <div className="p-6 md:px-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">

          <div>

            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">

              <FileText
                className="text-[#5b52f6]"
                size={20}
              />

              Document Vault

            </h3>

            <p className="text-sm text-slate-500 mt-1">

              Securely manage your
              uploaded documents.

            </p>

          </div>

{/*correct*/}
{profile.tenant ? (
  <DocumentUploader onUploaded={loadDocuments} />
) : (
  <Link
    href="/tenants/lease"
    className="bg-[#5b52f6] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-600 transition"
  >
    Link Your Lease
  </Link>
)}

        </div>

        {documents.length === 0 ? (

          <div className="py-20 px-8 text-center">

            <FileText
              size={52}
              className="mx-auto text-slate-300 mb-4"
            />

            <h4 className="text-lg font-semibold text-slate-700">

              No documents uploaded

            </h4>

            <p className="text-slate-500 mt-2">

              Upload your Aadhaar,
              Student ID, Lease Agreement,
              Police Verification and
              other documents from the
              Edit Profile page.

            </p>



          </div>

        ) : (

          <div className="p-2 md:p-4">

            <table className="w-full text-left border-collapse">

              <thead>

                <tr className="text-slate-400 text-xs uppercase tracking-wider border-b border-slate-100">

                  <th className="px-6 py-4">

                    Document

                  </th>

                  <th className="px-6 py-4">

                    Category

                  </th>

                  <th className="px-6 py-4">

                    Date

                  </th>

                  <th className="px-6 py-4 text-right">

                    Actions

                  </th>

                </tr>

              </thead>

              <tbody>

                {documents.map((doc: any) => (

                  <tr
                    key={doc._id}
                    className="hover:bg-slate-50 group"
                  >

                    <td className="px-6 py-4">

                      {doc.originalName}

                    </td>

                    <td className="px-6 py-4">

                      {doc.type}

                    </td>

                    <td className="px-6 py-4">

                      {new Date(doc.createdAt).toLocaleDateString()}

                    </td>

                    <td className="px-6 py-4">

                      <div className="flex justify-end gap-2">

<button
    onClick={() =>
        window.open(doc.url, "_blank")
    }
    className="p-2 hover:bg-slate-100 rounded-lg"
>

    <Eye size={18} />

</button>

<button
    onClick={() =>
        window.open(doc.url, "_blank")
    }
    className="p-2 hover:bg-slate-100 rounded-lg"
>

    <Download size={18} />

</button>

<button
    onClick={async () => {

        if (
            !confirm(
                "Delete this document?"
            )
        ) return;

        await api(
            `/tenant_docs/${doc._id}`,
            {
                method: "DELETE",
            }
        );

        loadDocuments();

    }}
    className="rounded-lg p-2 text-red-600 hover:bg-red-50"
>

    Delete

</button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );

}