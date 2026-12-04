"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function AlertDialogSample() {
  const [deleted, setDeleted] = React.useState(false);

  return (
    <PlaygroundSection
      id="alert-dialog"
      title="Alert Dialog"
      description="삭제 등 되돌리기 어려운 작업의 확인 모달"
    >
      <SampleGroup label="삭제 확인">
        <div className="flex flex-wrap items-center gap-3">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>
              회원 삭제
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>회원을 삭제하시겠습니까?</AlertDialogTitle>
                <AlertDialogDescription>
                  삭제한 회원 정보는 복구할 수 없습니다. (Mock 동작)
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>취소</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => {
                    setDeleted(true);
                    toast.success("회원이 삭제되었습니다.");
                  }}
                >
                  삭제
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <span className="text-sm text-slate-500">
            {deleted ? "삭제 처리됨 (Mock)" : "아직 삭제되지 않음"}
          </span>
          {deleted && (
            <Button variant="link" size="sm" onClick={() => setDeleted(false)}>
              상태 초기화
            </Button>
          )}
        </div>
      </SampleGroup>
    </PlaygroundSection>
  );
}
