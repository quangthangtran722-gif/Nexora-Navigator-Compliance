import type { Metadata } from "next";

import { CanhEditor } from "@/components/nexora/canh-editor";
import { PageHeader } from "@/components/nexora/page-header";
import { CANH } from "@/lib/copy-canh";

export const metadata: Metadata = { title: CANH.page.title };

export default function Page() {
  return (
    <>
      <PageHeader title={CANH.page.title} description={CANH.page.description} />
      <CanhEditor />
    </>
  );
}
