import { expect, test } from '@playwright/test'

test('loads the empty template shell', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page.locator('header.masthead')).toBeAttached()
  await expect(page.locator('main#content')).toBeAttached()
  await expect(page.locator('footer.site-footer')).toBeAttached()
})
