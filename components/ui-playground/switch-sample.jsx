"use client";

import * as React from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PlaygroundSection, SampleGroup } from "./playground-section";

export function SwitchSample() {
  const [notify, setNotify] = React.useState(true);

  return (
    <PlaygroundSection
      id="switch"
      title="Switch"
      description="켜기/끄기 설정"
    >
      <div className="flex flex-wrap items-start gap-10">
        <SampleGroup label="[기본] default 크기">
          <div className="flex items-center gap-3">
            <Switch
              id="switch-notify"
              checked={notify}
              onCheckedChange={setNotify}
            />
            <Label htmlFor="switch-notify">
              주문 알림 {notify ? "켜짐" : "꺼짐"}
            </Label>
          </div>
        </SampleGroup>

        <SampleGroup label="[기본] sm 크기">
          <div className="flex items-center gap-3">
            <Switch id="switch-sm" size="sm" defaultChecked />
            <Label htmlFor="switch-sm">작은 스위치</Label>
          </div>
        </SampleGroup>

        <SampleGroup label="[기본] 비활성화">
          <div className="flex items-center gap-3">
            <Switch id="switch-disabled-off" disabled />
            <Label htmlFor="switch-disabled-off">비활성화 (꺼짐)</Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch id="switch-disabled-on" disabled defaultChecked />
            <Label htmlFor="switch-disabled-on">비활성화 (켜짐)</Label>
          </div>
        </SampleGroup>
      </div>
    </PlaygroundSection>
  );
}
