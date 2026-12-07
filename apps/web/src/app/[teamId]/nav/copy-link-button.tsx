"use client";

import { Button } from "@repo/ui/components/button";
import { useClientReady } from "@repo/ui/hooks/use-client-ready";
import { Check, Copy } from "lucide-react";

type CopyLinkButtonProps = {
  hasCopied: boolean;
  onCopy: () => void;
  variant: "ghost" | "outline";
};

const CopyLinkButton = ({ hasCopied, onCopy, variant }: CopyLinkButtonProps) => {
  const ready = useClientReady();

  return (
    <Button className="justify-start" disabled={!ready} onClick={onCopy} variant={variant}>
      <span className="flex items-center gap-2">
        {hasCopied ? <Check className="size-4" /> : <Copy className="size-4" />}
        <span className="grid justify-items-start *:col-start-1 *:row-start-1">
          <span className={hasCopied ? "invisible" : undefined}>Copy link</span>
          <span className={hasCopied ? undefined : "invisible"}>Copied</span>
        </span>
      </span>
    </Button>
  );
};

export { CopyLinkButton };
