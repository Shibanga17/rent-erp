'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  IndianRupee,
  CheckCircle2,
  Clock,
  BellRing,
  Loader2,
  AlertCircle,
  Search,
  Zap,
  Receipt,
  Wallet,
  Layers,
  Users,
  X,
  Settings2,
  FileText,
  RefreshCw,
} from 'lucide-react';

import { api } from '@/lib/api';

type PaymentStatus = 'PAID' | 'PENDING' | 'PARTIAL';

type Utility = {
  name: string;
  amount: number;
  billingType?: string;
  ratePerUnit?: number;
  rate?: number;
};

interface PropertyLedger {
  id: string;
  propertyName: string;
  unit: string;
  tenantName: string;

  expectedAmount: number;
  rentAmount: number;
  utilityAmount: number;
  utilities: Utility[];

  collectedAmount: number;
  pendingAmount: number;

  status: PaymentStatus;

  // Electricity fields returned by the ledger endpoint.
  previousReading?: number;
  currentReading?: number;
  electricityUnits?: number;
  electricityRate?: number;
  electricityAmount?: number;

  dueDate?: string;
  paidAmount?: number;
}

type Tab = 'overview' | 'rent' | 'electricity' | 'other';

const money = (amount: number) =>
  `₹${(amount || 0).toLocaleString('en-IN')}`;

const getStatus = (status: PaymentStatus) => {
  if (status === 'PAID') {
    return {
      label: 'Paid',
      className: 'bg-emerald-100 text-emerald-700',
    };
  }

  if (status === 'PARTIAL') {
    return {
      label: 'Partial',
      className: 'bg-amber-100 text-amber-700',
    };
  }

  return {
    label: 'Pending',
    className: 'bg-red-100 text-red-700',
  };
};

function getElectricityUtility(row: PropertyLedger) {
  return row.utilities?.find((utility) => {
    const name = utility.name.toLowerCase();

    return (
      name.includes('electricity') ||
      name.includes('electric') ||
      name.includes('power')
    );
  });
}

function getElectricityRate(row: PropertyLedger) {
  const utility = getElectricityUtility(row);

  return (
    row.electricityRate ??
    utility?.ratePerUnit ??
    utility?.rate ??
    0
  );
}

function getElectricityAmount(row: PropertyLedger) {
  const utility = getElectricityUtility(row);

  return (
    row.electricityAmount ??
    utility?.amount ??
    0
  );
}

function getOtherUtilities(row: PropertyLedger) {
  return (row.utilities || []).filter((utility) => {
    const name = utility.name.toLowerCase();

    return !(
      name.includes('electricity') ||
      name.includes('electric') ||
      name.includes('power')
    );
  });
}

export default function OwnerFinancialsPage() {
  const router = useRouter();

  const [ledger, setLedger] = useState<PropertyLedger[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [tab, setTab] = useState<Tab>('overview');
  const [search, setSearch] = useState('');

  const [reminding, setReminding] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);

  const [selectedTenant, setSelectedTenant] =
    useState<PropertyLedger | null>(null);

  const [units, setUnits] = useState('');
  const [savingUnits, setSavingUnits] = useState(false);

  const [bulkUnits, setBulkUnits] = useState<Record<string, string>>({});
  const [bulkOpen, setBulkOpen] = useState(false);
  const [savingBulk, setSavingBulk] = useState(false);

  const now = new Date();

  const [billingMonth, setBillingMonth] = useState(now.getMonth() + 1);
  const [billingYear, setBillingYear] = useState(now.getFullYear());

  useEffect(() => {
    fetchLedger();
  }, []);

  async function fetchLedger() {
    try {
      setError('');

      const data = await api('/owners/ledger');

      setLedger(data as PropertyLedger[]);
    } catch (err) {
      console.error(err);
      setError('Could not load the financial ledger.');
    } finally {
      setLoading(false);
    }
  }

  async function handleRemindTenant(
    tenantId: string,
    tenantName: string,
  ) {
    setReminding(tenantId);

    try {
      await api(`/owners/remind/${tenantId}`, {
        method: 'POST',
      });

      alert(`Reminder sent to ${tenantName}.`);
    } catch (err) {
      console.error(err);
      alert(`Failed to send reminder to ${tenantName}.`);
    } finally {
      setReminding(null);
    }
  }

  async function handleGenerateBills() {
    const confirmed = window.confirm(
      `Generate missing rent and fixed-charge bills for ${monthLabel}? Electricity bills are managed separately.`,
    );

    if (!confirmed) return;

    setGenerating(true);

    try {
      const result = await api('/bills/generate', {
        method: 'POST',
      });

      console.log('Bill generation result:', result);

      await fetchLedger();

      alert('Bill generation completed.');
    } catch (err) {
      console.error(err);
      alert('Could not generate bills.');
    } finally {
      setGenerating(false);
    }
  }

  async function handleSetUnits() {
    if (!selectedTenant) return;

    const parsedUnits = Number(units);

    if (
      !Number.isFinite(parsedUnits) ||
      parsedUnits < 0 ||
      units.trim() === ''
    ) {
      alert('Enter a valid electricity consumption in units.');
      return;
    }

    setSavingUnits(true);

    try {
      await api('/bills/electricity/units', {
        method: 'POST',
        body: JSON.stringify({
          tenantId: selectedTenant.id,
          units: parsedUnits,
          billingMonth,
          billingYear,
        }),
      });

      setSelectedTenant(null);
      setUnits('');

      await fetchLedger();

      alert('Electricity units saved successfully.');
    } catch (err) {
      console.error(err);
      alert('Could not save electricity units.');
    } finally {
      setSavingUnits(false);
    }
  }

  async function handleBulkUnits() {
    const readings = Object.entries(bulkUnits)
      .filter(([, value]) => value.trim() !== '')
      .map(([tenantId, value]) => ({
        tenantId,
        units: Number(value),
      }));

    if (readings.length === 0) {
      alert('Enter units for at least one tenant.');
      return;
    }

    if (
      readings.some(
        (reading) =>
          !Number.isFinite(reading.units) ||
          reading.units < 0,
      )
    ) {
      alert('Every entered unit value must be valid.');
      return;
    }

    setSavingBulk(true);

    try {
      const result = await api('/bills/electricity/units/bulk', {
        method: 'POST',
        body: JSON.stringify({
          readings,
          billingMonth,
          billingYear,
        }),
      });

      console.log('Bulk electricity update:', result);

      setBulkOpen(false);
      setBulkUnits({});

      await fetchLedger();

      alert('Electricity readings processed.');
    } catch (err) {
      console.error(err);
      alert('Could not update electricity readings.');
    } finally {
      setSavingBulk(false);
    }
  }

  const monthLabel = new Date(
    billingYear,
    billingMonth - 1,
    1,
  ).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const filteredLedger = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return ledger;

    return ledger.filter((row) =>
      [
        row.tenantName,
        row.propertyName,
        row.unit,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query),
        ),
    );
  }, [ledger, search]);

  const totalExpected = ledger.reduce(
    (sum, row) => sum + (row.expectedAmount || 0),
    0,
  );

  const totalCollected = ledger.reduce(
    (sum, row) => sum + (row.collectedAmount || 0),
    0,
  );

  const totalPending = ledger.reduce(
    (sum, row) => sum + (row.pendingAmount || 0),
    0,
  );

  const totalElectricity = ledger.reduce(
    (sum, row) => sum + getElectricityAmount(row),
    0,
  );

  const pendingTenants = ledger.filter(
    (row) => row.status !== 'PAID',
  ).length;

  const tabs: {
    id: Tab;
    label: string;
    icon: typeof Wallet;
  }[] = [
    { id: 'overview', label: 'Overview', icon: Layers },
    { id: 'rent', label: 'Rent', icon: Wallet },
    { id: 'electricity', label: 'Electricity', icon: Zap },
    { id: 'other', label: 'Other Charges', icon: Receipt },
  ];

  if (loading) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center">
        <Loader2
          className="mb-4 animate-spin text-emerald-700"
          size={42}
        />

        <p className="text-slate-500">
          Loading payments...
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 pb-12">
      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Payments
          </h1>

          <p className="mt-1 text-slate-500">
            Manage tenant bills, electricity readings, and collections.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={`${billingYear}-${billingMonth}`}
            onChange={(event) => {
              const [year, month] = event.target.value
                .split('-')
                .map(Number);

              setBillingYear(year);
              setBillingMonth(month);
            }}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium"
          >
            {Array.from({ length: 12 }, (_, index) => {
              const date = new Date(
                now.getFullYear(),
                now.getMonth() - index,
                1,
              );

              const month = date.getMonth() + 1;
              const year = date.getFullYear();

              return (
                <option
                  key={`${year}-${month}`}
                  value={`${year}-${month}`}
                >
                  {date.toLocaleDateString('en-IN', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </option>
              );
            })}
          </select>

          <button
            onClick={handleGenerateBills}
            disabled={generating}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 font-semibold text-white transition hover:bg-emerald-900 disabled:opacity-50"
          >
            {generating ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <RefreshCw size={18} />
            )}

            {generating ? 'Generating...' : 'Generate Bills'}
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* SUMMARY CARDS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Expected"
          amount={totalExpected}
          description="All tenant bills"
          icon={<IndianRupee size={22} />}
        />

        <SummaryCard
          title="Collected"
          amount={totalCollected}
          description="Payments received"
          icon={<CheckCircle2 size={22} />}
          green
        />

        <SummaryCard
          title="Pending"
          amount={totalPending}
          description={`${pendingTenants} tenants with outstanding balances`}
          icon={<Clock size={22} />}
          red
        />

        <SummaryCard
          title="Electricity"
          amount={totalElectricity}
          description="Recorded electricity charges"
          icon={<Zap size={22} />}
          amber
        />
      </div>

      {/* MAIN TABLE */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* TABS */}

        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  tab === id
                    ? 'bg-emerald-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
          </div>

          {tab === 'electricity' && (
            <button
              onClick={() => {
                const initial: Record<string, string> = {};

                ledger.forEach((row) => {
                  initial[row.id] =
                    row.electricityUnits?.toString() ?? '';
                });

                setBulkUnits(initial);
                setBulkOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
            >
              <Zap size={17} />
              Set Units for All Tenants
            </button>
          )}
        </div>

        {/* SEARCH */}

        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row">
          <div className="relative w-full sm:max-w-xl">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tenant, property, or room..."
              className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none focus:border-emerald-600"
            />
          </div>

          <button
            onClick={fetchLedger}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* OVERVIEW */}

        {tab === 'overview' && (
          <TableWrapper>
            <table className="w-full min-w-[950px] text-left">
              <thead>
                <tr className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <Th>Tenant</Th>
                  <Th>Rent</Th>
                  <Th>Electricity</Th>
                  <Th>Other Charges</Th>
                  <Th>Total</Th>
                  <Th>Paid</Th>
                  <Th>Status</Th>
                  <Th>Details</Th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredLedger.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <TenantCell row={row} />

                    <Td>{money(row.rentAmount)}</Td>

                    <Td>{money(getElectricityAmount(row))}</Td>

                    <Td>
                      {money(
                        getOtherUtilities(row).reduce(
                          (sum, utility) =>
                            sum + (utility.amount || 0),
                          0,
                        ),
                      )}
                    </Td>

                    <Td>
                      <strong>
                        {money(row.expectedAmount)}
                      </strong>
                    </Td>

                    <Td className="font-semibold text-emerald-700">
                      {money(row.collectedAmount)}
                    </Td>

                    <Td>
                      <StatusBadge status={row.status} />
                    </Td>

                    <Td>
                      <ViewButton
                        onClick={() =>
                          router.push(`/owner/financials/${row.id}`)
                        }
                      />
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredLedger.length === 0 && (
              <EmptyState />
            )}
          </TableWrapper>
        )}

        {/* RENT */}

        {tab === 'rent' && (
          <TableWrapper>
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <Th>Tenant</Th>
                  <Th>Monthly Rent</Th>
                  <Th>Due Date</Th>
                  <Th>Paid</Th>
                  <Th>Outstanding</Th>
                  <Th>Status</Th>
                  <Th>Details</Th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredLedger.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <TenantCell row={row} />

                    <Td>{money(row.rentAmount)}</Td>

                    <Td>
                      {row.dueDate
                        ? new Date(row.dueDate).toLocaleDateString('en-IN')
                        : '—'}
                    </Td>

                    <Td>{money(row.collectedAmount)}</Td>

                    <Td className="font-semibold text-red-600">
                      {money(row.pendingAmount)}
                    </Td>

                    <Td>
                      <StatusBadge status={row.status} />
                    </Td>

                    <Td>
                      <ViewButton
                        onClick={() =>
                          router.push(`/owner/financials/${row.id}`)
                        }
                      />
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredLedger.length === 0 && <EmptyState />}
          </TableWrapper>
        )}

        {/* ELECTRICITY */}

        {tab === 'electricity' && (
          <TableWrapper>
            <table className="w-full min-w-[1000px] text-left">
              <thead>
                <tr className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <Th>Tenant</Th>
                  <Th>Previous Reading</Th>
                  <Th>Current Reading</Th>
                  <Th>Rate / Unit</Th>
                  <Th>Electricity Amount</Th>
                  <Th>Status</Th>
                  <Th>Actions</Th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredLedger.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <TenantCell row={row} />

                    <Td>
                      {row.previousReading ?? '—'}
                    </Td>

                    <Td>
                      {row.electricityUnits ?? '—'}
                    </Td>

                    <Td>
                      {money(getElectricityRate(row))}
                      <span className="text-slate-400">/unit</span>
                    </Td>

                    <Td>
                      <strong>
                        {money(getElectricityAmount(row))}
                      </strong>
                    </Td>

                    <Td>
                      {row.electricityUnits == null ? (
                        <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-700">
                          Missing
                        </span>
                      ) : (
                        <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                          Recorded
                        </span>
                      )}
                    </Td>

                    <Td>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedTenant(row);
                            setUnits(
                              row.electricityUnits?.toString() ?? '',
                            );
                          }}
                          className="rounded-lg border border-emerald-200 px-3 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
                        >
                          Set Units
                        </button>

                        <ViewButton
                          onClick={() =>
                            router.push(`/owner/financials/${row.id}`)
                          }
                        />
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredLedger.length === 0 && <EmptyState />}
          </TableWrapper>
        )}

        {/* OTHER CHARGES */}

        {tab === 'other' && (
          <TableWrapper>
            <table className="w-full min-w-[900px] text-left">
              <thead>
                <tr className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <Th>Tenant</Th>
                  <Th>Water</Th>
                  <Th>Parking</Th>
                  <Th>Maintenance</Th>
                  <Th>Other Charges</Th>
                  <Th>Total</Th>
                  <Th>Details</Th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredLedger.map((row) => {
                  const utilities = getOtherUtilities(row);

                  const getAmount = (keyword: string) =>
                    utilities
                      .filter((utility) =>
                        utility.name.toLowerCase().includes(keyword),
                      )
                      .reduce(
                        (sum, utility) =>
                          sum + (utility.amount || 0),
                        0,
                      );

                  const water = getAmount('water');
                  const parking = getAmount('parking');
                  const maintenance = getAmount('maintenance');

                  const other = utilities.reduce(
                    (sum, utility) => {
                      const name = utility.name.toLowerCase();

                      if (
                        name.includes('water') ||
                        name.includes('parking') ||
                        name.includes('maintenance')
                      ) {
                        return sum;
                      }

                      return sum + (utility.amount || 0);
                    },
                    0,
                  );

                  return (
                    <tr key={row.id} className="hover:bg-slate-50">
                      <TenantCell row={row} />

                      <Td>{money(water)}</Td>
                      <Td>{money(parking)}</Td>
                      <Td>{money(maintenance)}</Td>
                      <Td>{money(other)}</Td>

                      <Td>
                        <strong>
                          {money(water + parking + maintenance + other)}
                        </strong>
                      </Td>

                      <Td>
                        <ViewButton
                          onClick={() =>
                            router.push(`/owner/financials/${row.id}`)
                          }
                        />
                      </Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filteredLedger.length === 0 && <EmptyState />}
          </TableWrapper>
        )}

        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 text-sm text-slate-500 sm:flex-row">
          <span>
            Showing {filteredLedger.length} of {ledger.length} tenants
          </span>

          <span>
            Billing period: {monthLabel}
          </span>
        </div>
      </div>

      {/* INDIVIDUAL ELECTRICITY MODAL */}

      {selectedTenant && (
        <Modal onClose={() => setSelectedTenant(null)}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="mb-3 inline-flex rounded-xl bg-emerald-100 p-3 text-emerald-800">
                <Zap size={24} />
              </div>

              <h2 className="text-xl font-bold text-slate-900">
                Set Electricity Units
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {selectedTenant.tenantName} · Room {selectedTenant.unit}
              </p>
            </div>

            <button
              onClick={() => setSelectedTenant(null)}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-4">
            <p className="text-sm text-slate-500">
              Billing period
            </p>

            <p className="mt-1 font-semibold text-slate-900">
              {monthLabel}
            </p>

            <p className="mt-4 text-sm text-slate-500">
              Configured rate
            </p>

            <p className="mt-1 font-semibold text-slate-900">
              {money(getElectricityRate(selectedTenant))} / unit
            </p>
          </div>

          <label className="mt-5 block text-sm font-semibold text-slate-700">
            Units consumed
          </label>

          <input
            type="number"
            min="0"
            step="0.01"
            value={units}
            onChange={(event) => setUnits(event.target.value)}
            placeholder="Enter electricity units"
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-emerald-600"
          />

          <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
            <p className="text-sm text-emerald-800">
              Estimated electricity charge
            </p>

            <p className="mt-1 text-2xl font-bold text-emerald-900">
              {money(
                (Number(units) || 0) *
                  getElectricityRate(selectedTenant),
              )}
            </p          >
          </div>

          <button
            onClick={handleSetUnits}
            disabled={savingUnits}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 font-semibold text-white hover:bg-emerald-900 disabled:opacity-50"
          >
            {savingUnits && (
              <Loader2 size={18} className="animate-spin" />
            )}

            Save Units
          </button>
        </Modal>
      )}

      {/* BULK ELECTRICITY MODAL */}

      {bulkOpen && (
        <Modal onClose={() => setBulkOpen(false)}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Bulk Electricity Entry
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Enter units for multiple tenants in one operation.
              </p>
            </div>

            <button
              onClick={() => setBulkOpen(false)}
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-5 max-h-[55vh] space-y-3 overflow-y-auto">
            {ledger.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-3"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900">
                    {row.tenantName}
                  </p>

                  <p className="text-xs text-slate-500">
                    Room {row.unit} · {money(getElectricityRate(row))}/unit
                  </p>
                </div>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="Units"
                  value={bulkUnits[row.id] ?? ''}
                  onChange={(event) =>
                    setBulkUnits((previous) => ({
                      ...previous,
                      [row.id]: event.target.value,
                    }))
                  }
                  className="w-28 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-600"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleBulkUnits}
            disabled={savingBulk}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 font-semibold text-white hover:bg-emerald-900 disabled:opacity-50"
          >
            {savingBulk && (
              <Loader2 size={18} className="animate-spin" />
            )}

            Save All Entered Units
          </button>
        </Modal>
      )}
    </div>
  );
}

function SummaryCard({
  title,
  amount,
  description,
  icon,
  green,
  red,
  amber,
}: {
  title: string;
  amount: number;
  description: string;
  icon: React.ReactNode;
  green?: boolean;
  red?: boolean;
  amber?: boolean;
}) {
  const colors = green
    ? 'bg-emerald-50 text-emerald-700'
    : red
      ? 'bg-red-50 text-red-700'
      : amber
        ? 'bg-amber-50 text-amber-700'
        : 'bg-slate-100 text-slate-700';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={`rounded-xl p-3 ${colors}`}>
          {icon}
        </div>

        <p className="font-semibold text-slate-500">
          {title}
        </p>
      </div>

      <p className="mt-5 text-3xl font-bold text-slate-900">
        {money(amount)}
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}

function TenantCell({ row }: { row: PropertyLedger }) {
  return (
    <td className="px-5 py-4">
      <p className="font-semibold text-slate-900">
        {row.tenantName}
      </p>

      <p className="mt-1 text-xs text-slate-500">
        {row.propertyName} · Room {row.unit}
      </p>
    </td>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-5 py-4 font-semibold">
      {children}
    </th>
  );
}

function Td({ children }: { children: React.ReactNode }) {
  return (
    <td className="px-5 py-4 text-sm text-slate-700">
      {children}
    </td>
  );
}

function StatusBadge({ status }: { status: PaymentStatus }) {
  const badge = getStatus(status);

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${badge.className}`}
    >
      {badge.label}
    </span>
  );
}

function ViewButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
    >
      <FileText size={15} />
      View
    </button>
  );
}

function TableWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="overflow-x-auto">{children}</div>;
}

function EmptyState() {
  return (
    <div className="px-6 py-12 text-center text-slate-500">
      <Users size={32} className="mx-auto mb-3 text-slate-300" />

      <p className="font-semibold">No tenants found</p>

      <p className="mt-1 text-sm">
        Try changing your search.
      </p>
    </div>
  );
}

function Modal({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
        {children}
      </div>
    </div>
  );
}