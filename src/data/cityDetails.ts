// Researched local detail for each city page, keyed by CityPage.slug. Checked December 2026.
// Sales tax rates are Washington DOR rates for January 1 - March 31, 2027. Update them each quarter
// from https://dor.wa.gov (Local Sales & Use Tax Rates) and change `ratePeriod` below.

export const ratePeriod = 'January 1 to March 31, 2027';

export interface CityDetails {
  economy: { heading: string; body: string[]; stats: { figure: string; label: string }[]; statsNote: string };
  salesTax: { heading: string; intro: string; rows: { place: string; code: string; rate: string }[] };
  calendar: { heading: string; items: { when: string; what: string }[] };
  sources: { label: string; url: string }[];
}

const salesTaxSource = {
  label: 'Washington DOR — local sales tax rates, Quarter 1 2027',
  url: 'https://dor.wa.gov/sites/default/files/2026-11/Q127_LSU-flyer-by-county.pdf',
};
const thurstonJobs = { label: 'Employment Security Department — Thurston County profile', url: 'https://esd.wa.gov/node/246' };
const lewisJobs = { label: 'Employment Security Department — Lewis County profile', url: 'https://esd.wa.gov/node/301' };

export const cityDetails: Record<string, CityDetails> = {
  'olympia-wa': {
    economy: {
      heading: 'A capital city runs on contracts and paydays',
      body: [
        "About one in three jobs in Thurston County is a government job. That shapes small business here even if you never sell to the state: lunch traffic, office services, consulting and trades all follow the agencies.",
        "If you do sell to an agency, you may finish the work weeks before you're paid. We track what's been billed, what's late and what's coming, so a slow payment doesn't turn into a missed payroll.",
      ],
      stats: [
        { figure: '43,847', label: 'government jobs' },
        { figure: '17,142', label: 'health care and social assistance jobs' },
        { figure: '12,173', label: 'retail jobs' },
      ],
      statsNote: 'Thurston County, 2025 averages.',
    },
    salesTax: {
      heading: 'Three neighboring cities, two sales tax rates',
      intro: 'Sales tax is generally based on where your customer receives the item or where the work is done. A delivery across the city line can change the rate.',
      rows: [
        { place: 'Olympia', code: '3403', rate: '10.01%' },
        { place: 'Lacey', code: '3402', rate: '9.81%' },
        { place: 'Tumwater', code: '3406', rate: '9.81%' },
        { place: 'Yelm', code: '3407', rate: '9.61%' },
      ],
    },
    calendar: {
      heading: 'Olympia B&O dates',
      items: [
        { when: 'April 30', what: 'Annual city B&O return for the year before. This is the usual schedule if you gross under $750,000 in Olympia.' },
        { when: 'April 30, July 31, October 31, January 31', what: 'Quarterly returns, for businesses above $750,000.' },
        { when: 'If you file late', what: 'The city adds a 9% penalty that grows to 19% and then 29%, plus interest.' },
      ],
    },
    sources: [
      { label: 'City of Olympia — B&O taxes', url: 'https://www.olympiawa.gov/business/business___occupation_(b_o)_taxes.php' },
      { label: 'City of Lacey — filing B&O taxes', url: 'https://cityoflacey.org/business/filing-bo-taxes/' },
      { label: 'The JOLT News — Tumwater B&O ordinance', url: 'https://www.thejoltnews.com/stories/tumwater-city-council-approves-ordinance-expanding-coverage-of-business-and-occupation-tax,34080' },
      { label: 'Olympia Municipal Code 3.62 (downtown improvement area)', url: 'https://www.codepublishing.com/WA/Olympia/html/Olympia03/Olympia0362.html' },
      salesTaxSource,
      thurstonJobs,
    ],
  },
  'tacoma-wa': {
    economy: {
      heading: 'More than 100,000 jobs, and a lot of small businesses behind them',
      body: [
        'Health care, the port and Joint Base Lewis-McChord anchor the area, and Tacoma’s small businesses fill in around them: shops and restaurants in the neighborhood business districts, trades, clinics, trucking and rentals.',
        'Many Tacoma businesses also work in Seattle, Lakewood or Olympia. Each job outside the city needs to be separated from Tacoma income, or the city return ends up wrong.',
      ],
      stats: [
        { figure: '100,000+', label: 'jobs located in Tacoma' },
        { figure: '348,800', label: 'jobs in Pierce County, October 2026' },
        { figure: '25–30%', label: 'of working Pierce County residents commute to King County' },
      ],
      statsNote: 'City of Tacoma (2024) and Employment Security Department.',
    },
    salesTax: {
      heading: 'Sales tax at 10.5%',
      intro: 'On a $1,000 taxable sale in Tacoma, $105 of what the customer pays belongs to someone else. We hold it as a liability so it never looks like income. Rates drop quickly as you head south.',
      rows: [
        { place: 'Tacoma', code: '2717', rate: '10.50%' },
        { place: 'Olympia', code: '3403', rate: '10.01%' },
        { place: 'Lacey', code: '3402', rate: '9.81%' },
      ],
    },
    calendar: {
      heading: 'Tacoma license dates',
      items: [
        { when: 'January 31', what: 'City business license renewal is due. The license runs January through December, and late payments are penalized.' },
        { when: 'New for 2027', what: 'Tacoma redesigned its license fees. The city expects 72% of businesses to pay less, and those grossing more than $5 million to pay more.' },
        { when: 'When you buy another rental', what: 'Add it to your license. One license covers every Tacoma property held by the same legal entity, but each entity needs its own.' },
      ],
    },
    sources: [
      { label: 'City of Tacoma — tax and license', url: 'https://tacoma.gov/government/departments/finance/taxes-and-licenses/' },
      { label: 'City of Tacoma — economic baseline conditions (2024)', url: 'https://cityoftacoma.org/UserFiles/Servers/Server_6/File/cms/Planning/Comprehensive%20Plan/2024%20Update/07-%20Economic%20Development%20-%20Baseline%20conditions%20Draft.pdf' },
      { label: 'Employment Security Department — Pierce County profile', url: 'https://esd.wa.gov/node/307' },
      salesTaxSource,
    ],
  },
  'centralia-wa': {
    economy: {
      heading: 'Outlets, antiques and everyone on I-5',
      body: [
        'Centralia sits about halfway between Seattle and Portland. The outlet stores bring people off the freeway, and the antique and specialty shops downtown give them a reason to stay for lunch.',
        'That traffic rises and falls with weekends, weather and holidays. Your books should show which months carry the year, so you order and schedule for the season ahead instead of the one that just ended.',
      ],
      stats: [
        { figure: '3,780', label: 'retail jobs' },
        { figure: '2,466', label: 'lodging and food service jobs' },
        { figure: '4,326', label: 'health care and social assistance jobs' },
      ],
      statsNote: 'Lewis County, 2025 averages.',
    },
    salesTax: {
      heading: 'Centralia sales tax goes up January 1',
      intro: 'The rate rises from 8.4% to 8.5% on January 1, 2027. Update your register, online store and invoice templates before the first sale of the year. If you undercharge, the difference comes out of your pocket.',
      rows: [
        { place: 'Centralia', code: '2101', rate: '8.50%' },
        { place: 'Chehalis', code: '2102', rate: '8.40%' },
        { place: 'Unincorporated Lewis County', code: '2100', rate: '8.00%' },
      ],
    },
    calendar: {
      heading: 'What to watch in Centralia',
      items: [
        { when: 'January 1, 2027', what: 'The new 8.5% sales tax rate starts. The state B&O rate for retailers also rises to 0.5%.' },
        { when: 'December 2026', what: 'The city council passed its budget without new business taxes, after debating a city B&O tax and a square footage tax.' },
        { when: 'During 2027', what: 'The square footage tax was tabled, not ruled out. If it comes back, we can help you estimate the cost from your own numbers.' },
      ],
    },
    sources: [
      { label: 'The Chronicle — Centralia council balances budget without new taxes', url: 'https://www.chronline.com/stories/centralia-city-council-balances-budget-without-new-taxes,413571' },
      { label: 'The Chronicle — Centralia B&O and square footage tax proposals', url: 'https://www.chronline.com/stories/indecision-once-again-centralia-council-delays-final-decisions-for-balancing-budget,412432' },
      salesTaxSource,
      lewisJobs,
    ],
  },
  'chehalis-wa': {
    economy: {
      heading: 'A place that still makes and moves things',
      body: [
        'Wood products account for about half of the manufacturing jobs in Lewis County, and wholesale trade jobs nearly doubled between 2019 and 2024. The Chehalis Industrial Park, just south of the city off I-5, is a big part of that picture.',
        'Contractors, machine shops, haulers and suppliers all work around those plants. They tend to have the same bookkeeping problem: large bills up front, payment later, and equipment that has to earn its keep.',
      ],
      stats: [
        { figure: '3,413', label: 'manufacturing jobs' },
        { figure: '1,320', label: 'wholesale trade jobs, September 2026' },
        { figure: '1,400', label: 'construction jobs, September 2026' },
      ],
      statsNote: 'Lewis County. Manufacturing is the 2025 average.',
    },
    salesTax: {
      heading: 'One crew, five possible rates',
      intro: 'A Chehalis contractor can work under several rates in the same week. We set up each job with its location code so the right rate goes on the invoice and the return.',
      rows: [
        { place: 'Chehalis', code: '2102', rate: '8.40%' },
        { place: 'Centralia', code: '2101', rate: '8.50%' },
        { place: 'Napavine', code: '2105', rate: '8.10%' },
        { place: 'Unincorporated Lewis County', code: '2100', rate: '8.00%' },
        { place: 'Olympia', code: '3403', rate: '10.01%' },
      ],
    },
    calendar: {
      heading: 'Chehalis costs to plan for',
      items: [
        { when: 'When you open', what: 'The city license endorsement is $50 to apply. Home businesses need one too.' },
        { when: 'Every year', what: 'Renewal is $20.' },
        { when: 'If you’re based elsewhere', what: 'You need a paid endorsement once you earn more than $4,000 a year inside the city.' },
      ],
    },
    sources: [
      { label: 'Washington DOR — Chehalis city endorsement', url: 'https://dor.wa.gov/manage-business/city-endorsements/chehalis' },
      { label: 'Port of Chehalis — about the port', url: 'https://portofchehalis.com/about-the-port/' },
      salesTaxSource,
      lewisJobs,
    ],
  },
  'rochester-wa': {
    economy: {
      heading: 'Small farms, home shops and a very big water park',
      body: [
        'Rochester and Grand Mound share a corner of south Thurston County where farmland meets the freeway. Great Wolf Lodge, co-owned by the Chehalis Tribe, brings a steady stream of families to the Grand Mound exit.',
        'For the rest of us, business usually looks smaller: a farm stand, a shop out back, a truck, a rental. Those businesses need books that are simple to keep up and still hold up at tax time.',
      ],
      stats: [
        { figure: '$0', label: 'city B&O tax' },
        { figure: '$0', label: 'city license fee' },
        { figure: '98579', label: 'our ZIP code, too' },
      ],
      statsNote: 'Rochester is unincorporated. State taxes and licensing still apply.',
    },
    salesTax: {
      heading: 'Your address decides your sales tax rate',
      intro: 'Unincorporated Thurston County has two rates, depending on whether an address is inside the public transit district. Look up the exact address before you set your register, and check again when you deliver.',
      rows: [
        { place: 'Unincorporated county, outside the transit district', code: '3400', rate: '8.41%' },
        { place: 'Unincorporated county, inside the transit district', code: '3434', rate: '9.61%' },
        { place: 'Tenino', code: '3405', rate: '8.51%' },
        { place: 'Centralia', code: '2101', rate: '8.50%' },
      ],
    },
    calendar: {
      heading: 'When Rochester businesses need more than a state license',
      items: [
        { when: 'Certain business types', what: 'Thurston County licenses some businesses outside city limits, including secondhand and antique dealers, flea markets, peddlers and pet shops.' },
        { when: 'Selling in Centralia', what: 'You need a Centralia license once you earn more than $4,000 a year there.' },
        { when: 'Selling in Olympia', what: 'You need an Olympia endorsement and at least one city B&O return a year, even if no tax is due.' },
      ],
    },
    sources: [
      { label: 'Thurston County Auditor — business licenses', url: 'https://www.thurstoncountywa.gov/departments/auditor/licensing-services/business-licenses' },
      { label: 'Washington DOR — Centralia city endorsement', url: 'https://dor.wa.gov/manage-business/city-endorsements/centralia' },
      { label: 'City of Olympia — B&O taxes', url: 'https://www.olympiawa.gov/business/business___occupation_(b_o)_taxes.php' },
      { label: 'Experience Olympia — Grand Mound', url: 'https://www.experienceolympia.com/explore/thurston-county/small-town-charm/grand-mound' },
      salesTaxSource,
    ],
  },
};
