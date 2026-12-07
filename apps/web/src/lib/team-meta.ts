import { cacheLife, cacheTag } from "next/cache";

import { normalizeTeamName } from "@/lib/display-name";
import { readTeamSummary, teamNameTag } from "@/lib/team-store";
import { UUIDSchema } from "@/lib/validation";

const readCachedTeamName = async (teamId: string): Promise<string | null> => {
  "use cache";
  cacheLife("minutes");
  cacheTag(teamNameTag(teamId));

  const summary = await readTeamSummary(teamId);

  return normalizeTeamName(summary?.name);
};

/**
 * `teamId` is the whole cache key, so `readCachedTeamName` must never read anything
 * session-, cookie- or membership-dependent: that would leak across viewers.
 */
const getTeamName = async (teamId: string): Promise<string | null> =>
  UUIDSchema.safeParse(teamId).success ? readCachedTeamName(teamId) : null;

export { getTeamName };
