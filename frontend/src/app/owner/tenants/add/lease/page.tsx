"use client";

import {
  useState,
  useEffect,
  Suspense,
} from "react";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import Link from "next/link";

import {
  ArrowLeft,
  Building,
  Wallet,
  Loader2,
  AlertCircle,
  Send,
} from "lucide-react";

function LeaseForm() {
  const router = useRouter();
  const searchParams =
    useSearchParams();

  const userId =
    searchParams.get("userId");

  const [properties, setProperties] =
    useState<any[]>([]);

  const [isLoadingProps, setIsLoadingProps] =
    useState(true);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState("");

  const [formData, setFormData] =
    useState({
      propertyId: "",
      roomNumber: "",
      monthlyRent: "",
      securityDeposit: "",
      startDate: "",
      endDate: "",

      electricity: "TENANT",
      water: "TENANT",
      parking: "TENANT",
    });

  // ============================================================
  // LOAD PROPERTIES
  // ============================================================

  useEffect(() => {
    const fetchProperties =
      async () => {
        setIsLoadingProps(true);
        setError("");

        try {
          const token =
            localStorage.getItem(
              "access_token",
            );

          if (!token) {
            setError(
              "You are not logged in.",
            );
            return;
          }

          const apiUrl =
            process.env
              .NEXT_PUBLIC_API_URL;

          const res =
            await fetch(
              `${apiUrl}/property/my`,
              {
                method: "GET",

                headers: {
                  Authorization:
                    `Bearer ${token}`,
                  Accept:
                    "application/json",
                },

                cache: "no-store",
              },
            );

          if (!res.ok) {
            const text =
              await res.text();

            console.error(
              "Property fetch failed:",
              res.status,
              text,
            );

            setError(
              `Failed to load properties (${res.status}).`,
            );

            return;
          }

          const text =
            await res.text();

          if (!text.trim()) {
            setProperties([]);
            return;
          }

          const data =
            JSON.parse(text);

          const propertyList =
            Array.isArray(data)
              ? data
              : Array.isArray(
                    data?.properties,
                  )
                ? data.properties
                : Array.isArray(
                      data?.data,
                    )
                  ? data.data
                  : [];

          console.log(
            "PROPERTIES:",
            propertyList,
          );

          setProperties(
            propertyList,
          );
        } catch (err) {
          console.error(
            "Failed to load properties:",
            err,
          );

          setError(
            "Unable to load your properties.",
          );
        } finally {
          setIsLoadingProps(
            false,
          );
        }
      };

    fetchProperties();
  }, []);

  // ============================================================
  // SUBMIT LINK REQUEST
  // ============================================================

  const handleSubmit = async (
    e: React.FormEvent,
  ) => {
    e.preventDefault();

    if (!userId) {
      setError(
        "No tenant selected.",
      );
      return;
    }

    if (
      !formData.propertyId ||
      !formData.roomNumber ||
      !formData.monthlyRent
    ) {
      setError(
        "Property, Unit / Room, and Monthly Rent are required.",
      );
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      const token =
        localStorage.getItem(
          "access_token",
        );

      if (!token) {
        throw new Error(
          "You are not logged in.",
        );
      }

      const apiUrl =
        process.env
          .NEXT_PUBLIC_API_URL;

      const payload = {
        tenantUserId:
          userId,

        propertyId:
          formData.propertyId,

        roomNumber:
          formData.roomNumber,

        rent:
          Number(
            formData.monthlyRent,
          ),

        securityDeposit:
          formData.securityDeposit
            ? Number(
                formData.securityDeposit,
              )
            : undefined,

        leaseStartDate:
          formData.startDate ||
          undefined,

        leaseEndDate:
          formData.endDate ||
          undefined,

        bills: {
          electricity:
            formData.electricity,

          water:
            formData.water,

          parking:
            formData.parking,
        },
      };

      console.log(
        "SENDING TENANCY REQUEST:",
        payload,
      );

      const res =
        await fetch(
          `${apiUrl}/tenants/link-requests`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Accept:
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },

            body: JSON.stringify(
              payload,
            ),

            cache: "no-store",
          },
        );

      const text =
        await res.text();

      let data: any = null;

      if (text.trim()) {
        try {
          data =
            JSON.parse(text);
        } catch {
          // Ignore non-JSON response.
        }
      }

      if (!res.ok) {
        console.error(
          "Link request failed:",
          res.status,
          data || text,
        );

        let message =
          "Failed to send tenancy request.";

        if (
          Array.isArray(
            data?.message,
          )
        ) {
          message =
            data.message.join(
              ", ",
            );
        } else if (
          data?.message
        ) {
          message =
            data.message;
        }

        throw new Error(
          message,
        );
      }

      console.log(
        "TENANCY REQUEST CREATED:",
        data,
      );

      // The owner has NOT created a lease.
      // The tenant still has to approve it.

      router.push(
        "/owner/tenants",
      );

      router.refresh();
    } catch (err: any) {
      console.error(
        "Submit error:",
        err,
      );

      setError(
        err?.message ||
          "Failed to send tenancy request.",
      );

      setIsSubmitting(false);
    }
  };

  // ============================================================
  // NO TENANT
  // ============================================================

  if (!userId) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-white rounded-3xl border border-rose-200 shadow-sm">
        <AlertCircle
          size={48}
          className="text-rose-500 mb-4"
        />

        <h3 className="text-xl font-bold text-slate-800 mb-2">
          Missing Tenant
        </h3>

        <p className="text-slate-500 mb-6">
          Search for a tenant first.
        </p>

        <Link
          href="/owner/tenants/add"
          className="bg-[#5b52f6] text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-600 transition"
        >
          Go Back
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* ERROR */}

      {error && (
        <div className="p-4 bg-rose-50 text-rose-600 border border-rose-200 rounded-xl text-sm font-medium flex items-start gap-2">
          <AlertCircle
            size={18}
            className="shrink-0 mt-0.5"
          />

          <span>{error}</span>
        </div>
      )}

      {/* ======================================================
          PROPERTY
          ====================================================== */}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Building
            size={20}
            className="text-[#5b52f6]"
          />

          Assign Property
        </h3>

        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Select Property *
            </label>

            {isLoadingProps ? (
              <div className="flex items-center gap-2 text-sm text-slate-500 py-3">
                <Loader2
                  size={16}
                  className="animate-spin"
                />

                Loading properties...
              </div>
            ) : (
              <select
                value={
                  formData.propertyId
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    propertyId:
                      e.target.value,
                  })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6]"
                required
              >
                <option value="">
                  Choose a property...
                </option>

                {properties.map(
                  (property) => {
                    const id =
                      property?._id ??
                      property?.id;

                    const name =
                      property?.title ??
                      property?.name ??
                      "Unnamed Property";

                    if (!id) {
                      return null;
                    }

                    return (
                      <option
                        key={id}
                        value={id}
                      >
                        {name}
                      </option>
                    );
                  },
                )}
              </select>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Unit / Room *
            </label>

            <input
              type="text"
              placeholder="e.g. 101 or Unit A"
              value={
                formData.roomNumber
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  roomNumber:
                    e.target.value,
                })
              }
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6]"
              required
            />
          </div>
        </div>
      </div>

      {/* ======================================================
          FINANCIALS
          ====================================================== */}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Wallet
            size={20}
            className="text-[#5b52f6]"
          />

          Proposed Lease Terms
        </h3>

        <div className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Monthly Rent (₹) *
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 15000"
              value={
                formData.monthlyRent
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  monthlyRent:
                    e.target.value,
                })
              }
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-lg font-bold text-slate-900"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Security Deposit (₹)
            </label>

            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 30000"
              value={
                formData.securityDeposit
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  securityDeposit:
                    e.target.value,
                })
              }
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-lg font-bold text-slate-900"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Start Date
              </label>

              <input
                type="date"
                value={
                  formData.startDate
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    startDate:
                      e.target.value,
                  })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                End Date
              </label>

              <input
                type="date"
                value={
                  formData.endDate
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    endDate:
                      e.target.value,
                  })
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          BILL RESPONSIBILITIES
          ====================================================== */}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900 mb-6">
          Bill Responsibilities
        </h3>

        <div className="space-y-5">
          {[
            {
              label: "Electricity",
              key: "electricity",
            },
            {
              label: "Water",
              key: "water",
            },
            {
              label: "Parking",
              key: "parking",
            },
          ].map(
            (bill) => (
              <div
                key={bill.key}
              >
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {bill.label}
                </label>

                <select
                  value={
                    (formData as any)[
                      bill.key
                    ]
                  }
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      [bill.key]:
                        e.target.value,
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900"
                >
                  <option value="TENANT">
                    Tenant
                  </option>

                  <option value="OWNER">
                    Owner
                  </option>

                  <option value="SPLIT">
                    Split
                  </option>
                </select>
              </div>
            ),
          )}
        </div>
      </div>

      {/* ======================================================
          SEND REQUEST
          ====================================================== */}

      <button
        type="submit"
        disabled={
          isSubmitting ||
          isLoadingProps ||
          properties.length === 0
        }
        className="w-full bg-[#5b52f6] text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-indigo-600 transition shadow-md flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>
            <Loader2
              size={24}
              className="animate-spin"
            />

            Sending Request...
          </>
        ) : (
          <>
            <Send size={24} />

            Send Tenancy Request
          </>
        )}
      </button>
    </form>
  );
}

// ============================================================
// PAGE
// ============================================================

export default function AddLeasePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-16">
      <div className="flex items-center gap-4">
        <Link
          href="/owner/tenants/add"
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm"
        >
          <ArrowLeft size={20} />
        </Link>

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Propose Tenancy
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Step 2: Set the proposed tenancy terms for the tenant to review.
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="flex justify-center p-12">
            <Loader2
              className="animate-spin text-[#5b52f6]"
              size={40}
            />
          </div>
        }
      >
        <LeaseForm />
      </Suspense>
    </div>
  );
}