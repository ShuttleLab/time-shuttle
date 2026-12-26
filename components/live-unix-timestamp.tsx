"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";

type CopyField = "seconds" | "milliseconds" | null;

export function LiveUnixTimestamp({ locale = "en" }: { locale?: string }) {
  const zh = locale === "zh";
  const [now, setNow] = useState<{ seconds: number; milliseconds: number } | null>(null);
  const [copied, setCopied] = useState<CopyField>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const tick = () => {
      const ms = Date.now();
      setNow({ seconds: Math.floor(ms / 1000), milliseconds: ms });
    };
    tick();
    const interval = setInterval(tick, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async (field: "seconds" | "milliseconds", value: number) => {
    try {
      await navigator.clipboard.writeText(String(value));
      setError(false);
      setCopied(field);
    } catch {
      setError(true);
    }
  };

  const labels = zh
    ? {
        heading: "当前 Unix 时间戳（实时）",
        seconds: "秒（10 位）",
        milliseconds: "毫秒（13 位）",
        copy: "复制",
        copied: "已复制",
        iso: "UTC 时间",
      }
    : {
        heading: "Current Unix timestamp (live)",
        seconds: "Seconds (10 digits)",
        milliseconds: "Milliseconds (13 digits)",
        copy: "Copy",
        copied: "Copied",
        iso: "UTC time",
      };

  return (
    <Card className="border-primary/30 bg-primary/5 mb-10">
      <CardContent className="py-6">
        <p className="text-sm font-medium mb-4 text-center sm:text-left">{labels.heading}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(
            [
              ["seconds", labels.seconds, now?.seconds],
              ["milliseconds", labels.milliseconds, now?.milliseconds],
            ] as const
          ).map(([field, label, value]) => (
            <div key={field} className="rounded-lg border border-border/60 bg-background/60 p-4">
              <p className="text-xs text-muted-foreground mb-1">{label}</p>
              <p className="font-mono text-2xl sm:text-3xl font-bold tabular-nums break-all min-h-[2.25rem]">
                {value ?? "—"}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                disabled={value === undefined}
                onClick={() => value !== undefined && copy(field, value)}
                aria-label={`${labels.copy} ${label}`}
              >
                {copied === field ? (
                  <Check className="size-4 mr-1.5" />
                ) : (
                  <Copy className="size-4 mr-1.5" />
                )}
                {copied === field ? labels.copied : labels.copy}
              </Button>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          {labels.iso}:{" "}
          <span className="font-mono">
            {now ? new Date(now.milliseconds).toISOString() : "—"}
          </span>
        </p>
        {error && (
          <p className="mt-2 text-xs text-destructive">
            {zh ? "复制失败，请手动选择并复制。" : "Copy failed — select and copy the value manually."}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
