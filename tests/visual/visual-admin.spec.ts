import { expect, test, type Page, type TestInfo } from "@playwright/test";

const sections = ["Dashboard", "Utilisateurs", "Rôles", "Permissions", "Organisations"] as const;

type ConsoleIssue = {
  type: string;
  text: string;
};

async function capture(page: Page, testInfo: TestInfo, name: string) {
  await page.screenshot({
    fullPage: true,
    path: testInfo.outputPath(`${name}.png`)
  });
}

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const offenders = Array.from(document.querySelectorAll<HTMLElement>("body *"))
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName.toLowerCase(),
          className: element.className.toString(),
          text: element.textContent?.trim().slice(0, 80) ?? "",
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width)
        };
      })
      .filter((item) => item.width > 0 && (item.right > width + 2 || item.width > width + 2))
      .slice(0, 12);

    return {
      width,
      scrollWidth: document.documentElement.scrollWidth,
      offenders
    };
  });

  expect(overflow.offenders, JSON.stringify(overflow, null, 2)).toEqual([]);
  expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.width + 2);
}

async function openNavigationIfNeeded(page: Page) {
  const menu = page.getByTitle("Menu");
  if (await menu.isVisible()) {
    await menu.click();
  }
}

async function goToSection(page: Page, label: (typeof sections)[number]) {
  await openNavigationIfNeeded(page);
  await page.locator("nav").getByRole("button", { name: label }).click();
  await expect(page.getByRole("heading", { name: label, exact: true })).toBeVisible();
  await expectNoHorizontalOverflow(page);
}

test.describe("agent visual admin journey", () => {
  test("navigates every admin interface without visual regressions", async ({ page, request }, testInfo) => {
    const consoleIssues: ConsoleIssue[] = [];
    const pageErrors: string[] = [];

    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) {
        consoleIssues.push({ type: message.type(), text: message.text() });
      }
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));

    await expect
      .poll(async () => (await request.get("/health")).status(), { timeout: 15_000 })
      .toBe(200);

    await page.goto("/");
    await expect(page.getByRole("heading", { name: "base-admin-frame" })).toBeVisible();
    await expect(page.getByLabel("Email")).toBeVisible();
    await expect(page.getByLabel("Mot de passe")).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await capture(page, testInfo, "01-login");

    await page.getByRole("button", { name: "Mot de passe oublié" }).click();
    await expect(page.getByText("Lien envoyé")).toBeVisible();

    await page.getByRole("button", { name: "Connexion" }).click();
    await expect(page.getByRole("heading", { name: "Nadia K." })).toBeVisible();
    await expect(page.getByText("Session ouverte")).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await capture(page, testInfo, "02-dashboard");

    await page.getByTitle("Palette AF").click();
    await expect(page.getByText("Thème appliqué")).toBeVisible();
    await page.getByRole("button", { name: "Publier" }).click();
    await expect(page.getByText("Charte sauvegardée")).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await capture(page, testInfo, "03-dashboard-theme");

    await goToSection(page, "Utilisateurs");
    await page.getByLabel("Recherche utilisateur").fill("marc");
    await expect(page.getByText("Marc D.")).toBeVisible();
    await page.getByRole("button", { name: "Inviter" }).click();
    await expect(page.getByText("Invitation préparée")).toBeVisible();
    await page.getByRole("button", { name: "Actualiser" }).click();
    await expect(page.getByText("Liste actualisée")).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await capture(page, testInfo, "04-users");

    await goToSection(page, "Rôles");
    await page.getByRole("button", { name: "Créer" }).click();
    await expect(page.getByText("Rôle préparé")).toBeVisible();
    await page.getByTitle("Associer").first().click();
    await expect(page.getByText("Associations ouvertes")).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await capture(page, testInfo, "05-roles");

    await goToSection(page, "Permissions");
    await page.getByRole("button", { name: "route" }).click();
    await expect(page.getByText("route.dashboard")).toBeVisible();
    await page.getByRole("button", { name: "Vérifier" }).click();
    await expect(page.getByText("Matrice cohérente")).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await capture(page, testInfo, "06-permissions");

    await goToSection(page, "Organisations");
    await page.getByRole("button", { name: "Ajouter" }).click();
    await expect(page.getByText("Organisation préparée")).toBeVisible();
    await expect(page.getByText("Groupe Horizon")).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await capture(page, testInfo, "07-organizations");

    await expect(pageErrors, pageErrors.join("\n")).toEqual([]);
    await expect(consoleIssues, JSON.stringify(consoleIssues, null, 2)).toEqual([]);
  });
});
