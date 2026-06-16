import { redirect } from "next/navigation";

export default async function ArtistDetailRedirectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  redirect(`/creators/${id}`);
}
