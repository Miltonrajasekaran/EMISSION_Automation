import { Page, Locator, expect } from '@playwright/test';

export class EmissionListViewPage {
  // Top nav
  readonly emissionsNavItem: Locator;

  // View toggle buttons
  readonly listViewButton: Locator;
  readonly chartViewButton: Locator;

  // KPI header bar
  readonly yearSelectorWrapper: Locator;
  readonly yearDropdown: Locator;
  readonly totalEeoiLabel: Locator;
  readonly totalEeoiValue: Locator;
  readonly totalCiiLabel: Locator;
  readonly totalCiiValue: Locator;
  readonly ciiRatingLabel: Locator;
  readonly ciiRatingBadgeA: Locator;
  readonly ciiRatingBadgeB: Locator;
  readonly ciiRatingBadgeC: Locator;
  readonly ciiRatingBadgeD: Locator;
  readonly ciiRatingBadgeE: Locator;

  // Search & filter row
  readonly vesselSearchInput: Locator;
  readonly vesselFilterButton: Locator;

  // Table column filters
  readonly allTypesFilter: Locator;
  readonly allDwtFilter: Locator;
  readonly allCiiFilter: Locator;

  // Jump To label & tabs
  readonly jumpToLabel: Locator;
  readonly tabPrimary: Locator;
  readonly tabDistanceCons: Locator;
  readonly tabDuration: Locator;
  readonly tabDurationCons: Locator;
  readonly tabCargo: Locator;
  readonly tabMachineCons: Locator;
  readonly tabFuelTypeCons: Locator;
  readonly tabHfoLfoCons: Locator;
  readonly tabFuelEu: Locator;
  readonly tabEuEts: Locator;
  readonly tabGhg: Locator;

  // Table
  readonly vesselColumnHeader: Locator;
  readonly imoColumnHeader: Locator;
  readonly latestDataColumnHeader: Locator;

  // Fleet Average row
  readonly fleetAverageRow: Locator;

  constructor(private page: Page) {
    // Top nav
    this.emissionsNavItem = page.locator('li[data-testing="menu_emissions"]');

    // View toggle buttons — anchored relative to the "Vessels Selected" button
    // DOM: grandparent of the button contains the sibling ul with two li toggle icons
    this.listViewButton = page.getByRole('button', { name: /Vessels Selected/ }).locator('../..').locator('li').first();
    this.chartViewButton = page.getByRole('button', { name: /Vessels Selected/ }).locator('../..').locator('li').nth(1);

    // KPI header bar
    this.yearSelectorWrapper = page.locator('text=Select year').locator('..');
    this.yearDropdown = page.locator('text=Select year').locator('..').locator('[class*="ng-select"], [class*="select"], combobox').first();
    this.totalEeoiLabel = page.getByText('Total EEOI (g-CO2/t-nm)');
    this.totalEeoiValue = page.locator('text=Total EEOI (g-CO2/t-nm)').locator('..').locator('[class*="value"], strong, b, div').last();
    this.totalCiiLabel = page.getByText('Total CII (g-CO2/t-nm)');
    this.totalCiiValue = page.locator('text=Total CII (g-CO2/t-nm)').locator('..').locator('[class*="value"], strong, b, div').last();
    this.ciiRatingLabel = page.getByText('CII Rating', { exact: true });
    this.ciiRatingBadgeA = page.locator('[class*="rating"] >> text=A').first();
    this.ciiRatingBadgeB = page.locator('[class*="rating"] >> text=B').first();
    this.ciiRatingBadgeC = page.locator('[class*="rating"] >> text=C').first();
    this.ciiRatingBadgeD = page.locator('[class*="rating"] >> text=D').first();
    this.ciiRatingBadgeE = page.locator('[class*="rating"] >> text=E').first();

    // Search & filter
    this.vesselSearchInput = page.locator('input[placeholder="Search vessel"], input[placeholder="Search vessel or IMO"]').first();
    this.vesselFilterButton = page.getByText('Vessels Selected');

    // Table column filters
    this.allTypesFilter = page.locator('th', { hasText: 'All Types' }).first();
    this.allDwtFilter = page.locator('th', { hasText: 'All DWT' }).first();
    this.allCiiFilter = page.locator('th', { hasText: 'All CII' }).first();

    // Jump To
    this.jumpToLabel = page.getByText('Jump to:');
    this.tabPrimary = page.getByText('Primary').first();
    this.tabDistanceCons = page.getByText('Distance / Cons').first();
    this.tabDuration = page.getByText('Duration').first();
    this.tabDurationCons = page.getByText('Duration Cons').first();
    this.tabCargo = page.getByText('Cargo').first();
    this.tabMachineCons = page.getByText('Machine Cons').first();
    this.tabFuelTypeCons = page.getByText('Fuel Type Cons').first();
    this.tabHfoLfoCons = page.getByText('HFO / LFO Cons').first();
    this.tabFuelEu = page.getByText('FuelEU').first();
    this.tabEuEts = page.getByText('EU- ETS').first();
    this.tabGhg = page.getByText('GHG').first();

    // Table
    this.vesselColumnHeader = page.locator('th', { hasText: 'Vessel' }).first();
    this.imoColumnHeader = page.locator('th', { hasText: 'IMO No.' }).first();
    this.latestDataColumnHeader = page.locator('th', { hasText: 'Latest Data' }).first();

    // Fleet Average
    this.fleetAverageRow = page.getByText('Fleet Average');
  }

  async navigateToEmissions() {
    await expect(this.emissionsNavItem).toBeVisible({ timeout: 15000 });
    await this.emissionsNavItem.click();
    await this.page.waitForURL('**/emissions/**', { timeout: 15000 });
    await this.page.waitForTimeout(2000);
  }

  async clickListViewButton() {
    await expect(this.listViewButton).toBeVisible({ timeout: 10000 });
    await this.listViewButton.click();
    await this.page.waitForURL('**/emissions/fleetview/list-view**', { timeout: 15000 });
    await this.page.waitForTimeout(2000);
  }

  async switchToListView() {
    // Click the list-view toggle (three lines icon = first button in the view toggle group)
    const viewButtons = this.page.locator('ul').filter({ has: this.page.locator('li[class*="list"], li[class*="view"]') }).locator('li').first();
    try {
      await viewButtons.click({ timeout: 5000 });
      await this.page.waitForURL('**/list-view**', { timeout: 10000 });
    } catch {
      // Direct navigation fallback
      await this.page.goto('/emissions/fleetview/list-view');
      await this.page.waitForURL('**/list-view**', { timeout: 10000 });
    }
    await this.page.waitForTimeout(2000);
  }

  async waitForPageLoad() {
    await expect(this.totalEeoiLabel).toBeVisible({ timeout: 20000 });
    await expect(this.vesselColumnHeader).toBeVisible({ timeout: 20000 });
  }

  async clickJumpToTab(tab: Locator) {
    await expect(tab).toBeVisible({ timeout: 10000 });
    await tab.click();
    await this.page.waitForTimeout(800);
  }

  async getHighlightedSectionHeader(): Promise<string> {
    // The highlighted group column header appears in the right panel of the table
    const highlighted = await this.page.locator('th[class*="highlight"], [class*="group"][class*="active"], [class*="section-header"]').first().textContent().catch(() => '');
    return highlighted?.trim() ?? '';
  }

  async isColumnGroupVisible(groupName: string): Promise<boolean> {
    return this.page.locator('th', { hasText: groupName }).first().isVisible().catch(() => false);
  }
}
