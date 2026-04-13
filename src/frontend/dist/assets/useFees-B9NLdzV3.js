import { a as useBackend, o as currentAcademicYear, h as useQuery, i as useQueryClient } from "./index-BpChTRr_.js";
import { u as useMutation } from "./useNotices-BpxGyKHj.js";
function useFeeStructures(classId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["feeStructures", classId == null ? void 0 : classId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFeeStructures(null);
    },
    enabled: !!actor && !isFetching
  });
}
function useFeePayments(studentId, feeStructureId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: [
      "feePayments",
      studentId == null ? void 0 : studentId.toString(),
      feeStructureId == null ? void 0 : feeStructureId.toString()
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPayments(studentId ?? null, null);
    },
    enabled: !!actor && !isFetching
  });
}
function useMyFeeStatus(academicYear) {
  const { actor, isFetching } = useBackend();
  const year = academicYear ?? currentAcademicYear();
  return useQuery({
    queryKey: ["myFeeStatus", year],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyFeeStatus(year);
    },
    enabled: !!actor && !isFetching
  });
}
function useFeeSummary(academicYear) {
  const { actor, isFetching } = useBackend();
  const year = currentAcademicYear();
  return useQuery({
    queryKey: ["feeSummary", year],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFeeSummary(year);
    },
    enabled: !!actor && !isFetching
  });
}
function useCreateFeeStructure() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createFeeStructure(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["feeStructures"] })
  });
}
function useRecordPayment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.recordPayment(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["feePayments"] });
      qc.invalidateQueries({ queryKey: ["studentFeeStatus"] });
      qc.invalidateQueries({ queryKey: ["myFeeStatus"] });
      qc.invalidateQueries({ queryKey: ["feeSummary"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    }
  });
}
export {
  useFeeSummary as a,
  useFeeStructures as b,
  useFeePayments as c,
  useCreateFeeStructure as d,
  useRecordPayment as e,
  useMyFeeStatus as u
};
