import { Badge } from "@/components/ui/badge";
import { PlaygroundSection, SampleGroup } from "./playground-section";

const variants = ["default", "secondary", "outline", "destructive", "info", "success", "warning"];
const variantLabels = ["기본", "보조", "외곽", "위험", "정보", "성공", "경고"];

export function BadgeSample() {
  return (
    <PlaygroundSection
      id="badge"
      title="Badge"
      description="상태 및 분류 표시"
    >
      <SampleGroup label="유형">
        <div className="flex flex-wrap gap-2">
          {variants.map((variant) => (
            <Badge key={variant} variant={variant}>
              {variantLabels[variants.indexOf(variant)]}
            </Badge>
          ))}
        </div>
      </SampleGroup>
      <SampleGroup label="회원 상태 예시">
        <div className="flex flex-wrap gap-2">
          <Badge variant="success">활성</Badge>
          <Badge variant="warning">휴면</Badge>
          <Badge variant="destructive">차단</Badge>
          <Badge variant="info">승인 대기</Badge>
        </div>
      </SampleGroup>
    </PlaygroundSection>
  );
}
