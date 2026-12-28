import type { ReactNode } from "react";
import { BATCH } from "@/data/batches";

/** Returns the active Class 7 batch configuration. */
export function useBatch() {
  return BATCH;
}

export function BatchProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
