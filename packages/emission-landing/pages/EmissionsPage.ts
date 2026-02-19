import { Page, Locator, expect } from '@playwright/test';

export class EmissionsPage {
  // Top nav
  readonly emissionsNavItem: Locator;

  // Header KPI bar
  readonly yearSelector: Locator;
  readonly totalEeoiLabel: Locator;
  readonly totalEeoiValue: Locator;
  readonly ciiLabel: Locator;
  readonly ciiValue: Locator;
  readonly ciiRatingLabel: Locator;

  // Left sidebar navigation
  readonly sidebarCiiRatingForecast: Locator;
  readonly sidebarCii: Locator;
  readonly sidebarCiiPercentage: Locator;
  readonly sidebarEeoi: Locator;
  readonly sidebarCo2Emissions: Locator;
  readonly sidebarEuEtsEmissions: Locator;
  readonly sidebarFuelEuGhgIntensity: Locator;
  readonly sidebarFuelEuComplianceBalance: Locator;
  readonly sidebarFuelEuPenaltyCost: Locator;
  readonly sidebarDistance: Locator;
  readonly sidebarAverageSpeed: Locator;
  readonly sidebarFuelConsumption: Locator;
  readonly sidebarMeConsumption: Locator;
  readonly sidebarAeConsumption: Locator;

  // Vessel filter
  readonly vesselFilterButton: Locator;
  readonly vesselSearchInput: Locator;
  readonly sortByDropdown: Locator;

  // Table
  readonly vesselTableHeader: Locator;
  readonly vesselColumn: Locator;

  // Chart
  readonly ciiForecastChart: Locator;

  constructor(private page: Page) {
    // Top nav
    this.emissionsNavItem = page.locator('li[data-testing="menu_emissions"]');

    // KPI bar
    this.yearSelector = page.locator('text=Select year').locator('..');
    this.totalEeoiLabel = page.getByText('Total EEOI (g-CO2/t-nm)');
    this.totalEeoiValue = page.locator('label.label-center').filter({ hasText: 'Total EEOI' }).locator('..').locator('[class*="value"], strong, b').first();
    this.ciiLabel = page.getByText('CII (g-CO2/t-nm)');
    this.ciiValue = page.locator('label.label-center').filter({ hasText: 'CII (g-CO2/t-nm)' }).locator('..').locator('[class*="value"], strong, b').first();
    this.ciiRatingLabel = page.getByText('CII Rating', { exact: true });

    // Left sidebar
    this.sidebarCiiRatingForecast = page.locator('li.pointer', { hasText: 'CII Rating/Forecast' });
    this.sidebarCii = page.locator('li.pointer', { hasText: /^CII$/ });
    this.sidebarCiiPercentage = page.locator('li.pointer', { hasText: 'CII Percentage' });
    this.sidebarEeoi = page.locator('li.pointer', { hasText: /^EEOI$/ });
    this.sidebarCo2Emissions = page.locator('li.pointer', { hasText: 'CO2 Emissions (TtW)' });
    this.sidebarEuEtsEmissions = page.locator('li.pointer', { hasText: 'EU-ETS Emissions' });
    this.sidebarFuelEuGhgIntensity = page.locator('li.pointer', { hasText: 'FuelEU GHG Intensity' });
    this.sidebarFuelEuComplianceBalance = page.locator('li.pointer', { hasText: 'FuelEU Compliance Balance' });
    this.sidebarFuelEuPenaltyCost = page.locator('li.pointer', { hasText: 'FuelEU Penalty Cost' });
    this.sidebarDistance = page.locator('li.pointer', { hasText: /^Distance$/ });
    this.sidebarAverageSpeed = page.locator('li.pointer', { hasText: 'Average Speed' });
    this.sidebarFuelConsumption = page.locator('li.pointer', { hasText: /^Fuel Consumption$/ });
    this.sidebarMeConsumption = page.locator('li.pointer', { hasText: 'ME Consumption' });
    this.sidebarAeConsumption = page.locator('li.pointer', { hasText: 'AE Consumption' });

    // Vessel filter
    this.vesselFilterButton = page.getByText('Vessels Selected');
    this.vesselSearchInput = page.locator('div').filter({ hasText: 'Search vessels' }).locator('input').first();
    this.sortByDropdown = page.getByText('Sort by').locator('..').locator('select, [class*="dropdown"], [class*="select"]').first();

    // Table
    this.vesselTableHeader = page.locator('th', { hasText: 'Vessel' });
    this.vesselColumn = page.locator('th', { hasText: 'Vessel' });

    // Chart
    this.ciiForecastChart = page.locator('text=CII Forecast').first();
  }

  async navigateViaTopMenu() {
    await expect(this.emissionsNavItem).toBeVisible({ timeout: 15000 });
    await this.emissionsNavItem.click();
    await this.page.waitForURL('**/emissions/**', { timeout: 15000 });
  }

  async waitForPageLoad() {
    await expect(this.totalEeoiLabel).toBeVisible({ timeout: 20000 });
  }

  async isOnEmissionsPage() {
    return this.page.url().includes('/emissions/');
  }

  async clickSidebarItem(item: Locator) {
    await expect(item).toBeVisible({ timeout: 10000 });
    await item.click();
    await this.page.waitForTimeout(1000);
  }

  async getYearValue(): Promise<string> {
    const text = await this.yearSelector.textContent();
    return text?.match(/\d{4}/)?.[0] ?? '';
  }
}
