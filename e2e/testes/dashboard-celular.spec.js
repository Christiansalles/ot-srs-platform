import { expect, test } from '@playwright/test';

for (const largura of [320, 360, 390, 412, 1280]) {
  test(`CT-39 (#344): Dashboard não desloca para área vazia em ${largura}px`, async ({ page, isMobile }) => {
    test.skip(isMobile ? largura === 1280 : largura !== 1280, 'Usa o projeto correspondente ao tamanho da tela.');
    await page.setViewportSize({ width: largura, height: isMobile ? 844 : 800 });
    await page.goto('/');
    if (isMobile) await page.getByRole('button', { name: 'Menu principal', exact: true }).click();
    await page.getByRole('navigation', { name: 'Navegação principal' })
      .getByRole('link', { name: 'Dashboard', exact: true }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Dashboard', exact: true })).toBeVisible();

    // Espera as tabelas acessíveis: o transbordamento só aparece com os gráficos carregados.
    const serie = page.getByRole('region', { name: 'Série histórica do indicador', exact: true }).getByRole('table');
    const comparativo = page.getByRole('table', { name: 'Dados do comparativo anual', exact: true });
    for (const tabela of [serie, comparativo]) {
      await expect(tabela).toBeAttached();
      await expect(tabela.getByRole('row').nth(1)).toBeAttached();
      await expect(tabela.getByRole('cell').first()).toHaveText(/\S/);
    }

    await expect.poll(() => page.evaluate(() => Math.max(
      document.documentElement.scrollWidth, document.body.scrollWidth,
    )), { message: `O documento deve caber em ${largura}px após os gráficos carregarem` }).toBeLessThanOrEqual(largura);

    await page.evaluate(() => window.scrollTo({ left: 2000, top: 0, behavior: 'instant' }));
    await expect.poll(() => page.evaluate(() => window.scrollX)).toBe(0);
    const titulo = await page.getByRole('heading', { level: 1, name: 'Dashboard', exact: true }).boundingBox();
    const filtro = await page.getByRole('combobox', { name: 'Período', exact: true }).boundingBox();
    for (const area of [titulo, filtro]) {
      expect(area.x).toBeGreaterThanOrEqual(0);
      expect(area.x + area.width).toBeLessThanOrEqual(largura);
    }
  });
}

test('o comparativo anual exibe os sete nomes completos sem cortar os rótulos', async ({ page }) => {
  await page.goto('/dashboard');
  const cards = page.getByRole('region', { name: 'Indicadores turísticos' }).getByRole('heading');
  const area = page.getByRole('region', { name: 'Área de rolagem do comparativo anual' });

  await expect(cards).toHaveCount(7);
  for (const nome of await cards.allTextContents()) {
    const rotulo = area.getByText(nome, { exact: true });
    await expect(rotulo).toBeVisible();
    await rotulo.evaluate((elemento) => elemento.scrollIntoView({ block: 'nearest', inline: 'center' }));
    expect(await rotulo.evaluate((elemento) => {
      const rotuloCompleto = elemento.parentElement;
      const limites = rotuloCompleto.parentElement.getBoundingClientRect();
      const janela = rotuloCompleto.closest('.grafico-comparativo__rolagem').getBoundingClientRect();
      return limites.left >= janela.left - 1 && limites.right <= janela.right + 1
        && rotuloCompleto.scrollHeight <= limites.height + 1;
    })).toBe(true);
  }
});
