export default async function run(page) {
  const dir = 'C:/Users/loren/AppData/Local/Temp/opencode/shots';
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForSelector('#works', { state: 'attached', timeout: 20000 });
  await page.waitForFunction(() => !document.querySelector('.preloader'), { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(1200);

  await page.screenshot({ path: `${dir}/desktop-hero.png` });
  const state = await page.evaluate(() => ({
    canvas: document.querySelectorAll('canvas').length,
    preloader: !!document.querySelector('.preloader'),
    overflowW: document.documentElement.scrollWidth - window.innerWidth,
    sections: [...document.querySelectorAll('section')].map((s) => s.id),
  }));

  await page.evaluate(() => document.getElementById('works')?.scrollIntoView());
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${dir}/desktop-works.png` });

  await page.evaluate(() => document.getElementById('craft')?.scrollIntoView());
  await page.waitForTimeout(3000);
  await page.screenshot({ path: `${dir}/desktop-craft.png` });
  const canvasCraft = await page.evaluate(() => document.querySelectorAll('canvas').length);

  await page.evaluate(() => document.getElementById('about')?.scrollIntoView());
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${dir}/desktop-about.png` });

  await page.evaluate(() => document.getElementById('services')?.scrollIntoView());
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${dir}/desktop-services.png` });

  await page.evaluate(() => document.getElementById('contact')?.scrollIntoView());
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `${dir}/desktop-contact.png` });

  return { ...state, canvasCraft, scrollY: await page.evaluate(() => window.scrollY) };
}
