"use client";

import * as React from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { statusOptions } from "@/lib/mock-data";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function RadioGroupSample() {
  const [status, setStatus] = React.useState("active");

  return (
    <PlaygroundSection
      id="radio-group"
      title="Radio Group"
      description="단일 선택 (회원 상태)"
    >
      <div className="flex flex-wrap items-start gap-10">
        <SampleGroup label="기본">
          <RadioGroup value={status} onValueChange={setStatus}>
            {statusOptions.map((option) => (
              <div key={option.value} className="flex items-center gap-2">
                <RadioGroupItem
                  value={option.value}
                  id={`radio-${option.value}`}
                />
                <Label htmlFor={`radio-${option.value}`}>{option.label}</Label>
              </div>
            ))}
          </RadioGroup>
          <p className="mt-2 text-xs text-slate-500">
            선택 값: {status}
          </p>
        </SampleGroup>

        <SampleGroup label="비활성화">
          <RadioGroup defaultValue="dormant" disabled>
            {statusOptions.map((option) => (
              <div key={option.value} className="flex items-center gap-2">
                <RadioGroupItem
                  value={option.value}
                  id={`radio-disabled-${option.value}`}
                />
                <Label htmlFor={`radio-disabled-${option.value}`}>
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </SampleGroup>
      </div>
    </PlaygroundSection>
  );
}
