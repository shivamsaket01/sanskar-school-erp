import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useBackend } from "../lib/backend";
import type { CreateNoticeRequest, NoticeId } from "../types";

export function useNotices(isActive?: boolean) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["notices", isActive],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listNotices(isActive ?? null);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useNoticesByRole() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["noticesByRole"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getNoticesByRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUnreadCount() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["unreadCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getUnreadCount();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 60_000,
  });
}

export function useCreateNotice() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateNoticeRequest) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createNotice(req);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["notices"] });
      qc.invalidateQueries({ queryKey: ["noticesByRole"] });
    },
  });
}

export function useMarkNoticeRead() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (noticeId: NoticeId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.markNoticeRead(noticeId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["unreadCount"] });
      qc.invalidateQueries({ queryKey: ["noticesByRole"] });
    },
  });
}

export function useDeleteNotice() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: NoticeId) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteNotice(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notices"] }),
  });
}
