"use client";

import * as React from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function TabsSample() {
  const [tab, setTab] = React.useState("info");

  return (
    <PlaygroundSection
      id="tabs"
      title="Tabs"
      description="회원 상세 화면의 탭 전환"
    >

      <SampleGroup label="[기본] default 유형 (가로)">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="info">기본 정보</TabsTrigger>
            <TabsTrigger value="orders">주문 이력</TabsTrigger>
            <TabsTrigger value="permissions">권한</TabsTrigger>
          </TabsList>
          <TabsContent value="info" className="text-sm">
            김민수 · minsu.kim@example.com · VIP 등급
          </TabsContent>
          <TabsContent value="orders" className="text-sm">
            최근 주문 42건 (Mock)
          </TabsContent>
          <TabsContent value="permissions" className="text-sm">
            일반 회원 권한 (Mock)
          </TabsContent>
        </Tabs>
        <p className="text-xs text-slate-500">선택된 탭: {tab}</p>
      </SampleGroup>
      <SampleGroup label="[기본] buttonGroup 유형 (가로)">
        <Tabs defaultValue="info">
          <TabsList variant="buttonGroup">
            <TabsTrigger value="info">기본 정보</TabsTrigger>
            <TabsTrigger value="orders">주문 이력</TabsTrigger>
            <TabsTrigger value="permissions">권한</TabsTrigger>
          </TabsList>
          <TabsContent value="info" className="text-sm">
            김민수 · minsu.kim@example.com · VIP 등급
          </TabsContent>
          <TabsContent value="orders" className="text-sm">
            최근 주문 42건 (Mock)
          </TabsContent>
          <TabsContent value="permissions" className="text-sm">
            일반 회원 권한 (Mock)
          </TabsContent>
        </Tabs>
      </SampleGroup>
      <SampleGroup label="[기본] line 유형 (가로)">
        <Tabs defaultValue="info">
          <TabsList variant="line">
            <TabsTrigger value="info">기본 정보</TabsTrigger>
            <TabsTrigger value="orders">주문 이력</TabsTrigger>
            <TabsTrigger value="permissions">권한</TabsTrigger>
          </TabsList>
          <TabsContent value="info" className="text-sm">
            김민수 · minsu.kim@example.com · VIP 등급
          </TabsContent>
          <TabsContent value="orders" className="text-sm">
            최근 주문 42건 (Mock)
          </TabsContent>
          <TabsContent value="permissions" className="text-sm">
            일반 회원 권한 (Mock)
          </TabsContent>
        </Tabs>
      </SampleGroup>
      <SampleGroup label="[기본] 세로 방향 (line 유형)">
        <Tabs defaultValue="info" orientation="vertical">
          <TabsList variant="line">
            <TabsTrigger value="info">기본 정보</TabsTrigger>
            <TabsTrigger value="orders">주문 이력</TabsTrigger>
            <TabsTrigger value="permissions">권한</TabsTrigger>
          </TabsList>
          <TabsContent value="info" className="text-sm">
            김민수 · minsu.kim@example.com · VIP 등급
          </TabsContent>
          <TabsContent value="orders" className="text-sm">
            최근 주문 42건 (Mock)
          </TabsContent>
          <TabsContent value="permissions" className="text-sm">
            일반 회원 권한 (Mock)
          </TabsContent>
        </Tabs>
      </SampleGroup>
    </PlaygroundSection>
  );
}
