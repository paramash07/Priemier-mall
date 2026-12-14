import { mkdir, readdir, writeFile } from 'node:fs/promises'
import { dirname, join, relative } from 'node:path'

const severityOrder = ['Critical', 'High', 'Medium', 'Low']
const clean = text => String(text ?? '').replace(/\x1b\[[0-9;]*m/g, '').replace(/\s+/g, ' ').trim()
const cell = text => clean(text).replaceAll('|', '\\|')

function sourceReference(source, reportLink) {
  if (!source) return '—'
  const mapped = source.match(/(?:https?:\/\/[^/]+\/)?(src\/[^?:\s)]+)(?:\?[^:\s)]*)?:(\d+)/)
  if (!mapped) return cell(source)
  const [, file, line] = mapped
  return `[${file}:${line}](${reportLink(file)}#L${line})`
}

function failureSeverity(title, findings) {
  for (const severity of ['Critical', 'High', 'Medium']) {
    if (findings.some(finding => finding.severity === severity)) return severity
  }
  return title.includes('responsive layout') ? 'Medium' : 'High'
}

export default class WebsiteQAReporter {
  constructor({ outputRoot, htmlFolder }) {
    this.outputRoot = outputRoot
    this.htmlFolder = htmlFolder
    this.tests = []
    this.findings = new Map()
    this.globalErrors = []
  }

  onBegin(config) {
    this.projects = config.projects.map(({ name, use }) => ({
      name, viewport: use.viewport, browser: use.channel || use.browserName, baseURL: use.baseURL
    }))
  }

  onError(error) {
    this.globalErrors.push(clean(error.message || error.stack))
  }

  onTestEnd(test, result) {
    const project = test.parent.project().name
    const audit = result.attachments.find(item => item.name === 'qa-findings')
    const findings = audit?.body ? JSON.parse(audit.body.toString()) : []
    for (const finding of findings) {
      const key = JSON.stringify(finding)
      const current = this.findings.get(key) || { ...finding, projects: new Set() }
      current.projects.add(project)
      this.findings.set(key, current)
    }
    this.tests.push({
      project,
      title: test.title,
      status: result.status,
      severity: result.status === 'passed' ? 'Passed' : failureSeverity(test.title, findings),
      reference: `${relative(process.cwd(), test.location.file).replaceAll('\\', '/')}:${test.location.line}`,
      errors: result.errors.map(error => clean(error.message || error.stack)),
      artifacts: result.attachments.filter(item => item.path && ['image/png', 'application/zip'].includes(item.contentType))
    })
  }

  async onEnd(run) {
    const reportPath = join(this.outputRoot, 'WEBSITE-QA-REPORT.md')
    const reportLink = path => relative(dirname(reportPath), path).replaceAll('\\', '/')
    const tests = this.tests.sort((a, b) => a.project.localeCompare(b.project) || a.title.localeCompare(b.title))
    const passed = tests.filter(test => test.status === 'passed')
    const failed = tests.filter(test => !['passed', 'skipped'].includes(test.status))
    const skipped = tests.filter(test => test.status === 'skipped')
    const allFindings = [...this.findings.values()].sort((a, b) => severityOrder.indexOf(a.severity) - severityOrder.indexOf(b.severity))
    const lines = [
      '# Kumbakonam Premier Mall — website QA report',
      '',
      `- **Result**: ${run.status.toUpperCase()} · ${passed.length} passed · ${failed.length} failed · ${skipped.length} skipped`,
      `- **Site**: ${this.projects[0]?.baseURL}`,
      `- **Browser**: ${this.projects[0]?.browser}`,
      '- **Viewports**: ' + this.projects.map(({ viewport }) => `${viewport.width} × ${viewport.height}`).join(', '),
      '- **Scope**: Browser QA for Home, Stores, Dining, and Entertainment. Internal destinations linked from the header and footer were also opened.',
      `- **Reports**: [Playwright HTML report](${reportLink(join(this.htmlFolder, 'index.html'))}). Failure screenshots and traces are also available in that report.`,
      '',
      '## Severity summary',
      '',
      'Finding counts below are deduplicated by issue and URL. Failed test counts are separate because an issue can affect several viewports.',
      '',
      '| Severity | Count |',
      '|---|---:|',
      ...severityOrder.map(severity => `| ${severity} | ${allFindings.filter(item => item.severity === severity).length} |`),
      `| Passed | ${passed.length} tests |`,
      '',
      'Critical covers uncaught runtime errors. High covers unexpected local console or network errors. Medium covers rendering, image, or accessibility failures. Low covers warnings and explicitly identified external services or browser cancellations.',
      '',
      '## Failed tests',
      ''
    ]

    if (this.globalErrors.length) {
      lines.push(...this.globalErrors.map(error => `- **Critical — Runner error**. ${error}`), '')
    }
    if (failed.length) {
      for (const { project, title, status, severity, reference, errors, artifacts } of failed) {
        lines.push(`### ${severity} — ${title} [${project}]`, '', `Status: ${status}. Test: \`${reference}\`.`, '')
        for (const error of errors) lines.push(`- ${error}`)
        for (const artifact of artifacts) lines.push(`- [${artifact.name}](<${reportLink(artifact.path)}>)`)
        lines.push('')
      }
    } else if (!this.globalErrors.length) {
      lines.push('None.', '')
    }

    const findingSections = [
      ['Broken images and paths', ['Broken image']],
      ['Console errors and JavaScript exceptions', ['Console error', 'JavaScript exception']],
      ['Failed network requests and HTTP errors', ['Network failure', 'HTTP error']],
      ['Responsive layout problems', ['Responsive layout']],
      ['Accessibility findings', ['Accessibility']],
      ['Warnings', ['Warning']]
    ]
    for (const [heading, types] of findingSections) {
      const list = allFindings.filter(row => types.includes(row.type))
      lines.push(`## ${heading}`, '')
      if (!list.length) {
        lines.push('None observed.', '')
        continue
      }
      lines.push('| Severity | Finding | URL / asset | Viewports | Application source |', '|---|---|---|---|---|')
      for (const row of list) {
        lines.push(`| ${row.severity} | ${cell(row.text)} | ${cell(row.url)} | ${[...row.projects].sort().join(', ')} | ${sourceReference(row.source, reportLink)} |`)
      }
      lines.push('')
    }

    const screenshots = await readdir(join(this.outputRoot, 'screenshots')).catch(error => {
      if (error.code === 'ENOENT') return []
      throw error
    })
    const captures = tests.flatMap(test => test.artifacts).filter(artifact => /^(home|stores|dining|entertainment)-(desktop|mobile)\.png$/.test(artifact.name))
    const captureNames = new Set(captures.map(artifact => artifact.name))
    lines.push('## Screenshots from this run', '')
    const produced = screenshots.filter(name => captureNames.has(name))
    lines.push(...(produced.length ? produced.map(name => `- [${name}](screenshots/${name})`) : ['None captured.']), '')
    lines.push('## Passed tests', '')
    if (passed.length) {
      lines.push('| Project | Check | Result |', '|---|---|---|',
        ...passed.map(test => `| ${test.project} | ${cell(test.title)} | Passed |`), '')
    } else {
      lines.push('None.', '')
    }
    lines.push('## Rerun', '', '```powershell', 'npx playwright install chromium',
      `$env:PLAYWRIGHT_BASE_URL = '${this.projects[0]?.baseURL}'`,
      `$env:PLAYWRIGHT_OUTPUT_ROOT = '${this.outputRoot}'`,
      `$env:PLAYWRIGHT_HTML_REPORT = '${this.htmlFolder}'`,
      'npm run test:e2e', `npm run test:e2e:report -- ${this.htmlFolder}`, '```', '')

    await mkdir(dirname(reportPath), { recursive: true })
    await writeFile(reportPath, lines.join('\n'), 'utf8')
  }
}
