import { d as createLucideIcon, o as currentAcademicYear, P as PaymentStatus, j as jsxRuntimeExports, s as formatCurrency, e as cn, k as formatDate } from "./index-BpChTRr_.js";
import { P as PageHeader } from "./useNotices-BpxGyKHj.js";
import { S as StatCard } from "./StatCard-nhjkjCpa.js";
import { S as StatusBadge } from "./StatusBadge-wc9RVvUl.js";
import { S as Skeleton } from "./skeleton-CkQgIzLK.js";
import { u as useMyFeeStatus, c as useFeePayments } from "./useFees-B9NLdzV3.js";
import { a as useMyStudentProfile } from "./useStudents-DZ8l8kcs.js";
import { S as StudentLayout } from "./StudentLayout-BYpUkVb4.js";
import { C as CircleCheck } from "./circle-check-D_aOodbp.js";
import { C as CircleAlert } from "./circle-alert-BsLz7-ba.js";
import { D as DollarSign } from "./dollar-sign-Bt2s_zzZ.js";
import { C as Clock } from "./clock-Yh1DrnOD.js";
import "./graduation-cap-A3BzamBV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
function paymentMethodLabel(method) {
  const labels = {
    cash: "Cash",
    check: "Cheque",
    online: "Online"
  };
  return labels[String(method)] ?? String(method);
}
function FeeStatusRow({ item }) {
  const statusVariant = item.status === PaymentStatus.paid ? "paid" : item.status === PaymentStatus.partial ? "partial" : "pending";
  const dueDate = new Date(item.feeStructure.dueDate);
  const isOverdue = dueDate < /* @__PURE__ */ new Date() && item.status !== PaymentStatus.paid;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      "data-ocid": `fee-row-${item.feeStructure.id}`,
      className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-3 px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm", children: item.feeStructure.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.feeStructure.academicYear })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "td",
          {
            className: cn(
              "py-3 px-4 text-sm",
              isOverdue ? "text-destructive font-medium" : "text-muted-foreground"
            ),
            children: [
              item.feeStructure.dueDate,
              isOverdue && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-xs", children: "(Overdue)" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-right font-mono text-sm text-foreground", children: formatCurrency(item.feeStructure.amount) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-right font-mono text-sm text-accent", children: formatCurrency(item.totalPaid) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            className: cn(
              "py-3 px-4 text-right font-mono text-sm font-semibold",
              item.balance > 0 ? "text-destructive" : "text-foreground"
            ),
            children: formatCurrency(item.balance)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { variant: statusVariant }) })
      ]
    }
  );
}
function StudentFeesPage() {
  const academicYear = currentAcademicYear();
  const { data: studentProfile } = useMyStudentProfile();
  const { data: feeStatuses = [], isLoading } = useMyFeeStatus(academicYear);
  const { data: payments = [], isLoading: paymentsLoading } = useFeePayments(
    (studentProfile == null ? void 0 : studentProfile.id) ?? void 0
  );
  const totalDue = feeStatuses.reduce(
    (sum, f) => sum + f.feeStructure.amount,
    0
  );
  const totalPaid = feeStatuses.reduce((sum, f) => sum + f.totalPaid, 0);
  const totalBalance = feeStatuses.reduce((sum, f) => sum + f.balance, 0);
  const allPaid = feeStatuses.length > 0 && feeStatuses.every((f) => f.status === PaymentStatus.paid);
  const pendingCount = feeStatuses.filter(
    (f) => f.status !== PaymentStatus.paid
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(StudentLayout, { pageTitle: "My Fees", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "My Fee Status",
        subtitle: `Academic Year ${academicYear}`,
        breadcrumb: ["Student", "Fees"]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6", children: ["fs1", "fs2", "fs3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Total Fees This Year",
          value: formatCurrency(totalDue),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-5 h-5" }),
          variant: "primary",
          subtitle: `${feeStatuses.length} fee item${feeStatuses.length !== 1 ? "s" : ""}`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Amount Paid",
          value: formatCurrency(totalPaid),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5" }),
          variant: "success",
          subtitle: allPaid ? "All fees cleared!" : `${feeStatuses.length - pendingCount} of ${feeStatuses.length} items paid`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          title: "Outstanding Balance",
          value: formatCurrency(totalBalance),
          icon: totalBalance > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5" }),
          variant: totalBalance > 0 ? "danger" : "success",
          subtitle: totalBalance > 0 ? `${pendingCount} pending item${pendingCount !== 1 ? "s" : ""}` : "No dues!"
        }
      )
    ] }),
    !isLoading && totalBalance > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "payment-banner",
        className: "mb-6 flex items-center gap-4 bg-primary/5 border border-primary/20 rounded-xl p-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-5 h-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-foreground text-sm", children: [
              "You have ",
              formatCurrency(totalBalance),
              " outstanding"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Contact the accounts office to make your payment. Online payment coming soon." })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl overflow-hidden mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-border bg-muted/30 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground", children: "Fee Structure" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: academicYear })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", children: ["ft1", "ft2", "ft3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, k)) }) : feeStatuses.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "fees-empty",
          className: "flex flex-col items-center justify-center h-36 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-8 h-8 text-muted-foreground/40 mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              "No fee records for ",
              academicYear
            ] })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Fee Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Due Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-right text-xs font-semibold text-muted-foreground", children: "Amount" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-right text-xs font-semibold text-muted-foreground", children: "Paid" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-right text-xs font-semibold text-muted-foreground", children: "Balance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-center text-xs font-semibold text-muted-foreground", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: feeStatuses.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          FeeStatusRow,
          {
            item
          },
          `${item.studentId}-${item.feeStructure.id}`
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t-2 border-border bg-muted/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 2,
              className: "py-3 px-4 font-semibold text-foreground text-sm",
              children: "Total"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-right font-semibold font-mono text-sm text-foreground", children: formatCurrency(totalDue) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-right font-semibold font-mono text-sm text-accent", children: formatCurrency(totalPaid) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              className: cn(
                "py-3 px-4 text-right font-semibold font-mono text-sm",
                totalBalance > 0 ? "text-destructive" : "text-accent"
              ),
              children: formatCurrency(totalBalance)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", {})
        ] }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-b border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-foreground", children: "Payment History" }) }),
      paymentsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-2", children: ["ph1", "ph2"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, k)) }) : payments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "payment-history-empty",
          className: "flex flex-col items-center justify-center h-32 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-7 h-7 text-muted-foreground/40 mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No payment records yet" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-right text-xs font-semibold text-muted-foreground", children: "Amount" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Method" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-left text-xs font-semibold text-muted-foreground", children: "Notes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "py-3 px-4 text-center text-xs font-semibold text-muted-foreground", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [...payments].sort((a, b) => Number(b.paymentDate) - Number(a.paymentDate)).map((payment) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            "data-ocid": `payment-row-${payment.id}`,
            className: "border-b border-border last:border-0 hover:bg-muted/20 transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-muted-foreground text-xs", children: formatDate(payment.paymentDate) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-right font-mono font-semibold text-accent", children: formatCurrency(payment.amountPaid) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatusBadge,
                {
                  variant: "info",
                  label: paymentMethodLabel(payment.paymentMethod)
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-muted-foreground text-xs max-w-[200px] truncate", children: payment.notes || "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatusBadge,
                {
                  variant: payment.status === PaymentStatus.paid ? "paid" : payment.status === PaymentStatus.partial ? "partial" : "pending"
                }
              ) })
            ]
          },
          payment.id.toString()
        )) })
      ] }) })
    ] })
  ] });
}
export {
  StudentFeesPage as default
};
