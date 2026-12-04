"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { PlaygroundSection } from "./playground-section";

export function DialogSample() {
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");

  const handleSave = (event) => {
    event.preventDefault();
    if (!name.trim()) {
      toast.error("회원 이름을 입력하세요.");
      return;
    }
    toast.success(`${name.trim()} 회원 정보가 저장되었습니다.`);
    setName("");
    setOpen(false);
  };

  return (
    <PlaygroundSection
      id="dialog"
      title="Dialog"
      description="입력 폼이 포함된 모달. 저장 시 Toast를 표시합니다."
    >
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={<Button variant="outline" />}>
          회원 추가 모달 열기
        </DialogTrigger>
        <DialogContent>
          <form onSubmit={handleSave} className="space-y-4">
            <DialogHeader>
              <DialogTitle>회원 추가</DialogTitle>
              <DialogDescription>
                추가할 회원의 이름을 입력하세요. (Mock 저장)
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-1.5">
              <Label htmlFor="dialog-name">이름</Label>
              <Input
                id="dialog-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                autoFocus
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                취소
              </Button>
              <Button type="submit">저장</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </PlaygroundSection>
  );
}
