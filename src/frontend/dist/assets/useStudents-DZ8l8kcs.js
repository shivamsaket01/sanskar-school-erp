import { a as useBackend, h as useQuery, i as useQueryClient } from "./index-BpChTRr_.js";
import { u as useMutation } from "./useNotices-BpxGyKHj.js";
function useStudents(filter = {}, page = 1n, pageSize = 20n) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["students", filter, page.toString(), pageSize.toString()],
    queryFn: async () => {
      if (!actor) return { students: [], total: 0n, page: 1n, pageSize: 20n };
      return actor.listStudents(filter, { page, pageSize });
    },
    enabled: !!actor && !isFetching
  });
}
function useStudent(id) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["student", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getStudent(id);
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function useMyStudentProfile() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myStudentProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyStudentProfile();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateStudent() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createStudent(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["students"] })
  });
}
function useUpdateStudent() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateStudent(id, req);
    },
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["students"] });
      qc.invalidateQueries({ queryKey: ["student", id.toString()] });
    }
  });
}
function useDeleteStudent() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteStudent(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["students"] })
  });
}
export {
  useMyStudentProfile as a,
  useStudent as b,
  useDeleteStudent as c,
  useCreateStudent as d,
  useUpdateStudent as e,
  useStudents as u
};
