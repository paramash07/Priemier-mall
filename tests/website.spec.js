import { readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { auditAccessibility, auditImages, auditLayout, expect, test } from './site-audit.js'

const retail = [
  ['Adidas', 'Clothing', 'First Floor', 'adidas'],
  ['The Pant Project', 'Clothing', 'Third Floor', 'the-pant-project'],
  ['iPlanet', 'Electronics', 'First Floor', 'iplanet'],
  ['Max Fashion', 'Clothing', 'Second Floor', 'max'],
  ['Lenskart', 'Accessories', 'First Floor', 'lenskart'],
  ['Reliance Digital', 'Electronics', 'Third Floor', 'reliance-digital'],
  ['Crocs', 'Clothing', 'First Floor', 'crocs'],
  ['Joyalukkas', 'Accessories', 'Second Floor', 'joyalukkas'],
  ['Wildcraft', 'Accessories', 'First Floor', 'wildcraft']
]
const dining = [
  ['The Belgian Waffle Co.', 'belgian-waffle'], ['Burger King', null],
  ['KFC', 'kfc'], ['Subway', 'subway'], ['ChicKing', 'chicking'],
  ['GOPIZZA', 'gopizza'], ['WOW! Momo', 'wow-momo'], ['Rolls King', 'rolls-king'],
  ['Beijing Bites', 'beijing-bites'], ["McDonald's", 'mcdonalds']
]
const pages = [
  { slug: 'home', path: '/', heading: /Good days\s*start here\./, source: 'src/pages/Home.jsx:190' },
  { slug: 'stores', path: '/stores', heading: 'Find your kind of store.', source: 'src/pages/Directory.jsx:38' },
  { slug: 'dining', path: '/dining', heading: 'Good things are on the menu.', source: 'src/pages/Directory.jsx:38' },
  { slug: 'entertainment', path: '/experiences', heading: "More Than Shopping. It's Entertainment.", source: 'src/pages/Entertainment.jsx:94' },
  { slug: 'contact', path: '/contact', heading: 'Get in touch.', source: 'src/pages/InfoPage.jsx' }
]

async function openPage(page, path, heading) {
  const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
  expect(response.status(), `HTTP response for ${path}`).toBe(200)
  expect(new URL(page.url()).pathname).toBe(path)
  expect(response.request().redirectedFrom(), 'No unexpected redirect').toBeNull()
  const main = page.getByRole('main')
  await expect(main).toBeVisible()
  await expect(main.getByRole('heading', { level: 1 })).toHaveCount(1)
  if (heading) await expect(main.getByRole('heading', { level: 1 })).toHaveText(heading)
  return main
}

async function openMenu(page, keyboard = false) {
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  const toggle = page.getByRole('button', { name: 'Open menu' })
  if (await toggle.isVisible()) {
    if (keyboard) await toggle.press('Enter')
    else await toggle.click()
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
  }
  await expect(navigation).toBeVisible()
  return navigation
}

async function follow(page, locator, path) {
  await expect(locator).toHaveAttribute('href', path)
  await locator.click()
  await expect.poll(() => new URL(page.url()).pathname).toBe(path)
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).not.toHaveText(/wrong turn/i)
}

async function expectCardLogo(card, name, file) {
  const logo = card.getByRole('img', { name: `${name} logo`, exact: true })
  await expect(logo).toHaveAttribute('src', `/assets/shops/${file}.png`)
  await logo.scrollIntoViewIfNeeded()
  await expect.poll(() => logo.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true)
}

test('About – content, SEO, keyboard navigation, imagery and responsive audit', async ({ page, audit }, testInfo) => {
  const main = await openPage(page, '/about', 'Welcome to Kumbakonam Premier Mall')
  await expect(page).toHaveTitle('About Us | Kumbakonam Premier Mall')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Vetri E-Square cinema and visitor information/)
  await expect(main.getByRole('heading', { name: 'Our Story', level: 2 })).toBeVisible()
  await expect(main.getByText('Illustrative image', { exact: true })).toHaveCount(2)
  await page.evaluate(() => document.fonts.ready.then(() => true))

  expect.soft(await auditImages(page, audit)).toEqual([])
  expect.soft(await auditLayout(page, audit, 'src/pages/About.jsx')).toEqual([])
  expect.soft(await auditAccessibility(page, audit, 'src/pages/About.jsx')).toEqual([])

  if (['desktop-1440', 'mobile-390'].includes(testInfo.project.name)) {
    const screenshot = testInfo.outputPath('about.png')
    await page.screenshot({ path: screenshot, fullPage: true, animations: 'disabled' })
    await testInfo.attach('about.png', { path: screenshot, contentType: 'image/png' })
  }

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  await main.getByRole('link', { name: 'Explore the mall' }).press('Enter')
  await expect(page).toHaveURL(/\/about#about-explore$/)
  await expect(main.getByRole('heading', { name: 'Explore the mall' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(main.getByRole('link', { name: 'Browse stores' })).toBeFocused()

  for (const [heading, label, path] of [
    ['Shopping', 'Browse stores', '/stores'],
    ['Dining', 'Explore dining', '/dining'],
    ['Entertainment', 'See experiences', '/experiences'],
    ['Visitor Services', 'View mall services', '/mall-services']
  ]) {
    const card = main.getByRole('article').filter({ has: page.getByRole('heading', { name: heading, exact: true }) })
    await follow(page, card.getByRole('link', { name: label }), path)
    await page.goBack()
  }

  await follow(page, main.getByRole('link', { name: 'Plan your visit' }), '/visitor-guide')
})

for (const route of pages) {
  test(`${route.slug} – page loads, images decode, and responsive layout is usable`, async ({ page, audit }, testInfo) => {
    const main = await openPage(page, route.path, route.heading)
    await expect(page.getByRole('banner')).toBeVisible()
    await expect(page.getByRole('contentinfo')).toBeVisible()
    await page.evaluate(() => document.fonts.ready.then(() => true))

    if (route.path === '/') {
      for (const card of await main.locator('.experience-card').all()) {
        await card.scrollIntoViewIfNeeded()
        await expect.poll(() => card.evaluate(el => Number(getComputedStyle(el.parentElement).opacity))).toBe(1)
      }
    }
    const broken = await auditImages(page, audit)
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
    const layout = await auditLayout(page, audit, route.source)
    const accessibility = await auditAccessibility(page, audit, route.source)

    const device = { 'desktop-1440': 'desktop', 'mobile-390': 'mobile' }[testInfo.project.name]
    if (device) {
      const path = join(testInfo.config.metadata.qaOutput, 'screenshots', `${route.slug}-${device}.png`)
      await page.screenshot({ path, fullPage: true, animations: 'disabled' })
      await testInfo.attach(`${route.slug}-${device}.png`, { path, contentType: 'image/png' })
    }

    expect.soft(broken, 'All page images decode, including lazy images and stock photography').toEqual([])
    expect.soft(layout, 'No clipping, horizontal overflow, or overlap in audited controls and sections').toEqual([])
    expect.soft(accessibility, 'Images, control names, and main heading hierarchy meet basic accessibility checks').toEqual([])
  })
}

test('Home – hero, discovery cards, directory previews and search point to the correct routes', async ({ page }) => {
  const main = await openPage(page, '/', pages[0].heading)
  const hero = main.locator('.hero')
  await expect(hero.locator('.hero-photo')).toHaveAttribute('src', /images\.unsplash\.com\//)
  await expect(main.getByRole('heading', { name: 'Meet your new favourites.' })).toBeVisible()
  await expect(main.getByRole('heading', { name: 'Make a day of it.' })).toBeVisible()
  await expect(main.locator('.store-card h3')).toHaveText(retail.slice(0, 4).map(([name]) => name))
  await expect(main.locator('.experience-card')).toHaveCount(4)
  await expect(main.getByRole('link', { name: /view planned concepts/i })).toHaveAttribute('href', '/experiences#family')
  await expect(main.getByRole('link', { name: 'Book movie tickets' })).toHaveAttribute('href', 'https://www.district.in/movies/vetri-e-square-kumbakonam-CD1102612')
  const quick = main.locator('.quick-strip')
  for (const [label, path] of [['Shop', '/stores'], ['Dine', '/dining'], ['Experience', '/experiences']]) {
    await expect(quick.getByRole('link', { name: new RegExp(`^${label}`) })).toHaveAttribute('href', path)
  }
  await follow(page, hero.getByRole('link', { name: 'Explore the mall' }), '/stores')
  await page.goBack()
  await follow(page, hero.getByRole('link', { name: 'Plan your visit' }), '/visitor-guide')
  await page.goBack()
  await follow(page, main.getByRole('link', { name: 'Explore All Services' }), '/mall-services')
  await page.goBack()

  const search = main.getByRole('searchbox', { name: 'Search mall directory' })
  await search.fill('McDonalds')
  const mcdonalds = main.locator('.search-results').getByRole('link', { name: /McDonald's/ })
  await expect(mcdonalds).toHaveAttribute('href', '/dining#store-mcdonalds')
  await search.press('Tab')
  await page.keyboard.press('Tab')
  await expect(mcdonalds).toBeFocused()
  await expect(mcdonalds).toHaveCSS('outline-offset', '-2px')

  await search.fill('Subway')
  await expect(main.locator('.search-results').getByRole('link', { name: /Subway/ })).toHaveAttribute('href', '/dining#store-subway')
  await search.fill('Adidas')
  const adidas = main.locator('.search-results').getByRole('link', { name: /Adidas/ })
  await expect(adidas).toHaveAttribute('href', '/stores#store-adidas')
  await main.getByRole('button', { name: 'Clear search' }).click()
  await expect(search).toBeEmpty()
  await expect(search).toBeFocused()

  const offersLink = main.getByRole('link', { name: 'Explore offers' })
  await offersLink.press('Shift+Tab')
  await page.keyboard.press('Tab')
  await expect(offersLink).toBeFocused()
  await expect(offersLink).toHaveCSS('outline-color', 'rgb(242, 207, 136)')

  await page.reload()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  const revealWrappers = await main.locator('.motion-reveal').all()
  expect(revealWrappers).toHaveLength(5)
  for (const wrapper of revealWrappers) {
    await expect(wrapper).toHaveCSS('opacity', '1')
    await expect(wrapper).toHaveCSS('transform', 'none')
  }

  await search.fill('Adidas')
  await adidas.press('Enter')
  await expect(page).toHaveURL(/\/stores#store-adidas$/)
  await expect(page.locator('#store-adidas')).toBeFocused()
})

test('Stores – all nine listings have the expected category, floor, and local logo', async ({ page }) => {
  const main = await openPage(page, '/stores', pages[1].heading)
  await expect(main.locator('.store-card h3')).toHaveText(retail.map(([name]) => name))
  for (const [name, category, floor, file] of retail) {
    await test.step(name, async () => {
      const card = main.getByRole('article').filter({ has: page.getByRole('heading', { name, exact: true }) })
      await expect(card.getByText(category, { exact: true })).toBeVisible()
      await expect(card.getByText(floor, { exact: true })).toBeVisible()
      await expectCardLogo(card, name, file)
    })
  }
})

test('Stores – keyboard-accessible filters, search combinations, empty results, and resets', async ({ page }) => {
  const main = await openPage(page, '/stores')
  const group = main.getByRole('group', { name: 'Store categories' })
  const names = main.locator('.store-card h3')
  const search = main.getByRole('searchbox', { name: 'Search stores' })
  const filter = name => group.getByRole('button', { name, exact: true })
  await expect(group.getByRole('button')).toHaveText(['All', 'Clothing', 'Electronics', 'Accessories'])
  await search.press('Tab')
  await expect(filter('All')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(filter('Clothing')).toBeFocused()
  expect(await filter('Clothing').evaluate(el => el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none')).toBe(true)
  await page.keyboard.press('Space')
  await expect(filter('Clothing')).toHaveAttribute('aria-pressed', 'true')
  await expect(names).toHaveText(['Adidas', 'The Pant Project', 'Max Fashion', 'Crocs'])
  await filter('Electronics').click()
  await expect(names).toHaveText(['iPlanet', 'Reliance Digital'])
  await filter('Accessories').click()
  await expect(names).toHaveText(['Lenskart', 'Joyalukkas', 'Wildcraft'])
  await search.fill('  lensKART  ')
  await expect(names).toHaveText(['Lenskart'])
  await filter('Electronics').click()
  await expect(main.getByRole('heading', { name: 'No stores found' })).toBeVisible()
  await expect(main.getByRole('status')).toHaveText('0 results')
  await main.getByRole('button', { name: 'Clear search' }).click()
  await expect(search).toBeEmpty()
  await expect(search).toBeFocused()
  await expect(filter('Electronics')).toHaveAttribute('aria-pressed', 'true')
  await expect(names).toHaveText(['iPlanet', 'Reliance Digital'])
  await filter('All').click()
  await search.fill('clothing')
  await expect(names).toHaveText(['Adidas', 'The Pant Project', 'Max Fashion', 'Crocs'])
  await search.fill('no matching tenant')
  await main.getByRole('button', { name: 'Show all stores' }).click()
  await expect(names).toHaveCount(9)
  await search.fill('Crocs')
  await search.press('Escape')
  await expect(search).toBeEmpty()
})

test('Dining – ten listings, unique Subway, expected floor labels, and text-only Burger King', async ({ page }) => {
  const main = await openPage(page, '/dining', pages[2].heading)
  await expect(main.locator('.store-card h3')).toHaveText(dining.map(([name]) => name))
  await expect(main.getByRole('heading', { name: 'Subway', exact: true })).toHaveCount(1)
  for (const [index, [name, file]] of dining.entries()) {
    await test.step(name, async () => {
      const card = main.getByRole('article').filter({ has: page.getByRole('heading', { name, exact: true }) })
      const floor = index < 4 ? 'Fourth Floor' : 'Floor details to be confirmed'
      await expect(card.getByText(floor, { exact: true })).toBeVisible()
      if (file) await expectCardLogo(card, name, file)
      else {
        await expect(card.getByText('Burger King', { exact: true })).toHaveCount(2)
        await expect(card.locator('.store-art-placeholder')).toBeVisible()
        await expect(card.locator('img')).toHaveCount(0)
      }
    })
  }
  await expect(main.locator('img[src*="burger-king"],img[src*="burger%20king"]')).toHaveCount(0)
  const publicNames = await readdir(join(process.cwd(), 'public', 'assets', 'shops'))
  expect(publicNames.filter(name => /burger[\s-]*king/i.test(name))).toEqual([])
  if (test.info().project.name === 'desktop-1440') {
    for (const file of ['burger-king.png', 'burger-king.svg', 'burger%20king.png', 'burger-king-pngwing-thumbnail.png']) {
      const response = await page.request.get(`/assets/shops/${file}`)
      expect(response.headers()['content-type'] || '', `No public image at ${file}`).not.toMatch(/^image\//i)
    }
  }
})

test('Dining – normalized searches, empty state, and clear/reset restore results', async ({ page }) => {
  const main = await openPage(page, '/dining')
  const search = main.getByRole('searchbox', { name: 'Search dining' })
  const names = main.locator('.store-card h3')
  for (const [query, expected] of [['subway', 'Subway'], ['wow momo', 'WOW! Momo'], ['mcdonalds', "McDonald's"]]) {
    await search.fill(query)
    await expect(names).toHaveText([expected])
  }
  await search.fill('unlisted dining brand')
  await expect(main.getByRole('heading', { name: 'No dining brands found' })).toBeVisible()
  await main.getByRole('button', { name: 'Show all dining' }).click()
  await expect(names).toHaveCount(10)
  await search.fill('KFC')
  await main.getByRole('button', { name: 'Clear search' }).click()
  await expect(search).toBeEmpty()
  await expect(search).toBeFocused()
  await expect(names).toHaveCount(10)
})

test('Entertainment – cinema, concept notices, section jumps and Visitor Guide work', async ({ page }) => {
  const main = await openPage(page, '/experiences', pages[3].heading)
  await expect(main.getByRole('heading', { name: 'VETRI E-SQUARE' })).toBeVisible()
  const bookTickets = main.getByRole('link', { name: 'Book Movie Tickets' })
  await expect(bookTickets).toHaveAttribute('href', 'https://www.district.in/movies/vetri-e-square-kumbakonam-CD1102612')
  await expect(bookTickets).toHaveAttribute('target', '_blank')
  await expect(bookTickets).toHaveAttribute('rel', /noopener/)
  const sections = [
    ['Cinema', 'cinema', 'VETRI E-SQUARE'],
    ['Kids play', 'kids-play', 'Kids Play Zone'],
    ['Gaming', 'gaming', 'Arcade & Gaming'],
    ['Family time', 'family', 'Family Entertainment']
  ]
  for (const text of ['Planned Entertainment Concepts — Details to be confirmed.', 'Gaming Zone — Final attractions to be confirmed.', 'Planned family experiences — Details to be confirmed.']) {
    await expect(main.getByText(text, { exact: true })).toBeVisible()
  }
  const links = main.getByRole('navigation', { name: 'Entertainment sections' })
  await main.getByRole('link', { name: 'Explore experiences' }).click()
  await expect(page).toHaveURL(/#entertainment-experiences$/)
  await expect(links).toBeInViewport()
  for (const [name, id, heading] of sections) {
    await links.getByRole('link', { name, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`#${id}$`))
    await expect(main.getByRole('heading', { name: heading })).toBeInViewport({ ratio: 0.9 })
  }
  const discover = main.getByText('Discover Cinema', { exact: true })
  await discover.press('Enter')
  await expect(main.locator('details')).toHaveAttribute('open', '')
  await expect(main.locator('details').getByRole('link', { name: 'Visitor Guide' })).toHaveAttribute('href', '/visitor-guide')
  await follow(page, main.getByRole('region', { name: 'Make Every Visit an Experience.' }).getByRole('link', { name: 'Visitor Guide' }), '/visitor-guide')
})

test('Navigation – desktop or mobile menu, header/footer routes, back and forward', async ({ page }) => {
  await openPage(page, '/', pages[0].heading)
  await expect(page.getByRole('banner').getByRole('link', { name: 'Premier Mall Kumbakonam home' })).toHaveAttribute('href', '/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main-content')).toBeFocused()

  const navigation = await openMenu(page, true)
  const closeMenu = page.getByRole('button', { name: 'Close menu' })
  if (await closeMenu.isVisible()) {
    await expect(navigation.getByRole('link', { name: 'Mall map', exact: true })).toHaveAttribute('href', '/mall-map')
    await expect(navigation.getByRole('link', { name: 'Services', exact: true })).toHaveAttribute('href', '/mall-services')
    await expect(navigation.getByRole('link', { name: 'About', exact: true })).toHaveAttribute('href', '/about')
    await page.keyboard.press('Tab')
    await expect(navigation.getByRole('link', { name: 'Home', exact: true })).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused()
    await openMenu(page, true)
  }
  await follow(page, navigation.getByRole('link', { name: 'Stores', exact: true }), '/stores')
  await expect(page.locator('#main-content')).toBeFocused()
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Stores | Kumbakonam Premier Mall')
  await openMenu(page)
  await follow(page, navigation.getByRole('link', { name: 'Dining', exact: true }), '/dining')
  await page.goBack()
  await expect(page).toHaveURL(/\/stores$/)
  await expect(page.getByRole('heading', { name: pages[1].heading })).toBeVisible()
  await page.goForward()
  await expect(page).toHaveURL(/\/dining$/)
  await expect(page.getByRole('heading', { name: pages[2].heading })).toBeVisible()

  for (const [name, path] of [
    ['Experiences', '/experiences'], ['Offers', '/offers'], ['Contact', '/contact'],
    ['Plan Your Visit', '/visitor-guide'], ['Home', '/']
  ]) {
    await openMenu(page)
    await follow(page, navigation.getByRole('link', { name, exact: true }), path)
  }
  const footer = page.getByRole('contentinfo')
  for (const [name, path] of [
    ['Stores', '/stores'], ['Dining', '/dining'], ['Experiences', '/experiences'],
    ['Offers & events', '/offers'], ['Visitor guide', '/visitor-guide'],
    ['Mall services', '/mall-services'], ['Mall map', '/mall-map'], ['Contact us', '/contact'], ['About the mall', '/about']
  ]) {
    await follow(page, footer.getByRole('link', { name, exact: true }), path)
  }
  const directions = footer.getByRole('link', { name: 'Get Directions' })
  await expect(directions).toHaveAttribute('href', /^https:\/\/www\.google\.com\/maps\//)
  await expect(footer.locator('a[href="tel:+911234567890"]')).toBeVisible()
  await expect(footer.locator('a[href="mailto:info@mallpremier.com"]')).toBeVisible()
  await expect(footer.getByText('Approximately 11:00 AM – 10:00 PM')).toBeVisible()
  await expect(footer.getByText('Timings are indicative and subject to confirmation.')).toBeVisible()
  await expect(footer.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/kumbakonampremiermall/?hl=en')
  await expect(footer.locator('a[href*="facebook"]')).toHaveCount(0)
  await expect(page.locator('.topline')).toHaveCount(0)
  await follow(page, footer.locator('.footer-brand-name'), '/')
})

test('Visitor Guide – hero, location, contacts, social, parking, hours, layout notice, FAQs and responsive audit', async ({ page, audit }, testInfo) => {
  const main = await openPage(page, '/visitor-guide', 'Plan Your Visit')
  await page.evaluate(() => document.fonts.ready.then(() => true))

  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Kumbakonam+Premier+Mall'
  const directionLinks = main.getByRole('link', { name: /Get Directions/ })
  await expect(directionLinks).toHaveCount(2)
  for (const link of await directionLinks.all()) {
    await expect(link).toHaveAttribute('href', mapUrl)
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
  }

  await expect(main.getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '#contact-inquiries')
  await expect(main.getByText('1/98, Sowdambika Nagar Road,', { exact: true })).toBeVisible()
  await expect(main.getByText('Approximately 11:00 AM – 10:00 PM', { exact: true })).toBeVisible()
  await expect(main.getByText('Timings are indicative and subject to confirmation.')).toBeVisible()
  await expect(main.getByRole('heading', { name: 'Convenient Parking' })).toBeVisible()
  await expect(main.getByText('Mall directory and floor layout details will be updated soon.', { exact: true })).toBeVisible()

  await expect(main.getByRole('heading', { name: 'General Inquiries' })).toBeVisible()
  await expect(main.getByRole('heading', { name: 'Leasing Inquiries' })).toBeVisible()
  await expect(main.locator('a[href="tel:+911234567890"]')).toHaveCount(2)
  await expect(main.locator('a[href="mailto:info@mallpremier.com"]')).toHaveCount(2)

  const instagram = main.getByRole('link', { name: 'Instagram' })
  await expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/kumbakonampremiermall/?hl=en')
  await expect(instagram).toHaveAttribute('target', '_blank')
  await expect(instagram).toHaveAttribute('rel', /noopener/)
  await expect(main.locator('a[href*="facebook"]')).toHaveCount(0)

  const firstFaq = main.locator('.vg-faq-item').first()
  await firstFaq.locator('summary').click()
  await expect(firstFaq).toHaveAttribute('open', '')

  const broken = await auditImages(page, audit)
  const layout = await auditLayout(page, audit, 'src/pages/VisitorGuide.jsx:1')
  const accessibility = await auditAccessibility(page, audit, 'src/pages/VisitorGuide.jsx:1')

  const device = { 'desktop-1440': 'desktop', 'mobile-390': 'mobile' }[testInfo.project.name]
  if (device) {
    const path = join(testInfo.config.metadata.qaOutput, 'screenshots', `visitor-guide-${device}.png`)
    await page.screenshot({ path, fullPage: true, animations: 'disabled' })
  }

  expect.soft(broken, 'All Visitor Guide images decode').toEqual([])
  expect.soft(layout, 'No horizontal overflow, clipping, or overlap on Visitor Guide').toEqual([])
  expect.soft(accessibility, 'Visitor Guide meets basic accessibility checks').toEqual([])
})

test('Mall Services – hero, 6 service cards, cinema booking, quick discovery and responsive audit', async ({ page, audit }, testInfo) => {
  const main = await openPage(page, '/mall-services', 'More to Experience')
  await page.evaluate(() => document.fonts.ready.then(() => true))

  for (const title of ['Guest Assistance', 'Parking Facilities', 'Accessibility', 'Family Visits', 'Cinema & Entertainment', 'Dining & Refreshments']) {
    await expect(main.getByRole('heading', { name: title, exact: true })).toBeVisible()
  }

  const bookTickets = main.getByRole('link', { name: 'Book Movie Tickets' })
  await expect(bookTickets).toHaveAttribute('href', 'https://www.district.in/movies/vetri-e-square-kumbakonam-CD1102612')
  await expect(bookTickets).toHaveAttribute('target', '_blank')
  await expect(bookTickets).toHaveAttribute('rel', /noopener/)

  const quick = main.getByRole('navigation', { name: 'Quick discovery' })
  for (const [label, path] of [
    ['Explore Stores', '/stores'],
    ['Discover Dining', '/dining'],
    ['Entertainment', '/experiences'],
    ['Plan Your Visit', '/visitor-guide'],
    ['Contact the Mall', '/contact']
  ]) {
    await expect(quick.getByRole('link', { name: label })).toHaveAttribute('href', path)
  }
  const directions = quick.getByRole('link', { name: 'Get Directions' })
  await expect(directions).toHaveAttribute('href', 'https://www.google.com/maps/search/?api=1&query=Kumbakonam+Premier+Mall')
  await expect(directions).toHaveAttribute('target', '_blank')
  await expect(directions).toHaveAttribute('rel', /noopener/)

  const broken = await auditImages(page, audit)
  const layout = await auditLayout(page, audit, 'src/pages/MallServices.jsx:1')
  const accessibility = await auditAccessibility(page, audit, 'src/pages/MallServices.jsx:1')

  const device = { 'desktop-1440': 'desktop', 'mobile-390': 'mobile' }[testInfo.project.name]
  if (device) {
    const path = join(testInfo.config.metadata.qaOutput, 'screenshots', `mall-services-${device}.png`)
    await page.screenshot({ path, fullPage: true, animations: 'disabled' })
  }

  expect.soft(broken, 'All Mall Services images decode').toEqual([])
  expect.soft(layout, 'No horizontal overflow, clipping, or overlap on Mall Services').toEqual([])
  expect.soft(accessibility, 'Mall Services meets basic accessibility checks').toEqual([])
})

test('Offers – hero, empty offers & events states, discovery links, SEO and responsive audit', async ({ page, audit }, testInfo) => {
  const main = await openPage(page, '/offers', 'Offers & Events')
  await page.evaluate(() => document.fonts.ready.then(() => true))

  await expect(page).toHaveTitle('Offers & Events | Kumbakonam Premier Mall')
  await expect(main.getByRole('heading', { name: 'Latest Offers' })).toBeVisible()
  await expect(main.getByRole('heading', { name: 'No confirmed offers' })).toBeVisible()
  await expect(main.getByRole('heading', { name: "What's Happening" })).toBeVisible()
  await expect(main.getByRole('heading', { name: 'No confirmed events' })).toBeVisible()

  const discover = main.getByRole('navigation', { name: 'Explore mall sections' })
  for (const [label, path] of [
    ['Stores', '/stores'],
    ['Dining', '/dining'],
    ['Experiences', '/experiences'],
    ['Mall Services', '/mall-services']
  ]) {
    await expect(discover.getByRole('link', { name: new RegExp(`^${label}`) })).toHaveAttribute('href', path)
  }

  const broken = await auditImages(page, audit)
  const layout = await auditLayout(page, audit, 'src/pages/Offers.jsx:1')
  const accessibility = await auditAccessibility(page, audit, 'src/pages/Offers.jsx:1')

  const device = { 'desktop-1440': 'desktop', 'mobile-390': 'mobile' }[testInfo.project.name]
  if (device) {
    const path = join(testInfo.config.metadata.qaOutput, 'screenshots', `offers-${device}.png`)
    await page.screenshot({ path, fullPage: true, animations: 'disabled' })
  }

  expect.soft(broken, 'All Offers images decode').toEqual([])
  expect.soft(layout, 'No horizontal overflow, clipping, or overlap on Offers').toEqual([])
  expect.soft(accessibility, 'Offers meets basic accessibility checks').toEqual([])
})

test('Mall Map – hero, floor-plan notice, store finder search/filters, empty state and responsive audit', async ({ page, audit }, testInfo) => {
  const main = await openPage(page, '/mall-map', 'Explore the Mall')
  await page.evaluate(() => document.fonts.ready.then(() => true))

  await expect(page).toHaveTitle('Mall Map | Kumbakonam Premier Mall')
  await expect(main.getByRole('heading', { name: 'Floor plan awaiting approval' })).toBeVisible()

  const cards = main.locator('.mm-finder-card')
  await expect(cards).toHaveCount(19)
  await expect(main.getByRole('status')).toHaveText('19 results')

  const kfcCard = main.locator('.mm-finder-card').filter({ has: page.getByRole('heading', { name: 'KFC', exact: true }) })
  await expect(kfcCard.getByText('Fourth Floor', { exact: true })).toBeVisible()

  const chickingCard = main.locator('.mm-finder-card').filter({ has: page.getByRole('heading', { name: 'ChicKing', exact: true }) })
  await expect(chickingCard.getByText('Floor details to be confirmed', { exact: true })).toBeVisible()

  const group = main.getByRole('group', { name: 'Mall map categories' })
  await expect(group.getByRole('button')).toHaveText(['All', 'Clothing', 'Electronics', 'Accessories', 'Food & Drink'])

  await group.getByRole('button', { name: 'Electronics', exact: true }).click()
  await expect(main.locator('.mm-finder-card h3')).toHaveText(['iPlanet', 'Reliance Digital'])

  const search = main.getByRole('searchbox', { name: 'Search mall map directory' })
  await search.fill('iplanet')
  await expect(main.locator('.mm-finder-card h3')).toHaveText(['iPlanet'])

  await search.fill('no matching store')
  await expect(main.getByRole('heading', { name: 'No matching stores or dining found' })).toBeVisible()
  await expect(main.getByRole('status')).toHaveText('0 results')

  await main.getByRole('button', { name: 'Show all listings' }).click()
  await expect(cards).toHaveCount(19)

  const broken = await auditImages(page, audit)
  const layout = await auditLayout(page, audit, 'src/pages/MallMap.jsx:1')
  const accessibility = await auditAccessibility(page, audit, 'src/pages/MallMap.jsx:1')

  const device = { 'desktop-1440': 'desktop', 'mobile-390': 'mobile' }[testInfo.project.name]
  if (device) {
    const path = join(testInfo.config.metadata.qaOutput, 'screenshots', `mall-map-${device}.png`)
    await page.screenshot({ path, fullPage: true, animations: 'disabled' })
  }

  expect.soft(broken, 'All Mall Map images decode').toEqual([])
  expect.soft(layout, 'No horizontal overflow, clipping, or overlap on Mall Map').toEqual([])
  expect.soft(accessibility, 'Mall Map meets basic accessibility checks').toEqual([])

  await search.fill('fourth floor')
  await expect(cards).toHaveCount(4)
  await kfcCard.getByRole('link', { name: 'View KFC in Dining' }).click()
  await expect(page).toHaveURL(/\/dining#store-kfc$/)
  await expect(page.locator('#store-kfc')).toBeFocused()
})
