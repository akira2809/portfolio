"use client";

import { usePathname } from "next/navigation";
import en from "@/messages/en.json";
import vi from "@/messages/vi.json";

const messages: Record<string, typeof en> = { en, vi };

function getNestedValue(obj: unknown, path: string): string {
  const keys = path.split(".");
  let current: unknown = obj;
  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = (current as Record<string, unknown>)[key];
    } else {
      return path;
    }
  }
  return typeof current === "string" ? current : path;
}

export function usePageTranslations() {
  const pathname = usePathname();
  const locale = pathname?.startsWith("/vi") ? "vi" : "en";
  const t = (key: string) => getNestedValue(messages[locale], key);
  return { t } as const;
}
