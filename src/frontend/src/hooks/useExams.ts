import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackend } from "../lib/backend";
import type {
  ClassId,
  CreateExamRequest,
  EnterMarksRequest,
  ExamId,
  StudentId,
  UpdateExamRequest,
} from "../types";

export function useExams(classId?: ClassId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["exams", classId?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listExams(classId ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useExamResults(examId: ExamId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["examResults", examId?.toString()],
    queryFn: async () => {
      if (!actor || !examId) return [];
      return actor.listExamResults(examId);
    },
    enabled: !!actor && !isFetching && !!examId,
  });
}

export function useStudentResults(
  studentId: StudentId | null,
  examId?: ExamId,
) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["studentResults", studentId?.toString(), examId?.toString()],
    queryFn: async () => {
      if (!actor || !studentId) return [];
      return actor.getStudentResults(studentId, examId ?? null);
    },
    enabled: !!actor && !isFetching && !!studentId,
  });
}

export function useMyResults(examId?: ExamId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myResults", examId?.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyResults(examId ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateExam() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateExamRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createExam(req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] }),
  });
}

export function useEnterMarks() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: EnterMarksRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.enterMarks(req);
    },
    onSuccess: (_, req) => {
      qc.invalidateQueries({
        queryKey: ["examResults", req.examId.toString()],
      });
      qc.invalidateQueries({ queryKey: ["studentResults"] });
      qc.invalidateQueries({ queryKey: ["myResults"] });
    },
  });
}

export function useUpdateExam() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, req }: { id: ExamId; req: UpdateExamRequest }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateExam(id, req);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["exams"] }),
  });
}
