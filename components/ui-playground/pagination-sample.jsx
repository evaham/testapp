"use client";

import * as React from "react";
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
import { members } from "@/lib/mock-data";
import { PlaygroundSection, SampleGroup } from "./playground-section";

const PAGE_SIZE = 5;
const TOTAL_PAGES = Math.ceil(members.length / PAGE_SIZE);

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

export function PaginationSample() {
  const [page, setPage] = React.useState(1);

  const start = (page - 1) * PAGE_SIZE;
  const visible = members.slice(start, start + PAGE_SIZE);

  const go = (event, target) => {
    event.preventDefault();
    setPage(Math.min(Math.max(target, 1), TOTAL_PAGES));
  };

  return (
    <PlaygroundSection
      id="pagination"
      title="Pagination"
      description={`페이지당 ${PAGE_SIZE}건, 총 ${members.length}건 (Mock 데이터)`}
    >
      <SampleGroup label="목록 미리보기">
        <ul className="space-y-1 text-sm">
          {visible.map((member) => (
            <li key={member.id}>
              {member.name} · {member.email}
            </li>
          ))}
        </ul>
      </SampleGroup>

      <SampleGroup label="페이지 이동">
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationFirst
                href="#"
                disabled={page === 1}
                onClick={(e) => go(e, 1)}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                disabled={page === 1}
                onClick={(e) => go(e, page - 1)}
              />
            </PaginationItem>
            {getPageItems(page, TOTAL_PAGES).map((item, index) =>
              item === "ellipsis" ? (
                <PaginationItem key={`ellipsis-${index}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={item}>
                  <PaginationLink
                    href="#"
                    isActive={item === page}
                    onClick={(e) => go(e, item)}
                  >
                    {item}
                  </PaginationLink>
                </PaginationItem>
              )
            )}
            <PaginationItem>
              <PaginationNext
                href="#"
                disabled={page === TOTAL_PAGES}
                onClick={(e) => go(e, page + 1)}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationLast
                href="#"
                disabled={page === TOTAL_PAGES}
                onClick={(e) => go(e, TOTAL_PAGES)}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </SampleGroup>
    </PlaygroundSection>
  );
}
