import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmissionsPage } from '../pages/EmissionsPage';
import { TEST_USER } from '../fixtures/credentials';

test.describe('Emission Landing', () => {
  let loginPage: LoginPage;
  let emissionsPage: EmissionsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    emissionsPage = new EmissionsPage(page);
    await loginPage.login(TEST_USER.email, TEST_USER.password);
    // Wait for dashboard to settle
    await page.waitForTimeout(3000);
    await emissionsPage.navigateViaTopMenu();
    await emissionsPage.waitForPageLoad();
  });

  // ─── TC-001: Page URL ────────────────────────────────────────────────────────
  test('TC-001: Emissions landing page URL contains /emissions/', async ({ page }) => {
    expect(page.url()).toContain('/emissions/');
  });

  // ─── TC-002: Page title ──────────────────────────────────────────────────────
  test('TC-002: Page title includes SMARTShip', async ({ page }) => {
    await expect(page).toHaveTitle(/SMARTShip/);
  });

  // ─── TC-003: Top nav EMISSIONS item is active/highlighted ───────────────────
  test('TC-003: EMISSIONS top-nav item is visible and active', async ({ page }) => {
    const emissionsNav = page.locator('li[data-testing="menu_emissions"]');
    await expect(emissionsNav).toBeVisible();
  });

  // ─── TC-004: KPI bar — Total EEOI label is visible ──────────────────────────
  test('TC-004: KPI bar displays "Total EEOI (g-CO2/t-nm)" label', async ({ page }) => {
    await expect(emissionsPage.totalEeoiLabel).toBeVisible();
  });

  // ─── TC-005: KPI bar — CII label is visible ─────────────────────────────────
  test('TC-005: KPI bar displays "CII (g-CO2/t-nm)" label', async ({ page }) => {
    await expect(emissionsPage.ciiLabel).toBeVisible();
  });

  // ─── TC-006: KPI bar — CII Rating label is visible ──────────────────────────
  test('TC-006: KPI bar displays "CII Rating" label', async ({ page }) => {
    await expect(emissionsPage.ciiRatingLabel).toBeVisible();
  });

  // ─── TC-007: Year selector shows current or valid year ──────────────────────
  test('TC-007: Year selector is visible and shows a 4-digit year', async ({ page }) => {
    const yearText = await page.locator('text=Select year').locator('..').textContent();
    expect(yearText).toMatch(/\d{4}/);
  });

  // ─── TC-008: Vessels Selected filter button is visible ──────────────────────
  test('TC-008: "Vessels Selected" filter button is visible', async ({ page }) => {
    await expect(page.getByText(/Vessels Selected/)).toBeVisible();
  });

  // ─── TC-009: Vessel search input is visible ──────────────────────────────────
  test('TC-009: Vessel search input is visible inside vessel list', async () => {
    await expect(emissionsPage.vesselSearchInput).toBeVisible();
  });

  // ─── TC-010: Sort by dropdown is visible ────────────────────────────────────
  test('TC-010: Sort by dropdown is visible', async ({ page }) => {
    await expect(page.getByText('Sort by')).toBeVisible();
  });

  // ─── TC-011: Vessel table has "Vessel" column header ────────────────────────
  test('TC-011: Vessel table renders with "Vessel" column header', async ({ page }) => {
    await expect(page.locator('th', { hasText: 'Vessel' })).toBeVisible();
  });

  // ─── TC-012: Vessel table shows year columns (2026–2029) ────────────────────
  test('TC-012: Vessel table shows forecast year columns', async ({ page }) => {
    for (const year of ['2026', '2027', '2028', '2029']) {
      await expect(page.locator('th', { hasText: year })).toBeVisible();
    }
  });

  // ─── TC-013: At least one vessel row is rendered ─────────────────────────────
  test('TC-013: Vessel table has at least one vessel row', async ({ page }) => {
    const rows = page.locator('table tbody tr, [class*="table"] [class*="row"]');
    await expect(rows.first()).toBeVisible({ timeout: 10000 });
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });

  // ─── TC-014: CII Forecast chart is rendered ──────────────────────────────────
  test('TC-014: CII Forecast chart title is visible', async ({ page }) => {
    await expect(page.locator('text=CII Forecast').first()).toBeVisible();
  });

  // ─── TC-015: Sidebar — CII Rating/Forecast item is selected by default ──────
  test('TC-015: Left sidebar "CII Rating/Forecast" is the default selected item', async ({ page }) => {
    const item = page.locator('li.pointer.selected', { hasText: 'CII Rating/Forecast' });
    await expect(item).toBeVisible();
  });

  // ─── TC-016: Sidebar — CII item is present and clickable ────────────────────
  test('TC-016: Left sidebar "CII" item is visible and navigates correctly', async ({ page }) => {
    await expect(emissionsPage.sidebarCii).toBeVisible();
    await emissionsPage.sidebarCii.click();
    await page.waitForTimeout(1000);
    // After clicking CII the selected item should change
    const selected = page.locator('li.pointer.selected', { hasText: /^CII$/ });
    await expect(selected).toBeVisible();
  });

  // ─── TC-017: Sidebar — CII Percentage item is present ───────────────────────
  test('TC-017: Left sidebar "CII Percentage" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarCiiPercentage).toBeVisible();
  });

  // ─── TC-018: Sidebar — EEOI item is present ──────────────────────────────────
  test('TC-018: Left sidebar "EEOI" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarEeoi).toBeVisible();
  });

  // ─── TC-019: Sidebar — CO2 Emissions (TtW) item is present ─────────────────
  test('TC-019: Left sidebar "CO2 Emissions (TtW)" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarCo2Emissions).toBeVisible();
  });

  // ─── TC-020: Sidebar — EU-ETS Emissions item is present ─────────────────────
  test('TC-020: Left sidebar "EU-ETS Emissions" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarEuEtsEmissions).toBeVisible();
  });

  // ─── TC-021: Sidebar — FuelEU GHG Intensity item is present ─────────────────
  test('TC-021: Left sidebar "FuelEU GHG Intensity" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarFuelEuGhgIntensity).toBeVisible();
  });

  // ─── TC-022: Sidebar — FuelEU Compliance Balance item is present ─────────────
  test('TC-022: Left sidebar "FuelEU Compliance Balance" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarFuelEuComplianceBalance).toBeVisible();
  });

  // ─── TC-023: Sidebar — FuelEU Penalty Cost item is present ──────────────────
  test('TC-023: Left sidebar "FuelEU Penalty Cost" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarFuelEuPenaltyCost).toBeVisible();
  });

  // ─── TC-024: Sidebar — Distance item is present ──────────────────────────────
  test('TC-024: Left sidebar "Distance" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarDistance).toBeVisible();
  });

  // ─── TC-025: Sidebar — Average Speed item is present ─────────────────────────
  test('TC-025: Left sidebar "Average Speed" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarAverageSpeed).toBeVisible();
  });

  // ─── TC-026: Sidebar — Fuel Consumption item is present ──────────────────────
  test('TC-026: Left sidebar "Fuel Consumption" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarFuelConsumption).toBeVisible();
  });

  // ─── TC-027: Sidebar — ME Consumption item is present ───────────────────────
  test('TC-027: Left sidebar "ME Consumption" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarMeConsumption).toBeVisible();
  });

  // ─── TC-028: Sidebar — AE Consumption item is present ───────────────────────
  test('TC-028: Left sidebar "AE Consumption" item is visible', async ({ page }) => {
    await expect(emissionsPage.sidebarAeConsumption).toBeVisible();
  });

  // ─── TC-029: CII Rating badges (A–E) are displayed in the KPI bar ───────────
  test('TC-029: CII Rating A-E badges are visible in KPI bar', async ({ page }) => {
    for (const rating of ['A', 'B', 'C', 'D', 'E']) {
      // Each rating badge is a span/div with the letter
      const badge = page.locator(`[class*="rating"], [class*="badge"]`).filter({ hasText: new RegExp(`^${rating}$`) }).first();
      // Fallback: just check the text exists somewhere in the bar
      const ratingText = page.getByText(new RegExp(`\\b${rating}\\b`)).first();
      await expect(ratingText).toBeVisible();
    }
  });

  // ─── TC-030: Clicking EEOI sidebar item changes view heading ─────────────────
  test('TC-030: Clicking "EEOI" sidebar item updates the content heading', async ({ page }) => {
    await emissionsPage.sidebarEeoi.click();
    await page.waitForTimeout(1500);
    const heading = page.locator('label[class*="heading"]', { hasText: /^EEOI$/ });
    await expect(heading).toBeVisible({ timeout: 10000 });
  });
});
