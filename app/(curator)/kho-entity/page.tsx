import type { Metadata } from "next";
import Link from "next/link";

import { EntityLibrary } from "@/components/nexora/entity-library";
import { PageHeader } from "@/components/nexora/page-header";
import { COPY } from "@/lib/copy";
import { CANH } from "@/lib/copy-canh";

// Chữ trang lấy từ lib/copy.ts (nexora-wording-v1). URL giữ nguyên, chỉ đổi chữ hiển thị.
const P = COPY.page.thuVien;

export const metadata: Metadata = { title: P.title };

export default function Page() {
  return (
    <>
      <PageHeader title={P.title} description={P.description} />
      <p className="mb-4 text-sm">
        <Link href="/canh" className="underline underline-offset-4">{CANH.lienKet}</Link>
      </p>
      <EntityLibrary />
    </>
  );
}
