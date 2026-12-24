// Service pages for WashingtonBookkeeper.com (/services/<slug>) and the homepage service cards.
// Washington rules were checked against official sources in December 2026 — see `sources`.
// HR/payroll prices match b2bsolutions.biz; bookkeeping prices live in ./pricing.ts.

export interface ServicePage {
  slug: string;
  name: string;
  /** Homepage card copy. */
  card: string;
  /** SVG path for the 24x24 icon. */
  icon: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  cta: { label: string; href: string };
  includedHeading: string;
  included: { title: string; body: string }[];
  washingtonHeading: string;
  washington: { title: string; body: string }[];
  pricingHeading: string;
  pricing: string[];
  pricingLink?: { label: string; href: string };
  faqs: { q: string; a: string }[];
  note?: string;
  sources: { label: string; url: string }[];
}

export const servicePages: ServicePage[] = [
  {
    slug: 'bookkeeping',
    name: 'Bookkeeping',
    card: 'Transactions recorded through the month, every account reconciled, and statements you can read.',
    icon: 'M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h11M9 8h6',
    seoTitle: 'Monthly Bookkeeping Services in Washington State',
    metaDescription:
      'Monthly bookkeeping for Washington small businesses: transactions recorded all month, accounts reconciled, revenue tracked for B&O. Flat plans from $250.',
    h1: 'Monthly bookkeeping, kept current all month long',
    intro: [
      "Books done once a year tell you what already happened. We record your transactions throughout the month, so when you ask how the business is doing, there's a real answer.",
      'You get one flat monthly fee, reconciled accounts and a summary in plain language.',
    ],
    cta: { label: 'Start now', href: '/start' },
    includedHeading: 'What happens every month',
    included: [
      { title: 'Transactions recorded', body: "Income and expenses categorized the same way each time. If we don't recognize something, we ask you instead of guessing." },
      { title: 'Accounts reconciled', body: 'Bank, credit card and loan accounts matched to their statements, so duplicates and missed charges get caught.' },
      { title: 'Statements delivered', body: 'A profit & loss and balance sheet each month, with a short summary of what changed.' },
      { title: 'Invoices and bills', body: 'On the Complete plan, we also handle accounts receivable and accounts payable.' },
      { title: 'Your software', body: 'QuickBooks Online, Xero, Wave or FreshBooks. We can work in yours or help you set one up.' },
      { title: 'Year-end hand-off', body: 'Organized books for your CPA or tax preparer, and we answer their questions directly.' },
    ],
    washingtonHeading: 'Books that fit how Washington taxes you',
    washington: [
      { title: 'B&O is on gross receipts', body: 'The state taxes what you bring in, by classification, not what you keep. Your income accounts need to be set up that way.' },
      { title: 'Sales tax held separately', body: "Tax you collect isn't income. We keep it as a liability so you know what's yours to spend." },
      { title: 'City B&O where it applies', body: 'Olympia, Lacey, Tumwater and Tacoma have their own B&O taxes, so we track revenue by city and file those returns on Standard plans and up.' },
    ],
    pricingHeading: 'Flat plans from $250 a month',
    pricing: [
      'Essentials $250, Standard $500, Advanced $750 and Complete $1,000 a month.',
      'Standard and up include state excise, sales tax and city B&O reporting.',
      'Your plan depends on how many accounts you run, not on hours.',
      'Behind on your books? Cleanup is quoted once, as a project.',
    ],
    pricingLink: { label: 'Compare all plans', href: '/pricing' },
    faqs: [
      { q: 'Do you handle my excise, sales tax and city B&O reporting?', a: 'Yes, on Standard ($500), Advanced ($750) and Complete ($1,000) plans. On Essentials, we can quote it as an add-on.' },
      { q: 'What do you need from me each month?', a: "Access to your accounts or statements, plus quick answers when we ask about a transaction we don't recognize." },
      { q: 'I only have one bank account. Is this overkill?', a: 'No. The Essentials plan is built for one bank account, one credit card and no loans.' },
      { q: "I'm months behind. Can I still start?", a: 'Yes. We quote the catch-up work as a separate project, then keep you current on a monthly plan.' },
    ],
    sources: [],
  },
  {
    slug: 'payroll',
    name: 'Payroll',
    card: 'Each pay run prepared and submitted for you, with Washington reporting kept on schedule.',
    icon: 'M3 7h18v11H3zM12 10a2.5 2.5 0 100 5 2.5 2.5 0 000-5M6 10v.01M18 15v.01',
    seoTitle: 'Small Business Payroll Services in Washington State',
    metaDescription:
      'Payroll administration for Washington small businesses: pay runs, new hires, and L&I, ESD, Paid Leave and WA Cares reporting. From $250/month for 2 employees.',
    h1: 'Payroll run for you, with Washington reporting handled',
    intro: [
      'Paying people in Washington means more than cutting checks. There are hours to report to L&I, wages to report to ESD, and Paid Leave and WA Cares premiums to withhold.',
      'You send us the hours. We prepare the payroll, check it and submit it through our payroll partner.',
    ],
    cta: { label: 'Ask about payroll', href: '/contact' },
    includedHeading: 'What we take off your desk',
    included: [
      { title: 'Every pay run', body: 'Hours, pay changes and deductions entered and reviewed before anything is submitted.' },
      { title: 'New hires set up', body: 'New employees added correctly before their first check, including new-hire reporting.' },
      { title: 'State registrations', body: 'We help make sure your Washington employer accounts are in place before the first payroll.' },
      { title: 'Quarterly reporting', body: 'L&I, unemployment, Paid Leave and WA Cares reports kept on schedule.' },
      { title: 'Year-end W-2 review', body: 'Names, addresses and totals checked before W-2s go out.' },
      { title: 'Payroll in your books', body: 'If we also keep your books, wages and payroll taxes land in the right accounts.' },
    ],
    washingtonHeading: 'What Washington employers have to keep up with',
    washington: [
      { title: 'Four quarterly deadlines', body: 'L&I and ESD reports are due April 30, July 31, October 31 and January 31. Unemployment is one ESD report; Paid Leave and WA Cares are combined on another.' },
      { title: '$17.73 minimum wage in 2027', body: 'The state minimum rises from $17.13 on January 1, 2027. Some cities set theirs higher.' },
      { title: 'Paid Leave premium goes to 1.2%', body: "The rate rises from 1.13% on January 1, 2027. You can't go back later and withhold premiums you missed, so the change has to be right on the first check." },
    ],
    pricingHeading: 'Two ways to add payroll',
    pricing: [
      'HR & Payroll plan: $250 a month for your first 2 employees, plus $50 for each additional employee, up to 15. One-time onboarding is $500.',
      'Included with bookkeeping: Advanced and Complete plans cover biweekly payroll for up to 5 employees.',
      'Weekly payroll adds $75 a month. For 16 or more employees, we quote it.',
      "The payroll provider's own fees are separate and paid directly to the provider.",
    ],
    pricingLink: { label: 'See bookkeeping plans', href: '/pricing' },
    faqs: [
      { q: 'Who actually moves the money?', a: 'Our payroll partner, Cascade Payroll, moves the money and files the payroll taxes. We handle everything up to that point and are your contact for questions. We also support Gusto.' },
      { q: 'Do you run QuickBooks Payroll?', a: 'No. We work with Cascade Payroll and Gusto.' },
      { q: 'Can I get payroll without the HR plan?', a: 'Yes, if we keep your books. Payroll on its own is offered to bookkeeping clients; otherwise it comes with the HR & Payroll plan.' },
    ],
    sources: [
      { label: 'L&I — quarterly report due dates', url: 'https://lni.wa.gov/insurance/quarterly-reports/file-quarterly-reports/' },
      { label: 'ESD — quarterly tax and wage reports', url: 'https://esd.wa.gov/employer-requirements/quarterly-reports/how-file-your-quarterly-tax-and-wage-reports' },
      { label: 'L&I — 2027 minimum wage', url: 'https://www.lni.wa.gov/news-events/article/26-17' },
      { label: 'Paid Leave — 2027 premiums', url: 'https://paidleave.wa.gov/updates' },
    ],
  },
  {
    slug: 'hr',
    name: 'HR',
    card: 'Handbooks, hiring paperwork and a person to call when an employee question comes up.',
    icon: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7M2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 6.5M18 14.5a6.5 6.5 0 013.5 5.5',
    seoTitle: 'HR Services for Washington Small Businesses',
    metaDescription:
      'Outsourced HR for Washington small businesses: handbooks, onboarding, offboarding and L&I rules, with payroll included. From $250/month for 2 employees.',
    h1: 'HR help for businesses too small for an HR department',
    intro: [
      'Your first few hires bring the same Washington rules bigger companies have whole departments for. Most owners find out about them one problem at a time.',
      'We set up the paperwork, keep it current and pick up the phone when something comes up.',
    ],
    cta: { label: 'Ask about HR', href: '/contact' },
    includedHeading: 'What we handle',
    included: [
      { title: 'Employee handbook', body: 'Written policies based on our Washington template and updated as the rules change.' },
      { title: 'Onboarding', body: 'Offer paperwork, required notices and forms done the same way for every hire.' },
      { title: 'Offboarding', body: 'Documentation and final steps organized when someone leaves or has to be let go.' },
      { title: 'Hiring support', body: 'Help with job postings, screening applicants and structuring interviews.' },
      { title: 'Everyday questions', body: 'Advisory time each month for scheduling, performance, leave and policy questions.' },
      { title: 'Payroll built in', body: 'The monthly plan includes payroll administration and state reporting.' },
    ],
    washingtonHeading: 'Washington rules that catch small employers',
    washington: [
      { title: 'Paid sick leave from day one', body: 'Employees earn at least 1 hour for every 40 hours worked, including part-time and seasonal staff. Up to 40 unused hours carry over each year.' },
      { title: 'Job protection reaches smaller teams', body: 'For most employers, Paid Leave job protection drops to 15 or more employees on January 1, 2027, and to 8 or more in 2028.' },
      { title: 'New hires reported in 20 days', body: 'Washington requires new and returning hires to be reported to the state within 20 days, on top of I-9s and sick leave notices.' },
    ],
    pricingHeading: 'One monthly plan for HR and payroll',
    pricing: [
      '$250 a month for your first 2 employees, plus $50 for each additional employee, up to 15.',
      'Includes 2 hours of HR advice a month, or 3 hours with 11 to 15 employees.',
      'One-time onboarding is $500. A handbook is $500, or included with a 12-month commitment.',
      'Custom policies and extra work are $100 an hour. For 16 or more employees, we quote it.',
      'Payroll provider fees are separate and paid directly to the provider.',
    ],
    faqs: [
      { q: 'How much would it cost for 6 employees?', a: '$450 a month: $250 for the first 2 employees and $50 each for the other 4. Provider fees and one-time onboarding are separate.' },
      { q: 'Is this legal advice?', a: "No. We help you put good practices in place and keep up with the rules. We're not a law firm, and we'll tell you when a situation calls for an employment attorney." },
      { q: 'What if I cancel a 12-month commitment early?', a: 'The handbook fee and any other fees we waived become due.' },
    ],
    note: 'General information, not legal advice.',
    sources: [
      { label: 'L&I — paid sick leave', url: 'https://lni.wa.gov/workers-rights/leave/paid-sick-leave/paid-sick-leave-minimum-requirements' },
      { label: 'Paid Leave — job protection', url: 'https://paidleave.wa.gov/job-protection/' },
      { label: 'Washington DOR — hiring employees', url: 'https://dor.wa.gov/manage-business/grow-business/hiring-employees' },
    ],
  },
  {
    slug: 'admin-support',
    name: 'Admin support',
    card: 'Scheduling, data entry, documents and email, without hiring someone to do it.',
    icon: 'M8 4h8v3H8zM8 5.5H5V21h14V5.5h-3M8.5 13l2 2 4.5-4.5',
    seoTitle: 'Administrative Support for Washington Small Businesses',
    metaDescription:
      'Office help for Washington small businesses without adding an employee: scheduling, data entry, email, documents and records. Pay for the hours you use.',
    h1: 'Office help without adding an employee',
    intro: [
      "Some work isn't hard, it just never gets done: the inbox, the filing, the spreadsheet nobody has updated since spring.",
      'Our team takes on the back-office jobs you keep putting off, for as many or as few hours as you need.',
    ],
    cta: { label: 'Tell us what you need', href: '/contact' },
    includedHeading: 'Work you can hand us',
    included: [
      { title: 'Calendar and scheduling', body: 'Appointments booked, conflicts sorted out and reminders sent.' },
      { title: 'Email and correspondence', body: 'Messages sorted, routine replies drafted and follow-ups tracked.' },
      { title: 'Data entry', body: 'Customer lists, spreadsheets and CRM records brought up to date.' },
      { title: 'Documents and files', body: 'Forms, letters and procedures prepared, and files put where you can find them.' },
      { title: 'Meetings', body: 'Coordination beforehand, then notes and action items afterward.' },
      { title: 'Travel', body: 'Arrangements made and kept in one place.' },
    ],
    washingtonHeading: 'A Washington team that already knows your business',
    washington: [
      { title: 'On-site when it helps', body: 'We can come to you in the Olympia, Rochester, Centralia and Chehalis area, and work remotely across the state.' },
      { title: 'Connected to your books', body: 'If we also do your bookkeeping or payroll, missing receipts and paperwork get handled by the same team.' },
      { title: 'State paperwork is familiar', body: 'Licenses, renewals and agency mail are things we work with regularly.' },
    ],
    pricingHeading: 'Pay for the time you use',
    pricing: [
      'Hourly help for one-off projects, or a regular monthly arrangement.',
      'We agree on the tasks, hours and turnaround before work starts.',
      'Tell us what you need, and we give you a rate up front.',
    ],
    faqs: [
      { q: 'Do I need to commit to a set number of hours?', a: 'No. You can use us for a single project or set up regular hours.' },
      { q: 'What systems can you work in?', a: "Microsoft 365, Google Workspace and most calendar, CRM and project tools. If yours is new to us, we'll learn it." },
      { q: 'How do we get started?', a: 'Send us a short list of what is piling up. We talk it through, agree on access and priorities, and start there.' },
    ],
    sources: [],
  },
];
