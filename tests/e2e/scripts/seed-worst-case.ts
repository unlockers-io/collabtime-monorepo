import { randomUUID } from "node:crypto";

import { hashPassword } from "better-auth/crypto";

import { prisma } from "../helpers/database";
import { assertLocalDatabase } from "../support/assert-local";

assertLocalDatabase();

const PASSWORD = "WorstCasePassword123!";
const DAY_MS = 24 * 60 * 60 * 1000;
const CREDENTIAL = { issuer: "local:credential", providerId: "credential" } as const;

const VIEWER = {
  email: "aleksandra.wisniewska-kowalczyk@northwind-industries-holdings.example.com",
  id: "worst-case-viewer",
  name: "Aleksandra Wiśniewska-Kowalczyk",
};

const OTHERS = [
  {
    email: "bartholomew.fitzgerald@northwind-industries-holdings.example.com",
    id: "worst-case-bartholomew",
    name: "Christopher Alexander Montgomery III",
  },
  { email: "a@b.test", id: "worst-case-short", name: "J" },
  { email: "first.last+billing-notifications@example.com", id: "worst-case-nameless", name: null },
  { email: "noor@example.org", id: "worst-case-rtl", name: "نور الهدى عبد الرحمن" },
];

type MemberSeed = {
  end: number;
  group?: number;
  invite?: { email: string; expiresInDays: number };
  name: string;
  start: number;
  timezone: string;
  title?: string;
  userId?: string;
};

type TeamSeed = {
  archived?: boolean;
  groups?: Array<string>;
  isPrivate?: boolean;
  joinRequests?: Array<string>;
  members: Array<MemberSeed>;
  name: string;
  ownerId?: string;
  role?: "ADMIN" | "MEMBER";
};

const WORST_MEMBERS: Array<MemberSeed> = [
  {
    end: 17,
    group: 0,
    name: "Aleksandra Wiśniewska-Kowalczyk",
    start: 9,
    timezone: "Europe/Warsaw",
    title: "Senior Product Design Engineer, Platform Infrastructure",
    userId: VIEWER.id,
  },
  {
    end: 2,
    group: 0,
    invite: {
      email: "bartholomew.fitzgerald+collabtime@northwind-industries-holdings.example.com",
      expiresInDays: 14,
    },
    name: "Christopher Alexander Montgomery III",
    start: 18,
    timezone: "America/Argentina/Buenos_Aires",
    title: "Benachrichtigungseinstellungen",
  },
  { end: 0, group: 1, name: "Jo", start: 0, timezone: "Pacific/Honolulu" },
  { end: 10, group: 1, name: "J", start: 9, timezone: "Pacific/Auckland", title: "CEO" },
  {
    end: 18,
    group: 1,
    name: "Đặng Thị Ngọc Hân",
    start: 10,
    timezone: "Asia/Bangkok",
    title: "Paramètres de confidentialité et de sécurité",
  },
  { end: 19, group: 2, name: "王秀英", start: 9, timezone: "Asia/Shanghai", title: "工程师" },
  {
    end: 16,
    group: 2,
    name: "نور الهدى عبد الرحمن",
    start: 8,
    timezone: "Asia/Dubai",
    title: "مديرة المنتج",
    userId: "worst-case-rtl",
  },
  {
    end: 17,
    invite: { email: "a@b.test", expiresInDays: -12 },
    name: "🦊 Fox",
    start: 9,
    timezone: "Asia/Kolkata",
    title: "<script>alert(1)</script> &amp; **bold**",
  },
  { end: 23, name: "👩🏽‍💻 Priya", start: 22, timezone: "Asia/Kolkata", title: "On-call" },
  { end: 17, name: "dana", start: 9, timezone: "America/Los_Angeles" },
  {
    end: 17,
    name: "María José de la Cruz y Fernández-Villaverde Rodríguez de la Santísima Trinidad",
    start: 9,
    timezone: "Europe/Madrid",
    title: "Seán O'Brien-Ó Súilleabháin's deputy for Customer-Feedback-From-Enterprise-Onboarding",
  },
  { end: 17, name: "Riley Alves", start: 9, timezone: "America/New_York", title: "Design Lead" },
  { end: 17, name: "Riley Alves", start: 9, timezone: "America/New_York", title: "Design Lead" },
];

const ZONES = [
  "Pacific/Honolulu",
  "America/Los_Angeles",
  "America/New_York",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Berlin",
  "Africa/Cairo",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Sydney",
  "Pacific/Auckland",
];

const crowd = (count: number, groupCount: number): Array<MemberSeed> =>
  Array.from({ length: count }, (_, index) => ({
    end: (9 + (index % 7) + 8) % 24,
    group: index % (groupCount + 1) === groupCount ? undefined : index % (groupCount + 1),
    name: `${WORST_MEMBERS[index % WORST_MEMBERS.length]?.name ?? "Member"} ${index + 1}`,
    start: 9 + (index % 7),
    timezone: ZONES[index % ZONES.length] ?? "Europe/London",
    title: index % 3 === 0 ? "" : "Staff Engineer",
  }));

const TEAMS: Array<TeamSeed> = [
  {
    groups: ["Product", "Engineering"],
    members: [
      {
        end: 16,
        group: 0,
        name: "Riley Alves",
        start: 8,
        timezone: "America/Los_Angeles",
        title: "Design Lead",
      },
      {
        end: 17,
        group: 0,
        name: "Avery Nakamura",
        start: 9,
        timezone: "America/New_York",
        title: "Product Manager",
      },
      {
        end: 19,
        group: 1,
        name: "Jordan Okafor",
        start: 11,
        timezone: "Europe/Lisbon",
        title: "Staff Engineer",
      },
      {
        end: 20,
        group: 1,
        name: "Sasha Weber",
        start: 12,
        timezone: "Europe/Berlin",
        title: "Backend Engineer",
      },
      {
        end: 15,
        group: 1,
        name: "Rowan Lim",
        start: 7,
        timezone: "Asia/Singapore",
        title: "Mobile Engineer",
      },
    ],
    name: "Demo data",
  },
  {
    groups: [
      "Platform Infrastructure & Developer Experience",
      "Benachrichtigungseinstellungen-Arbeitsgruppe",
      "QA",
      "Empty group with nobody in it yet",
    ],
    joinRequests: OTHERS.map((user) => user.id),
    members: WORST_MEMBERS,
    name: "Northwind Industries Holdings - Platform Infrastructure & Developer Experience (EMEA + APAC rota)",
  },
  { members: [], name: "Empty" },
  {
    groups: ["Solo"],
    members: [{ end: 17, group: 0, name: "Jo", start: 9, timezone: "Europe/London" }],
    name: "One",
  },
  {
    groups: Array.from({ length: 50 }, (_, index) => `Squad ${index + 1}`),
    members: crowd(200, 50),
    name: "200 members, 50 groups",
  },
  {
    members: WORST_MEMBERS,
    name: "Guest view: Paramètres de confidentialité et de sécurité",
    ownerId: "worst-case-bartholomew",
    role: "MEMBER",
  },
  {
    archived: true,
    members: crowd(1, 0),
    name: "Archived - Q3 Board Deck FINAL (revised) v12 [approved by legal] workspace-for-enterprise-onboarding",
  },
  { archived: true, members: [], name: "X" },
];

const INVITED_TEAMS: Array<{ expiresInDays: number; inviter: string; name: string }> = [
  {
    expiresInDays: 14,
    inviter: "worst-case-bartholomew",
    name: "Seán O'Brien-Ó Súilleabháin's Customer-Feedback-From-Enterprise-Onboarding Working Group 2026/27",
  },
  { expiresInDays: 1, inviter: "worst-case-nameless", name: "Q" },
  { expiresInDays: 3, inviter: "worst-case-rtl", name: "فريق المنتج" },
];

const upsertUser = async (user: { email: string; id: string; name: string | null }) => {
  const password = await hashPassword(PASSWORD);

  await prisma.user.deleteMany({ where: { OR: [{ id: user.id }, { email: user.email }] } });
  await prisma.user.create({
    data: {
      accounts: { create: { ...CREDENTIAL, accountId: user.id, password } },
      email: user.email,
      emailVerified: true,
      id: user.id,
      name: user.name,
    },
  });
};

const createTeam = async (seed: TeamSeed): Promise<string> => {
  const teamId = randomUUID();
  const groupIds = (seed.groups ?? []).map(() => randomUUID());
  const members = seed.members.map((member, order) => ({ ...member, id: randomUUID(), order }));
  const ownerId = seed.ownerId ?? VIEWER.id;

  await prisma.space.create({
    data: {
      groups: {
        create: (seed.groups ?? []).map((name, order) => ({
          id: groupIds[order] ?? "",
          name,
          order,
        })),
      },
      isPrivate: seed.isPrivate ?? false,
      members: {
        create: members.map((member) => ({
          groupId: member.group === undefined ? null : (groupIds[member.group] ?? null),
          id: member.id,
          name: member.name,
          order: member.order,
          timezone: member.timezone,
          title: member.title ?? "",
          userId: member.userId ?? null,
          workingHoursEnd: member.end,
          workingHoursStart: member.start,
        })),
      },
      name: seed.name,
      ownerId,
      teamCreatedAt: new Date().toISOString(),
      teamExpiresAt: new Date(Date.now() + 365 * DAY_MS),
      teamId,
    },
  });

  await prisma.membership.createMany({
    data: [
      {
        archivedAt: seed.archived === true ? new Date() : null,
        role: seed.role ?? "ADMIN",
        teamId,
        userId: VIEWER.id,
      },
      ...(ownerId === VIEWER.id ? [] : [{ role: "ADMIN" as const, teamId, userId: ownerId }]),
    ],
  });

  await prisma.invitation.createMany({
    data: members.flatMap((member) =>
      member.invite === undefined
        ? []
        : [
            {
              email: member.invite.email,
              expiresAt: new Date(Date.now() + member.invite.expiresInDays * DAY_MS),
              invitedById: ownerId,
              memberId: member.id,
              teamId,
            },
          ],
    ),
  });

  await prisma.joinRequest.createMany({
    data: (seed.joinRequests ?? []).map((userId) => ({ teamId, userId })),
  });

  return teamId;
};

await upsertUser(VIEWER);

for (const user of OTHERS) {
  await upsertUser(user);
}

for (const seed of TEAMS) {
  const teamId = await createTeam(seed);

  console.log(`${seed.name}: /${teamId}`);
}

for (const invited of INVITED_TEAMS) {
  const memberId = randomUUID();
  const teamId = randomUUID();

  await prisma.space.create({
    data: {
      members: {
        create: {
          id: memberId,
          name: VIEWER.name,
          order: 0,
          timezone: "Europe/Warsaw",
          workingHoursEnd: 17,
          workingHoursStart: 9,
        },
      },
      name: invited.name,
      ownerId: invited.inviter,
      teamCreatedAt: new Date().toISOString(),
      teamExpiresAt: new Date(Date.now() + 365 * DAY_MS),
      teamId,
    },
  });
  await prisma.membership.create({ data: { role: "ADMIN", teamId, userId: invited.inviter } });
  await prisma.invitation.create({
    data: {
      email: VIEWER.email,
      expiresAt: new Date(Date.now() + invited.expiresInDays * DAY_MS),
      invitedById: invited.inviter,
      memberId,
      teamId,
    },
  });
}

console.log(`\nSign in as ${VIEWER.email} with ${PASSWORD}`);

await prisma.$disconnect();
