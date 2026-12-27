import { Suspense } from "react";
import MedicineDetailClient from "./MedicineDetailClient";

export function generateStaticParams() {
  return [
    { id: "dolo-650" },
    { id: "jan-aushadhi-paracetamol-650" },
    { id: "calpol-650" },
    { id: "pacimol-650" },
  ];
}

export default async function MedicineDetailPage({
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
      <MedicineDetailClient id={id} />
    </Suspense>
  );
}
