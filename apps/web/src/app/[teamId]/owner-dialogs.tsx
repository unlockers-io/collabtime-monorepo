"use client";

import { useRouter } from "next/navigation";

import { DeleteWorkspaceDialog } from "@/components/delete-workspace-dialog";
import { WorkspaceVisibilityDialog } from "@/components/workspace-visibility-dialog";

import type { TeamPageOwner } from "./viewer";

type OwnerDialogsProps = {
  isDeleteOpen: boolean;
  isPrivate: boolean;
  isVisibilityOpen: boolean;
  onDeleteOpenChange: (open: boolean) => void;
  onVisibilityOpenChange: (open: boolean) => void;
  owner: TeamPageOwner | null;
  teamName: string;
};

const NO_OWNER = { hasPassword: false, spaceId: "" };

const OwnerDialogs = ({
  isDeleteOpen,
  isPrivate,
  isVisibilityOpen,
  onDeleteOpenChange,
  onVisibilityOpenChange,
  owner,
  teamName,
}: OwnerDialogsProps) => {
  const { push, refresh } = useRouter();
  const isOwner = owner !== null;
  const { hasPassword, spaceId } = owner ?? NO_OWNER;

  return (
    <>
      <WorkspaceVisibilityDialog
        hasPassword={hasPassword}
        isPrivate={isPrivate}
        onOpenChange={onVisibilityOpenChange}
        onSaved={refresh}
        open={isOwner && isVisibilityOpen}
        spaceId={spaceId}
      />
      <DeleteWorkspaceDialog
        onDeleted={() => {
          push("/");
        }}
        onOpenChange={onDeleteOpenChange}
        open={isOwner && isDeleteOpen}
        spaceId={spaceId}
        teamName={teamName}
      />
    </>
  );
};

export { OwnerDialogs };
