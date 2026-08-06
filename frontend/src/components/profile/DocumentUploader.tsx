"use client";

import { useRef, useState } from "react";
import {
    FileText,
    Loader2,
    UploadCloud,
} from "lucide-react";

import { api } from "@/lib/api";

const TYPES = [
    "AADHAAR",
    "PAN",
    "PASSPORT",
    "STUDENT_ID",
    "EMPLOYEE_ID",
    "LEASE_AGREEMENT",
    "POLICE_VERIFICATION",
    "OTHER",
];

interface Props {
    onUploaded: () => void;
}

export default function DocumentUploader({
    onUploaded,
}: Props) {

    const fileInputRef =
        useRef<HTMLInputElement>(null);

    const [type, setType] =
        useState("");

    const [file, setFile] =
        useState<File | null>(null);

    const [uploading, setUploading] =
        useState(false);

    async function upload() {

        if (!file || !type) return;

        setUploading(true);

        try {

            const formData =
                new FormData();

            formData.append(
                "file",
                file,
            );

            formData.append(
                "type",
                type,
            );

            await api(
                "/tenant_docs/upload",
                {
                    method: "POST",
                    body: formData,
                },
            );

            setFile(null);
            setType("");

            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }

            onUploaded();

        } catch (err) {

            console.error(err);

            alert(
                "Failed to upload document."
            );

        } finally {

            setUploading(false);

        }

    }

    return (

        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">

            <div>

                <h3 className="text-lg font-bold text-slate-900">
                    Upload Document
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                    Upload identification or tenancy
                    documents securely.
                </p>

            </div>

            <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                    Document Type
                </label>

                <select
                    value={type}
                    onChange={(e) =>
                        setType(e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-[#5b52f6] outline-none"
                >
                    <option value="">
                        Select document type
                    </option>

                    {TYPES.map((item) => (
                        <option
                            key={item}
                            value={item}
                        >
                            {item.replaceAll(
                                "_",
                                " "
                            )}
                        </option>
                    ))}

                </select>

            </div>

            <div>

                <label className="mb-2 block text-sm font-medium text-slate-700">
                    File
                </label>

                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) =>
                        setFile(
                            e.target.files?.[0] ??
                                null
                        )
                    }
                    className="block w-full rounded-xl border border-slate-300 px-4 py-3 file:mr-4 file:rounded-lg file:border-0 file:bg-[#5b52f6] file:px-4 file:py-2 file:text-white file:cursor-pointer hover:file:bg-indigo-600"
                />

                {file && (
                    <div className="mt-3 flex items-center gap-2 rounded-lg bg-slate-50 p-3">

                        <FileText
                            size={18}
                            className="text-[#5b52f6]"
                        />

                        <div className="flex-1">

                            <p className="text-sm font-medium">
                                {file.name}
                            </p>

                            <p className="text-xs text-slate-500">
                                {(
                                    file.size /
                                    1024 /
                                    1024
                                ).toFixed(2)}
                                {" "}MB
                            </p>

                        </div>

                    </div>
                )}

            </div>

            <button
                onClick={upload}
                disabled={
                    uploading ||
                    !file ||
                    !type
                }
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#5b52f6] px-5 py-3 font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
            >

                {uploading ? (
                    <>
                        <Loader2
                            size={18}
                            className="animate-spin"
                        />
                        Uploading...
                    </>
                ) : (
                    <>
                        <UploadCloud size={18} />
                        Upload Document
                    </>
                )}

            </button>

        </div>

    );

}