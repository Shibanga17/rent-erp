"use client";

import { useEffect, useState } from "react";
import {
  Wrench,
  CheckCircle2,
  Clock,
  Plus,
  X,
} from "lucide-react";

import { api } from "@/lib/api";

interface MaintenanceRequest {
  _id: string;
  issue: string;
  description: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "Pending" | "In Progress" | "Completed" | "Cancelled";
  images?: string[];
  ownerNote?: string;
  createdAt: string;

  propertyId?: {
    _id: string;
    title?: string;
  };
}

export default function MaintenancePage() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    issue: "",
    description: "",
    priority: "Medium" as
      | "Low"
      | "Medium"
      | "High"
      | "Urgent",
  });

  async function loadRequests() {
    try {
      setLoading(true);

      const data =
        await api<MaintenanceRequest[]>(
          "/maintenance/tenant",
        );

      setRequests(data);
    } catch (error) {
      console.error(
        "Failed to load maintenance requests:",
        error,
      );
    } finally {
      setLoading(false);
    }
  }

async function handleDelete(
  requestId: string,
) {
  const confirmed = window.confirm(
    "Are you sure you want to delete this maintenance request?",
  );

  if (!confirmed) {
    return;
  }

  try {
    await api(
      `/maintenance/${requestId}`,
      {
        method: "DELETE",
      },
    );

    setRequests((prev) =>
      prev.filter(
        (request) =>
          request._id !== requestId,
      ),
    );
  } catch (error) {
    console.error(
      "Failed to delete maintenance request:",
      error,
    );

    alert(
      error instanceof Error
        ? error.message
        : "Failed to delete maintenance request.",
    );
  }
}

  useEffect(() => {
    loadRequests();
  }, []);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >,
  ) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>,
  ) {
    e.preventDefault();

    if (!form.issue.trim()) {
      alert("Please enter the issue.");
      return;
    }

    if (!form.description.trim()) {
      alert("Please describe the problem.");
      return;
    }

    try {
      setSubmitting(true);

      await api("/maintenance", {
        method: "POST",
        body: JSON.stringify({
          issue: form.issue,
          description: form.description,
          priority: form.priority,
        }),
      });

      setForm({
        issue: "",
        description: "",
        priority: "Medium",
      });

      setShowForm(false);

      await loadRequests();

      alert("Maintenance request submitted successfully.");
    } catch (error) {
      console.error(
        "Failed to create maintenance request:",
        error,
      );

      alert(
        error instanceof Error
          ? error.message
          : "Failed to submit maintenance request.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      },
    );
  }

  function getStatusIcon(status: string) {
    if (status === "Completed") {
      return <CheckCircle2 size={14} />;
    }

    if (status === "Pending") {
      return <Clock size={14} />;
    }

    if (status === "Cancelled") {
      return <X size={14} />;
    }

    return <Wrench size={14} />;
  }

  function getStatusClass(status: string) {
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
  }

  function getPriorityClass(priority: string) {
    switch (priority) {
      case "Urgent":
        return "bg-red-100 text-red-700";

      case "High":
        return "bg-orange-100 text-orange-700";

      case "Medium":
        return "bg-amber-100 text-amber-700";

      case "Low":
        return "bg-slate-100 text-slate-600";

      default:
        return "bg-slate-100 text-slate-600";
    }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Maintenance Requests
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Report problems with your rented property.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setShowForm((prev) => !prev)
          }
          className="flex items-center gap-2 bg-[#5b52f6] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-600 transition"
        >
          {showForm ? (
            <>
              <X size={18} />
              Cancel
            </>
          ) : (
            <>
              <Plus size={18} />
              Report Issue
            </>
          )}
        </button>
      </div>



      {/* Create Request Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5"
        >
          <div>
            <h3 className="text-lg font-bold text-slate-800">
              Report a Maintenance Issue
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Your request will automatically be linked to
              your current lease and property.
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Issue
            </label>

            <input
              type="text"
              name="issue"
              value={form.issue}
              onChange={handleChange}
              placeholder="e.g. Leaking tap in bathroom"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="Describe the problem in detail..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Priority
            </label>

            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20"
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

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#5b52f6] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-indigo-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting
                ? "Submitting..."
                : "Submit Request"}
            </button>
          </div>
        </form>
      )}

      {/* Requests */}
      {loading ? (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-12 text-center">
          <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-[#5b52f6] animate-spin mx-auto mb-4" />

          <p className="text-slate-500 text-sm">
            Loading maintenance requests...
          </p>
        </div>
      ) : requests.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-12 text-center">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-5">
            <Wrench size={28} />
          </div>

          <h3 className="text-lg font-bold text-slate-800">
            No maintenance requests
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            You haven't reported any maintenance issues yet.
          </p>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="mt-5 bg-[#5b52f6] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-600 transition"
          >
            Report an Issue
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {requests.map((req) => (
            <div
              key={req._id}
              className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#5b52f6]/30 transition"
            >
              <div className="flex items-center gap-5">

                <div className="p-3.5 rounded-2xl bg-red-50 text-red-500">
                  <Wrench size={24} />
                </div>

                <div>
                  <h4 className="text-lg font-bold text-slate-900">
                    {req.issue}
                  </h4>

                  <p className="text-sm text-slate-500 mt-1">
                    {req.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mt-2">

                    {req.propertyId?.title && (
                      <>
                        <span className="font-semibold text-slate-700">
                          {req.propertyId.title}
                        </span>

                        <span>•</span>
                      </>
                    )}

                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {formatDate(req.createdAt)}
                    </span>

                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${getPriorityClass(
                        req.priority,
                      )}`}
                    >
                      {req.priority}
                    </span>
                  </div>
                </div>
              </div>

 <div className="flex items-center gap-3">

  <span
    className={`px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wide flex items-center gap-1.5 ${getStatusClass(
      req.status,
    )}`}
  >
    {getStatusIcon(req.status)}
    {req.status}
  </span>

  <button
    type="button"
    onClick={() => handleDelete(req._id)}
    className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-xl text-sm font-semibold transition"
  >
    Delete
  </button>

</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}