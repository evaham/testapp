import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function CardSample() {
  return (
    <PlaygroundSection
      id="card"
      title="Card"
      description="요약 정보와 상세 정보를 묶는 컨테이너"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>이번 달 신규 회원</CardTitle>
            <CardDescription>전월 대비 증감 (Mock)</CardDescription>
            <CardAction>
              <Badge variant="secondary">+12%</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">248명</p>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="ghost" size="sm">
              자세히
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>처리 대기 주문</CardTitle>
            <CardDescription>결제 완료, 배송 준비 전 (Mock)</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">37건</p>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline" size="sm">
              목록 보기
            </Button>
            <Button size="sm">처리하기</Button>
          </CardFooter>
        </Card>
      </div>
      <SampleGroup label="[기본] sm 크기">
        <div className="grid gap-4 md:grid-cols-2">
          <Card size="sm">
            <CardHeader>
              <CardTitle>최근 가입</CardTitle>
              <CardDescription>오늘 기준 (Mock)</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">12명</p>
            </CardContent>
          </Card>
          <Card size="sm">
            <CardHeader>
              <CardTitle>미답변 문의</CardTitle>
              <CardDescription>고객 문의 게시판 (Mock)</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">5건</p>
            </CardContent>
            <CardFooter className="justify-end">
              <Button variant="outline" size="sm">
                확인
              </Button>
            </CardFooter>
          </Card>
        </div>
      </SampleGroup>
    </PlaygroundSection>
  );
}
