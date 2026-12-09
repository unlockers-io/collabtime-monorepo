import { defineConfig } from "oxlint";
import awesomeness from "oxlint-config-awesomeness";
import outtrue from "oxlint-config-awesomeness/outtrue";
import shadcn from "oxlint-config-awesomeness/shadcn";
import systomic from "oxlint-config-awesomeness/systomic";

export default defineConfig({
  extends: [awesomeness, shadcn, outtrue, systomic],
  // Generated runtime is byte-verified and tested in the control plane.
  ignorePatterns: [".github/ci/*.mjs"],
  overrides: [
    {
      // Next route entrypoints and client hooks require their framework context; mock that boundary, not the behavior under test.
      files: [
        "apps/web/src/app/[[]teamId]/page.test.tsx",
        "apps/web/src/app/home-client/lists.test.tsx",
        "apps/web/src/components/accept-workspace-invitation.test.tsx",
        "apps/web/src/components/member-invite-section.test.tsx",
        "apps/web/src/app/(auth)/auth-gate.test.tsx",
        "apps/web/src/app/(auth)/login/form.test.tsx",
        "apps/web/src/app/[[]teamId]/private-space-gate.test.tsx",
        "apps/web/src/components/add-group-dialog.test.tsx",
        "apps/web/src/components/edit-member-dialog.test.tsx",
        "apps/web/src/components/import-members-dialog.test.tsx",
      ],
      rules: { "anti-slop/no-module-mocking": "off" },
    },
    {
      files: [
        "apps/web/src/components/group-card.tsx",
        "apps/web/src/app/[[]teamId]/nav/team-title.tsx",
      ],
      rules: {
        "jsx-a11y/no-autofocus": "off",
      },
    },
    {
      files: [
        "packages/ui/src/components/badge.tsx",
        "packages/ui/src/components/button.tsx",
        "packages/ui/src/components/combobox.tsx",
        "packages/ui/src/components/input-group.tsx",
      ],
      rules: {
        "perfectionist/sort-jsx-props": "off",
        "perfectionist/sort-objects": "off",
      },
    },
    {
      // shadcn.lock.json pins these to the source the other repos install, byte for byte.
      files: [
        "packages/ui/src/components/combobox.tsx",
        "packages/ui/src/components/input-group.tsx",
      ],
      rules: {
        "jsx-a11y/click-events-have-key-events": "off",
        "jsx-a11y/prefer-tag-over-role": "off",
        "no-use-before-define": "off",
        "typescript/consistent-type-imports": "off",
      },
    },
    {
      files: ["packages/ui/src/components/label.tsx"],
      rules: {
        "jsx-a11y/label-has-associated-control": "off",
      },
    },
    {
      files: ["packages/ui/src/components/spinner.tsx"],
      rules: {
        "jsx-a11y/prefer-tag-over-role": "off",
      },
    },
    {
      files: [
        "apps/web/src/components/add-member-dialog.tsx",
        "apps/web/src/components/edit-member-dialog.tsx",
      ],
      rules: {
        "max-lines": "off",
      },
    },
    {
      files: ["apps/web/src/app/layout.tsx"],
      rules: {
        "react/no-danger": "off",
      },
    },
    {
      // These server exports delegate authorization to their tested action cores.
      files: ["apps/web/src/lib/actions/join-requests.ts"],
      rules: {
        "react-doctor/server-auth-actions": "off",
      },
    },
    {
      files: ["tests/e2e/scripts/**/*.ts", "tests/e2e/teardown/**/*.ts"],
      rules: {
        "no-console": "off",
      },
    },
  ],
  rules: {
    "react/no-unknown-property": ["error", { ignore: ["skullet-block"] }],
    "shadcn/no-restyle": [
      "error",
      {
        allow: ["layout"],
        contracts: [
          { allow: ["layout", "spacing"], pattern: "^Card$" },
          { allow: ["layout", "gap-*"], pattern: "^(DialogTitle|DropdownMenuItem|ScrollArea)$" },
          {
            allow: ["layout", "typography"],
            deny: ["font-*"],
            pattern: "^CardTitle$",
          },
          {
            allow: ["layout", "spacing"],
            pattern: "^CardContent$",
          },
        ],
      },
    ],
  },
  settings: {
    "design-system": { primitives: "@repo/ui/components" },
    "react-doctor": { rootDirectory: "apps/web" },
    shadcn: { ui: "@repo/ui/components" },
    systomic: { packages: ["@repo/*"] },
  },
});
