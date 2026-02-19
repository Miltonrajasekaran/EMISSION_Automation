import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { EmissionListViewPage } from '../pages/EmissionListViewPage';
import { TEST_USER, JUMP_TO_TABS } from '../fixtures/credentials';

test.describe('Emission List View', () => {
  let loginPage: LoginPage;
  let listViewPage: EmissionListViewPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    listViewPage = new EmissionListViewPage(page);

    // Login
    await loginPage.login(TEST_USER.email, TEST_USER.password);
    await page.waitForTimeout(3000);

    // Navigate to Emissions page first, then click the list-view toggle
    await listViewPage.navigateToEmissions();
    await listViewPage.clickListViewButton();
    await listViewPage.waitForPageLoad();
  });

  // ─── TC-001: List View URL ───────────────────────────────────────────────────
  test('TC-001: Clicking list-view button navigates to /emissions/fleetview/list-view', async ({ page }) => {
    expect(page.url()).toContain('/emissions/fleetview/list-view');
  });

  // ─── TC-002: Page title ──────────────────────────────────────────────────────
  test('TC-002: Page title includes "SMARTShip - Emissions"', async ({ page }) => {
    await expect(page).toHaveTitle(/SMARTShip.*Emissions/i);
  });

  // ─── TC-003: List view toggle button is active/highlighted ───────────────────
  test('TC-003: List view toggle button is visible and active', async ({ page }) => {
    // The list-view button (hamburger) should be highlighted/active
    const listToggle = page.locator('li[class*="active"], li[class*="selected"]').first();
    await expect(listToggle).toBeVisible({ timeout: 10000 });
  });

  // ─── TC-004: Year selector is visible ───────────────────────────────────────
  test('TC-004: "Select year" dropdown is visible in the header', async ({ page }) => {
    await expect(listViewPage.yearSelectorWrapper).toBeVisible();
  });

  // ─── TC-005: Year selector shows a 4-digit year ──────────────────────────────
  test('TC-005: Year selector displays a valid 4-digit year value', async ({ page }) => {
    const yearText = await listViewPage.yearSelectorWrapper.textContent();
    expect(yearText).toMatch(/\d{4}/);
  });

  // ─── TC-006: Year selector is interactable (opens on click) ─────────────────
  test('TC-006: Year selector opens a dropdown when clicked', async ({ page }) => {
    const yearDropdown = page.locator('text=Select year').locator('..').locator('[class*="ng-select"], [class*="select-container"]').first();
    await yearDropdown.click();
    await page.waitForTimeout(500);
    // Dropdown panel or options should appear
    const panel = page.locator('[class*="ng-dropdown-panel"], [class*="select-dropdown"], [class*="options"]').first();
    await expect(panel).toBeVisible({ timeout: 5000 });
    await page.keyboard.press('Escape');
  });

  // ─── TC-007: Total EEOI label is visible ─────────────────────────────────────
  test('TC-007: "Total EEOI (g-CO2/t-nm)" label is visible in the header', async ({ page }) => {
    await expect(listViewPage.totalEeoiLabel).toBeVisible();
  });

  // ─── TC-008: Total EEOI value is a non-empty number ──────────────────────────
  test('TC-008: Total EEOI value is displayed and is a valid number', async ({ page }) => {
    const eeioSection = page.locator('text=Total EEOI (g-CO2/t-nm)').locator('..');
    const value = await eeioSection.locator('div, span, strong').filter({ hasNotText: 'Total EEOI' }).first().textContent();
    expect(value?.trim()).toMatch(/[\d.]+/);
  });

  // ─── TC-009: Total CII label is visible ──────────────────────────────────────
  test('TC-009: "Total CII (g-CO2/t-nm)" label is visible in the header', async ({ page }) => {
    await expect(listViewPage.totalCiiLabel).toBeVisible();
  });

  // ─── TC-010: Total CII value is a non-empty number ───────────────────────────
  test('TC-010: Total CII value is displayed and is a valid number', async ({ page }) => {
    const ciiSection = page.locator('text=Total CII (g-CO2/t-nm)').locator('..');
    const value = await ciiSection.locator('div, span, strong').filter({ hasNotText: 'Total CII' }).first().textContent();
    expect(value?.trim()).toMatch(/[\d.]+/);
  });

  // ─── TC-011: CII Rating label is visible ─────────────────────────────────────
  test('TC-011: "CII Rating" label is visible in the header', async ({ page }) => {
    await expect(listViewPage.ciiRatingLabel).toBeVisible();
  });

  // ─── TC-012: CII Rating A badge is visible with count ────────────────────────
  test('TC-012: CII Rating "A" badge with vessel count is visible', async ({ page }) => {
    const ratingSection = page.locator('text=CII Rating').locator('..');
    await expect(ratingSection.getByText('A').first()).toBeVisible();
  });

  // ─── TC-013: CII Rating B badge is visible ───────────────────────────────────
  test('TC-013: CII Rating "B" badge with vessel count is visible', async ({ page }) => {
    const ratingSection = page.locator('text=CII Rating').locator('..');
    await expect(ratingSection.getByText('B').first()).toBeVisible();
  });

  // ─── TC-014: CII Rating C badge is visible ───────────────────────────────────
  test('TC-014: CII Rating "C" badge with vessel count is visible', async ({ page }) => {
    const ratingSection = page.locator('text=CII Rating').locator('..');
    await expect(ratingSection.getByText('C').first()).toBeVisible();
  });

  // ─── TC-015: CII Rating D badge is visible ───────────────────────────────────
  test('TC-015: CII Rating "D" badge with vessel count is visible', async ({ page }) => {
    const ratingSection = page.locator('text=CII Rating').locator('..');
    await expect(ratingSection.getByText('D').first()).toBeVisible();
  });

  // ─── TC-016: CII Rating E badge is visible ───────────────────────────────────
  test('TC-016: CII Rating "E" badge with vessel count is visible', async ({ page }) => {
    const ratingSection = page.locator('text=CII Rating').locator('..');
    await expect(ratingSection.getByText('E').first()).toBeVisible();
  });

  // ─── TC-017: "Jump to:" label is visible ─────────────────────────────────────
  test('TC-017: "Jump to:" label is visible above the table', async ({ page }) => {
    await expect(listViewPage.jumpToLabel).toBeVisible();
  });

  // ─── TC-018: All 11 Jump To tabs are visible ─────────────────────────────────
  test('TC-018: All Jump To tabs are visible (Primary → GHG)', async ({ page }) => {
    for (const tabName of JUMP_TO_TABS) {
      await expect(page.getByText(tabName).first()).toBeVisible({ timeout: 10000 });
    }
  });

  // ─── TC-019: "Primary" tab is clickable and highlights its section ───────────
  test('TC-019: "Primary" tab is clickable and scrolls to its section', async ({ page }) => {
    await listViewPage.tabPrimary.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: 'Primary' }).first()).toBeVisible();
  });

  // ─── TC-020: "Distance / Cons" tab is clickable and highlights section ───────
  test('TC-020: "Distance / Cons" tab is clickable and reveals its columns', async ({ page }) => {
    await listViewPage.tabDistanceCons.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: 'Distance / Cons' }).first()).toBeVisible();
  });

  // ─── TC-021: "Duration" tab is clickable and highlights section ──────────────
  test('TC-021: "Duration" tab is clickable and reveals "Underway Time" column', async ({ page }) => {
    await listViewPage.tabDuration.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: /Underway Time/ }).first()).toBeVisible();
  });

  // ─── TC-022: "Duration Cons" tab is clickable ────────────────────────────────
  test('TC-022: "Duration Cons" tab is clickable and reveals its section', async ({ page }) => {
    await listViewPage.tabDurationCons.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: 'Duration Cons' }).first()).toBeVisible();
  });

  // ─── TC-023: "Cargo" tab is clickable ────────────────────────────────────────
  test('TC-023: "Cargo" tab is clickable and reveals its section', async ({ page }) => {
    await listViewPage.tabCargo.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: /Cargo/ }).first()).toBeVisible();
  });

  // ─── TC-024: "Machine Cons" tab is clickable ─────────────────────────────────
  test('TC-024: "Machine Cons" tab is clickable and reveals its section', async ({ page }) => {
    await listViewPage.tabMachineCons.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: 'Machine Cons' }).first()).toBeVisible();
  });

  // ─── TC-025: "Fuel Type Cons" tab is clickable ───────────────────────────────
  test('TC-025: "Fuel Type Cons" tab is clickable and reveals its section', async ({ page }) => {
    await listViewPage.tabFuelTypeCons.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: 'Fuel Type Cons' }).first()).toBeVisible();
  });

  // ─── TC-026: "HFO / LFO Cons" tab is clickable ───────────────────────────────
  test('TC-026: "HFO / LFO Cons" tab is clickable and reveals its section', async ({ page }) => {
    await listViewPage.tabHfoLfoCons.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: 'HFO / LFO Cons' }).first()).toBeVisible();
  });

  // ─── TC-027: "FuelEU" tab is clickable ───────────────────────────────────────
  test('TC-027: "FuelEU" tab is clickable and reveals its section', async ({ page }) => {
    await listViewPage.tabFuelEu.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: 'FuelEU' }).first()).toBeVisible();
  });

  // ─── TC-028: "EU- ETS" tab is clickable ──────────────────────────────────────
  test('TC-028: "EU- ETS" tab is clickable and reveals its section', async ({ page }) => {
    await listViewPage.tabEuEts.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: /EU.*ETS/ }).first()).toBeVisible();
  });

  // ─── TC-029: "GHG" tab is clickable and shows CH4 / N2O columns ──────────────
  test('TC-029: "GHG" tab is clickable and reveals CH4 and N2O columns', async ({ page }) => {
    await listViewPage.tabGhg.click();
    await page.waitForTimeout(800);
    await expect(page.locator('th', { hasText: 'GHG' }).first()).toBeVisible();
    await expect(page.locator('th').filter({ hasText: /CH.?4/i }).first()).toBeVisible();
    await expect(page.locator('th').filter({ hasText: /N.?2O/i }).first()).toBeVisible();
  });

  // ─── TC-030: Vessel search input is visible and accepts text ─────────────────
  test('TC-030: Vessel search input is visible and accepts text input', async ({ page }) => {
    await expect(listViewPage.vesselSearchInput).toBeVisible();
    await listViewPage.vesselSearchInput.fill('CMA');
    await page.waitForTimeout(800);
    const value = await listViewPage.vesselSearchInput.inputValue();
    expect(value).toBe('CMA');
    await listViewPage.vesselSearchInput.clear();
  });

  // ─── TC-031: "All Types" column filter is visible and opens on click ─────────
  test('TC-031: "All Types" column filter is visible and opens a filter panel', async ({ page }) => {
    await expect(listViewPage.allTypesFilter).toBeVisible();
    await listViewPage.allTypesFilter.click();
    await page.waitForTimeout(500);
    // A dropdown/filter panel should appear
    const panel = page.locator('[class*="dropdown"], [class*="filter-panel"], [class*="popup"], [class*="menu"]').first();
    await expect(panel).toBeVisible({ timeout: 5000 });
    await page.keyboard.press('Escape');
  });

  // ─── TC-032: "All DWT" column filter is visible ──────────────────────────────
  test('TC-032: "All DWT" column filter header is visible', async ({ page }) => {
    await expect(listViewPage.allDwtFilter).toBeVisible();
  });

  // ─── TC-033: "All CII" column filter is visible and opens on click ───────────
  test('TC-033: "All CII" column filter is visible and opens a filter panel', async ({ page }) => {
    await expect(listViewPage.allCiiFilter).toBeVisible();
    await listViewPage.allCiiFilter.click();
    await page.waitForTimeout(500);
    const panel = page.locator('[class*="dropdown"], [class*="filter-panel"], [class*="popup"], [class*="menu"]').first();
    await expect(panel).toBeVisible({ timeout: 5000 });
    await page.keyboard.press('Escape');
  });

  // ─── TC-034: Table has sortable columns (sort icons visible) ─────────────────
  test('TC-034: Table columns have sort icons (DWT column is sortable)', async ({ page }) => {
    const dwtHeader = page.locator('th', { hasText: 'All DWT' }).first();
    await expect(dwtHeader).toBeVisible();
    // Sort icon (svg / arrow element) should be present in the DWT header
    const sortIcon = dwtHeader.locator('svg, [class*="sort"], [class*="arrow"], [class*="icon"]').first();
    await expect(sortIcon).toBeVisible();
  });

  // ─── TC-035: Vessel column header is visible ──────────────────────────────────
  test('TC-035: "Vessel" column header is visible in the table', async ({ page }) => {
    await expect(listViewPage.vesselColumnHeader).toBeVisible();
  });

  // ─── TC-036: IMO No. column header is visible ─────────────────────────────────
  test('TC-036: "IMO No." column header is visible in the table', async ({ page }) => {
    await expect(listViewPage.imoColumnHeader).toBeVisible();
  });

  // ─── TC-037: Latest Data (UTC) column header is visible ──────────────────────
  test('TC-037: "Latest Data (UTC)" column header is visible in the table', async ({ page }) => {
    await expect(listViewPage.latestDataColumnHeader).toBeVisible();
  });

  // ─── TC-038: At least one vessel row is rendered in the table ─────────────────
  test('TC-038: Vessel data table has at least one vessel row', async ({ page }) => {
    const rows = page.locator('table tbody tr');
    await expect(rows.first()).toBeVisible({ timeout: 10000 });
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });

  // ─── TC-039: Fleet Average row is visible at the bottom of the table ──────────
  test('TC-039: "Fleet Average" row is visible at the bottom of the table', async ({ page }) => {
    await expect(listViewPage.fleetAverageRow).toBeVisible();
  });

  // ─── TC-040: Vessels Selected filter button is visible ────────────────────────
  test('TC-040: "Vessels Selected" filter button is visible', async ({ page }) => {
    await expect(listViewPage.vesselFilterButton).toBeVisible();
  });
});
