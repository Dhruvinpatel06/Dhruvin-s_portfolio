"use client";

import { useState, useEffect } from "react";

type PerfTier = "high" | "low";

interface PerfTierResult {
  /** "low" on underpowered or mobile-touch devices, "high" otherwise */
  tier: PerfTier;
  /** Convenience boolean — true when 3D should be skipped */
  disable3D: boolean;
}

/**
 * Detect the device's performance tier.
 *
 * A device is classified as "low" (and 3D is disabled) when ANY of:
 *  • ≤ 4 logical cores (`hardwareConcurrency`)
 *  • ≤ 4 GB device memory (`deviceMemory`)
 *  • Touch-only screen with width ≤ 768 px (phones / low-end tablets)
 *  • Slow network (`effectiveType` of "slow-2g", "2g", or "3g")
 *
 * Falls back to "high" when APIs aren't available (desktop browsers without
 * deviceMemory, etc.) — we'd rather over-render than gate unnecessarily.
 *
 * The value is computed once on mount and never changes.
 */
export function usePerfTier(): PerfTierResult {
  const [result, setResult] = useState<PerfTierResult>({
    tier: "high",
    disable3D: false,
  });

  useEffect(() => {
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { effectiveType?: string };
    };

    const cores = nav.hardwareConcurrency ?? 8;
    const memory = nav.deviceMemory ?? 8;

    const isTouchOnly =
      "ontouchstart" in window &&
      !window.matchMedia("(pointer: fine)").matches;
    const isNarrow = window.innerWidth <= 768;
    const isMobileTouch = isTouchOnly && isNarrow;

    const slowNet = ["slow-2g", "2g", "3g"].includes(
      nav.connection?.effectiveType ?? ""
    );

    const isLow =
      cores <= 4 || memory <= 4 || isMobileTouch || slowNet;

    setResult({ tier: isLow ? "low" : "high", disable3D: isLow });
  }, []);

  return result;
}
