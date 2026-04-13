import {
  AlertCircle,
  CheckCircle2,
  Clock,
  DollarSign,
  Wallet,
} from "lucide-react";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatCard } from "../../components/ui/StatCard";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Skeleton } from "../../components/ui/skeleton";
import { useFeePayments, useMyFeeStatus } from "../../hooks/useFees";
import { useMyStudentProfile } from "../../hooks/useStudents";
import { StudentLayout } from "../../layouts/StudentLayout";
import {
  currentAcademicYear,
  formatCurrency,
  formatDate,
} from "../../lib/utils";
import { cn } from "../../lib/utils";
import { PaymentStatus } from "../../types";
import type { StudentFeeStatus } from "../../types";

function paymentMethodLabel(method: string) {
  const labels: Record<string, string> = {
    cash: "Cash",
    check: "Cheque",
    online: "Online",
  };
  return labels[String(method)] ?? String(method);
}

function FeeStatusRow({ item }: { item: StudentFeeStatus }) {
  const statusVariant =
    item.status === PaymentStatus.paid
      ? "paid"
      : item.status === PaymentStatus.partial
        ? "partial"
        : "pending";

  const dueDate = new Date(item.feeStructure.dueDate);
  const isOverdue = dueDate < new Date() && item.status !== PaymentStatus.paid;

  return (
    <tr
      data-ocid={`fee-row-${item.feeStructure.id}`}
      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
    >
      <td className="py-3 px-4">
        <p className="font-medium text-foreground text-sm">
          {item.feeStructure.description}
        </p>
        <p className="text-xs text-muted-foreground">
          {item.feeStructure.academicYear}
        </p>
      </td>
      <td
        className={cn(
          "py-3 px-4 text-sm",
          isOverdue ? "text-destructive font-medium" : "text-muted-foreground",
        )}
      >
        {item.feeStructure.dueDate}
        {isOverdue && <span className="ml-1 text-xs">(Overdue)</span>}
      </td>
      <td className="py-3 px-4 text-right font-mono text-sm text-foreground">
        {formatCurrency(item.feeStructure.amount)}
      </td>
      <td className="py-3 px-4 text-right font-mono text-sm text-accent">
        {formatCurrency(item.totalPaid)}
      </td>
      <td
        className={cn(
          "py-3 px-4 text-right font-mono text-sm font-semibold",
          item.balance > 0 ? "text-destructive" : "text-foreground",
        )}
      >
        {formatCurrency(item.balance)}
      </td>
      <td className="py-3 px-4 text-center">
        <StatusBadge variant={statusVariant} />
      </td>
    </tr>
  );
}

export default function StudentFeesPage() {
  const academicYear = currentAcademicYear();
  const { data: studentProfile } = useMyStudentProfile();
  const { data: feeStatuses = [], isLoading } = useMyFeeStatus(academicYear);
  const { data: payments = [], isLoading: paymentsLoading } = useFeePayments(
    studentProfile?.id ?? undefined,
  );

  const totalDue = feeStatuses.reduce(
    (sum, f) => sum + f.feeStructure.amount,
    0,
  );
  const totalPaid = feeStatuses.reduce((sum, f) => sum + f.totalPaid, 0);
  const totalBalance = feeStatuses.reduce((sum, f) => sum + f.balance, 0);
  const allPaid =
    feeStatuses.length > 0 &&
    feeStatuses.every((f) => f.status === PaymentStatus.paid);
  const pendingCount = feeStatuses.filter(
    (f) => f.status !== PaymentStatus.paid,
  ).length;

  return (
    <StudentLayout pageTitle="My Fees">
      <PageHeader
        title="My Fee Status"
        subtitle={`Academic Year ${academicYear}`}
        breadcrumb={["Student", "Fees"]}
      />

      {/* Summary Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {["fs1", "fs2", "fs3"].map((k) => (
            <Skeleton key={k} className="h-28 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <StatCard
            title="Total Fees This Year"
            value={formatCurrency(totalDue)}
            icon={<Wallet className="w-5 h-5" />}
            variant="primary"
            subtitle={`${feeStatuses.length} fee item${feeStatuses.length !== 1 ? "s" : ""}`}
          />
          <StatCard
            title="Amount Paid"
            value={formatCurrency(totalPaid)}
            icon={<CheckCircle2 className="w-5 h-5" />}
            variant="success"
            subtitle={
              allPaid
                ? "All fees cleared!"
                : `${feeStatuses.length - pendingCount} of ${feeStatuses.length} items paid`
            }
          />
          <StatCard
            title="Outstanding Balance"
            value={formatCurrency(totalBalance)}
            icon={
              totalBalance > 0 ? (
                <AlertCircle className="w-5 h-5" />
              ) : (
                <CheckCircle2 className="w-5 h-5" />
              )
            }
            variant={totalBalance > 0 ? "danger" : "success"}
            subtitle={
              totalBalance > 0
                ? `${pendingCount} pending item${pendingCount !== 1 ? "s" : ""}`
                : "No dues!"
            }
          />
        </div>
      )}

      {/* Razorpay-ready banner */}
      {!isLoading && totalBalance > 0 && (
        <div
          data-ocid="payment-banner"
          className="mb-6 flex items-center gap-4 bg-primary/5 border border-primary/20 rounded-xl p-4"
        >
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <DollarSign className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground text-sm">
              You have {formatCurrency(totalBalance)} outstanding
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Contact the accounts office to make your payment. Online payment
              coming soon.
            </p>
          </div>
        </div>
      )}

      {/* Fee Items Table */}
      <div className="bg-card border border-border rounded-xl overflow-hidden mb-6">
        <div className="px-4 py-3 border-b border-border bg-muted/30 flex items-center justify-between">
          <h3 className="font-semibold text-sm text-foreground">
            Fee Structure
          </h3>
          <span className="text-xs text-muted-foreground">{academicYear}</span>
        </div>
        {isLoading ? (
          <div className="p-4 space-y-2">
            {["ft1", "ft2", "ft3"].map((k) => (
              <Skeleton key={k} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : feeStatuses.length === 0 ? (
          <div
            data-ocid="fees-empty"
            className="flex flex-col items-center justify-center h-36 text-center"
          >
            <DollarSign className="w-8 h-8 text-muted-foreground/40 mb-2" />
            <p className="text-sm text-muted-foreground">
              No fee records for {academicYear}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground">
                    Fee Description
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground">
                    Due Date
                  </th>
                  <th className="py-3 px-4 text-right text-xs font-semibold text-muted-foreground">
                    Amount
                  </th>
                  <th className="py-3 px-4 text-right text-xs font-semibold text-muted-foreground">
                    Paid
                  </th>
                  <th className="py-3 px-4 text-right text-xs font-semibold text-muted-foreground">
                    Balance
                  </th>
                  <th className="py-3 px-4 text-center text-xs font-semibold text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {feeStatuses.map((item: StudentFeeStatus) => (
                  <FeeStatusRow
                    key={`${item.studentId}-${item.feeStructure.id}`}
                    item={item}
                  />
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border bg-muted/20">
                  <td
                    colSpan={2}
                    className="py-3 px-4 font-semibold text-foreground text-sm"
                  >
                    Total
                  </td>
                  <td className="py-3 px-4 text-right font-semibold font-mono text-sm text-foreground">
                    {formatCurrency(totalDue)}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold font-mono text-sm text-accent">
                    {formatCurrency(totalPaid)}
                  </td>
                  <td
                    className={cn(
                      "py-3 px-4 text-right font-semibold font-mono text-sm",
                      totalBalance > 0 ? "text-destructive" : "text-accent",
                    )}
                  >
                    {formatCurrency(totalBalance)}
                  </td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>

      {/* Payment History */}
      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-muted/30">
          <h3 className="font-semibold text-sm text-foreground">
            Payment History
          </h3>
        </div>
        {paymentsLoading ? (
          <div className="p-4 space-y-2">
            {["ph1", "ph2"].map((k) => (
              <Skeleton key={k} className="h-14 w-full rounded-lg" />
            ))}
          </div>
        ) : payments.length === 0 ? (
          <div
            data-ocid="payment-history-empty"
            className="flex flex-col items-center justify-center h-32 text-center"
          >
            <Clock className="w-7 h-7 text-muted-foreground/40 mb-2" />
            <p className="text-sm text-muted-foreground">
              No payment records yet
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground">
                    Date
                  </th>
                  <th className="py-3 px-4 text-right text-xs font-semibold text-muted-foreground">
                    Amount
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground">
                    Method
                  </th>
                  <th className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground">
                    Notes
                  </th>
                  <th className="py-3 px-4 text-center text-xs font-semibold text-muted-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {[...payments]
                  .sort((a, b) => Number(b.paymentDate) - Number(a.paymentDate))
                  .map((payment) => (
                    <tr
                      key={payment.id.toString()}
                      data-ocid={`payment-row-${payment.id}`}
                      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                    >
                      <td className="py-3 px-4 text-muted-foreground text-xs">
                        {formatDate(payment.paymentDate)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-semibold text-accent">
                        {formatCurrency(payment.amountPaid)}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge
                          variant="info"
                          label={paymentMethodLabel(payment.paymentMethod)}
                        />
                      </td>
                      <td className="py-3 px-4 text-muted-foreground text-xs max-w-[200px] truncate">
                        {payment.notes || "—"}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <StatusBadge
                          variant={
                            payment.status === PaymentStatus.paid
                              ? "paid"
                              : payment.status === PaymentStatus.partial
                                ? "partial"
                                : "pending"
                          }
                        />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </StudentLayout>
  );
}
