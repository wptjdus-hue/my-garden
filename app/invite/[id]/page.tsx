import { Suspense } from "react";
import { AppShell } from "@/components/AppShell";
import { GardenInvitation } from "@/components/garden/GardenInvitation";
import { INVITE_COPY as copy } from "@/lib/brand";

export const metadata = { title: copy.title, description: copy.text };

async function Invitation({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <GardenInvitation key={id} id={id} />;
}

export default function InvitePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <AppShell active="explore">
      <Suspense fallback={<p className="mx-auto mt-8" role="status">{copy.loading}</p>}>
        <Invitation params={params} />
      </Suspense>
    </AppShell>
  );
}
