import type { SourceAdapter } from "./adapters/types";
import { UsptoAdapter } from "./adapters/UsptoAdapter";
import { Ch11Adapter } from "./adapters/Ch11Adapter";
import { GooglePatentsAdapter } from "./adapters/GooglePatentsAdapter";
import { OakPointAdapter } from "./adapters/OakPointAdapter";

export const ADAPTERS: Record<string, SourceAdapter> = {
  uspto: new UsptoAdapter(),
  ch11: new Ch11Adapter(),
  google_patents: new GooglePatentsAdapter(),
  oak_point: new OakPointAdapter(),
};

export function getAdapter(id: string): SourceAdapter | null {
  return ADAPTERS[id] || null;
}

export function listAdapters(): SourceAdapter[] {
  return Object.values(ADAPTERS);
}
