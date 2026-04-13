import { a as useBackend, h as useQuery, i as useQueryClient } from "./index-BpChTRr_.js";
import { u as useMutation } from "./useNotices-BpxGyKHj.js";
function useAttendanceByDate(classId, sectionId, date) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["attendance", classId == null ? void 0 : classId.toString(), sectionId == null ? void 0 : sectionId.toString(), date],
    queryFn: async () => {
      if (!actor || !classId || !sectionId || !date) return [];
      return actor.getAttendanceByDate(classId, sectionId, date);
    },
    enabled: !!actor && !isFetching && !!classId && !!sectionId && !!date
  });
}
function useMyAttendance(fromDate, toDate) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["myAttendance", fromDate, toDate],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAttendance(null, null);
    },
    enabled: !!actor && !isFetching
  });
}
function useMarkAttendance() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.markAttendance(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["attendance"] });
      qc.invalidateQueries({ queryKey: ["myAttendance"] });
    }
  });
}
export {
  useAttendanceByDate as a,
  useMarkAttendance as b,
  useMyAttendance as u
};
