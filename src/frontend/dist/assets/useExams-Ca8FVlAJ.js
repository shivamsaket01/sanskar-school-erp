import { a as useBackend, h as useQuery, i as useQueryClient } from "./index-BpChTRr_.js";
import { u as useMutation } from "./useNotices-BpxGyKHj.js";
function useExams(classId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["exams", classId == null ? void 0 : classId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listExams(classId ?? null);
    },
    enabled: !!actor && !isFetching
  });
}
function useExamResults(examId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["examResults", examId == null ? void 0 : examId.toString()],
    queryFn: async () => {
      if (!actor || !examId) return [];
      return actor.listExamResults(examId);
    },
    enabled: !!actor && !isFetching && !!examId
  });
}
function useMyResults(examId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myResults", examId == null ? void 0 : examId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyResults(null);
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateExam() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createExam(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] })
  });
}
function useEnterMarks() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.enterMarks(req);
    },
    onSuccess: (_, req) => {
      qc.invalidateQueries({
        queryKey: ["examResults", req.examId.toString()]
      });
      qc.invalidateQueries({ queryKey: ["studentResults"] });
      qc.invalidateQueries({ queryKey: ["myResults"] });
    }
  });
}
function useUpdateExam() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, req }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateExam(id, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] })
  });
}
export {
  useExamResults as a,
  useCreateExam as b,
  useUpdateExam as c,
  useEnterMarks as d,
  useMyResults as e,
  useExams as u
};
