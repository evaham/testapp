import { Button } from "@/components/ui/button";
import { Plus, RefreshCw, Trash2, X } from "lucide-react";
import { PlaygroundSection, SampleGroup } from "./playground-section";

const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"];
const variantLabels = ["기본", "보조", "외곽", "유령", "위험", "링크"];
const sizes = ["xs", "sm", "default", "lg"];
const sizeLabels = ["초소형", "소형", "기본", "대형"];

export function ButtonSample() {
  return (
    <PlaygroundSection
      id="button"
      title="Button"
      description="유형별 버튼, 크기, 비활성화 상태"
    >
      <SampleGroup label="유형">
        <div className="flex flex-wrap gap-2">
          {variants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variantLabels[variants.indexOf(variant)]}
            </Button>
          ))}
        </div>
      </SampleGroup>
      <SampleGroup label="[기본] 크기">
        <div className="flex flex-wrap items-center gap-2">
          {sizes.map((size) => (
            <Button key={size} size={size}>
              {sizeLabels[sizes.indexOf(size)]}
            </Button>
          ))}
          <Button size="icon-xs" variant="outline" aria-label="닫기">
            <X />
          </Button>
          <Button size="icon-sm" variant="outline" aria-label="삭제">
            <Trash2 />
          </Button>
          <Button size="icon" aria-label="추가">
            <Plus />
          </Button>
          <Button size="icon-lg" variant="outline" aria-label="새로고침">
            <RefreshCw />
          </Button>
        </div>
      </SampleGroup>
      <SampleGroup label="[커스텀] Tailwind 클래스로 배치 보정">
        <div className="flex flex-wrap items-center gap-2">
          <Button className="w-40 justify-between">
            전체 너비 보정
            <Plus />
          </Button>
          <Button variant="outline" className="rounded-full px-4">
            둥근 버튼
          </Button>
        </div>
      </SampleGroup>
      <SampleGroup label="[기본] 비활성화">

        <div className="flex flex-wrap gap-2">
          {variants.map((variant) => (
            <Button key={variant} variant={variant} disabled>
              {variantLabels[variants.indexOf(variant)]}
            </Button>
          ))}
        </div>
      </SampleGroup>
    </PlaygroundSection>
  );
}
