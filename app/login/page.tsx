import type { Metadata } from "next";
import { Suspense } from "react";

import { LoginForm } from "@/components/nexora/login-form";
import { COPY } from "@/lib/copy";

export const metadata: Metadata = { title: COPY.page.login.title };

export default function Page() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-12">
      {/* useSearchParams cần Suspense khi prerender (cacheComponents) */}
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
