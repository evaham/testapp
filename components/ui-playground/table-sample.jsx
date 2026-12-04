"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowDownUp } from "lucide-react";
import { gradeLabel, members, statusLabel } from "@/lib/mock-data";
import { PlaygroundSection } from "./playground-section";

const statusVariant = {
  active: "secondary",
  dormant: "outline",
  blocked: "destructive",
};

export function TableSample() {
  const [sortAsc, setSortAsc] = React.useState(false);

  const rows = [...members].sort((a, b) =>
    sortAsc
      ? a.joinedAt.localeCompare(b.joinedAt)
      : b.joinedAt.localeCompare(a.joinedAt)
  );

  return (
    <PlaygroundSection
      id="table"
      title="Table"
      description="회원 목록 (가입일 정렬). 콘텐츠가 넓으면 테이블 영역 안에서 가로 스크롤됩니다."
    >
      <div className="rounded-lg border">
        <Table>
          <TableCaption>총 {members.length}명</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">No.</TableHead>
              <TableHead>이름</TableHead>
              <TableHead>이메일</TableHead>
              <TableHead>등급</TableHead>
              <TableHead>상태</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  className="-mx-2"
                  onClick={() => setSortAsc((prev) => !prev)}
                >
                  가입일
                  <ArrowDownUp />
                  <span className="sr-only">
                    {sortAsc ? "오름차순" : "내림차순"}
                  </span>
                </Button>
              </TableHead>
              <TableHead className="text-right">주문 수</TableHead>
              <TableHead>최근 접속</TableHead>
              <TableHead>메모</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((member, index) => (
              <TableRow key={member.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell className="font-medium whitespace-nowrap">
                  {member.name}
                </TableCell>
                <TableCell className="whitespace-nowrap">{member.email}</TableCell>
                <TableCell>{gradeLabel[member.grade]}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[member.status]}>
                    {statusLabel[member.status]}
                  </Badge>
                </TableCell>
                <TableCell className="whitespace-nowrap">{member.joinedAt}</TableCell>
                <TableCell className="text-right">{member.orderCount}</TableCell>
                <TableCell className="whitespace-nowrap">{member.lastLoginAt}</TableCell>
                <TableCell className="whitespace-nowrap">{member.memo}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </PlaygroundSection>
  );
}
