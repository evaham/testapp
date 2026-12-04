"use client";

import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import { PlaygroundSection, SampleGroup } from "./playground-section";

const formatDate = (date) =>
  new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  }).format(date);

export function CalendarSample() {
  const [date, setDate] = React.useState(new Date(2025, 4, 3));
  const [range, setRange] = React.useState({
    from: new Date(2025, 4, 10),
    to: new Date(2025, 4, 14),
  });

  return (
    <PlaygroundSection
      id="calendar"
      title="Calendar"
      description="날짜 단일 선택 및 기간 선택 달력"
    >
      <div className="flex flex-wrap items-start gap-6">
        <SampleGroup label="[기본] 단일 선택 (mode=single)">
          <Calendar
            mode="single"
            selected={date}
            today={new Date(2025, 4, 3)}
            onSelect={setDate}
            className="rounded-lg border"
          />
          <p className="text-sm text-slate-500">
            선택한 날짜: {date ? formatDate(date) : "없음"}
          </p>
        </SampleGroup>

        <SampleGroup label="[기본] 날짜 범위 선택 (mode=range)">
          <Calendar
            mode="range"
            selected={range}
            today={new Date(2025, 4, 3)}
            onSelect={setRange}
            className="rounded-lg border"
          />
          <p className="text-sm text-slate-500">
            선택한 기간:{" "}
            {range?.from
              ? `${formatDate(range.from)} ~ ${
                  range.to ? formatDate(range.to) : "종료일 선택"
                }`
              : "없음"}
          </p>
        </SampleGroup>
      </div>
    </PlaygroundSection>
  );
}
