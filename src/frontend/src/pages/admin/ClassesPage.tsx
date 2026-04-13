import { BookOpen, GraduationCap, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyState } from "../../components/ui/EmptyState";
import { PageHeader } from "../../components/ui/PageHeader";
import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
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
import {
  useClasses,
  useCreateClass,
  useCreateSection,
  useDeleteClass,
  useDeleteSection,
  useSections,
  useUpdateClass,
  useUpdateSection,
} from "../../hooks/useClasses";
import { AdminLayout } from "../../layouts/AdminLayout";
import type { Class, ClassId, Section } from "../../types";

// ─── Class form modal ──────────────────────────────────────────────────────────

interface ClassFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing?: Class | null;
  onClose: () => void;
}

function ClassFormModal({
  open,
  onOpenChange,
  editing,
  onClose,
}: ClassFormModalProps) {
  const [name, setName] = useState(editing?.name ?? "");
  const [desc, setDesc] = useState(editing?.description ?? "");
  const createMutation = useCreateClass();
  const updateMutation = useUpdateClass();

  const loading = createMutation.isPending || updateMutation.isPending;
  const isEdit = !!editing;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      if (isEdit && editing) {
        await updateMutation.mutateAsync({
          id: editing.id,
          req: { name: name.trim(), description: desc.trim() },
        });
        toast.success("Class updated successfully");
      } else {
        await createMutation.mutateAsync({
          name: name.trim(),
          description: desc.trim(),
        });
        toast.success("Class created successfully");
      }
      setName("");
      setDesc("");
      onClose();
    } catch {
      toast.error("Failed to save class");
    }
  }

  function handleOpenChange(v: boolean) {
    if (!v) {
      setName("");
      setDesc("");
    }
    onOpenChange(v);
  }

  // Sync fields when editing changes
  useState(() => {
    setName(editing?.name ?? "");
    setDesc(editing?.description ?? "");
  });

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Class" : "Add Class"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="class-name">
              Class Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="class-name"
              data-ocid="class-name-input"
              placeholder="e.g. Grade 10"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="class-desc">Description</Label>
            <Input
              id="class-desc"
              data-ocid="class-desc-input"
              placeholder="Optional description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="class-form-submit"
              disabled={loading || !name.trim()}
            >
              {loading ? "Saving..." : isEdit ? "Save Changes" : "Add Class"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Section form modal ────────────────────────────────────────────────────────

interface SectionFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editing?: Section | null;
  classes: Class[];
  defaultClassId?: ClassId;
  onClose: () => void;
}

function SectionFormModal({
  open,
  onOpenChange,
  editing,
  classes,
  defaultClassId,
  onClose,
}: SectionFormModalProps) {
  const [name, setName] = useState(editing?.name ?? "");
  const [classId, setClassId] = useState<string>(
    editing?.classId.toString() ?? defaultClassId?.toString() ?? "",
  );
  const [capacity, setCapacity] = useState(
    editing ? Number(editing.capacity) : 40,
  );
  const createMutation = useCreateSection();
  const updateMutation = useUpdateSection();

  const loading = createMutation.isPending || updateMutation.isPending;
  const isEdit = !!editing;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !classId) return;
    try {
      if (isEdit && editing) {
        await updateMutation.mutateAsync({
          id: editing.id,
          req: { name: name.trim(), capacity: BigInt(capacity) },
        });
        toast.success("Section updated successfully");
      } else {
        await createMutation.mutateAsync({
          name: name.trim(),
          classId: BigInt(classId),
          capacity: BigInt(capacity),
        });
        toast.success("Section created successfully");
      }
      setName("");
      setCapacity(40);
      onClose();
    } catch {
      toast.error("Failed to save section");
    }
  }

  function handleOpenChange(v: boolean) {
    if (!v) {
      setName("");
      setCapacity(40);
    }
    onOpenChange(v);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Section" : "Add Section"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="section-name">
              Section Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="section-name"
              data-ocid="section-name-input"
              placeholder="e.g. A"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="section-class">
              Class <span className="text-destructive">*</span>
            </Label>
            <Select
              value={classId}
              onValueChange={setClassId}
              disabled={isEdit}
            >
              <SelectTrigger
                id="section-class"
                data-ocid="section-class-select"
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
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="section-capacity">
              Capacity <span className="text-destructive">*</span>
            </Label>
            <Input
              id="section-capacity"
              data-ocid="section-capacity-input"
              type="number"
              min={1}
              max={200}
              value={capacity}
              onChange={(e) => setCapacity(Number(e.target.value))}
              required
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              data-ocid="section-form-submit"
              disabled={loading || !name.trim() || !classId}
            >
              {loading ? "Saving..." : isEdit ? "Save Changes" : "Add Section"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── TableSkeleton ─────────────────────────────────────────────────────────────

function TableSkeleton({
  rows = 5,
  cols = 4,
}: { rows?: number; cols?: number }) {
  const colKeys = ["a", "b", "c", "d", "e"].slice(0, cols);
  const rowKeys = ["r1", "r2", "r3", "r4", "r5", "r6", "r7"].slice(0, rows);
  return (
    <div className="rounded-xl border border-border overflow-hidden bg-card">
      <div className="border-b border-border bg-muted/40 px-4 py-3 flex gap-6">
        {colKeys.map((k) => (
          <Skeleton key={k} className="h-4 w-24" />
        ))}
      </div>
      {rowKeys.map((rk) => (
        <div
          key={rk}
          className="px-4 py-3 border-b border-border last:border-0 flex gap-6"
        >
          {colKeys.map((ck) => (
            <Skeleton key={ck} className="h-4 w-20" />
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Classes tab ───────────────────────────────────────────────────────────────

function ClassesTab() {
  const { data: classes = [], isLoading } = useClasses();
  const deleteClass = useDeleteClass();
  const [classForm, setClassForm] = useState(false);
  const [editingClass, setEditingClass] = useState<Class | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Class | null>(null);
  const { data: allSections = [] } = useSections();

  function sectionCount(classId: ClassId) {
    return allSections.filter((s) => s.classId === classId).length;
  }

  const columns = [
    { key: "name", header: "Class Name" },
    {
      key: "description",
      header: "Description",
      render: (v: unknown) => (
        <span className="text-muted-foreground">{String(v || "—")}</span>
      ),
    },
    {
      key: "id",
      header: "Sections",
      align: "center" as const,
      render: (_: unknown, row: Class) => (
        <span className="font-medium text-primary">{sectionCount(row.id)}</span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right" as const,
      render: (_: unknown, row: Class) => (
        <div
          className="flex items-center justify-end gap-1"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <Button
            size="sm"
            variant="ghost"
            data-ocid="edit-class-btn"
            onClick={() => {
              setEditingClass(row);
              setClassForm(true);
            }}
            aria-label="Edit class"
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            data-ocid="delete-class-btn"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => setDeleteTarget(row)}
            aria-label="Delete class"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) return <TableSkeleton cols={4} />;

  return (
    <>
      {classes.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="w-8 h-8" />}
          title="No classes yet"
          description="Add your first class to get started with class management."
          action={
            <Button
              data-ocid="empty-add-class-btn"
              onClick={() => {
                setEditingClass(null);
                setClassForm(true);
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Class
            </Button>
          }
        />
      ) : (
        <DataTable<Class>
          columns={columns}
          data={classes}
          rowKey={(row) => row.id.toString()}
          emptyMessage="No classes found."
        />
      )}

      <ClassFormModal
        open={classForm}
        onOpenChange={(v) => {
          setClassForm(v);
          if (!v) setEditingClass(null);
        }}
        editing={editingClass}
        onClose={() => {
          setClassForm(false);
          setEditingClass(null);
        }}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(v) => {
          if (!v) setDeleteTarget(null);
        }}
        title="Delete Class"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? All associated sections will also be affected.`}
        confirmLabel="Delete"
        loading={deleteClass.isPending}
        onConfirm={async () => {
          if (!deleteTarget) return;
          try {
            await deleteClass.mutateAsync(deleteTarget.id);
            toast.success("Class deleted");
          } catch {
            toast.error("Failed to delete class");
          } finally {
            setDeleteTarget(null);
          }
        }}
      />
    </>
  );
}

// ─── Sections tab ──────────────────────────────────────────────────────────────

function SectionsTab() {
  const { data: classes = [] } = useClasses();
  const [filterClassId, setFilterClassId] = useState<ClassId | undefined>(
    undefined,
  );
  const { data: sections = [], isLoading } = useSections(filterClassId);
  const deleteSection = useDeleteSection();
  const [sectionForm, setSectionForm] = useState(false);
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Section | null>(null);

  function getClassName(classId: ClassId) {
    return classes.find((c) => c.id === classId)?.name ?? String(classId);
  }

  const columns = [
    { key: "name", header: "Section Name" },
    {
      key: "classId",
      header: "Class",
      render: (v: unknown) => (
        <span className="font-medium">{getClassName(v as ClassId)}</span>
      ),
    },
    {
      key: "capacity",
      header: "Capacity",
      align: "center" as const,
      render: (v: unknown) => (
        <span className="text-muted-foreground">{String(v)}</span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "right" as const,
      render: (_: unknown, row: Section) => (
        <div
          className="flex items-center justify-end gap-1"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          {" "}
          <Button
            size="sm"
            variant="ghost"
            data-ocid="edit-section-btn"
            onClick={() => {
              setEditingSection(row);
              setSectionForm(true);
            }}
            aria-label="Edit section"
          >
            <Pencil className="w-3.5 h-3.5" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            data-ocid="delete-section-btn"
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
            onClick={() => setDeleteTarget(row)}
            aria-label="Delete section"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  if (isLoading) return <TableSkeleton cols={4} />;

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <select
          data-ocid="filter-class-select"
          value={filterClassId?.toString() ?? ""}
          onChange={(e) =>
            setFilterClassId(
              e.target.value ? BigInt(e.target.value) : undefined,
            )
          }
          className="border border-input rounded-lg px-3 py-2 text-sm bg-background text-foreground min-w-[160px]"
        >
          <option value="">All Classes</option>
          {classes.map((c) => (
            <option key={c.id.toString()} value={c.id.toString()}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {sections.length === 0 ? (
        <EmptyState
          icon={<GraduationCap className="w-8 h-8" />}
          title="No sections yet"
          description={
            filterClassId
              ? "No sections found for the selected class."
              : "Add sections to your classes to organize students."
          }
          action={
            <Button
              data-ocid="empty-add-section-btn"
              onClick={() => {
                setEditingSection(null);
                setSectionForm(true);
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Section
            </Button>
          }
        />
      ) : (
        <DataTable<Section>
          columns={columns}
          data={sections}
          rowKey={(row) => row.id.toString()}
          emptyMessage="No sections found."
        />
      )}

      <SectionFormModal
        open={sectionForm}
        onOpenChange={(v) => {
          setSectionForm(v);
          if (!v) setEditingSection(null);
        }}
        editing={editingSection}
        classes={classes}
        defaultClassId={filterClassId}
        onClose={() => {
          setSectionForm(false);
          setEditingSection(null);
        }}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(v) => {
          if (!v) setDeleteTarget(null);
        }}
        title="Delete Section"
        description={`Are you sure you want to delete section "${deleteTarget?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteSection.isPending}
        onConfirm={async () => {
          if (!deleteTarget) return;
          try {
            await deleteSection.mutateAsync(deleteTarget.id);
            toast.success("Section deleted");
          } catch {
            toast.error("Failed to delete section");
          } finally {
            setDeleteTarget(null);
          }
        }}
      />
    </>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────────

export default function ClassesPage() {
  const [tab, setTab] = useState("classes");
  const [classForm, setClassForm] = useState(false);
  const [sectionForm, setSectionForm] = useState(false);
  const { data: classes = [] } = useClasses();

  return (
    <AdminLayout pageTitle="Classes & Sections">
      <PageHeader
        title="Classes & Sections"
        subtitle="Manage class structure and section assignments"
        breadcrumb={["Admin", "Classes"]}
        action={
          tab === "classes" ? (
            <Button
              data-ocid="add-class-btn"
              onClick={() => setClassForm(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Class
            </Button>
          ) : (
            <Button
              data-ocid="add-section-btn"
              onClick={() => setSectionForm(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Section
            </Button>
          )
        }
      />

      <Tabs value={tab} onValueChange={setTab} className="space-y-5">
        <TabsList>
          <TabsTrigger value="classes" data-ocid="tab-classes">
            Classes
          </TabsTrigger>
          <TabsTrigger value="sections" data-ocid="tab-sections">
            Sections
          </TabsTrigger>
        </TabsList>

        <TabsContent value="classes">
          <ClassesTab />
        </TabsContent>

        <TabsContent value="sections">
          <SectionsTab />
        </TabsContent>
      </Tabs>

      {/* Global modals triggered from PageHeader action button */}
      {tab === "classes" && (
        <ClassFormModal
          open={classForm}
          onOpenChange={setClassForm}
          editing={null}
          onClose={() => setClassForm(false)}
        />
      )}
      {tab === "sections" && (
        <SectionFormModal
          open={sectionForm}
          onOpenChange={setSectionForm}
          editing={null}
          classes={classes}
          onClose={() => setSectionForm(false)}
        />
      )}
    </AdminLayout>
  );
}
