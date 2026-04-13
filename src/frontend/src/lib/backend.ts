import { useActor } from "@caffeineai/core-infrastructure";
import { createActor, type Backend } from "../backend";
import type { CreateActorOptions } from "@caffeineai/core-infrastructure";
import type { ExternalBlob } from "../backend";

type UploadFn = (file: ExternalBlob) => Promise<Uint8Array>;
type DownloadFn = (file: Uint8Array) => Promise<ExternalBlob>;

function backendCreateActor(
  canisterId: string,
  upload: UploadFn,
  download: DownloadFn,
  options: CreateActorOptions,
): Backend {
  return createActor(canisterId, upload, download, options);
}

export function useBackend(): { actor: Backend | null; isFetching: boolean } {
  return useActor<Backend>(backendCreateActor);
}
