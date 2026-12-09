"use client";

import { ScrollArea } from "@repo/ui/components/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@repo/ui/components/tooltip";
import { cn } from "@repo/ui/lib/utils";
import { CheckCircle, XCircle } from "lucide-react";

import { getTimezoneOption } from "@/components/timezone-field-options";
import { formatHour, isCommonTimezone } from "@/lib/timezones";

import type { ParsedRow } from "./parse-csv";

const formatCsvHour = (hour: number) => (Number.isInteger(hour) ? formatHour(hour) : "--:--");

type PreviewTableProps = {
  invalidCount: number;
  rows: Array<ParsedRow>;
  validCount: number;
};

const PreviewTable = ({ invalidCount, rows, validCount }: PreviewTableProps) => (
  <div className="flex flex-col gap-3 py-2">
    <div className="flex items-center gap-3 text-sm">
      {validCount > 0 && (
        <span className="flex items-center gap-1.5 font-medium text-success">
          <CheckCircle className="size-4" />
          {validCount} valid
        </span>
      )}
      {invalidCount > 0 && (
        <span className="flex items-center gap-1.5 text-destructive">
          <XCircle className="size-4" />
          {invalidCount} will be skipped
        </span>
      )}
    </div>

    <div className="overflow-hidden border border-border">
      <ScrollArea className="h-80">
        <TooltipProvider delay={200}>
          <table className="w-full text-sm">
            <caption className="sr-only">Imported team members preview</caption>
            <thead className="sticky top-0 bg-popover">
              <tr className="border-b border-border">
                <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">#</th>
                <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">
                  Name
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">
                  Timezone
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">
                  Title
                </th>
                <th className="px-3 py-2 text-left text-xs font-medium text-muted-foreground">
                  Hours
                </th>
                <th className="px-3 py-2">
                  <span className="sr-only">Status</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const isValid = row.valid !== null;

                return (
                  <tr
                    className={cn("border-b border-border last:border-0", !isValid && "opacity-50")}
                    key={row.index}
                  >
                    <td className="px-3 py-2 text-muted-foreground tabular-nums">{row.index}</td>
                    <td className="px-3 py-2 font-medium">
                      {row.member.name || <span className="text-destructive italic">missing</span>}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {isCommonTimezone(row.member.timezone) ? (
                        <span>
                          {getTimezoneOption(row.member.timezone).label}
                          {row.rawTimezone !== row.member.timezone && (
                            <span className="ml-1 text-xs opacity-60">
                              (from {row.rawTimezone})
                            </span>
                          )}
                        </span>
                      ) : (
                        <span className="text-destructive">{row.rawTimezone || "missing"}</span>
                      )}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">
                      {row.member.title || <span className="opacity-40">–</span>}
                    </td>
                    <td className="px-3 py-2 font-mono whitespace-nowrap text-muted-foreground tabular-nums">
                      {formatCsvHour(row.member.workingHoursStart)}–
                      {formatCsvHour(row.member.workingHoursEnd)}
                    </td>
                    <td className="px-3 py-2">
                      {isValid ? (
                        <CheckCircle className="size-4 text-success" />
                      ) : (
                        <Tooltip>
                          <TooltipTrigger render={<span className="inline-flex cursor-default" />}>
                            <XCircle className="size-4 text-destructive" />
                          </TooltipTrigger>
                          <TooltipContent>{row.errors.join(" · ")}</TooltipContent>
                        </Tooltip>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </TooltipProvider>
      </ScrollArea>
    </div>
  </div>
);

export { PreviewTable };
