import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackend } from "../lib/backend";
import type {
  ClassId,
  CreateClassRequest,
  CreateSectionRequest,
  SectionId,
} from "../types";

export function useClasses() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClasses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSections(classId?: ClassId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["sections", classId?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSections(classId ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateClass() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateClassRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createClass(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["classes"] }),
  });
}

export function useCreateSection() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateSectionRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createSection(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sections"] }),
  });
}

export function useDeleteClass() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: ClassId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteClass(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["classes"] }),
  });
}

export function useUpdateClass() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req,
    }: { id: ClassId; req: { name?: string; description?: string } }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateClass(id, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["classes"] }),
  });
}

export function useDeleteSection() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: SectionId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteSection(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sections"] }),
  });
}

export function useUpdateSection() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req,
    }: { id: SectionId; req: { name?: string; capacity?: bigint } }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSection(id, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sections"] }),
  });
}

export function useDashboardStats() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5 * 60_000,
  });
}
