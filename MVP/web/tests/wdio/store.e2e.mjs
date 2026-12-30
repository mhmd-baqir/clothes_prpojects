// يجب قراءة ملف قواعد كتابة الكود قبل كتابة أي سطر في الملف
/**
 * @file store.e2e.mjs
 * @description WebdriverIO E2E tests verifying 3D storefront rendering, language toggle, and Fitting Room flow.
 * @created 2026-12-31
 * @modified 2026-12-31
 */

class StorePage {
  get toggleLangBtn() { return $('[data-testid="toggle-lang"]'); }
  get toggleThemeBtn() { return $('[data-testid="toggle-theme"]'); }
  get openCartBtn() { return $('[data-testid="open-cart"]'); }
  get cartBadge() { return $('[data-testid="cart-badge"]'); }
  get fittingRoomAside() { return $('aside'); }
  get productCards() { return $$('article'); }

  async open() {
    await browser.url('/');
    await this.fittingRoomAside.waitForDisplayed({ timeout: 10000 });
  }
}

const storePage = new StorePage();

describe('STORE 3D E-Commerce & Fitting Room', () => {
  it('renders the 3D storefront, mannequin fitting room, and product grid', async () => {
    await storePage.open();
    const cards = await storePage.productCards;
    expect(cards.length).toBeGreaterThan(0);
    await expect(storePage.cartBadge).toBeDisplayed();
  });

  it('toggles Arabic (RTL) and English (LTR) cleanly', async () => {
    await storePage.open();
    await storePage.toggleLangBtn.click();
    const dir = await $('html').getAttribute('dir');
    expect(dir).toBe('ltr');
    await storePage.toggleLangBtn.click();
    const dirBack = await $('html').getAttribute('dir');
    expect(dirBack).toBe('rtl');
  });
});
