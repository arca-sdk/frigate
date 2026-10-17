/**
 * Signed-in apps settings page tests -- MEDIUM tier.
 *
 * Lists the apps signed in to the account and signs one out, against a mocked
 * /api/auth/sessions that changes the way the backend does.
 */

import { test, expect } from "../../fixtures/frigate-test";
import type { Page } from "@playwright/test";
import type { AppSession } from "@frigate/contracts";
import { viewerProfile } from "../../fixtures/mock-data/profile";

const NOW = Date.now() / 1000;

function signedInApps(): AppSession[] {
  return [
    {
      id: "a1",
      name: "Pixel 9",
      created_at: NOW - 30 * 86400,
      last_used_at: NOW - 3600,
      current: false,
    },
    {
      id: "b2",
      name: "Kitchen iPad",
      created_at: NOW - 2 * 86400,
      last_used_at: NOW - 60,
      current: false,
    },
  ];
}

/** The rows of the signed-in apps list. */
function appRows(page: Page) {
  return page
    .getByRole("list", { name: "Apps signed in to your account" })
    .getByRole("listitem");
}

/** A stateful stand-in for the backend's app session routes. */
async function installSessions(page: Page, initial: AppSession[]) {
  // the settings page loads raw config paths, which no default mock answers
  await page.route("**/api/config/raw_paths", (route) =>
    route.fulfill({ json: { cameras: {} } }),
  );
  let sessions = initial;
  const requests: string[] = [];
  await page.route("**/api/auth/sessions**", async (route) => {
    const request = route.request();
    const path = new URL(request.url()).pathname.replace(/^.*\/api\//, "");
    requests.push(`${request.method()} ${path}`);
    if (request.method() === "DELETE") {
      sessions = sessions.filter((session) => !path.endsWith(session.id));
      await route.fulfill({ json: { success: true, message: "Signed out" } });
      return;
    }
    await route.fulfill({ json: sessions });
  });
  return { requests };
}

test.describe("Signed-in apps settings @medium", () => {
  test("lists the apps signed in to the account", async ({ frigateApp }) => {
    await installSessions(frigateApp.page, signedInApps());
    await frigateApp.goto("/settings?page=signedInApps");
    const page = frigateApp.page;

    const items = appRows(page);
    await expect(items).toHaveCount(2);
    await expect(items.nth(0)).toContainText("Pixel 9");
    await expect(items.nth(0)).toContainText("Signed in");
    await expect(items.nth(0)).toContainText("Last active");
    await expect(items.nth(1)).toContainText("Kitchen iPad");
  });

  test("asks before signing an app out @mobile", async ({ frigateApp }) => {
    const backend = await installSessions(frigateApp.page, signedInApps());
    await frigateApp.goto("/settings?page=signedInApps");
    const page = frigateApp.page;

    await page.getByRole("button", { name: "Sign out Pixel 9" }).click();
    const dialog = page.getByRole("alertdialog");
    await expect(dialog).toContainText("Sign out Pixel 9?");
    await dialog.getByRole("button", { name: "Sign out" }).click();

    await expect(appRows(page)).toHaveCount(1);
    await expect(appRows(page)).toContainText("Kitchen iPad");
    expect(backend.requests).toContain("DELETE auth/sessions/a1");
  });

  test("says so when no apps are signed in", async ({ frigateApp }) => {
    await installSessions(frigateApp.page, []);
    await frigateApp.goto("/settings?page=signedInApps");

    await expect(
      frigateApp.page.getByText("No apps are signed in to your account."),
    ).toBeVisible();
  });

  test("lets viewers manage their own apps", async ({ frigateApp }) => {
    await frigateApp.installDefaults({ profile: viewerProfile() });
    await installSessions(frigateApp.page, signedInApps());
    await frigateApp.goto("/settings?page=signedInApps");

    await expect(
      frigateApp.page.getByRole("button", { name: "Sign out Pixel 9" }),
    ).toBeVisible();
  });
});
