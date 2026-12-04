import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info, Trash2 } from "lucide-react";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function TooltipSample() {
  return (
    <PlaygroundSection
      id="tooltip"
      title="Tooltip"
      description="아이콘 버튼의 설명 표시 (마우스 오버 및 포커스)"
    >
      <TooltipProvider>
        <SampleGroup label="기본">
          <div className="flex flex-wrap items-center gap-3">
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="정보" />}>
                <Info />
              </TooltipTrigger>
              <TooltipContent>회원 등급별 혜택을 확인합니다.</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="삭제" />}>
                <Trash2 />
              </TooltipTrigger>
              <TooltipContent>회원을 삭제합니다.</TooltipContent>
            </Tooltip>
          </div>
        </SampleGroup>
      </TooltipProvider>
    </PlaygroundSection>
  );
}
