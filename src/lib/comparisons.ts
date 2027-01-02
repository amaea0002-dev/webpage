/**
 * What the comparison pages say about other companies.
 * Every statement about another product comes from that company's own public pages, listed in `sources`,
 * and was read on the `checked` date. Their products change often: reread the sources before changing a page,
 * then update `checked` and the date in app/sitemap.ts. The notes are in docs/COMPARISON-SOURCES.md.
 */
export type Comparison = {
  slug: string
  name: string
  /** The product or company in a sentence, such as "intelliflo IQ". */
  title: string
  description: string
  /** The answer in two short paragraphs, readable on its own. */
  answer: [string, string]
  rows: { question: string; amaea: string; other: string }[]
  sections: { heading: string; paragraphs: string[]; points?: string[] }[]
  together: string[]
  sources: { label: string; url: string }[]
  checked: string
}

const CHECKED = '2 January 2027'
const AMAEA_JOB = 'Keeps track of every client, review and document across the firm, and drafts the reports that come from them'
const AMAEA_START = 'Your whole client list, from your CRM, SharePoint or a spreadsheet'
const AMAEA_REVIEWS = 'Yes. Reviews due and overdue for every client, with alerts inside Amaea'
const AMAEA_REPORTS = 'Drafts of your RMAR, Consumer Duty, vulnerability and board reports'
const AMAEA_DECIDES = 'Your team. Findings and reports are there to check and sign off'

export const COMPARISONS: readonly Comparison[] = [
  {
    slug: 'amaea-vs-advisoryai',
    name: 'AdvisoryAI',
    title: 'Amaea and AdvisoryAI',
    description: 'How Amaea and AdvisoryAI differ, what AdvisoryAI’s Colin checks, and how a UK advice firm could use both.',
    answer: [
      'AdvisoryAI helps with the work around a piece of advice: meeting notes, suitability reports and, through Colin, checking the files. Amaea looks after the whole client book: who is due a review, what’s missing, and what the firm needs to report.',
      'Both can help with Consumer Duty reporting, but they start from different places. Colin builds its board report from the files it has checked. Amaea drafts its reports from your client records, reviews and documents.',
    ],
    rows: [
      { question: 'Main job', amaea: AMAEA_JOB, other: 'An “AI co-worker” for advice firms: Atlas answers questions, Evie takes meeting notes, Emma drafts suitability reports and Colin checks files' },
      { question: 'What it starts from', amaea: AMAEA_START, other: 'Meetings, documents and your back office. Colin works through the files in your review queue' },
      { question: 'Checks each suitability report', amaea: 'Not its main job. Amaea shows whether each client’s documents and reviews are in place', other: 'Yes. Colin runs 42 automated checks on each report, with suggested fixes' },
      { question: 'Tracks reviews due across the firm', amaea: AMAEA_REVIEWS, other: 'Not covered on the pages we read' },
      { question: 'Reports', amaea: AMAEA_REPORTS, other: 'A Consumer Duty board report, built from Colin’s file checks' },
      { question: 'Who decides', amaea: AMAEA_DECIDES, other: 'Your compliance officer, who reviews what Colin flags' },
    ],
    sections: [
      {
        heading: 'What is AdvisoryAI’s Colin?',
        paragraphs: [
          'Colin is AdvisoryAI’s compliance checker. It reads the files in your review queue, scores each one for risk and puts the riskiest first, so your team isn’t relying on a small sample.',
          'AdvisoryAI says Colin:',
        ],
        points: [
          'reads suitability files, fact finds, meeting notes and letter of authority packs',
          'gives each check a pass or fail, with a suggested fix',
          'looks at areas such as anti-money laundering evidence, client profiling, capacity for loss and the reasons behind a recommendation',
          'keeps an audit trail of what it checked and why it flagged it',
          'uses that trail to build a Consumer Duty board report',
        ],
      },
      {
        heading: 'How is Amaea different from Colin?',
        paragraphs: [
          'Colin starts with a file and asks whether it stands up. Amaea starts with your client list and asks what each client still needs.',
          'So Colin is the closer fit when you want every report checked before it goes out. Amaea is the closer fit when you want to know who is overdue a review, which documents are missing or which fees don’t match the signed agreement (fee checks are part of Pro).',
        ],
      },
    ],
    together: [
      'Use AdvisoryAI to write up the meeting, draft the report and check the file. Use Amaea to look after the whole client book for the rest of the year, and to draft your RMAR and Consumer Duty reports.',
    ],
    sources: [
      { label: 'AdvisoryAI: AI compliance checker (Colin)', url: 'https://advisoryai.com/product/ai-compliance-checker' },
      { label: 'AdvisoryAI: Consumer Duty', url: 'https://advisoryai.com/solutions/consumer-duty' },
    ],
    checked: CHECKED,
  },
  {
    slug: 'amaea-vs-aveni',
    name: 'Aveni',
    title: 'Amaea and Aveni',
    description: 'How Amaea and Aveni differ: checking whole advice cases and customer conversations, or keeping track of every client in the firm.',
    answer: [
      'Aveni checks advice. File Check reads a whole advice case together and shows where the documents disagree, and Detect scores customer calls and meetings. Amaea looks after the client book those cases belong to: reviews, documents, findings and reports.',
      'If your question is “was this case sound?”, that’s Aveni’s ground. If it’s “which clients need something from us?”, that’s Amaea’s.',
    ],
    rows: [
      { question: 'Main job', amaea: AMAEA_JOB, other: 'Assist handles meeting notes and report drafts, File Check reviews advice cases, and Detect scores customer conversations' },
      { question: 'What it starts from', amaea: AMAEA_START, other: 'The case files you upload to File Check, or calls and meetings in Detect' },
      { question: 'Checks each advice case', amaea: 'Not its main job. Amaea shows whether each client’s documents and reviews are in place', other: 'Yes. It reads the whole case together, against your firm’s own review questions, and links findings to their source' },
      { question: 'Tracks reviews due across the firm', amaea: AMAEA_REVIEWS, other: 'Not covered on the pages we read' },
      { question: 'Reports', amaea: AMAEA_REPORTS, other: 'Dashboards of suitability outcomes, vulnerable clients identified and file quality, by adviser and team' },
      { question: 'Who decides', amaea: AMAEA_DECIDES, other: 'A compliance reviewer, who approves, edits or overrides each outcome' },
    ],
    sections: [
      {
        heading: 'What does Aveni File Check do?',
        paragraphs: [
          'File Check brings a client’s suitability report, fact find, advice letters and supporting evidence into one review. It looks for places where they don’t match, and for missing reasons or evidence. Aveni’s target is to check every advice case, not a sample.',
          'When we looked, Aveni listed its Compliance Check as live, with a self-check for advisers and triage rules coming next.',
        ],
      },
      {
        heading: 'How is Amaea different?',
        paragraphs: [
          'A case ends when the advice is signed off. The client relationship carries on. Amaea keeps track of what comes after: the next review, the documents on file and anything that needs putting right.',
        ],
      },
    ],
    together: [
      'Use Aveni to check the quality of each case and conversation. Use Amaea to see the whole client book, keep reviews on time and draft the firm’s reports.',
    ],
    sources: [
      { label: 'Aveni: File Check', url: 'https://aveni.ai/wealth/file-check/' },
      { label: 'Aveni: Wealth', url: 'https://aveni.ai/wealth/' },
      { label: 'Aveni: Detect', url: 'https://aveni.ai/compliance/detect/' },
    ],
    checked: CHECKED,
  },
  {
    slug: 'amaea-vs-model-office',
    name: 'Model Office',
    title: 'Amaea and Model Office',
    description: 'How Amaea and Model Office differ: scoring the firm against FCA rules, or working client by client from your records.',
    answer: [
      'Model Office looks at the firm. It scores your governance, risk and compliance against FCA rules and shows you where the gaps are. Amaea looks at your clients, one by one, and shows what each of them needs.',
      'There is some overlap. Model Office also reviews client files through MOnitorAI, and both produce a Consumer Duty board report.',
    ],
    rows: [
      { question: 'Main job', amaea: AMAEA_JOB, other: 'Audits the firm against FCA rules, with scores, gap analysis and an action tracker' },
      { question: 'What it starts from', amaea: AMAEA_START, other: 'A diagnostic across six areas of the business, plus data from your back office through integrations' },
      { question: 'Checks client files', amaea: 'Shows whether each client’s documents and reviews are in place', other: 'Yes, through MOnitorAI, with a red, amber or green score' },
      { question: 'Tracks reviews due across the firm', amaea: AMAEA_REVIEWS, other: 'Not covered on the pages we read' },
      { question: 'Staff training and competence', amaea: 'Not part of Amaea', other: 'Yes. Training and competence dashboards, with CPD and complaint tracking' },
      { question: 'Reports', amaea: AMAEA_REPORTS, other: 'Audit reports and an automated Consumer Duty board report' },
    ],
    sections: [
      {
        heading: 'What does Model Office do?',
        paragraphs: [
          'Model Office is a governance, risk and compliance platform for financial services firms, including advice, mortgage and protection firms and networks. It benchmarks the firm in areas such as strategy, client engagement, Consumer Duty, systems and people, then suggests how to improve each score.',
          'MOnitorAI, part of the platform, reviews client files and policy documents and checks the quality of client data.',
        ],
      },
      {
        heading: 'How is Amaea different?',
        paragraphs: [
          'A firm’s score tells you how you’re doing. Amaea has a health score too, but it’s built from your clients, so you can open it and see which client, which review and which document is behind it.',
        ],
      },
    ],
    together: [
      'Use Model Office to assess how the firm is run, including your people and policies. Use Amaea for the day-to-day work on each client, and the reports that come from it.',
    ],
    sources: [
      { label: 'Model Office: home', url: 'https://www.model-office.co.uk/' },
      { label: 'Model Office: the platform', url: 'https://www.model-office.co.uk/model-office/' },
      { label: 'Model Office: MOnitorAI', url: 'https://www.model-office.co.uk/model-office/monitor.php' },
    ],
    checked: CHECKED,
  },
  {
    slug: 'amaea-vs-intelliflo-iq',
    name: 'intelliflo IQ',
    title: 'Amaea and intelliflo IQ',
    description: 'How Amaea and intelliflo IQ differ, which IQ assistants were live in January 2027, and how Amaea works alongside Intelliflo Office.',
    answer: [
      'intelliflo IQ is a set of AI assistants inside intelliflo office, each helping with one stage of giving advice. Amaea is a separate compliance tool that works alongside your back office, bringing client records from Intelliflo together with the documents in SharePoint.',
      'You don’t have to choose between Amaea and Intelliflo Office. Your back office stays where it is.',
    ],
    rows: [
      { question: 'Main job', amaea: AMAEA_JOB, other: 'AI assistants for the admin around advice, from preparing for the meeting to checking the file' },
      { question: 'Where it works', amaea: 'In its own app, connected to Intelliflo Office and SharePoint', other: 'Inside intelliflo office' },
      { question: 'What was live when we looked', amaea: 'See our features and pricing pages', other: 'IQ Engage (meetings and notes) and IQ Suitability (report drafts)' },
      { question: 'Compliance', amaea: 'Findings, missing documents, reviews and reports for every client', other: 'IQ Quality, to check files, was listed for December 2026. IQ Compliance, for oversight of the whole firm, was listed for January 2027' },
      { question: 'Tracks reviews due across the firm', amaea: AMAEA_REVIEWS, other: 'Not covered on the IQ pages we read. Ask intelliflo what intelliflo office itself offers' },
      { question: 'Cost', amaea: 'Priced by the size of your firm, with set-up included', other: 'On top of the standard intelliflo office licence' },
    ],
    sections: [
      {
        heading: 'What is intelliflo IQ?',
        paragraphs: [
          'IQ Engage records and writes up client meetings, then updates the client record once you approve it. IQ Suitability drafts the suitability report from that record. More assistants are on the way, including IQ Quality for checking files and IQ Compliance for a view across the firm.',
          'intelliflo’s own pages gave slightly different dates for these when we looked, so ask intelliflo what’s available today.',
        ],
      },
      {
        heading: 'How is Amaea different?',
        paragraphs: [
          'A back office holds what someone typed in. The client file holds what was agreed. Amaea puts the two side by side, so you can find the gaps between them.',
          'For example, on the Pro plan Amaea compares the fee in a client’s signed agreement with the fee in your records, and shows you where they don’t match.',
        ],
      },
    ],
    together: [
      'Keep Intelliflo Office as your back office, and use IQ to save time on meetings and reports. Use Amaea to check that every client’s reviews, documents and records are in order.',
    ],
    sources: [
      { label: 'intelliflo: AI for financial advisers', url: 'https://www.intelliflo.com/financial-advice-software/artificial-intelligence/' },
      { label: 'intelliflo: IQ assistants', url: 'https://www.intelliflo.com/nextgen/iq-assistants/' },
    ],
    checked: CHECKED,
  },
  {
    slug: 'amaea-vs-fintel',
    name: 'Fintel',
    title: 'Amaea and Fintel (Simplybiz and threesixty)',
    description: 'How Amaea differs from Fintel’s compliance services, including Simplybiz Navigator, and how a UK advice firm could use both.',
    answer: [
      'Fintel owns Simplybiz and threesixty, which give advice firms compliance and business support. Simplybiz offers helpdesks, file reviews and audits, and its members also have Navigator, an online compliance hub. Amaea is software only, and works from your own client records and documents.',
      'This is the closest overlap of our comparisons, because Navigator also covers client reviews and vulnerable clients. The main difference is that Fintel’s brands bring compliance experts, and Amaea brings the evidence together for yours.',
    ],
    rows: [
      { question: 'Main job', amaea: AMAEA_JOB, other: 'Compliance support and services from experts, with Navigator as an online hub for managing compliance tasks' },
      { question: 'What it starts from', amaea: AMAEA_START, other: 'Navigator brings together your monitoring plan, registers, client review activity and file review results' },
      { question: 'Checks client files', amaea: 'Shows whether each client’s documents and reviews are in place', other: 'Yes. Simplybiz offers file reviews by its advice quality team, before or after the sale' },
      { question: 'Tracks client reviews', amaea: AMAEA_REVIEWS, other: 'Yes. Navigator monitors client review activity' },
      { question: 'Compliance experts to call', amaea: 'No. Amaea supports your own compliance team or consultant', other: 'Yes. Helpdesks for FCA, DWP and HMRC rules, plus audits and consultancy' },
      { question: 'Reports', amaea: AMAEA_REPORTS, other: 'Navigator has risk dashboards, file review trends and Consumer Duty information' },
    ],
    sections: [
      {
        heading: 'What does Fintel offer advice firms?',
        paragraphs: [
          'Simplybiz describes Navigator as a single hub for your compliance responsibilities: a monitoring plan, registers, an audit trail, client reviews, vulnerable clients, file reviews and training records.',
          'In September 2026, Fintel also said it had launched an AI-enabled compliance and oversight platform for adviser firms. We couldn’t find a product page with the details, so ask Simplybiz or threesixty what it includes.',
        ],
      },
      {
        heading: 'How is Amaea different?',
        paragraphs: [
          'Amaea reads the documents behind each client, once your firm has approved it, and links every answer to where it came from. Ask which client agreements are unsigned and you get the list, with the evidence.',
        ],
      },
    ],
    together: [
      'Keep the experts you trust for advice, audits and file reviews. Use Amaea to keep your client records and evidence in order, so those conversations start from the facts.',
    ],
    sources: [
      { label: 'Simplybiz: Navigator', url: 'https://www.simplybiz.co.uk/what-we-do/regulatory-expertise/navigator' },
      { label: 'Simplybiz: compliance services', url: 'https://www.simplybiz.co.uk/services/compliance/' },
      { label: 'Simplybiz: Navigator launch', url: 'https://simplybiz.co.uk/media/news/simplybiz-launches-navigator-a-bespoke-compliance-digitisation-tool-for-its-member-firms' },
      { label: 'Fintel: half year results, September 2026', url: 'https://www.wearefintel.com/newsroom/half-year-results-for-the-six-months-ended-30-june-2026/' },
    ],
    checked: CHECKED,
  },
]
