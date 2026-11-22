import type { Metadata } from "next";
import Link from "next/link";
import { Upload } from "lucide-react";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout-bits";
import { ListCardSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getImports } from "@/lib/data";
import { AUTO_SAVE_ACCURACY } from "@/lib/extraction/auto-save";
import { PHOTOS_NOTE, UPLOAD_TYPES } from "@/lib/upload-types";
import { ImportsList } from "./imports-list";

export const metadata: Metadata = { title: "Add an Invoice" };

async function ImportsContent() {
  const imports = await getImports();
  const sorted = [...imports].sort((a, b) =>
    b.receivedAt.localeCompare(a.receivedAt),
  );

  return (
    <>
      <div className="mb-6 rounded-xl border bg-card p-4">
        <div>
          <p className="text-sm font-medium">Upload a service invoice</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {UPLOAD_TYPES}. If we read it with more than{" "}
            {Math.round(AUTO_SAVE_ACCURACY * 100)}% accuracy and nothing needs
            you (a possible duplicate, totals that don&rsquo;t add up, a car it
            could be either of), it&rsquo;s saved on its own; otherwise it waits
            here for you.
            {PHOTOS_NOTE && ` ${PHOTOS_NOTE}`}
          </p>
          <Button asChild className="mt-3">
            <Link href="/add?tab=upload">
              <Upload /> Upload an invoice
            </Link>
          </Button>
        </div>
      </div>
      <ImportsList imports={sorted} />
    </>
  );
}

export default function ImportsPage() {
  return (
    <>
      <PageHeader
        title="Add an Invoice"
        description="Every uploaded invoice, what we did with it, and anything that needs you."
      />
      <Suspense fallback={<ImportsSkeleton />}>
        <ImportsContent />
      </Suspense>
    </>
  );
}

function ImportsSkeleton() {
  return (
    <>
      <Skeleton className="mb-6 h-28 rounded-xl" />
      <ListCardSkeleton rows={4} />
    </>
  );
}
