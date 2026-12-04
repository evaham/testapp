"use client";

import * as React from "react";
import { toast } from "sonner";
import { Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  adOptions,
  bannerRows,
  detailStatusOptions,
  PAGE_SIZE,
  sortOptions,
  statusOptions,
} from "@/lib/banner-mock-data";

const DEFAULT_FILTERS = {
  status: "all",
  detailStatus: "all",
  ad: "all",
  keyword: "",
};

const countByStatus = (status) => () => bannerRows.filter((row) => row.status === status).length;
const countByDetailStatus = (detailStatus) => () =>
  bannerRows.filter((row) => row.detailStatus === detailStatus).length;

const SUMMARY_GROUPS = [
  {
    title: "유효",
    tooltip: "노출 기간 등 필수 항목이 입력된 배너 건수입니다.",
    count: countByStatus("유효"),
    countClassName: "text-green-700",
    items: [
      {
        label: "노출 중",
        tooltip: "현재 노출 중인 배너 건수입니다.",
        count: countByDetailStatus("노출 중"),
        countClassName: "text-green-700",
      },
      {
        label: "종료 예정",
        tooltip: "노출 종료가 가까운 배너 건수입니다.",
        count: countByDetailStatus("종료 예정"),
        countClassName: "text-yellow-600",
      },
      {
        label: "연결 글 없음",
        tooltip: "유효 배너 중 연결된 링크가 없는 건수입니다.",
        count: () => bannerRows.filter((row) => row.status === "유효" && !row.link).length,
        countClassName: "text-gray-400",
      },
    ],
  },
  {
    title: "무효",
    tooltip: "필수 항목이 누락되었거나 사용이 중지된 배너 건수입니다.",
    count: countByStatus("무효"),
    countClassName: "",
    items: [
      { label: "대기", tooltip: "노출 대기 중인 배너 건수입니다.", count: countByDetailStatus("대기") },
      { label: "예약", tooltip: "노출 예약된 배너 건수입니다.", count: countByDetailStatus("예약") },
      { label: "미사용", tooltip: "사용하지 않는 배너 건수입니다.", count: countByDetailStatus("미사용") },
      { label: "종료", tooltip: "노출이 종료된 배너 건수입니다.", count: countByDetailStatus("종료") },
    ],
  },
];

const DISABLED_DETAIL_STATUSES = ["미사용", "종료"];

const DETAIL_STATUS_TEXT_CLASS = {
  "종료 예정": "text-warning",
  대기: "text-warning",
};

function formatShortDate(value) {
  return value ? value.slice(5) : null;
}

const STATUS_BADGE_VARIANT = {
  유효: "success",
  무효: "secondary",
};

function getPageItems(current, total) {
  const pages = [];
  for (let page = 1; page <= total; page += 1) {
    if (page === 1 || page === total || Math.abs(page - current) <= 1) {
      pages.push(page);
    } else if (pages[pages.length - 1] !== "ellipsis") {
      pages.push("ellipsis");
    }
  }
  return pages;
}

function applyFilters(rows, filters) {
  const keyword = filters.keyword.trim().toLowerCase();
  return rows.filter((row) => {
    if (filters.status !== "all" && row.status !== filters.status) return false;
    if (filters.detailStatus !== "all" && row.detailStatus !== filters.detailStatus) return false;
    if (filters.ad === "ad" && !row.isAd) return false;
    if (filters.ad === "general" && row.isAd) return false;
    if (keyword && !row.title.toLowerCase().includes(keyword)) return false;
    return true;
  });
}

function SummaryItem({ label, tooltip, count, countClassName = "", emphasized = false }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center">
        <span className={emphasized ? "font-semibold" : "text-muted-foreground"}>{label}</span>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" size="icon-sm" className="px-0" aria-label={`${label} 설명`} />}>
            <Info className="text-gray-400" />
          </TooltipTrigger>
          <TooltipContent>{tooltip}</TooltipContent>
        </Tooltip>
      </div>
      <div className="flex items-end gap-1">
        <span className={`text-3xl/none font-semibold ${countClassName}`}>{count}</span>
        <span className="text-muted-foreground">건</span>
      </div>
    </div>
  );
}

function sortRows(rows, sort) {
  const direction = sort === "created-asc" ? 1 : -1;
  return [...rows].sort((a, b) => direction * a.createdAt.localeCompare(b.createdAt));
}

export function MposBannerList() {
  const [draftFilters, setDraftFilters] = React.useState(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] = React.useState(DEFAULT_FILTERS);
  const [sort, setSort] = React.useState("created-desc");
  const [page, setPage] = React.useState(1);
  const [enabledMap, setEnabledMap] = React.useState(() =>
    Object.fromEntries(bannerRows.map((row) => [row.id, row.enabled]))
  );

  const filteredRows = sortRows(applyFilters(bannerRows, appliedFilters), sort);
  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageRows = filteredRows.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const updateDraft = (key) => (value) => setDraftFilters((prev) => ({ ...prev, [key]: value }));

  const handleSearch = () => {
    setAppliedFilters(draftFilters);
    setPage(1);
  };

  const handleReset = () => {
    setDraftFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setSort("created-desc");
    setPage(1);
  };

  const handleToggle = (row, checked) => {
    setEnabledMap((prev) => ({ ...prev, [row.id]: checked }));
    toast(`"${row.title}" 사용 여부가 ${checked ? "사용" : "미사용"}으로 변경되었습니다.`);
  };

  const handleNewBanner = () => {
    toast("신규 앱 배너 등록은 이후 단계에서 구현됩니다.");
  };

  const goToPage = (event, target) => {
    event.preventDefault();
    setPage(Math.min(Math.max(target, 1), totalPages));
  };

  return (
    <TooltipProvider>
      <div className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b">
          <Tabs defaultValue="rolling">
            <TabsList variant="line">
              <TabsTrigger value="rolling" className="text-base">롤링 6</TabsTrigger>
              <TabsTrigger value="closed" className="text-base">닫기 3</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex items-center gap-2">
            <Tabs defaultValue="list" className="h-7 mb-1">
              <TabsList variant="buttonGroup">
                <TabsTrigger value="list">목록</TabsTrigger>
                <TabsTrigger value="area">
                  영역별 순서
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
        {/* <hr className="-mt-4" /> */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            {SUMMARY_GROUPS.map((group) => (
              <Card key={group.title} size="default">
                <CardContent className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                  <SummaryItem
                    label={group.title}
                    tooltip={group.tooltip}
                    count={group.count()}
                    countClassName={group.countClassName}
                    emphasized
                  />
                  {group.items.map((item) => (
                    <SummaryItem
                      key={item.label}
                      label={item.label}
                      tooltip={item.tooltip}
                      count={item.count()}
                      countClassName={item.countClassName}
                    />
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
          <Button onClick={handleNewBanner}>신규 앱 배너 등록</Button>
        </div>

        <form
          className="flex flex-wrap items-end gap-3 bg-gray-200 px-2 py-1 border border-gray-300"
          onSubmit={(event) => {
            event.preventDefault();
            handleSearch();
          }}
        >
          <div className="flex items-center gap-2">
            <Label htmlFor="mpos-status">상태</Label>
            <Select value={draftFilters.status} onValueChange={updateDraft("status")} items={statusOptions}>
              <SelectTrigger id="mpos-status" className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="mpos-detail-status">세부 상태</Label>
            <Select
              value={draftFilters.detailStatus}
              onValueChange={updateDraft("detailStatus")}
              items={detailStatusOptions}
            >
              <SelectTrigger id="mpos-detail-status" className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {detailStatusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="mpos-ad">광고 구분</Label>
            <Select value={draftFilters.ad} onValueChange={updateDraft("ad")} items={adOptions}>
              <SelectTrigger id="mpos-ad" className="w-28">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {adOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="mpos-keyword">검색</Label>
            <Input
              id="mpos-keyword"
              className="w-64"
              placeholder="배너 제목"
              value={draftFilters.keyword}
              onChange={(event) => updateDraft("keyword")(event.target.value)}
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button type="submit" className="bg-gray-600 text-white hover:bg-gray-600">검색</Button>
            <Button type="button" variant="outline" onClick={handleReset}>
              초기화
            </Button>
          </div>
        </form>

        <div className="flex items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            총 <span className="font-semibold text-foreground">{filteredRows.length}</span> 건
          </p>
          <Select value={sort} onValueChange={setSort} items={sortOptions}>
            <SelectTrigger className="w-48" aria-label="정렬 조건">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>사용</TableHead>
              <TableHead>배너 제목</TableHead>
              <TableHead>상태</TableHead>
              <TableHead>세부 상태</TableHead>
              <TableHead>노출 순서</TableHead>
              <TableHead>노출 시작일</TableHead>
              <TableHead>노출 종료일</TableHead>
              <TableHead data-align="right">클릭수</TableHead>
              <TableHead>연결</TableHead>
              <TableHead>수정일시</TableHead>
              <TableHead>생성일시</TableHead>
              <TableHead>생성자</TableHead>
              <TableHead>관리</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={13} className="text-center text-muted-foreground">
                  검색 결과가 없습니다.
                </TableCell>
              </TableRow>
            ) : (
              pageRows.map((row) => {
                const switchDisabled = DISABLED_DETAIL_STATUSES.includes(row.detailStatus);
                const switchElement = (
                  <Switch
                    size="sm"
                    checked={enabledMap[row.id]}
                    disabled={switchDisabled}
                    onCheckedChange={(checked) => handleToggle(row, checked)}
                    aria-label={`${row.title} 사용 여부`}
                  />
                );
                return (
                  <TableRow key={row.id} className={switchDisabled ? "text-muted-foreground" : undefined}>
                    <TableCell>
                      {switchDisabled ? (
                        <Tooltip>
                          <TooltipTrigger render={<span className="inline-flex" />}>{switchElement}</TooltipTrigger>
                          <TooltipContent>필수 항목을 채운 뒤 사용할 수 있습니다.</TooltipContent>
                        </Tooltip>
                      ) : (
                        switchElement
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <span className="max-w-[16rem] truncate font-medium">{row.title}</span>
                        {row.isAd && <Badge variant="info">AD</Badge>}
                        {row.dDay !== null && <Badge variant="destructive">D-{row.dDay}</Badge>}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={STATUS_BADGE_VARIANT[row.status]}>{row.status}</Badge>
                    </TableCell>
                    <TableCell className={DETAIL_STATUS_TEXT_CLASS[row.detailStatus]}>{row.detailStatus}</TableCell>
                    <TableCell data-align="right">
                      {row.order ?? "-"}
                      {row.detailStatus === "대기" && <span className="text-warning"> · 대기</span>}
                    </TableCell>
                    <TableCell>{formatShortDate(row.startDate)}</TableCell>
                    <TableCell>{formatShortDate(row.endDate) ?? "종료일 없음"}</TableCell>
                    <TableCell data-align="right">{row.clicks.toLocaleString()}</TableCell>
                    <TableCell>
                      {row.link ? (
                        <div>
                          <div>외부 링크</div>
                          <div className="text-muted-foreground">{row.link}</div>
                        </div>
                      ) : (
                        "연결 없음"
                      )}
                    </TableCell>
                    <TableCell>{formatShortDate(row.modifiedAt)}</TableCell>
                    <TableCell>{formatShortDate(row.createdAt)}</TableCell>
                    <TableCell>{row.creator}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="xs">상세</Button>
                        <Button variant="outline" size="xs">복제</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationFirst
                href="#"
                disabled={currentPage === 1}
                onClick={(event) => goToPage(event, 1)}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                disabled={currentPage === 1}
                onClick={(event) => goToPage(event, currentPage - 1)}
              />
            </PaginationItem>
            {getPageItems(currentPage, totalPages).map((item, index) =>
              item === "ellipsis" ? (
                <PaginationItem key={`ellipsis-${index}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={item}>
                  <PaginationLink
                    href="#"
                    isActive={item === currentPage}
                    onClick={(event) => goToPage(event, item)}
                  >
                    {item}
                  </PaginationLink>
                </PaginationItem>
              )
            )}
            <PaginationItem>
              <PaginationNext
                href="#"
                disabled={currentPage === totalPages}
                onClick={(event) => goToPage(event, currentPage + 1)}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLast
                href="#"
                disabled={currentPage === totalPages}
                onClick={(event) => goToPage(event, totalPages)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>

        <div className="space-y-1 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">○ 도움말</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>[신규 앱 배너 등록] 버튼으로 새 배너를 등록할 수 있습니다. (이후 단계에서 구현)</li>
            <li>상단 요약 항목을 누르면 해당 상태의 배너만 조회됩니다. (이후 단계에서 구현)</li>
            <li>[사용] 스위치를 끄면 해당 배너의 노출이 중지됩니다.</li>
            <li>[복제]를 누르면 노출 종료일을 비우고 &quot;(복사)&quot;가 붙은 미사용 배너가 생성됩니다. (이후 단계에서 구현)</li>
          </ul>
        </div>
      </div>
    </TooltipProvider>
  );
}
