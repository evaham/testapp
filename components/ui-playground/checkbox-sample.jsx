"use client";

import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { gradeOptions } from "@/lib/mock-data";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function CheckboxSample() {
  const [selected, setSelected] = React.useState(["vip"]);
  const [confirmed, setConfirmed] = React.useState(false);

  const allChecked = selected.length === gradeOptions.length;
  const toggleAll = (checked) =>
    setSelected(checked ? gradeOptions.map((o) => o.value) : []);
  const toggleOne = (value, checked) =>
    setSelected((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value)
    );

  return (
    <PlaygroundSection
      id="checkbox"
      title="Checkbox"
      description="다중 선택과 전체 선택"
    >
      <div className="flex flex-wrap items-start gap-10">
        <SampleGroup label="전체 선택 + 개별 선택">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox
                id="check-all"
                checked={allChecked}
                onCheckedChange={toggleAll}
              />
              <Label htmlFor="check-all">전체 등급</Label>
            </div>
            <div className="ml-6 space-y-2">
              {gradeOptions.map((option) => (
                <div key={option.value} className="flex items-center gap-2">
                  <Checkbox
                    id={`check-${option.value}`}
                    checked={selected.includes(option.value)}
                    onCheckedChange={(checked) =>
                      toggleOne(option.value, checked)
                    }
                  />
                  <Label htmlFor={`check-${option.value}`}>{option.label}</Label>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              선택됨: {selected.length === 0 ? "없음" : selected.join(", ")}
            </p>
          </div>
        </SampleGroup>

        <SampleGroup label="비활성화">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Checkbox id="check-disabled-off" disabled />
              <Label htmlFor="check-disabled-off">비활성화 (미선택)</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="check-disabled-on" disabled defaultChecked />
              <Label htmlFor="check-disabled-on">비활성화 (선택)</Label>
            </div>
          </div>
        </SampleGroup>

        <SampleGroup label="오류 상태">
          <div className="flex items-center gap-2">
            <Checkbox
              id="check-invalid"
              checked={confirmed}
              onCheckedChange={setConfirmed}
              aria-invalid={!confirmed}
              aria-describedby={!confirmed ? "check-invalid-message" : undefined}
            />
            <Label htmlFor="check-invalid">동의 필요</Label>
          </div>
          {!confirmed && (
            <p id="check-invalid-message" className="text-xs text-red-600">확인이 필요합니다.</p>
          )}
        </SampleGroup>
      </div>
    </PlaygroundSection>
  );
}
