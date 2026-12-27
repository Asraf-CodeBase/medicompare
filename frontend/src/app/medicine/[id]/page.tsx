import { redirect } from "next/navigation";

export default async function MedicineAliasPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/medicines/${id}`);
}

