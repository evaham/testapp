"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { gradeOptions } from "@/lib/mock-data";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function DropdownMenuSample() {
  const [columns, setColumns] = React.useState({ email: true, joinedAt: true, memo: false });
  const [sortBy, setSortBy] = React.useState("joinedAt");

  return (
    <PlaygroundSection
      id="dropdown-menu"
      title="Dropdown Menu"
      description="액션 메뉴, 체크 항목, 라디오 항목"
    >
      <div className="flex flex-wrap items-start gap-6">
        <SampleGroup label="행 액션">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              작업
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48">
              <DropdownMenuGroup>
                <DropdownMenuLabel>회원 작업</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => toast("상세 화면으로 이동합니다. (Mock)")}>
                  상세 보기
                  <DropdownMenuShortcut>⌘V</DropdownMenuShortcut>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toast.success("등급이 변경되었습니다. (Mock)")}>
                  등급 변경
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => toast.error("차단 처리되었습니다. (Mock)")}
              >
                차단
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SampleGroup>

        <SampleGroup label="표시 컬럼 (체크 항목)">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              컬럼 설정
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-44">
              <DropdownMenuCheckboxItem
                checked={columns.email}
                onCheckedChange={(checked) => setColumns((p) => ({ ...p, email: checked }))}
              >
                이메일
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={columns.joinedAt}
                onCheckedChange={(checked) => setColumns((p) => ({ ...p, joinedAt: checked }))}
              >
                가입일
              </DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem
                checked={columns.memo}
                onCheckedChange={(checked) => setColumns((p) => ({ ...p, memo: checked }))}
              >
                메모
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <p className="mt-2 text-xs text-slate-500">
            표시: {Object.entries(columns).filter(([, on]) => on).map(([k]) => k).join(", ") || "없음"}
          </p>
        </SampleGroup>

        <SampleGroup label="정렬 기준 (라디오 항목)">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              정렬: {sortBy === "joinedAt" ? "가입일" : "등급"}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-44">
              <DropdownMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
                <DropdownMenuRadioItem value="joinedAt">가입일</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="grade">등급</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </SampleGroup>
      </div>
      <p className="text-xs text-slate-500">
        등급 옵션: {gradeOptions.map((o) => o.label).join(" / ")}
      </p>
    </PlaygroundSection>
  );
}
