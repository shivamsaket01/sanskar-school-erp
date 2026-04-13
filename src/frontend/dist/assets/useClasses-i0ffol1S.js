import { a as useBackend, h as useQuery, i as useQueryClient } from "./index-BpChTRr_.js";
import { u as useMutation } from "./useNotices-BpxGyKHj.js";
function useClasses() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listClasses();
    },
    enabled: !!actor && !isFetching
  });
}
function useSections(classId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["sections", classId == null ? void 0 : classId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSections(classId ?? null);
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateClass() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createClass(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["classes"] })
  });
}
function useCreateSection() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createSection(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sections"] })
  });
}
function useDeleteClass() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteClass(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["classes"] })
  });
}
function useUpdateClass() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateClass(id, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["classes"] })
  });
}
function useDeleteSection() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteSection(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sections"] })
  });
}
function useUpdateSection() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateSection(id, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sections"] })
  });
}
function useDashboardStats() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5 * 6e4
  });
}
export {
  useDeleteClass as a,
  useSections as b,
  useDeleteSection as c,
  useCreateClass as d,
  useUpdateClass as e,
  useCreateSection as f,
  useUpdateSection as g,
  useDashboardStats as h,
  useClasses as u
};
