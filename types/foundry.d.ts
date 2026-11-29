/**
 * Foundry configuration augmentations for Event Trace.
 * Core Foundry globals and types are provided by `fvtt-types`.
 */

import type { EventTraceApi } from "./api.d.ts";

declare module "fvtt-types/configuration" {
  interface ModuleConfig {
    "event-trace": {
      api?: EventTraceApi;
    };
    "sidebar-layout": {
      api?: {
        registerAction?: (action: {
          id: string;
          label: string;
          icon: string;
          onClick: () => void;
        }) => void;
      };
    };
    "chat-lens": {
      api?: {
        focusMessage?: (messageId: string) => unknown;
        openDetails?: (messageId: string) => unknown;
      };
    };
    "rule-lens": {
      api?: {
        open?: (target: Record<string, unknown>) => unknown;
      };
    };
    "runtime-monitor": {
      api?: {
        open?: (focus: { moduleId?: string; hookName?: string }) => unknown;
      };
    };
  }

  interface SettingConfig {
    "event-trace.maxEvents": number;
    "event-trace.actionWindowMs": number;
    "event-trace.captureSettings": boolean;
    "event-trace.notifyOnInterception": boolean;
  }
}
