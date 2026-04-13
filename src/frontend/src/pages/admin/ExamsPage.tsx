import {
  BookOpen,
  ChevronLeft,
  Edit2,
  FileText,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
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
import { useClasses } from "../../hooks/useClasses";
import {
  useCreateExam,
  useExamResults,
  useExams,
  useUpdateExam,
} from "../../hooks/useExams";
import { AdminLayout } from "../../layouts/AdminLayout";
import { formatDateStr } from "../../lib/utils";
import type { ClassId, Exam, ExamId, ExamResult } from "../../types";

// ─── Add Exam Modal ─────────────────────────────────────────────────────────

interface AddExamModalProps {
  open: boolean;
  onClose: () => void;
  classes: Array<{ id: ClassId; name: string }>;
}

function AddExamModal({ open, onClose, classes }: AddExamModalProps) {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [classId, setClassId] = useState<string>("");
  const [examDate, setExamDate] = useState("");
  const [totalMarks, setTotalMarks] = useState("100");
  const { mutateAsync, isPending } = useCreateExam();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!classId) return toast.error("Please select a class");
    try {
      await mutateAsync({
        name,
        subject,
        classId: BigInt(classId),
        examDate,
        totalMarks: BigInt(totalMarks),
      });
      toast.success("Exam created successfully");
      onClose();
      resetForm();
    } catch {
      toast.error("Failed to create exam");
    }
  }

  function resetForm() {
    setName("");
    setSubject("");
    setClassId("");
    setExamDate("");
    setTotalMarks("100");
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">Add New Exam</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="exam-name">Exam Name</Label>
            <Input
              id="exam-name"
              data-ocid="exam-name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mid-Term Examination"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="exam-subject">Subject</Label>
              <Input
                id="exam-subject"
                data-ocid="exam-subject-input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Mathematics"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="exam-class">Class</Label>
              <Select value={classId} onValueChange={setClassId}>
                <SelectTrigger id="exam-class" data-ocid="exam-class-select">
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
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="exam-date">Exam Date</Label>
              <Input
                id="exam-date"
                data-ocid="exam-date-input"
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="exam-marks">Total Marks</Label>
              <Input
                id="exam-marks"
                data-ocid="exam-marks-input"
                type="number"
                min="1"
                value={totalMarks}
                onChange={(e) => setTotalMarks(e.target.value)}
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
              data-ocid="exam-submit-btn"
            >
              {isPending ? "Creating…" : "Create Exam"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Edit Exam Modal ─────────────────────────────────────────────────────────

interface EditExamModalProps {
  open: boolean;
  onClose: () => void;
  exam: Exam;
  classes: Array<{ id: ClassId; name: string }>;
}

function EditExamModal({ open, onClose, exam, classes }: EditExamModalProps) {
  const [name, setName] = useState(exam.name);
  const [subject, setSubject] = useState(exam.subject);
  const [classId, setClassId] = useState<string>(exam.classId.toString());
  const [examDate, setExamDate] = useState(exam.examDate);
  const [totalMarks, setTotalMarks] = useState(String(Number(exam.totalMarks)));
  const { mutateAsync, isPending } = useUpdateExam();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await mutateAsync({
        id: exam.id,
        req: {
          name: name !== exam.name ? name : undefined,
          subject: subject !== exam.subject ? subject : undefined,
          examDate: examDate !== exam.examDate ? examDate : undefined,
          totalMarks:
            String(Number(exam.totalMarks)) !== totalMarks
              ? BigInt(totalMarks)
              : undefined,
        },
      });
      toast.success("Exam updated successfully");
      onClose();
    } catch {
      toast.error("Failed to update exam");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">Edit Exam</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="edit-exam-name">Exam Name</Label>
            <Input
              id="edit-exam-name"
              data-ocid="edit-exam-name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mid-Term Examination"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-exam-subject">Subject</Label>
              <Input
                id="edit-exam-subject"
                data-ocid="edit-exam-subject-input"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Mathematics"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-exam-class">Class</Label>
              <Select value={classId} onValueChange={setClassId}>
                <SelectTrigger
                  id="edit-exam-class"
                  data-ocid="edit-exam-class-select"
                >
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
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-exam-date">Exam Date</Label>
              <Input
                id="edit-exam-date"
                data-ocid="edit-exam-date-input"
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="edit-exam-marks">Total Marks</Label>
              <Input
                id="edit-exam-marks"
                data-ocid="edit-exam-marks-input"
                type="number"
                min="1"
                value={totalMarks}
                onChange={(e) => setTotalMarks(e.target.value)}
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
              data-ocid="edit-exam-submit-btn"
            >
              {isPending ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Exam Results Panel ─────────────────────────────────────────────────────

function gradeColor(grade: string): string {
  const g = grade.toUpperCase();
  if (g === "A+" || g === "A") return "text-accent font-semibold";
  if (g === "B+" || g === "B") return "text-primary font-semibold";
  if (g === "C" || g === "D") return "text-yellow-600 font-semibold";
  return "text-destructive font-semibold";
}

interface ExamResultsPanelProps {
  exam: Exam;
  classMap: Record<string, string>;
  onBack: () => void;
}

function ExamResultsPanel({ exam, classMap, onBack }: ExamResultsPanelProps) {
  const { data: results = [], isLoading } = useExamResults(exam.id);

  const resultColumns = [
    {
      key: "studentId",
      header: "Student ID",
      render: (_: unknown, row: ExamResult) => (
        <span className="font-medium text-foreground">
          #{row.studentId.toString()}
        </span>
      ),
    },
    {
      key: "marksObtained",
      header: "Marks Obtained",
      align: "right" as const,
      render: (_: unknown, row: ExamResult) => (
        <span className="font-semibold">
          {row.marksObtained} / {Number(exam.totalMarks)}
        </span>
      ),
    },
    {
      key: "percentage",
      header: "Percentage",
      align: "right" as const,
      render: (_: unknown, row: ExamResult) => (
        <span className="font-medium">{row.percentage.toFixed(1)}%</span>
      ),
    },
    {
      key: "grade",
      header: "Grade",
      align: "center" as const,
      render: (_: unknown, row: ExamResult) => (
        <span className={gradeColor(row.grade)}>{row.grade}</span>
      ),
    },
    {
      key: "remarks",
      header: "Remarks",
      render: (_: unknown, row: ExamResult) => (
        <span className="text-muted-foreground text-sm">
          {row.remarks || "—"}
        </span>
      ),
    },
  ];

  return (
    <div>
      {/* Panel header */}
      <div className="flex items-center gap-3 mb-5">
        <button
          type="button"
          data-ocid="results-back-btn"
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Exams
        </button>
      </div>

      <div className="bg-card border border-border rounded-xl p-5 mb-5">
        <div className="flex flex-wrap items-start gap-x-8 gap-y-2">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Exam
            </p>
            <p className="font-semibold text-foreground font-display">
              {exam.name}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Subject
            </p>
            <p className="font-medium text-foreground">{exam.subject}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Class
            </p>
            <p className="font-medium text-foreground">
              {classMap[exam.classId.toString()] ?? `Class ${exam.classId}`}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Date
            </p>
            <p className="font-medium text-foreground">
              {formatDateStr(exam.examDate)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              Total Marks
            </p>
            <p className="font-medium text-foreground">
              {Number(exam.totalMarks)}
            </p>
          </div>
          {!isLoading && results.length > 0 && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">
                Appeared
              </p>
              <p className="font-medium text-foreground">{results.length}</p>
            </div>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-2">
          {["r1", "r2", "r3", "r4", "r5"].map((k) => (
            <Skeleton key={k} className="h-12 rounded-lg" />
          ))}
        </div>
      ) : results.length === 0 ? (
        <EmptyState
          icon={<FileText className="w-8 h-8" />}
          title="No results yet"
          description="Results will appear here once marks are entered for this exam."
        />
      ) : (
        <DataTable<ExamResult>
          columns={resultColumns}
          data={results}
          loading={isLoading}
          rowKey={(row) => row.id.toString()}
          emptyMessage="No results found."
        />
      )}
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function ExamsPage() {
  const [showModal, setShowModal] = useState(false);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);
  const [viewingExam, setViewingExam] = useState<Exam | null>(null);
  const [filterClassId, setFilterClassId] = useState<string>("all");

  const { data: allExams = [], isLoading } = useExams();
  const { data: classes = [] } = useClasses();

  const classMap: Record<string, string> = Object.fromEntries(
    classes.map((c) => [c.id.toString(), c.name]),
  );

  const filteredExams =
    filterClassId === "all"
      ? allExams
      : allExams.filter((e) => e.classId.toString() === filterClassId);

  const examColumns = [
    {
      key: "name",
      header: "Exam Name",
      render: (_: unknown, row: Exam) => (
        <span className="font-semibold text-foreground">{row.name}</span>
      ),
    },
    {
      key: "subject",
      header: "Subject",
    },
    {
      key: "classId",
      header: "Class",
      render: (_: unknown, row: Exam) =>
        classMap[row.classId.toString()] ?? `Class ${row.classId}`,
    },
    {
      key: "examDate",
      header: "Date",
      render: (_: unknown, row: Exam) => formatDateStr(row.examDate),
    },
    {
      key: "totalMarks",
      header: "Total Marks",
      align: "center" as const,
      render: (_: unknown, row: Exam) => (
        <span className="font-medium">{Number(row.totalMarks)}</span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      align: "right" as const,
      render: (_: unknown, row: Exam) => (
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            data-ocid="view-results-btn"
            onClick={(e) => {
              e.stopPropagation();
              setViewingExam(row);
            }}
            className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 px-2 py-1.5 rounded hover:bg-primary/10 transition-colors"
            title="View Results"
          >
            <FileText className="w-3.5 h-3.5" />
            Results
          </button>
          <button
            type="button"
            data-ocid="edit-exam-btn"
            onClick={(e) => {
              e.stopPropagation();
              setEditingExam(row);
            }}
            className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
            title="Edit exam"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            data-ocid="delete-exam-btn"
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
            title="Delete exam"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout pageTitle="Exams">
      <PageHeader
        title={
          viewingExam ? `Results — ${viewingExam.name}` : "Exams & Results"
        }
        subtitle={
          viewingExam
            ? undefined
            : "Manage exam schedules and view student results"
        }
        breadcrumb={
          viewingExam ? ["Admin", "Exams", "Results"] : ["Admin", "Exams"]
        }
        action={
          !viewingExam ? (
            <Button data-ocid="add-exam-btn" onClick={() => setShowModal(true)}>
              <Plus className="w-4 h-4 mr-1.5" />
              Add Exam
            </Button>
          ) : undefined
        }
      />

      {viewingExam ? (
        <ExamResultsPanel
          exam={viewingExam}
          classMap={classMap}
          onBack={() => setViewingExam(null)}
        />
      ) : (
        <>
          {/* Filter bar */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <Select value={filterClassId} onValueChange={setFilterClassId}>
              <SelectTrigger className="w-44" data-ocid="exam-filter-class">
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
            <span className="text-sm text-muted-foreground ml-auto">
              {filteredExams.length} exam{filteredExams.length !== 1 ? "s" : ""}
            </span>
          </div>

          {isLoading ? (
            <div className="flex flex-col gap-2">
              {["e1", "e2", "e3", "e4"].map((k) => (
                <Skeleton key={k} className="h-12 rounded-lg" />
              ))}
            </div>
          ) : filteredExams.length === 0 ? (
            <EmptyState
              icon={<BookOpen className="w-8 h-8" />}
              title="No exams found"
              description={
                filterClassId !== "all"
                  ? "No exams for the selected class. Try a different filter."
                  : "Create the first exam to start tracking results."
              }
              action={
                filterClassId === "all" ? (
                  <Button
                    onClick={() => setShowModal(true)}
                    data-ocid="empty-add-exam-btn"
                  >
                    <Plus className="w-4 h-4 mr-1.5" /> Add Exam
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <DataTable<Exam>
              columns={examColumns}
              data={filteredExams}
              loading={isLoading}
              rowKey={(row) => row.id.toString()}
              emptyMessage="No exams match the current filter."
            />
          )}
        </>
      )}

      <AddExamModal
        open={showModal}
        onClose={() => setShowModal(false)}
        classes={classes}
      />
      {editingExam && (
        <EditExamModal
          open={!!editingExam}
          onClose={() => setEditingExam(null)}
          exam={editingExam}
          classes={classes}
        />
      )}
    </AdminLayout>
  );
}
