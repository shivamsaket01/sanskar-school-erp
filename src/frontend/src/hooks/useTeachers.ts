import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackend } from "../lib/backend";
import type {
  CreateTeacherRequest,
  TeacherId,
  UpdateTeacherRequest,
} from "../types";

export function useTeachers() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["teachers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTeachers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTeacher(id: TeacherId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["teacher", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getTeacher(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useMyTeacherProfile() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myTeacherProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyTeacherProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTeacher() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateTeacherRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createTeacher(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["teachers"] }),
  });
}

export function useUpdateTeacher() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req,
    }: { id: TeacherId; req: UpdateTeacherRequest }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTeacher(id, req);
    },
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["teachers"] });
      qc.invalidateQueries({ queryKey: ["teacher", id.toString()] });
    },
  });
}

export function useDeleteTeacher() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: TeacherId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTeacher(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["teachers"] }),
  });
}

export function useAssignTeacherToClass() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      teacherId,
      classId,
    }: { teacherId: TeacherId; classId: bigint }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.assignTeacherToClass(teacherId, classId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["teachers"] }),
  });
}
