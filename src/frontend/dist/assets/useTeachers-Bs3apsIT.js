import { a as useBackend, h as useQuery, i as useQueryClient } from "./index-BpChTRr_.js";
import { u as useMutation } from "./useNotices-BpxGyKHj.js";
function useTeachers() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["teachers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTeachers();
    },
    enabled: !!actor && !isFetching
  });
}
function useTeacher(id) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["teacher", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getTeacher(id);
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function useMyTeacherProfile() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myTeacherProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyTeacherProfile();
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateTeacher() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createTeacher(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["teachers"] })
  });
}
function useUpdateTeacher() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateTeacher(id, req);
    },
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ["teachers"] });
      qc.invalidateQueries({ queryKey: ["teacher", id.toString()] });
    }
  });
}
function useDeleteTeacher() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteTeacher(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["teachers"] })
  });
}
function useAssignTeacherToClass() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      teacherId,
      classId
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.assignTeacherToClass(teacherId, classId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["teachers"] })
  });
}
export {
  useDeleteTeacher as a,
  useCreateTeacher as b,
  useUpdateTeacher as c,
  useTeacher as d,
  useAssignTeacherToClass as e,
  useMyTeacherProfile as f,
  useTeachers as u
};
