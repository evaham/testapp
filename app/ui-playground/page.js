import { ButtonSample } from "@/components/ui-playground/button-sample";
import { InputSample } from "@/components/ui-playground/input-sample";
import { TextareaSample } from "@/components/ui-playground/textarea-sample";
import { SelectSample } from "@/components/ui-playground/select-sample";
import { CheckboxSample } from "@/components/ui-playground/checkbox-sample";
import { RadioGroupSample } from "@/components/ui-playground/radio-group-sample";
import { SwitchSample } from "@/components/ui-playground/switch-sample";
import { TableSample } from "@/components/ui-playground/table-sample";
import { PaginationSample } from "@/components/ui-playground/pagination-sample";
import { DialogSample } from "@/components/ui-playground/dialog-sample";
import { AlertDialogSample } from "@/components/ui-playground/alert-dialog-sample";
import { TabsSample } from "@/components/ui-playground/tabs-sample";
import { CalendarSample } from "@/components/ui-playground/calendar-sample";
import { DatePickerSample } from "@/components/ui-playground/date-picker-sample";
import { DropdownMenuSample } from "@/components/ui-playground/dropdown-menu-sample";
import { BadgeSample } from "@/components/ui-playground/badge-sample";
import { TooltipSample } from "@/components/ui-playground/tooltip-sample";
import { CardSample } from "@/components/ui-playground/card-sample";
import { SonnerSample } from "@/components/ui-playground/sonner-sample";

export const metadata = {
  title: "UI 플레이그라운드",
};

const sections = [
  { id: "button", label: "Button", Component: ButtonSample },
  { id: "input", label: "Input", Component: InputSample },
  { id: "textarea", label: "Textarea", Component: TextareaSample },
  { id: "select", label: "Select", Component: SelectSample },
  { id: "checkbox", label: "Checkbox", Component: CheckboxSample },
  { id: "radio-group", label: "Radio Group", Component: RadioGroupSample },
  { id: "switch", label: "Switch", Component: SwitchSample },
  { id: "table", label: "Table", Component: TableSample },
  { id: "pagination", label: "Pagination", Component: PaginationSample },
  { id: "dialog", label: "Dialog", Component: DialogSample },
  { id: "alert-dialog", label: "Alert Dialog", Component: AlertDialogSample },
  { id: "tabs", label: "Tabs", Component: TabsSample },
  { id: "calendar", label: "Calendar", Component: CalendarSample },
  { id: "date-picker", label: "Date Picker", Component: DatePickerSample },
  { id: "dropdown-menu", label: "Dropdown Menu", Component: DropdownMenuSample },
  { id: "badge", label: "Badge", Component: BadgeSample },
  { id: "tooltip", label: "Tooltip", Component: TooltipSample },
  { id: "card", label: "Card", Component: CardSample },
  { id: "sonner", label: "Sonner (Toast)", Component: SonnerSample },
];

export default function UiPlaygroundPage() {
  return (
    <div className="space-y-4">
      <header className="space-y-2">
        <h1 className="text-[16px]/[1.4] font-semibold">UI 플레이그라운드</h1>
        <p className="text-sm text-slate-500">
          shadcn/ui 컴포넌트의 디자인과 동작을 확인하는 샘플 페이지입니다. Mock 데이터만 사용합니다.
        </p>
        <p className="text-sm text-slate-500">
          마우스를 올리거나 Tab 키로 이동해 hover와 focus 상태를 확인하세요.
        </p>
        <nav aria-label="컴포넌트 목차" className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="text-[#26499D] underline-offset-4 hover:underline"
            >
              {section.label}
            </a>
          ))}
        </nav>
      </header>
      {sections.map(({ id, Component }) => (
        <Component key={id} />
      ))}
    </div>
  );
}
