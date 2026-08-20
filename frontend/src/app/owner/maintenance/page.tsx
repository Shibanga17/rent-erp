"use client";

import { useEffect, useState } from "react";
import {
  Wrench,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { api } from "@/lib/api";

interface MaintenanceRequest {
  _id: string;

  tenantId: {
    _id: string;
    firstName: string;
    lastName: string;
    roomNumber?: string;
  } | null;

  propertyId: {
    _id: string;
    title: string;
    city?: string;
    state?: string;
  } | null;

  issue: string;
  description: string;

  priority:
    | "Low"
    | "Medium"
    | "High"
    | "Urgent";

  status:
    | "Pending"
    | "In Progress"
    | "Completed"
    | "Cancelled";

  createdAt?: string;
  updatedAt?: string;
  completedAt?: string;
  ownerNote?: string;
}

export default function MaintenancePage() {
  const [requests, setRequests] = useState<
    MaintenanceRequest[]
  >([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedRequest, setSelectedRequest] =
    useState<MaintenanceRequest | null>(null);

  const [updating, setUpdating] = useState(false);

  // =====================================================
  // LOAD OWNER MAINTENANCE REQUESTS
  // =====================================================

  useEffect(() => {
    async function loadRequests() {
      try {
        const data =
          await api<MaintenanceRequest[]>(
            "/maintenance/owner",
          );

        setRequests(data);
      } catch (err) {
        console.error(
          "Failed to load owner maintenance requests:",
          err,
        );

        setError(
          err instanceof Error
            ? err.message
            : "Failed to load maintenance requests.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadRequests();
  }, []);

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date?: string) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      },
    );
  };

  // =====================================================
  // STATUS CLASS
  // =====================================================

  const getStatusClass = (
    status: MaintenanceRequest["status"],
  ) => {
    switch (status) {
      case "Pending":
        return "bg-amber-100 text-amber-700";

      case "In Progress":
        return "bg-blue-100 text-blue-700";

      case "Completed":
        return "bg-emerald-100 text-emerald-700";

      case "Cancelled":
        return "bg-red-100 text-red-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  // =====================================================
  // STATUS ICON
  // =====================================================

  const getStatusIcon = (
    status: MaintenanceRequest["status"],
  ) => {
    switch (status) {
      case "Completed":
        return <CheckCircle2 size={14} />;

      case "Pending":
        return <Clock size={14} />;

      default:
        return <Wrench size={14} />;
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto flex justify-center items-center h-[50vh]">
        <div className="text-center">
          <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-[#5b52f6] animate-spin mx-auto mb-4" />

          <p className="text-slate-500">
            Loading maintenance requests...
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="max-w-5xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-red-700">
            Failed to load maintenance requests
          </h3>

          <p className="text-red-600 mt-2">
            {error}
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      <h2 className="text-2xl font-bold text-slate-800 mb-8">
        Maintenance Requests
      </h2>

      {requests.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center">
          <Wrench
            size={40}
            className="mx-auto text-slate-300 mb-4"
          />

          <h3 className="text-lg font-bold text-slate-700">
            No maintenance requests
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Your linked tenants have not submitted any
            maintenance requests yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {requests.map((req) => (
            <div
              key={req._id}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#5b52f6]/30 transition"
            >
              {/* REQUEST INFORMATION */}
              <div className="flex items-center gap-5">
                <div className="p-3.5 rounded-2xl bg-red-50 text-red-500">
                  <Wrench size={24} />
                </div>

                <div>
                  <h4 className="text-lg font-bold text-slate-900">
                    {req.issue}
                  </h4>

                  <div className="flex items-center gap-3 text-sm text-slate-500 mt-1.5 flex-wrap">
                    {req.tenantId ? (
                      <span className="font-semibold text-slate-700">
                        {req.tenantId.firstName}{" "}
                        {req.tenantId.lastName}
                      </span>
                    ) : (
                      <span className="font-semibold text-slate-500">
                        Unknown Tenant
                      </span>
                    )}

                    {req.propertyId && (
                      <>
                        <span>•</span>

                        <span>
                          {req.propertyId.title}
                        </span>
                      </>
                    )}

                    <span>•</span>

                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {formatDate(req.createdAt)}
                    </span>
                  </div>

                  {req.description && (
                    <p className="text-sm text-slate-500 mt-2">
                      {req.description}
                    </p>
                  )}
                </div>
              </div>

              {/* STATUS + UPDATE */}
              <div className="flex items-center gap-3">
                <span
                  className={`${getStatusClass(
                    req.status,
                  )} px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wide flex items-center gap-1.5`}
                >
                  {getStatusIcon(req.status)}

                  {req.status}
                </span>

                <button
                  onClick={() =>
                    setSelectedRequest(req)
                  }
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold transition"
                >
                  Update
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* =====================================================
          UPDATE MODAL
      ===================================================== */}

      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-6">

            {/* HEADER */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Update Request
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  {selectedRequest.issue}
                </p>
              </div>

              <button
                onClick={() =>
                  setSelectedRequest(null)
                }
                className="text-slate-400 hover:text-slate-700 text-xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-5">

              {/* STATUS */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Status
                </label>

                <select
                  value={selectedRequest.status}
                  onChange={(e) =>
                    setSelectedRequest({
                      ...selectedRequest,
                      status:
                        e.target
                          .value as MaintenanceRequest["status"],
                    })
                  }
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#5b52f6]"
                >
                  <option value="Pending">
                    Pending
                  </option>

                  <option value="In Progress">
                    In Progress
                  </option>

                  <option value="Completed">
                    Completed
                  </option>

                  <option value="Cancelled">
                    Cancelled
                  </option>
                </select>
              </div>

              {/* PRIORITY */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Priority
                </label>

                <select
                  value={selectedRequest.priority}
                  onChange={(e) =>
                    setSelectedRequest({
                      ...selectedRequest,
                      priority:
                        e.target
                          .value as MaintenanceRequest["priority"],
                    })
                  }
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#5b52f6]"
                >
                  <option value="Low">
                    Low
                  </option>

                  <option value="Medium">
                    Medium
                  </option>

                  <option value="High">
                    High
                  </option>

                  <option value="Urgent">
                    Urgent
                  </option>
                </select>
              </div>

              {/* SAVE */}
              <button
                disabled={updating}
                onClick={async () => {
                  try {
                    setUpdating(true);

                    const updated =
                      await api<MaintenanceRequest>(
                        `/maintenance/${selectedRequest._id}`,
                        {
                          method: "PATCH",
                          body: JSON.stringify({
                            status:
                              selectedRequest.status,
                            priority:
                              selectedRequest.priority,
                          }),
                        },
                      );

                    /*
                     * IMPORTANT:
                     *
                     * Do NOT remove completed requests.
                     *
                     * Replace the old request with
                     * the updated request returned by
                     * the backend.
                     *
                     * This keeps the owner UI synchronized
                     * with the status stored in MongoDB.
                     */
                    setRequests((current) =>
                      current.map((request) =>
                        request._id === updated._id
                          ? updated
                          : request,
                      ),
                    );

                    setSelectedRequest(null);
                  } catch (err) {
                    console.error(
                      "Failed to update maintenance request:",
                      err,
                    );

                    alert(
                      err instanceof Error
                        ? err.message
                        : "Failed to update request.",
                    );
                  } finally {
                    setUpdating(false);
                  }
                }}
                className="w-full bg-[#5b52f6] hover:bg-indigo-600 disabled:opacity-50 text-white px-5 py-3 rounded-xl text-sm font-semibold transition"
              >
                {updating
                  ? "Updating..."
                  : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}