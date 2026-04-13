import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackend } from "../lib/backend";
import type {
  ClassId,
  MarkAttendanceRequest,
  SectionId,
  StudentId,
} from "../types";

export function useAttendanceByDate(
  classId: ClassId | null,
  sectionId: SectionId | null,
  date: string,
) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["attendance", classId?.toString(), sectionId?.toString(), date],
    queryFn: async () => {
      if (!actor || !classId || !sectionId || !date) return [];
      return actor.getAttendanceByDate(classId, sectionId, date);
    },
    enabled: !!actor && !isFetching && !!classId && !!sectionId && !!date,
  });
}

export function useStudentAttendance(
  studentId: StudentId | null,
  fromDate?: string,
  toDate?: string,
) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["studentAttendance", studentId?.toString(), fromDate, toDate],
    queryFn: async () => {
      if (!actor || !studentId) return [];
      return actor.getStudentAttendance(
        studentId,
        fromDate ?? null,
        toDate ?? null,
      );
    },
    enabled: !!actor && !isFetching && !!studentId,
  });
}

export function useMyAttendance(fromDate?: string, toDate?: string) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myAttendance", fromDate, toDate],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAttendance(fromDate ?? null, toDate ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAttendanceReport(
  studentId: StudentId | null,
  month?: string,
) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["attendanceReport", studentId?.toString(), month],
    queryFn: async () => {
      if (!actor || !studentId) return null;
      return actor.getAttendanceReport(studentId, month ?? null);
    },
    enabled: !!actor && !isFetching && !!studentId,
  });
}

export function useMarkAttendance() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: MarkAttendanceRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.markAttendance(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["attendance"] });
      qc.invalidateQueries({ queryKey: ["myAttendance"] });
    },
  });
}
