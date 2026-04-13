import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { GraduationCap, Pencil, Plus, Trash2, UserSearch } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../components/ui/form";
import { Input } from "../../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Skeleton } from "../../components/ui/skeleton";
import { Switch } from "../../components/ui/switch";
import { Textarea } from "../../components/ui/textarea";
import { useClasses, useSections } from "../../hooks/useClasses";
import {
  useCreateStudent,
  useDeleteStudent,
  useStudents,
  useUpdateStudent,
} from "../../hooks/useStudents";
import { useListUsers } from "../../hooks/useUserProfile";
import { AdminLayout } from "../../layouts/AdminLayout";
import type {
  ClassId,
  CreateStudentRequest,
  SectionId,
  Student,
  UpdateStudentRequest,
} from "../../types";
import { Role } from "../../types";

// ─── Schema ────────────────────────────────────────────────────────────────

const studentSchema = z.object({
  // user fields (only for new student)
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  principalId: z.string().min(10, "Principal ID is required"),
  // student fields
  rollNumber: z.string().min(1, "Roll number is required"),
  classId: z.string().min(1, "Class is required"),
  sectionId: z.string().min(1, "Section is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  phone: z.string().min(6, "Phone number is required"),
  address: z.string().min(5, "Address is required"),
});

const editSchema = z.object({
  rollNumber: z.string().min(1, "Roll number is required"),
  classId: z.string().min(1, "Class is required"),
  sectionId: z.string().min(1, "Section is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  phone: z.string().min(6, "Phone number is required"),
  address: z.string().min(5, "Address is required"),
  isActive: z.boolean(),
});

type StudentFormValues = z.infer<typeof studentSchema>;
type EditFormValues = z.infer<typeof editSchema>;

// ─── Page sizes ─────────────────────────────────────────────────────────────

const PAGE_SIZE_OPTIONS = [10, 25, 50];

// ─── Add Student Form ────────────────────────────────────────────────────────

function AddStudentForm({ onClose }: { onClose: () => void }) {
  const [selectedClassId, setSelectedClassId] = useState<ClassId | undefined>(
    undefined,
  );
  const { data: classes = [] } = useClasses();
  const { data: sections = [] } = useSections(selectedClassId);
  const createStudent = useCreateStudent();

  const form = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      name: "",
      email: "",
      principalId: "",
      rollNumber: "",
      classId: "",
      sectionId: "",
      dateOfBirth: "",
      phone: "",
      address: "",
    },
  });

  const watchedClassId = form.watch("classId");
  useEffect(() => {
    if (watchedClassId) {
      setSelectedClassId(BigInt(watchedClassId));
      form.setValue("sectionId", "");
    }
  }, [watchedClassId, form]);

  async function onSubmit(values: StudentFormValues) {
    try {
      const { Principal } = await import("@icp-sdk/core/principal");
      const principalId = Principal.fromText(values.principalId);

      const req: CreateStudentRequest = {
        userId: principalId,
        rollNumber: values.rollNumber,
        classId: BigInt(values.classId),
        sectionId: BigInt(values.sectionId),
        dateOfBirth: values.dateOfBirth,
        phone: values.phone,
        address: values.address,
      };
      await createStudent.mutateAsync(req);
      toast.success("Student created successfully");
      onClose();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to create student",
      );
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="rounded-lg bg-muted/30 px-4 py-3 mb-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
            Identity &amp; Account
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input
                      data-ocid="student-name-input"
                      placeholder="Rahul Sharma"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      data-ocid="student-email-input"
                      type="email"
                      placeholder="rahul@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="principalId"
              render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>Internet Identity Principal ID</FormLabel>
                  <FormControl>
                    <Input
                      data-ocid="student-principal-input"
                      placeholder="aaaaa-aaaaa-aaaaa-aaaaa-cai"
                      className="font-mono text-xs"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="rounded-lg bg-muted/30 px-4 py-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
            Academic Details
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="rollNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Roll Number</FormLabel>
                  <FormControl>
                    <Input
                      data-ocid="student-roll-input"
                      placeholder="2024-001"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dateOfBirth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date of Birth</FormLabel>
                  <FormControl>
                    <Input
                      data-ocid="student-dob-input"
                      type="date"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="classId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Class</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger data-ocid="student-class-select">
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {classes.map((c) => (
                        <SelectItem
                          key={c.id.toString()}
                          value={c.id.toString()}
                        >
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sectionId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Section</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    disabled={!watchedClassId}
                  >
                    <FormControl>
                      <SelectTrigger data-ocid="student-section-select">
                        <SelectValue placeholder="Select section" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {sections.map((s) => (
                        <SelectItem
                          key={s.id.toString()}
                          value={s.id.toString()}
                        >
                          {s.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input
                      data-ocid="student-phone-input"
                      placeholder="+91 98765 43210"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="address"
              render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>Address</FormLabel>
                  <FormControl>
                    <Textarea
                      data-ocid="student-address-input"
                      placeholder="123, Main Street, City"
                      rows={2}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="flex gap-3 justify-end pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            data-ocid="student-form-submit"
            disabled={createStudent.isPending}
          >
            {createStudent.isPending ? "Creating..." : "Create Student"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

// ─── Edit Student Form ───────────────────────────────────────────────────────

function EditStudentForm({
  student,
  onClose,
}: {
  student: Student;
  onClose: () => void;
}) {
  const [selectedClassId, setSelectedClassId] = useState<ClassId | undefined>(
    student.classId,
  );
  const { data: classes = [] } = useClasses();
  const { data: sections = [] } = useSections(selectedClassId);
  const updateStudent = useUpdateStudent();

  const form = useForm<EditFormValues>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      rollNumber: student.rollNumber,
      classId: student.classId.toString(),
      sectionId: student.sectionId.toString(),
      dateOfBirth: student.dateOfBirth,
      phone: student.phone,
      address: student.address,
      isActive: student.isActive,
    },
  });

  const watchedClassId = form.watch("classId");
  useEffect(() => {
    if (watchedClassId) {
      setSelectedClassId(BigInt(watchedClassId));
    }
  }, [watchedClassId]);

  async function onSubmit(values: EditFormValues) {
    try {
      const req: UpdateStudentRequest = {
        rollNumber: values.rollNumber,
        classId: BigInt(values.classId),
        sectionId: BigInt(values.sectionId),
        dateOfBirth: values.dateOfBirth,
        phone: values.phone,
        address: values.address,
        isActive: values.isActive,
      };
      await updateStudent.mutateAsync({ id: student.id, req });
      toast.success("Student updated successfully");
      onClose();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update student",
      );
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="rollNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Roll Number</FormLabel>
                <FormControl>
                  <Input data-ocid="edit-roll-input" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="dateOfBirth"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date of Birth</FormLabel>
                <FormControl>
                  <Input data-ocid="edit-dob-input" type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="classId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Class</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger data-ocid="edit-class-select">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {classes.map((c) => (
                      <SelectItem key={c.id.toString()} value={c.id.toString()}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="sectionId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Section</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger data-ocid="edit-section-select">
                      <SelectValue placeholder="Select section" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {sections.map((s) => (
                      <SelectItem key={s.id.toString()} value={s.id.toString()}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input data-ocid="edit-phone-input" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel>Address</FormLabel>
                <FormControl>
                  <Textarea
                    data-ocid="edit-address-input"
                    rows={2}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="isActive"
            render={({ field }) => (
              <FormItem className="flex items-center gap-3 sm:col-span-2">
                <FormLabel className="mb-0">Active Status</FormLabel>
                <FormControl>
                  <Switch
                    data-ocid="edit-active-switch"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>
        <div className="flex gap-3 justify-end pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            data-ocid="edit-student-submit"
            disabled={updateStudent.isPending}
          >
            {updateStudent.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </Form>
  );
}

// ─── Skeleton rows ──────────────────────────────────────────────────────────

function TableSkeleton() {
  const headerWidths = ["w-24", "w-32", "w-24", "w-20", "w-20", "w-16"];
  const rowWidths = [
    "w-28-col0",
    "w-20-col1",
    "w-28-col2",
    "w-20-col3",
    "w-20-col4",
    "w-16-col5",
  ];
  const skeletonRows = [
    "row-0",
    "row-1",
    "row-2",
    "row-3",
    "row-4",
    "row-5",
    "row-6",
    "row-7",
  ];
  return (
    <div className="rounded-xl border border-border overflow-hidden bg-card">
      <div className="border-b border-border bg-muted/40 px-4 py-3 flex gap-8">
        {headerWidths.map((w) => (
          <Skeleton key={w} className={`h-4 ${w}`} />
        ))}
      </div>
      {skeletonRows.map((rowKey) => (
        <div
          key={rowKey}
          className="px-4 py-3.5 border-b border-border last:border-0 flex gap-8 items-center"
        >
          {rowWidths.map((wKey) => (
            <Skeleton key={wKey} className="h-4 w-20" />
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function StudentsPage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(25);
  const [search, setSearch] = useState("");
  const [filterClassId, setFilterClassId] = useState<ClassId | undefined>(
    undefined,
  );
  const [filterSectionId, setFilterSectionId] = useState<SectionId | undefined>(
    undefined,
  );
  const [filterStatus, setFilterStatus] = useState<
    "all" | "active" | "inactive"
  >("all");
  const [addOpen, setAddOpen] = useState(false);
  const [editStudent, setEditStudent] = useState<Student | null>(null);
  const [deleteStudent, setDeleteStudentState] = useState<Student | null>(null);

  const navigate = useNavigate();
  const { data: classes = [] } = useClasses();
  const { data: sections = [] } = useSections(filterClassId);
  const { data, isLoading } = useStudents(
    {
      ...(search ? { searchName: search } : {}),
      ...(filterClassId ? { classId: filterClassId } : {}),
      ...(filterSectionId ? { sectionId: filterSectionId } : {}),
      ...(filterStatus !== "all"
        ? { isActive: filterStatus === "active" }
        : {}),
    },
    BigInt(page),
    BigInt(pageSize),
  );
  const { data: users = [] } = useListUsers();
  const deleteStudentMutation = useDeleteStudent();

  // Build user lookup map
  const userMap = useMemo(() => {
    const m = new Map<string, { name: string; email: string }>();
    for (const u of users) {
      m.set(u.principalId.toString(), { name: u.name, email: u.email });
    }
    return m;
  }, [users]);

  // Build class/section lookup maps
  const classMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const c of classes) m.set(c.id.toString(), c.name);
    return m;
  }, [classes]);

  const sectionMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const s of sections) m.set(s.id.toString(), s.name);
    return m;
  }, [sections]);

  function handleFilterClassChange(val: string) {
    setFilterClassId(val === "all" ? undefined : BigInt(val));
    setFilterSectionId(undefined);
    setPage(1);
  }

  function handleFilterSectionChange(val: string) {
    setFilterSectionId(val === "all" ? undefined : BigInt(val));
    setPage(1);
  }

  function handleSearch(q: string) {
    setSearch(q);
    setPage(1);
  }

  async function handleDelete() {
    if (!deleteStudent) return;
    try {
      await deleteStudentMutation.mutateAsync(deleteStudent.id);
      toast.success("Student deleted");
    } catch {
      toast.error("Failed to delete student");
    } finally {
      setDeleteStudentState(null);
    }
  }

  const columns = [
    {
      key: "userId",
      header: "Name",
      render: (_: unknown, row: Student) => {
        const user = userMap.get(row.userId.toString());
        return (
          <div className="min-w-0">
            <p className="font-medium text-foreground truncate">
              {user?.name ?? "—"}
            </p>
            {user?.email && (
              <p className="text-xs text-muted-foreground truncate">
                {user.email}
              </p>
            )}
          </div>
        );
      },
    },
    { key: "rollNumber", header: "Roll No." },
    {
      key: "classId",
      header: "Class",
      render: (_: unknown, row: Student) =>
        classMap.get(row.classId.toString()) ?? row.classId.toString(),
    },
    {
      key: "sectionId",
      header: "Section",
      render: (_: unknown, row: Student) =>
        sectionMap.get(row.sectionId.toString()) ?? row.sectionId.toString(),
    },
    { key: "phone", header: "Phone" },
    {
      key: "isActive",
      header: "Status",
      render: (val: unknown) => (
        <StatusBadge
          variant={(val as boolean) ? "active" : "inactive"}
          label={(val as boolean) ? "Active" : "Inactive"}
        />
      ),
    },
    {
      key: "id",
      header: "Actions",
      align: "right" as const,
      render: (_: unknown, row: Student) => (
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            data-ocid="edit-student-btn"
            aria-label="Edit student"
            onClick={(e) => {
              e.stopPropagation();
              setEditStudent(row);
            }}
            className="p-1.5 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            data-ocid="delete-student-btn"
            aria-label="Delete student"
            onClick={(e) => {
              e.stopPropagation();
              setDeleteStudentState(row);
            }}
            className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  const students = data?.students ?? [];
  const totalCount = data?.total !== undefined ? Number(data.total) : 0;

  return (
    <AdminLayout pageTitle="Students">
      <PageHeader
        title="Students"
        subtitle={`${totalCount} student${totalCount !== 1 ? "s" : ""} enrolled`}
        breadcrumb={["Admin", "Students"]}
        action={
          <Button
            data-ocid="add-student-btn"
            onClick={() => setAddOpen(true)}
            className="gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Student
          </Button>
        }
      />

      {/* Filters row */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <UserSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <input
            data-ocid="student-search"
            type="text"
            placeholder="Search by name or roll..."
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <Select
          value={filterClassId ? filterClassId.toString() : "all"}
          onValueChange={handleFilterClassChange}
        >
          <SelectTrigger
            data-ocid="filter-class"
            className="w-[160px] bg-background"
          >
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

        <Select
          value={filterSectionId ? filterSectionId.toString() : "all"}
          onValueChange={handleFilterSectionChange}
          disabled={!filterClassId}
        >
          <SelectTrigger
            data-ocid="filter-section"
            className="w-[160px] bg-background"
          >
            <SelectValue placeholder="All Sections" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sections</SelectItem>
            {sections.map((s) => (
              <SelectItem key={s.id.toString()} value={s.id.toString()}>
                {s.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filterStatus}
          onValueChange={(v) => {
            setFilterStatus(v as "all" | "active" | "inactive");
            setPage(1);
          }}
        >
          <SelectTrigger
            data-ocid="filter-status"
            className="w-[140px] bg-background"
          >
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={pageSize.toString()}
          onValueChange={(v) => {
            setPageSize(Number(v));
            setPage(1);
          }}
        >
          <SelectTrigger
            data-ocid="page-size-select"
            className="w-[100px] bg-background"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PAGE_SIZE_OPTIONS.map((n) => (
              <SelectItem key={n} value={n.toString()}>
                {n} / page
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      {isLoading ? (
        <TableSkeleton />
      ) : students.length === 0 ? (
        <EmptyState
          icon={<GraduationCap className="w-8 h-8" />}
          title="No students found"
          description="Add your first student or adjust the search filters."
          action={
            <Button
              data-ocid="empty-add-student-btn"
              onClick={() => setAddOpen(true)}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Student
            </Button>
          }
        />
      ) : (
        <DataTable<Student>
          columns={columns}
          data={students}
          loading={false}
          rowKey={(row) => row.id.toString()}
          onRowClick={(row) => navigate({ to: `/admin/students/${row.id}` })}
          totalCount={totalCount}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          emptyMessage="No students match your filters."
        />
      )}

      {/* Add Student Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Student</DialogTitle>
          </DialogHeader>
          <AddStudentForm onClose={() => setAddOpen(false)} />
        </DialogContent>
      </Dialog>

      {/* Edit Student Dialog */}
      <Dialog
        open={!!editStudent}
        onOpenChange={(o) => !o && setEditStudent(null)}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Student</DialogTitle>
          </DialogHeader>
          {editStudent && (
            <EditStudentForm
              student={editStudent}
              onClose={() => setEditStudent(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={!!deleteStudent}
        onOpenChange={(o) => !o && setDeleteStudentState(null)}
        title="Delete Student"
        description="Are you sure you want to delete this student? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDelete}
        loading={deleteStudentMutation.isPending}
        variant="destructive"
      />
    </AdminLayout>
  );
}
