"use client";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function SonnerSample() {
  return (
    <PlaygroundSection
      id="sonner"
      title="Sonner (Toast)"
      description="처리 결과를 화면 하단에 짧게 알립니다. 실제 Toaster는 레이아웃에 마운트되어 있습니다."
    >
      <SampleGroup label="유형별 Toast">
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => toast("기본 알림입니다.")}>
            기본
          </Button>
          <Button variant="outline" onClick={() => toast.success("저장되었습니다.")}>
            성공
          </Button>
          <Button variant="outline" onClick={() => toast.error("저장에 실패했습니다.")}>
            오류
          </Button>
          <Button variant="outline" onClick={() => toast.info("새 주문이 3건 있습니다.")}>
            정보
          </Button>
          <Button variant="outline" onClick={() => toast.warning("휴면 회원이 늘었습니다.")}>
            경고
          </Button>
        </div>
      </SampleGroup>
      <SampleGroup label="설명 및 실행 버튼">
        <Button
          onClick={() =>
            toast("회원 등급이 변경되었습니다.", {
              description: "김민수 · 골드 → VIP",
              action: {
                label: "되돌리기",
                onClick: () => toast("되돌렸습니다. (Mock)"),
              },
            })
          }
        >
          설명 포함 Toast 표시
        </Button>
      </SampleGroup>
    </PlaygroundSection>
  );
}
