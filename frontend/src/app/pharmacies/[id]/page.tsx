import { Suspense } from "react";
import PharmacyDetailClient from "./PharmacyDetailClient";

export function generateStaticParams() {
  return [
    { id: "jan-aushadhi-412" },
    { id: "apollo-5th-block" },
    { id: "medplus-1st-block" },
    { id: "sri-balaji-medicos" },
  ];
}

export default async function PharmacyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen bg-surface flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      }
    >
      <PharmacyDetailClient id={id} />
    </Suspense>
  );
}
