"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search } from "lucide-react";
import { members } from "@/lib/mock-data";
import { PlaygroundSection, SampleGroup } from "./playground-section";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function InputSample() {
  const [keyword, setKeyword] = React.useState("");
  const [email, setEmail] = React.useState("");

  const matched = members.filter((m) =>
    keyword.trim() ? m.name.includes(keyword.trim()) : false
  );
  const emailInvalid = email.length > 0 && !EMAIL_PATTERN.test(email);

  return (
    <PlaygroundSection
      id="input"
      title="Input"
      description="일반 입력, 검색, 비활성화, 오류 상태"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <SampleGroup label="일반 입력">
          <div className="space-y-1.5">
            <Label htmlFor="input-name">이름</Label>
            <Input id="input-name" placeholder="이름을 입력하세요" />
          </div>
        </SampleGroup>

        <SampleGroup label="검색 (회원 이름 검색)">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-slate-500" />
            <Input
              aria-label="회원 검색"
              placeholder="회원 이름 검색"
              className="pl-8"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <p className="text-xs text-slate-500">
            {keyword.trim()
              ? matched.length > 0
                ? `검색 결과: ${matched.map((m) => m.name).join(", ")}`
                : "검색 결과가 없습니다."
              : "이름을 입력하면 결과가 표시됩니다."}
          </p>
        </SampleGroup>

        <SampleGroup label="비활성화">
          <div className="space-y-1.5">
            <Label htmlFor="input-disabled">회원 번호</Label>
            <Input id="input-disabled" value="MEM-000123" disabled readOnly />
          </div>
        </SampleGroup>

        <SampleGroup label="오류 상태 (이메일 형식 검증)">
          <div className="space-y-1.5">
            <Label htmlFor="input-email">이메일</Label>
            <Input
              id="input-email"
              type="email"
              placeholder="example@domain.com"
              aria-invalid={emailInvalid}
              aria-describedby={emailInvalid ? "input-email-error" : undefined}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {emailInvalid && (
              <p id="input-email-error" className="text-xs text-red-600">
                올바른 이메일 형식이 아닙니다.
              </p>
            )}
          </div>
        </SampleGroup>
      </div>
    </PlaygroundSection>
  );
}
