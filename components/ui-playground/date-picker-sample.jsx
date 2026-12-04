"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarDays } from "lucide-react";
import { PlaygroundSection, SampleGroup } from "./playground-section";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function DatePickerSample() {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState(undefined);

  return (
    <PlaygroundSection
      id="date-picker"
      title="Date Picker"
      description="Popover와 Calendar를 조합한 날짜 입력"
    >
      <div className="flex flex-wrap items-start gap-6">
        <SampleGroup label="기본">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button variant="outline" className="w-48 justify-start font-normal" />
              }
            >
              <CalendarDays />
              {date ? dateFormatter.format(date) : "날짜를 선택하세요"}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                defaultMonth={date ?? new Date(2025, 4, 3)}
                today={date ?? new Date(2025, 4, 3)}
                onSelect={(selected) => {
                  setDate(selected);
                  setOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        </SampleGroup>

        <SampleGroup label="비활성화">
          <Button variant="outline" disabled className="w-48 justify-start font-normal">
            <CalendarDays />
            날짜 선택 불가
          </Button>
        </SampleGroup>
      </div>
    </PlaygroundSection>
  );
}
