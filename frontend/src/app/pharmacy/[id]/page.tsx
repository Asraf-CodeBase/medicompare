import { redirect } from "next/navigation";

export default async function PharmacyAliasPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/pharmacies/${id}`);
}

