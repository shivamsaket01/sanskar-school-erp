import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackend } from "../lib/backend";
import type {
  CreateStudentRequest,
  StudentFilter,
  StudentId,
  UpdateStudentRequest,
} from "../types";

export function useStudents(
  filter: StudentFilter = {},
  page = 1n,
  pageSize = 20n,
) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["students", filter, page.toString(), pageSize.toString()],
    queryFn: async () => {
      if (!actor) return { students: [], total: 0n, page: 1n, pageSize: 20n };
      return actor.listStudents(filter, { page, pageSize });
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStudent(id: StudentId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["student", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getStudent(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useMyStudentProfile() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myStudentProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyStudentProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateStudent() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateStudentRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createStudent(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["students"] }),
  });
}

export function useUpdateStudent() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req,
    }: { id: StudentId; req: UpdateStudentRequest }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateStudent(id, req);
    },
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["students"] });
      qc.invalidateQueries({ queryKey: ["student", id.toString()] });
    },
  });
}

export function useDeleteStudent() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: StudentId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteStudent(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["students"] }),
  });
}
