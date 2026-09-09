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
  Receipt,
} from "lucide-react";

type BillResponsibility = "TENANT" | "OWNER" | "SPLIT";
type BillingType = "FIXED" | "PER_UNIT";

type BillConfig = {
  name: string;
  responsibility: BillResponsibility;
  billingType: BillingType;
  amount: string;
};

type Property = {
  _id?: string;
  id?: string;
  title?: string;
  name?: string;
  monthlyRent?: number;
  securityDeposit?: number;

  /*
   * These are the bills configured on the Property.
   *
   * Example:
   * [
   *   "Electricity",
   *   "Water",
   *   "Maintenance"
   * ]
   *
   * The lease specification page does NOT hard-code
   * available bills. It reads them directly from here.
   */
  additionalBills?: string[];
};

function normalizeBillName(bill: string) {
  return bill.trim().toLowerCase().replace(/\s+/g, " ");
}

function billKey(bill: string) {
  return normalizeBillName(bill)
    .replace(/[\/-]/g, " ")
    .replace(/[^a-z0-9 ]/g, "")
    .trim()
    .replace(/\s+/g, "_");
}

function LeaseForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const userId = searchParams.get("userId");

  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoadingProps, setIsLoadingProps] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    propertyId: "",
    roomNumber: "",
    monthlyRent: "",
    securityDeposit: "",
    startDate: "",
    endDate: "",
  });

  const [billConfigs, setBillConfigs] = useState<
    Record<string, BillConfig>
  >({});

  // ============================================================
  // SELECTED PROPERTY
  // ============================================================

  const selectedProperty = properties.find(
    (property) =>
      (property._id ?? property.id) === formData.propertyId,
  );

  // ============================================================
  // GET BILLS DIRECTLY FROM PROPERTY SCHEMA
  // ============================================================
  //
  // Property.additionalBills is the source of truth.
  //
  // No hard-coded BILL_OPTIONS are used here.
  //
  // If the property contains:
  //
  // additionalBills: [
  //   "Electricity",
  //   "Water",
  //   "Maintenance"
  // ]
  //
  // then exactly those bills appear below.
  //
  // ============================================================

  const propertyBills = Array.from(
    new Map(
      (selectedProperty?.additionalBills ?? [])
        .filter(
          (bill): bill is string =>
            typeof bill === "string" && bill.trim().length > 0,
        )
        .map((bill) => [
          normalizeBillName(bill),
          bill.trim(),
        ]),
    ).values(),
  );

  // ============================================================
  // LOAD PROPERTIES
  // ============================================================

  useEffect(() => {
    const fetchProperties = async () => {
      setIsLoadingProps(true);
      setError("");

      try {
        const token = localStorage.getItem("access_token");

        if (!token) {
          setError("You are not logged in.");
          return;
        }

        const apiUrl = process.env.NEXT_PUBLIC_API_URL;

        if (!apiUrl) {
          setError("API URL is not configured.");
          return;
        }

        const res = await fetch(`${apiUrl}/property/my`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          cache: "no-store",
        });

        if (!res.ok) {
          const text = await res.text();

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

        const text = await res.text();

        if (!text.trim()) {
          setProperties([]);
          return;
        }

        let data: any;

        try {
          data = JSON.parse(text);
        } catch (parseError) {
          console.error(
            "Failed to parse property response:",
            parseError,
          );

          setError("Invalid response received from the server.");
          return;
        }

        const propertyList: Property[] = Array.isArray(data)
          ? data
          : Array.isArray(data?.properties)
            ? data.properties
            : Array.isArray(data?.data)
              ? data.data
              : [];

        setProperties(propertyList);
      } catch (err) {
        console.error(
          "Failed to load properties:",
          err,
        );

        setError("Unable to load your properties.");
      } finally {
        setIsLoadingProps(false);
      }
    };

    fetchProperties();
  }, []);

  // ============================================================
  // INITIALIZE BILL CONFIG WHEN PROPERTY CHANGES
  // ============================================================

  useEffect(() => {
    if (!selectedProperty) {
      setBillConfigs({});
      return;
    }

    const nextConfigs: Record<string, BillConfig> = {};

    /*
     * Build the lease bill configuration entirely from
     * Property.additionalBills.
     */
    for (const bill of selectedProperty.additionalBills ?? []) {
      if (
        typeof bill !== "string" ||
        !bill.trim()
      ) {
        continue;
      }

      const displayName = bill.trim();
      const key = normalizeBillName(displayName);

      nextConfigs[key] = {
        name: displayName,

        /*
         * Default:
         * tenant is responsible for the bill.
         */
        responsibility: "TENANT",

        /*
         * Electricity normally uses a per-unit rate.
         * Everything else defaults to fixed/month.
         *
         * The owner can change this in the form.
         */
        billingType:
          key === "electricity"
            ? "PER_UNIT"
            : "FIXED",

        amount: "",
      };
    }

    setBillConfigs(nextConfigs);

    /*
     * Automatically use the property's configured rent/deposit
     * when those fields have not already been manually entered.
     */
    setFormData((current) => ({
      ...current,

      monthlyRent:
        current.monthlyRent ||
        selectedProperty.monthlyRent?.toString() ||
        "",

      securityDeposit:
        current.securityDeposit ||
        selectedProperty.securityDeposit?.toString() ||
        "",
    }));
  }, [formData.propertyId]); // eslint-disable-line react-hooks/exhaustive-deps

  // ============================================================
  // UPDATE BILL CONFIG
  // ============================================================

  const updateBillConfig = (
    bill: string,
    patch: Partial<BillConfig>,
  ) => {
    const key = normalizeBillName(bill);

    setBillConfigs((current) => {
      const existing = current[key];

      if (!existing) {
        return current;
      }

      return {
        ...current,
        [key]: {
          ...existing,
          ...patch,
        },
      };
    });
  };

  // ============================================================
  // SUBMIT LINK REQUEST
  // ============================================================

  const handleSubmit = async (
    e: React.FormEvent,
  ) => {
    e.preventDefault();

    setError("");

    // ----------------------------------------------------------
    // BASIC VALIDATION
    // ----------------------------------------------------------

    if (!userId) {
      setError("No tenant selected.");
      return;
    }

    if (!formData.propertyId) {
      setError("Please select a property.");
      return;
    }

    if (!formData.roomNumber.trim()) {
      setError("Unit / Room is required.");
      return;
    }

    if (!formData.monthlyRent.trim()) {
      setError("Monthly Rent is required.");
      return;
    }

    if (Number(formData.monthlyRent) < 0) {
      setError("Monthly Rent cannot be negative.");
      return;
    }

    if (
      formData.securityDeposit &&
      Number(formData.securityDeposit) < 0
    ) {
      setError("Security Deposit cannot be negative.");
      return;
    }

    // ----------------------------------------------------------
    // BILL VALIDATION
    // ----------------------------------------------------------

    /*
     * Validate only bills that the property actually defines.
     */
    for (const bill of propertyBills) {
      const key = normalizeBillName(bill);
      const config = billConfigs[key];

      if (!config) {
        continue;
      }

      /*
       * Owner-paid bills do not require a tenant amount.
       */
      if (config.responsibility === "OWNER") {
        continue;
      }

      /*
       * SPLIT is currently displayed as a future/unsupported
       * calculation mode. Don't send an incomplete split config.
       */
      if (config.responsibility === "SPLIT") {
        setError(
          `Split billing for ${bill} is not yet supported. Please assign it to the tenant or owner.`,
        );

        return;
      }

      /*
       * Tenant-paid bills must have an amount.
       */
      if (!config.amount.trim()) {
        setError(
          `Enter an amount for ${bill}, or assign that bill to the owner.`,
        );

        return;
      }

      if (Number.isNaN(Number(config.amount))) {
        setError(
          `Enter a valid amount for ${bill}.`,
        );

        return;
      }

      if (Number(config.amount) < 0) {
        setError(
          `The ${bill} amount cannot be negative.`,
        );

        return;
      }
    }

    setIsSubmitting(true);

    try {
      const token =
        localStorage.getItem("access_token");

      if (!token) {
        throw new Error(
          "You are not logged in.",
        );
      }

      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL;

      if (!apiUrl) {
        throw new Error(
          "API URL is not configured.",
        );
      }

      // ========================================================
      // BUILD BILL CONFIGURATION
      // ========================================================
      //
      // IMPORTANT:
      //
      // Only bills from Property.additionalBills are included.
      //
      // Example:
      //
      // Property:
      //
      // additionalBills: [
      //   "Electricity",
      //   "Water"
      // ]
      //
      // Submitted:
      //
      // bills: {
      //   electricity: {
      //     name: "Electricity",
      //     responsibility: "TENANT",
      //     billingType: "PER_UNIT",
      //     amount: 8
      //   },
      //   water: {
      //     name: "Water",
      //     responsibility: "OWNER",
      //     billingType: "FIXED",
      //     amount: 0
      //   }
      // }
      //
      // ========================================================

      const bills: Record<
        string,
        {
          name: string;
          responsibility: BillResponsibility;
          billingType: BillingType;
          amount: number;
        }
      > = {};

      for (const bill of propertyBills) {
        const key = normalizeBillName(bill);
        const config = billConfigs[key];

        if (!config) {
          continue;
        }

        bills[billKey(bill)] = {
          name: bill,

          responsibility:
            config.responsibility,

          billingType:
            config.billingType,

          /*
           * Owner-paid bills don't have a tenant charge.
           */
          amount:
            config.responsibility === "OWNER"
              ? 0
              : Number(config.amount),
        };
      }

      // ========================================================
      // REQUEST PAYLOAD
      // ========================================================

      const payload = {
        tenantUserId: userId,

        propertyId:
          formData.propertyId,

        roomNumber:
          formData.roomNumber.trim(),

        rent:
          Number(formData.monthlyRent),

        securityDeposit:
          formData.securityDeposit
            ? Number(formData.securityDeposit)
            : undefined,

        leaseStartDate:
          formData.startDate || undefined,

        leaseEndDate:
          formData.endDate || undefined,

        bills,
      };

      console.log(
        "SENDING TENANCY REQUEST:",
        payload,
      );

      const res = await fetch(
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

          body:
            JSON.stringify(payload),

          cache: "no-store",
        },
      );

      const text =
        await res.text();

      let data: any = null;

      if (text.trim()) {
        try {
          data = JSON.parse(text);
        } catch {
          // Server returned a non-JSON response.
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
          Array.isArray(data?.message)
        ) {
          message =
            data.message.join(", ");
        } else if (
          data?.message
        ) {
          message =
            data.message;
        } else if (
          text.trim()
        ) {
          message =
            text;
        }

        throw new Error(message);
      }

      console.log(
        "TENANCY REQUEST CREATED:",
        data,
      );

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

  // ============================================================
  // PAGE
  // ============================================================

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      {/* ======================================================
          ERROR
          ====================================================== */}

      {error && (
        <div className="p-4 bg-rose-50 text-rose-600 border border-rose-200 rounded-xl text-sm font-medium flex items-start gap-2">
          <AlertCircle
            size={18}
            className="shrink-0 mt-0.5"
          />

          <span>
            {error}
          </span>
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
          {/* PROPERTY SELECT */}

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
                  setFormData(
                    (current) => ({
                      ...current,
                      propertyId:
                        e.target.value,
                    }),
                  )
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
                      property._id ??
                      property.id;

                    const name =
                      property.title ??
                      property.name ??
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

          {/* ROOM */}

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
                setFormData(
                  (current) => ({
                    ...current,
                    roomNumber:
                      e.target.value,
                  }),
                )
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
          {/* RENT */}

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
                setFormData(
                  (current) => ({
                    ...current,
                    monthlyRent:
                      e.target.value,
                  }),
                )
              }
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-lg font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6]"
              required
            />
          </div>

          {/* SECURITY DEPOSIT */}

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
                setFormData(
                  (current) => ({
                    ...current,
                    securityDeposit:
                      e.target.value,
                  }),
                )
              }
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-lg font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6]"
            />
          </div>

          {/* DATES */}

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
                  setFormData(
                    (current) => ({
                      ...current,
                      startDate:
                        e.target.value,
                    }),
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6]"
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
                  setFormData(
                    (current) => ({
                      ...current,
                      endDate:
                        e.target.value,
                    }),
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================
          PROPERTY-SPECIFIC BILL CONFIGURATION
          ====================================================== */}

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
          <Receipt
            size={20}
            className="text-[#5b52f6]"
          />

          Tenant Bill Terms
        </h3>

        <p className="text-sm text-slate-500 mb-6">
          The available bills are taken directly from this
          property's configured additional bills. Configure who
          pays and the applicable charge for this tenancy.
        </p>

        {/* NO PROPERTY */}

        {!formData.propertyId ? (
          <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-200 p-6 text-sm text-slate-500 text-center">
            Select a property to configure its applicable bills.
          </div>
        ) : propertyBills.length === 0 ? (
          /* NO BILLS */

          <div className="rounded-2xl bg-slate-50 border border-dashed border-slate-200 p-6 text-sm text-slate-500 text-center">
            This property has no additional bills configured.
          </div>
        ) : (
          /* BILLS */

          <div className="space-y-5">
            {propertyBills.map(
              (bill) => {
                const key =
                  normalizeBillName(
                    bill,
                  );

                const config =
                  billConfigs[key];

                if (!config) {
                  return null;
                }

                return (
                  <div
                    key={key}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    {/* BILL HEADER */}

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                      <div>
                        <p className="font-bold text-slate-900">
                          {bill}
                        </p>

                        <p className="text-xs text-slate-500 mt-1">
                          Terms configured specifically for this
                          tenancy.
                        </p>
                      </div>

                      <select
                        value={
                          config.responsibility
                        }
                        onChange={(e) =>
                          updateBillConfig(
                            bill,
                            {
                              responsibility:
                                e.target
                                  .value as BillResponsibility,
                            },
                          )
                        }
                        className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6]"
                      >
                        <option value="TENANT">
                          Tenant pays
                        </option>

                        <option value="OWNER">
                          Owner pays
                        </option>

                        <option value="SPLIT">
                          Split
                        </option>
                      </select>
                    </div>

                    {/* TENANT */}

                    {config.responsibility ===
                      "TENANT" && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* BILLING TYPE */}

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            Billing Type
                          </label>

                          <select
                            value={
                              config.billingType
                            }
                            onChange={(e) =>
                              updateBillConfig(
                                bill,
                                {
                                  billingType:
                                    e.target
                                      .value as BillingType,
                                },
                              )
                            }
                            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6]"
                          >
                            <option value="FIXED">
                              Fixed / month
                            </option>

                            <option value="PER_UNIT">
                              Per unit
                            </option>
                          </select>
                        </div>

                        {/* AMOUNT */}

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                            {config.billingType ===
                            "PER_UNIT"
                              ? "Rate (₹ / unit)"
                              : "Amount (₹ / month)"}
                          </label>

                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder={
                              config.billingType ===
                              "PER_UNIT"
                                ? "e.g. 8"
                                : "e.g. 200"
                            }
                            value={
                              config.amount
                            }
                            onChange={(e) =>
                              updateBillConfig(
                                bill,
                                {
                                  amount:
                                    e.target
                                      .value,
                                },
                              )
                            }
                            className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#5b52f6]/20 focus:border-[#5b52f6]"
                            required
                          />
                        </div>
                      </div>
                    )}

                    {/* OWNER */}

                    {config.responsibility ===
                      "OWNER" && (
                      <div className="rounded-xl bg-white border border-slate-200 p-4">
                        <p className="text-sm font-medium text-slate-700">
                          Owner responsibility
                        </p>

                        <p className="text-sm text-slate-500 mt-1">
                          The owner is responsible for this bill.
                          No tenant charge will be configured.
                        </p>
                      </div>
                    )}

                    {/* SPLIT */}

                    {config.responsibility ===
                      "SPLIT" && (
                      <div className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-4">
                        Split billing is not yet supported by
                        the current billing calculation. Choose
                        either Tenant pays or Owner pays.
                      </div>
                    )}
                  </div>
                );
              },
            )}
          </div>
        )}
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
            <Send
              size={24}
            />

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
      {/* HEADER */}

      <div className="flex items-center gap-4">
        <Link
          href="/owner/tenants/add"
          className="p-2 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition shadow-sm"
        >
          <ArrowLeft
            size={20}
          />
        </Link>

        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Propose Tenancy
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Step 2: Set the proposed tenancy terms for the tenant
            to review.
          </p>
        </div>
      </div>

      {/* FORM */}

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