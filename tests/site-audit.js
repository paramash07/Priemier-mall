import { test as base, expect } from '@playwright/test'

const fontHosts = new Set(['fonts.googleapis.com', 'fonts.gstatic.com'])
const analyticsHosts = new Set(['www.google-analytics.com', 'www.googletagmanager.com'])

function externalService(url) {
  if (!/^https?:/.test(url || '')) return ''
  const host = new URL(url).hostname
  if (fontHosts.has(host)) return 'Google Fonts'
  if (analyticsHosts.has(host)) return 'third-party analytics'
  return ''
}

export const test = base.extend({
  audit: [async ({ page, baseURL }, use, testInfo) => {
    const findings = []
    const local = url => Boolean(url) && url.startsWith(new URL(baseURL).origin + '/')
    const add = (type, severity, text, url, source) => findings.push({ type, severity, text, url, source })

    page.on('pageerror', error => {
      add('JavaScript exception', 'Critical', error.message, page.url(), error.stack)
    })
    page.on('console', message => {
      const type = message.type()
      if (type !== 'error' && type !== 'warning') return
      const location = message.location()
      const service = externalService(location.url)
      const text = message.text()
      const resourceError = text.startsWith('Failed to load resource')
      const source = text.includes('React Router Future Flag Warning')
        ? 'src/main.jsx:9'
        : location.url && `${location.url}:${location.lineNumber + 1}`
      const severity = type === 'warning' || service ? 'Low'
        : resourceError && !local(location.url) ? 'Medium' : 'High'
      add(type === 'error' ? 'Console error' : 'Warning', severity, service ? `${service}: ${text}` : text, location.url || page.url(), source)
    })
    page.on('requestfailed', request => {
      const url = request.url()
      const reason = request.failure()?.errorText || 'Request failed'
      const service = externalService(url)
      const canceled = reason === 'net::ERR_ABORTED'
      const severity = service || canceled ? 'Low' : local(url) ? 'High' : 'Medium'
      add('Network failure', severity, `${request.resourceType()}: ${reason}${service ? ` (${service})` : ''}${canceled ? ' (browser-canceled request)' : ''}`, url)
    })
    page.on('response', response => {
      if (response.status() < 400) return
      const url = response.url()
      const service = externalService(url)
      add('HTTP error', service ? 'Low' : local(url) ? 'High' : 'Medium',
        `${response.status()} ${response.statusText()}${service ? ` (${service})` : ''}`, url)
    })

    await use({ findings, add })

    if (findings.length) {
      await testInfo.attach('qa-findings', { body: JSON.stringify(findings), contentType: 'application/json' })
    }
    const blocking = findings.filter(finding => ['Critical', 'High'].includes(finding.severity))
    expect.soft(blocking, 'No JavaScript exceptions or unexpected local console/network errors').toEqual([])
  }, { auto: true }]
})

export { expect }

export async function auditImages(page, audit) {
  const images = await page.locator('img').evaluateAll(async elements => {
    // Eagerly decode offscreen images in the test so their requests are also audited.
    for (const image of elements) image.loading = 'eager'
    return Promise.all(elements.map(async image => {
      let timer
      try {
        await Promise.race([
          image.decode(),
          new Promise((_, reject) => {
            timer = setTimeout(() => reject(new Error('Decode timed out')), 10_000)
          })
        ])
        return { url: image.currentSrc || image.src, width: image.naturalWidth }
      } catch (error) {
        return { url: image.currentSrc || image.src, error: error.message }
      } finally {
        clearTimeout(timer)
      }
    }))
  })
  const broken = images.filter(image => !image.width)
  for (const image of broken) {
    const source = image.url.includes('images.unsplash.com')
      ? image.url.includes('1519567241046') ? 'src/pages/Home.jsx:197' : 'src/pages/Home.jsx:346'
      : undefined
    audit.add('Broken image', 'Medium', image.error || 'Image decoded with zero width', image.url, source)
  }
  return broken
}

export async function auditLayout(page, audit, source) {
  const problems = await page.evaluate(() => {
    const viewport = document.documentElement.clientWidth
    const issues = []
    const visible = element => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden'
    const describe = element => {
      const tag = element.id ? `#${element.id}` : `${element.tagName.toLowerCase()}${element.classList[0] ? `.${element.classList[0]}` : ''}`
      return `${tag} ${(element.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 62)}`.trim()
    }
    if (document.documentElement.scrollWidth > viewport + 1) {
      issues.push(`Horizontal overflow: ${document.documentElement.scrollWidth}px for ${viewport}px available`)
    }
    const inspected = [
      'header .nav-wrap', '.nav-links', '.mobile-toggle', 'main .container',
      'main h1', 'main h2', 'main h3', 'main a', 'main button', '.search-box',
      '.store-card', '.experience-card', '.entertainment-concept', 'footer .container', 'footer a'
    ].join(', ')
    for (const element of document.querySelectorAll(inspected)) {
      if (!visible(element)) continue
      const box = element.getBoundingClientRect()
      if (box.width > 0 && (box.left < -1 || box.right > viewport + 1)) {
        issues.push(`${describe(element)} lies outside the viewport`)
      }
      if (element.clientWidth > 0 && element.scrollWidth > element.clientWidth + 2) {
        issues.push(`${describe(element)} has horizontally overflowing content`)
      }
    }

    const intersects = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
      Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2
    const groups = '.hero-actions, .quick-strip, .filter-row, .entertainment-jump-nav, .category-pills'
    for (const group of document.querySelectorAll(groups)) {
      const controls = [...group.querySelectorAll('a, button')].filter(visible)
      controls.forEach((control, index) => {
        for (const next of controls.slice(index + 1)) {
          if (intersects(control.getBoundingClientRect(), next.getBoundingClientRect())) {
            issues.push(`${describe(control)} overlaps ${describe(next)}`)
          }
        }
      })
    }

    const dimensions = [
      ['.hero-note', '.quick-strip'],
      ['.offer-inner .btn', '.offer-orbit']
    ]
    for (const [first, second] of dimensions) {
      const a = document.querySelector(first)
      const b = document.querySelector(second)
      if (a && b && visible(a) && visible(b) && intersects(a.getBoundingClientRect(), b.getBoundingClientRect())) {
        issues.push(`${first} overlaps ${second}`)
      }
    }

    for (const image of document.querySelectorAll('.store-art img, .entertainment-photo img, .entertainment-hero-image img')) {
      if (!visible(image)) continue
      const parent = image.getBoundingClientRect()
      const container = image.closest('.store-art, .entertainment-photo, .entertainment-hero-image').getBoundingClientRect()
      if (parent.width > container.width + 1 || parent.height > container.height + 1) {
        issues.push(`${image.alt || image.currentSrc} exceeds its image container`)
      }
      if (!['contain', 'cover'].includes(getComputedStyle(image).objectFit)) {
        issues.push(`${image.alt || image.currentSrc} lacks aspect-preserving object-fit`)
      }
    }
    return [...new Set(issues)]
  })
  for (const problem of problems) audit.add('Responsive layout', 'Medium', problem, page.url(), source)
  return problems
}

export async function auditAccessibility(page, audit, source) {
  const problems = []
  const imagesWithoutAlt = await page.locator('img:not([alt])').evaluateAll(images => images.map(image => image.currentSrc || image.src))
  for (const url of imagesWithoutAlt) problems.push(`Image has no alt attribute: ${url}`)
  for (const role of ['button', 'link']) {
    const all = await page.getByRole(role).count()
    const named = await page.getByRole(role, { name: /\S/ }).count()
    if (all !== named) problems.push(`${all - named} visible ${role}(s) lack a computed accessible name`)
  }
  const headingProblems = await page.locator('main').evaluate(main => {
    const headings = [...main.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(node => node.getClientRects().length)
    return headings.flatMap((heading, index) => {
      const before = headings[index - 1]
      return before && Number(heading.tagName[1]) > Number(before.tagName[1]) + 1
        ? [`Heading skips from ${before.tagName} to ${heading.tagName}: ${heading.textContent.trim()}`] : []
    })
  })
  problems.push(...headingProblems)
  for (const problem of problems) audit.add('Accessibility', 'Medium', problem, page.url(), source)

  const footerLevel = await page.locator('footer').getByRole('heading').first().evaluate(heading => heading.tagName)
  if (footerLevel === 'H4') {
    audit.add('Accessibility', 'Low', 'Footer landmark starts its heading groups at H4 without a higher-level footer heading.', page.url(), 'src/components/Footer.jsx:33, 42, 51')
  }
  return problems
}
