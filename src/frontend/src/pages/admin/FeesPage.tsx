import {
  AlertCircle,
  DollarSign,
  Percent,
  Plus,
  Search,
  TrendingUp,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatCard } from "../../components/ui/StatCard";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Skeleton } from "../../components/ui/skeleton";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui/tabs";
import { Textarea } from "../../components/ui/textarea";
import { useClasses } from "../../hooks/useClasses";
import {
  useCreateFeeStructure,
  useFeePayments,
  useFeeStructures,
  useFeeSummary,
  useRecordPayment,
} from "../../hooks/useFees";
import { useStudents } from "../../hooks/useStudents";
import { AdminLayout } from "../../layouts/AdminLayout";
import {
  currentAcademicYear,
  formatCurrency,
  formatDateStr,
} from "../../lib/utils";
import type {
  ClassId,
  FeePayment,
  FeeStructure,
  PaymentMethod,
  PaymentStatus,
} from "../../types";

// ─── Fee Structure Modal ────────────────────────────────────────────────────

interface FeeStructureModalProps {
  open: boolean;
  onClose: () => void;
  classes: Array<{ id: ClassId; name: string }>;
}

function FeeStructureModal({ open, onClose, classes }: FeeStructureModalProps) {
  const [classId, setClassId] = useState<string>("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [academicYear, setAcademicYear] = useState(currentAcademicYear());
  const { mutateAsync, isPending } = useCreateFeeStructure();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!classId) return toast.error("Please select a class");
    try {
      await mutateAsync({
        classId: BigInt(classId),
        amount: Number(amount),
        description,
        dueDate,
        academicYear,
      });
      toast.success("Fee structure created");
      onClose();
      resetForm();
    } catch {
      toast.error("Failed to create fee structure");
    }
  }

  function resetForm() {
    setClassId("");
    setAmount("");
    setDescription("");
    setDueDate("");
    setAcademicYear(currentAcademicYear());
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">Add Fee Structure</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="fs-class">Class</Label>
            <Select value={classId} onValueChange={setClassId}>
              <SelectTrigger id="fs-class" data-ocid="fs-class-select">
                <SelectValue placeholder="Select class" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((c) => (
                  <SelectItem key={c.id.toString()} value={c.id.toString()}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="fs-amount">Amount (₹)</Label>
            <Input
              id="fs-amount"
              data-ocid="fs-amount-input"
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 15000"
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="fs-description">Description</Label>
            <Input
              id="fs-description"
              data-ocid="fs-desc-input"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Tuition Fee Q1"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fs-due">Due Date</Label>
              <Input
                id="fs-due"
                data-ocid="fs-due-input"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="fs-year">Academic Year</Label>
              <Input
                id="fs-year"
                data-ocid="fs-year-input"
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                placeholder="2024-2025"
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              data-ocid="fs-submit-btn"
            >
              {isPending ? "Creating…" : "Create Structure"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Record Payment Modal ───────────────────────────────────────────────────

interface RecordPaymentModalProps {
  open: boolean;
  onClose: () => void;
  feeStructures: FeeStructure[];
  classMap: Record<string, string>;
}

function RecordPaymentModal({
  open,
  onClose,
  feeStructures,
  classMap,
}: RecordPaymentModalProps) {
  const [studentSearch, setStudentSearch] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState<string>("");
  const [feeStructureId, setFeeStructureId] = useState<string>("");
  const [amountPaid, setAmountPaid] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">("");
  const [notes, setNotes] = useState("");

  const { data: studentsData } = useStudents(
    studentSearch ? { searchName: studentSearch } : {},
    1n,
    10n,
  );
  const { mutateAsync, isPending } = useRecordPayment();
  const students = studentsData?.students ?? [];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedStudentId) return toast.error("Please select a student");
    if (!feeStructureId) return toast.error("Please select a fee structure");
    if (!paymentMethod) return toast.error("Please select payment method");
    try {
      await mutateAsync({
        studentId: BigInt(selectedStudentId),
        feeStructureId: BigInt(feeStructureId),
        amountPaid: Number(amountPaid),
        paymentMethod: paymentMethod as PaymentMethod,
        notes,
      });
      toast.success("Payment recorded successfully");
      onClose();
      resetForm();
    } catch {
      toast.error("Failed to record payment");
    }
  }

  function resetForm() {
    setStudentSearch("");
    setSelectedStudentId("");
    setFeeStructureId("");
    setAmountPaid("");
    setPaymentMethod("");
    setNotes("");
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">Record Payment</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          {/* Student search */}
          <div className="flex flex-col gap-1.5">
            <Label>Student</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                data-ocid="pay-student-search"
                className="pl-9"
                placeholder="Search student name…"
                value={studentSearch}
                onChange={(e) => {
                  setStudentSearch(e.target.value);
                  setSelectedStudentId("");
                }}
              />
            </div>
            {studentSearch && students.length > 0 && !selectedStudentId && (
              <div className="border border-border rounded-lg bg-card shadow-sm overflow-hidden max-h-40 overflow-y-auto">
                {students.map((s) => (
                  <button
                    key={s.id.toString()}
                    type="button"
                    data-ocid="pay-student-option"
                    className="w-full text-left px-3 py-2 text-sm hover:bg-muted/50 transition-colors flex items-center justify-between"
                    onClick={() => {
                      setSelectedStudentId(s.id.toString());
                      setStudentSearch(`ID: ${s.id} — Roll: ${s.rollNumber}`);
                    }}
                  >
                    <span>Roll: {s.rollNumber}</span>
                    <span className="text-muted-foreground text-xs">
                      {classMap[s.classId.toString()] ?? ""}
                    </span>
                  </button>
                ))}
              </div>
            )}
            {selectedStudentId && (
              <div className="flex items-center gap-2 text-sm text-accent bg-accent/10 rounded px-2 py-1">
                <span>Student selected</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStudentId("");
                    setStudentSearch("");
                  }}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pay-structure">Fee Structure</Label>
            <Select value={feeStructureId} onValueChange={setFeeStructureId}>
              <SelectTrigger
                id="pay-structure"
                data-ocid="pay-structure-select"
              >
                <SelectValue placeholder="Select fee structure" />
              </SelectTrigger>
              <SelectContent>
                {feeStructures.map((fs) => (
                  <SelectItem key={fs.id.toString()} value={fs.id.toString()}>
                    {fs.description} —{" "}
                    {classMap[fs.classId.toString()] ?? `Class ${fs.classId}`} (
                    {formatCurrency(fs.amount)})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="pay-amount">Amount Paid (₹)</Label>
              <Input
                id="pay-amount"
                data-ocid="pay-amount-input"
                type="number"
                min="0"
                step="0.01"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                placeholder="0.00"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="pay-method">Payment Method</Label>
              <Select
                value={paymentMethod}
                onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
              >
                <SelectTrigger id="pay-method" data-ocid="pay-method-select">
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">Cash</SelectItem>
                  <SelectItem value="check">Cheque</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="pay-notes">Notes (optional)</Label>
            <Textarea
              id="pay-notes"
              data-ocid="pay-notes-input"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Transaction ID, cheque number, etc."
              rows={2}
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPending}
              data-ocid="pay-submit-btn"
            >
              {isPending ? "Recording…" : "Record Payment"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function FeesPage() {
  const [activeTab, setActiveTab] = useState("structures");
  const [showFSModal, setShowFSModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);
  const [filterClass, setFilterClass] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const { data: summary, isLoading: summaryLoading } = useFeeSummary();
  const { data: structures = [], isLoading: structuresLoading } =
    useFeeStructures();
  const { data: payments = [], isLoading: paymentsLoading } = useFeePayments();
  const { data: classes = [] } = useClasses();

  const classMap: Record<string, string> = Object.fromEntries(
    classes.map((c) => [c.id.toString(), c.name]),
  );

  // Derived % paid
  const percentPaid =
    summary && summary.totalFeesDue > 0
      ? ((summary.totalFeesCollected / summary.totalFeesDue) * 100).toFixed(1)
      : "0.0";

  // Filtered payments
  const filteredPayments = payments.filter((p) => {
    const fs = structures.find((s) => s.id === p.feeStructureId);
    const classMatch =
      filterClass === "all" || fs?.classId.toString() === filterClass;
    const statusMatch = filterStatus === "all" || p.status === filterStatus;
    return classMatch && statusMatch;
  });

  // Fee structure columns
  const fsColumns = [
    {
      key: "description",
      header: "Description",
      render: (_: unknown, row: FeeStructure) => (
        <span className="font-medium text-foreground">{row.description}</span>
      ),
    },
    {
      key: "classId",
      header: "Class",
      render: (_: unknown, row: FeeStructure) =>
        classMap[row.classId.toString()] ?? `Class ${row.classId}`,
    },
    {
      key: "amount",
      header: "Amount",
      align: "right" as const,
      render: (_: unknown, row: FeeStructure) => (
        <span className="font-semibold">{formatCurrency(row.amount)}</span>
      ),
    },
    {
      key: "dueDate",
      header: "Due Date",
      render: (_: unknown, row: FeeStructure) => formatDateStr(row.dueDate),
    },
    {
      key: "academicYear",
      header: "Academic Year",
      render: (_: unknown, row: FeeStructure) => (
        <span className="text-muted-foreground">{row.academicYear}</span>
      ),
    },
  ];

  // Payment columns
  const payColumns = [
    {
      key: "studentId",
      header: "Student ID",
      render: (_: unknown, row: FeePayment) => (
        <span className="font-medium text-foreground">
          #{row.studentId.toString()}
        </span>
      ),
    },
    {
      key: "feeStructureId",
      header: "Fee Structure",
      render: (_: unknown, row: FeePayment) => {
        const fs = structures.find((s) => s.id === row.feeStructureId);
        return fs ? fs.description : `#${row.feeStructureId}`;
      },
    },
    {
      key: "class",
      header: "Class",
      render: (_: unknown, row: FeePayment) => {
        const fs = structures.find((s) => s.id === row.feeStructureId);
        return fs ? (classMap[fs.classId.toString()] ?? "—") : "—";
      },
    },
    {
      key: "amountPaid",
      header: "Amount Paid",
      align: "right" as const,
      render: (_: unknown, row: FeePayment) => (
        <span className="font-semibold text-accent">
          {formatCurrency(row.amountPaid)}
        </span>
      ),
    },
    {
      key: "paymentMethod",
      header: "Method",
      render: (_: unknown, row: FeePayment) => (
        <span className="capitalize text-muted-foreground">
          {row.paymentMethod}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (_: unknown, row: FeePayment) => {
        const map: Record<string, "paid" | "pending" | "partial"> = {
          paid: "paid",
          pending: "pending",
          partial: "partial",
        };
        return (
          <StatusBadge
            variant={map[row.status] ?? "default"}
            label={row.status.charAt(0).toUpperCase() + row.status.slice(1)}
          />
        );
      },
    },
  ];

  return (
    <AdminLayout pageTitle="Fees">
      <PageHeader
        title="Fee Management"
        subtitle="Track fee structures, collections and outstanding payments"
        breadcrumb={["Admin", "Fees"]}
      />

      {/* Summary Cards */}
      {summaryLoading ? (
        <div className="data-grid mb-6">
          {["exp", "col", "out", "rate"].map((k) => (
            <Skeleton key={k} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : summary ? (
        <div className="data-grid mb-6">
          <StatCard
            title="Total Expected"
            value={formatCurrency(summary.totalFeesDue)}
            icon={<DollarSign className="w-5 h-5" />}
            variant="primary"
          />
          <StatCard
            title="Total Collected"
            value={formatCurrency(summary.totalFeesCollected)}
            icon={<TrendingUp className="w-5 h-5" />}
            variant="success"
          />
          <StatCard
            title="Outstanding"
            value={formatCurrency(summary.totalPending)}
            icon={<AlertCircle className="w-5 h-5" />}
            variant="warning"
          />
          <StatCard
            title="Collection Rate"
            value={`${percentPaid}%`}
            icon={<Percent className="w-5 h-5" />}
            variant={Number(percentPaid) >= 80 ? "success" : "danger"}
            subtitle={`${Number(summary.paidCount)} paid · ${Number(summary.pendingCount)} pending`}
          />
        </div>
      ) : null}

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <TabsList>
            <TabsTrigger value="structures" data-ocid="tab-structures">
              Fee Structures
            </TabsTrigger>
            <TabsTrigger value="payments" data-ocid="tab-payments">
              Payments
            </TabsTrigger>
          </TabsList>

          {activeTab === "structures" && (
            <Button
              data-ocid="add-fee-structure-btn"
              onClick={() => setShowFSModal(true)}
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Add Fee Structure
            </Button>
          )}
          {activeTab === "payments" && (
            <Button
              data-ocid="record-payment-btn"
              onClick={() => setShowPayModal(true)}
            >
              <Plus className="w-4 h-4 mr-1.5" />
              Record Payment
            </Button>
          )}
        </div>

        {/* Fee Structures Tab */}
        <TabsContent value="structures" className="mt-0">
          {structuresLoading ? (
            <div className="flex flex-col gap-2">
              {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                <Skeleton key={k} className="h-12 rounded-lg" />
              ))}
            </div>
          ) : structures.length === 0 ? (
            <EmptyState
              icon={<DollarSign className="w-8 h-8" />}
              title="No fee structures defined"
              description="Create fee structures for each class to start tracking payments."
              action={
                <Button
                  onClick={() => setShowFSModal(true)}
                  data-ocid="empty-add-fs-btn"
                >
                  <Plus className="w-4 h-4 mr-1.5" /> Add Fee Structure
                </Button>
              }
            />
          ) : (
            <DataTable<FeeStructure>
              columns={fsColumns}
              data={structures}
              loading={structuresLoading}
              rowKey={(row) => row.id.toString()}
              emptyMessage="No fee structures found."
            />
          )}
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="mt-0">
          {/* Filters */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <Select value={filterClass} onValueChange={setFilterClass}>
              <SelectTrigger className="w-40" data-ocid="pay-filter-class">
                <SelectValue placeholder="All Classes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classes</SelectItem>
                {classes.map((c) => (
                  <SelectItem key={c.id.toString()} value={c.id.toString()}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-36" data-ocid="pay-filter-status">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
              </SelectContent>
            </Select>
            {(filterClass !== "all" || filterStatus !== "all") && (
              <button
                type="button"
                data-ocid="clear-filters-btn"
                onClick={() => {
                  setFilterClass("all");
                  setFilterStatus("all");
                }}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
              >
                <X className="w-3 h-3" /> Clear filters
              </button>
            )}
            <span className="text-sm text-muted-foreground ml-auto">
              {filteredPayments.length} record
              {filteredPayments.length !== 1 ? "s" : ""}
            </span>
          </div>

          {paymentsLoading ? (
            <div className="flex flex-col gap-2">
              {["p1", "p2", "p3", "p4", "p5", "p6"].map((k) => (
                <Skeleton key={k} className="h-12 rounded-lg" />
              ))}
            </div>
          ) : filteredPayments.length === 0 ? (
            <EmptyState
              icon={<DollarSign className="w-8 h-8" />}
              title="No payments found"
              description={
                filterClass !== "all" || filterStatus !== "all"
                  ? "Try adjusting your filters."
                  : "Record the first payment to get started."
              }
              action={
                filterClass === "all" && filterStatus === "all" ? (
                  <Button
                    onClick={() => setShowPayModal(true)}
                    data-ocid="empty-record-pay-btn"
                  >
                    <Plus className="w-4 h-4 mr-1.5" /> Record Payment
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <DataTable<FeePayment>
              columns={payColumns}
              data={filteredPayments}
              loading={paymentsLoading}
              rowKey={(row) => row.id.toString()}
              emptyMessage="No payments match the current filters."
            />
          )}
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <FeeStructureModal
        open={showFSModal}
        onClose={() => setShowFSModal(false)}
        classes={classes}
      />
      <RecordPaymentModal
        open={showPayModal}
        onClose={() => setShowPayModal(false)}
        feeStructures={structures}
        classMap={classMap}
      />
    </AdminLayout>
  );
}
