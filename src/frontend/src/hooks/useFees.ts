import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackend } from "../lib/backend";
import { currentAcademicYear } from "../lib/utils";
import type {
  ClassId,
  CreateFeeStructureRequest,
  FeeStructureId,
  RecordPaymentRequest,
  StudentId,
} from "../types";

export function useFeeStructures(classId?: ClassId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["feeStructures", classId?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFeeStructures(classId ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeePayments(
  studentId?: StudentId,
  feeStructureId?: FeeStructureId,
) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: [
      "feePayments",
      studentId?.toString(),
      feeStructureId?.toString(),
    ],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPayments(studentId ?? null, feeStructureId ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStudentFeeStatus(
  studentId: StudentId | null,
  academicYear?: string,
) {
  const { actor, isFetching } = useBackend();
  const year = academicYear ?? currentAcademicYear();
  return useQuery({
    queryKey: ["studentFeeStatus", studentId?.toString(), year],
    queryFn: async () => {
      if (!actor || !studentId) return [];
      return actor.getStudentFeeStatus(studentId, year);
    },
    enabled: !!actor && !isFetching && !!studentId,
  });
}

export function useMyFeeStatus(academicYear?: string) {
  const { actor, isFetching } = useBackend();
  const year = academicYear ?? currentAcademicYear();
  return useQuery({
    queryKey: ["myFeeStatus", year],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyFeeStatus(year);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeeSummary(academicYear?: string) {
  const { actor, isFetching } = useBackend();
  const year = academicYear ?? currentAcademicYear();
  return useQuery({
    queryKey: ["feeSummary", year],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFeeSummary(year);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateFeeStructure() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateFeeStructureRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createFeeStructure(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["feeStructures"] }),
  });
}

export function useRecordPayment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: RecordPaymentRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.recordPayment(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["feePayments"] });
      qc.invalidateQueries({ queryKey: ["studentFeeStatus"] });
      qc.invalidateQueries({ queryKey: ["myFeeStatus"] });
      qc.invalidateQueries({ queryKey: ["feeSummary"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}
