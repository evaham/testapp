"use client";

import * as React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { gradeOptions } from "@/lib/mock-data";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function SelectSample() {
  const [grade, setGrade] = React.useState("gold");
  const [requiredGrade, setRequiredGrade] = React.useState(null);

  return (
    <PlaygroundSection
      id="select"
      title="Select"
      description="단일 선택 드롭다운 (회원 등급)"
    >
      <div className="flex flex-wrap items-start gap-6">
        <SampleGroup label="기본">
          <div className="flex items-center gap-3">
            <Select value={grade} onValueChange={setGrade} items={gradeOptions}>
              <SelectTrigger className="w-40" aria-label="회원 등급">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {gradeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-sm text-slate-500">
              선택 값: {grade}
            </span>
          </div>
        </SampleGroup>

        <SampleGroup label="비활성화">
          <Select defaultValue="normal" items={gradeOptions} disabled>
            <SelectTrigger className="w-40" aria-label="회원 등급 (비활성화)">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {gradeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </SampleGroup>

        <SampleGroup label="오류 상태">
          <Select value={requiredGrade} onValueChange={setRequiredGrade} items={gradeOptions}>
            <SelectTrigger
              className="w-40"
              aria-label="회원 등급 (필수)"
              aria-invalid={!requiredGrade}
              aria-describedby={!requiredGrade ? "select-grade-error" : undefined}
            >
              <SelectValue placeholder="등급을 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {gradeOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {!requiredGrade && (
            <p id="select-grade-error" className="text-xs text-red-600">
              등급을 선택하세요.
            </p>
          )}
        </SampleGroup>
      </div>
    </PlaygroundSection>
  );
}
