"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { INVITE_COPY as copy } from "@/lib/brand";
import { invitationPath } from "@/lib/garden-invite";

const subscribe = () => () => {};

export function InvitationShare({ id }: { id: string }) {
  const origin = useSyncExternalStore(subscribe, () => location.origin, () => "");
  const url = origin ? new URL(invitationPath(id), origin).href : invitationPath(id);
  const field = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState("");

  function selectLink() {
    field.current?.focus();
    field.current?.select();
    setNotice(copy.manualCopy);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setNotice(copy.copied);
    } catch {
      selectLink();
    }
  }

  async function shareLink() {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({ title: copy.title, text: copy.text, url });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) selectLink();
    }
  }

  return (
    <div className="mt-4 border-t border-beige pt-4">
      <label className="block text-sm text-ink-soft">
        {copy.link}
        <input ref={field} readOnly value={url} onFocus={(event) => event.currentTarget.select()}
          className="mt-1 w-full rounded-lg border border-beige bg-paper px-3 py-2 text-sm text-ink" />
      </label>
      <div className="mt-2 flex flex-wrap gap-3 text-sm text-olive-deep">
        <button type="button" className="underline" onClick={shareLink}>{copy.share}</button>
        <button type="button" className="underline" onClick={copyLink}>{copy.copy}</button>
      </div>
      {notice && <p role="status" className="mt-2 text-sm text-ink-soft">{notice}</p>}
    </div>
  );
}
