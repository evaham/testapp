"use client";

import * as React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PlaygroundSection, SampleGroup } from "./playground-section";

const MAX_LENGTH = 200;

export function TextareaSample() {
  const [memo, setMemo] = React.useState("");

  return (
    <PlaygroundSection
      id="textarea"
      title="Textarea"
      description="여러 줄 입력과 글자 수 표시"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <SampleGroup label="글자 수 제한 (최대 200자)">
          <div className="space-y-1.5">
            <Label htmlFor="textarea-memo">회원 메모</Label>
            <Textarea
              id="textarea-memo"
              placeholder="메모를 입력하세요"
              maxLength={MAX_LENGTH}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
            />
            <p className="text-right text-xs text-slate-500">
              {memo.length} / {MAX_LENGTH}
            </p>
          </div>
        </SampleGroup>

        <SampleGroup label="비활성화">
          <div className="space-y-1.5">
            <Label htmlFor="textarea-disabled">처리 이력</Label>
            <Textarea
              id="textarea-disabled"
              value="2025-05-01 상담 완료"
              disabled
              readOnly
            />
          </div>
        </SampleGroup>
      </div>
    </PlaygroundSection>
  );
}
