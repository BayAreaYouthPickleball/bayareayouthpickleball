// EDIT THIS FILE to update events and youth programs. Dates are ISO YYYY-MM-DD.
const EVENTS = [
  {
    id: 'drop-shot-norcal-open',
    name: 'Drop Shot NorCal Open', date: '2027-01-23', location: 'CenterLine 33 · Rohnert Park, CA',
    blurb: 'A competitive coed doubles bracket for players 18 and under, with up to $1,500 in cash prizes depending on participation.',
    facts: [['Youth division','Coed junior doubles'],['Ages','18 and under'],['Registration closes','January 21, 2027'],['Rating','Confirm with organizer'],['Guaranteed games','4 per team'],['Venue','CenterLine 33']],
    prize: {amount:'Up to $1,500', note:'Cash prizes depend on participation and organizer payout rules. We understand at least six teams must enter for cash prizes; confirm this threshold and the payout breakdown with the organizer.'},
    description: 'The junior division is scheduled for Saturday, January 23, during the January 23–24 tournament. Teams play round-robin pools, followed by playoffs for qualifying teams. The venue has 16 indoor competition courts. Spectator admission and parking are free.',
    address: '555 Rohnert Park Expy, Rohnert Park, CA 94928',
    note: 'The tournament overview lists 4.2+ DUPR for juniors; the junior division page lists 3.8+. Confirm the actual rating requirement, registration fee, start time and prize details before entering. Divisions with insufficient entries may be merged or cancelled.',
    links: [{label:'Tournament & registration',url:'https://www.courtcut.com/clubs/dropshotplay/tournaments/22a4023d-ace4-4fe7-bfee-4b6081f439dc'},{label:'Junior division',url:'https://www.courtcut.com/clubs/dropshotplay/tournaments/22a4023d-ace4-4fe7-bfee-4b6081f439dc/divisions/f268b202-b470-41eb-9b38-9aa20964080c'}],
    contact:'support@dropshotplay.com', sourceNote:'Shared by Bay Area Youth Pickleball, not organized by us. Official CourtCut listing reviewed November 28, 2026.'
  },
  {
    id: 'njp-bay-area-regional-2027', featured: true,
    name: 'NJP Bay Area Regional', date: '2027-02-12', endDate: '2027-02-15',
    location: 'CenterLine 33 · Rohnert Park, CA',
    blurb: 'A four-day juniors-only National Junior Pickleball tournament for ages 8–18, with social play, singles, doubles and team day in divisions by age and DUPR.',
    facts: [['Ages','8–18 (juniors only)'],['Divisions','By age and DUPR rating'],['Registration closes','February 7, 2027'],['Full weekend','$269 through Jan 10; $299 after'],['Single events','$89 each through Jan 10; $99 after'],['Refund deadline','January 24, 2027']],
    prize: {amount:'Moneyball cash prizes', note:'Moneyball singles and doubles for DUPR 4.0–5.5 pay Gold only. $30 of every entry goes to the purse; 8 singles entries pay $240 and 8 doubles teams pay $480 per team. Divisions with fewer than 5 entries play for medals only, with $25 per event refunded.'},
    description: 'The second stop of the 2027 NJP Tour. Friday, February 12 is social play (5–7 PM, check-in 4:15 PM), Saturday is singles, Sunday is co-ed doubles, and Monday, February 15 is team day for four-player teams (8 AM–4 PM). Every event is round robin pool play followed by playoffs, with referees throughout and on all semifinals and finals; singles and doubles results are reported to DUPR. Players can register without a partner and find one at social play or on singles day. Every player gets an event T-shirt and sponsor swag. NJP also runs a three-day camp at the same venue on February 10–12, right before the tournament.',
    address: '555 Rohnert Park Expressway, Rohnert Park, CA 94928',
    note: 'Every player needs a free DUPR account; accounts for players under 13 need extra verification from DUPR, so start early. Age divisions are based on age on singles day (February 13), and final divisions depend on registration numbers. Checkout adds a $5 service fee and 3% processing. Withdrawals by January 24 are refunded minus withdrawal fees; no refunds after that. Space is limited.',
    links: [{label:'Register on PBrally',url:'https://pbrally.com/tournaments/njp-bayarea-2-27'},{label:'Event details',url:'https://nationaljuniorpickleball.com/event/njp-bay-area-0227/'},{label:'Bay Area camp (Feb 10–12)',url:'https://nationaljuniorpickleball.com/event/njp-camp-bay-area/'}],
    sourceNote: 'Shared by Bay Area Youth Pickleball, not organized by us. Official National Junior Pickleball event page reviewed December 24, 2026.'
  },
  {
    id: 'ppa-sacramento-open-2027', featured: true, featuredFrom: '2027-02-16',
    name: 'PPA Sacramento Open', date: '2027-04-05', endDate: '2027-04-11',
    location: 'Life Time Arden · Sacramento, CA',
    blurb: 'Junior PPA competition during a week of professional and amateur pickleball, with entry based on junior ranking points.',
    facts: [['Tournament dates','April 5–11, 2027'],['Youth competition','Junior PPA events'],['Junior registration deadline','March 29, 2027'],['Entry selection','Junior PPA ranking points'],['Format','Depends on division size'],['Venue','Life Time Arden']],
    description: 'The Sacramento Open brings junior, amateur and professional competition to Life Time Arden. The PPA event page currently lists amateur and junior play on April 5. Junior event selections take place after the March 29 registration deadline, with confirmation sent by email. Divisions with eight or more teams or singles players use double elimination; smaller fields use round-robin formats.',
    address: '1220 Arden Hills Lane, Sacramento, CA 95864',
    note: 'Check the registration page for your junior division’s age eligibility, competition date, start time and total entry fee. The junior selection deadline is earlier than the general tournament registration deadline. Small divisions may be combined or cancelled.',
    links: [{label:'Event details',url:'https://www.ppatour.com/events/2027/sacramento-open/'},{label:'Divisions & registration',url:'https://pickleballtournaments.com/tournaments/ppa-tour-sacramento-open-2/events'}],
    sourceNote: 'Shared by Bay Area Youth Pickleball. Official PPA Tour and tournament registration pages reviewed November 28, 2026.'
  }
];
const PROGRAMS = [
  {
    id: 'hub-silicon-valley-junior-academy',
    name: 'The HUB Elite Junior Academy', type: 'Academy',
    location: 'The HUB Silicon Valley · Campbell, CA',
    blurb: 'Coached training for junior players at every level, with skill-based groups and opportunities for league, tournament and practice play.',
    ages: 'Junior players — confirm age eligibility with the academy',
    level: 'All levels, from newer players to advanced juniors',
    schedule: 'Training 2–3 days per week; contact the academy for session times',
    cost: 'Contact the academy for current tuition',
    description: 'Players train with pro-level coaches in groups matched to their skills. The academy combines technique, strategy, movement and match play with junior leagues, organized open play, tournaments and monthly practice games. It also offers training for advanced players pursuing higher-level competition.',
    address: '600 E. Hamilton Avenue, Suite 150, Campbell, CA 95008',
    links: [{label:'Academy details',url:'https://thehubpickleball.com/locations/silicon-valley/junior-academy'},{label:'Registration form',url:'https://docs.google.com/forms/d/e/1FAIpQLSeuNfGYnsfnE8V_-jEiFztPKCo7cD0qBQVMxzPT1q6QxBzEqg/viewform'}],
    contact: 'sv@thehubpickleball.com',
    sourceNote: 'Official academy page reviewed November 28, 2026.'
  },
  {
    id: 'body-kinetics-youth-pickleball',
    name: 'Body Kinetics Youth Pickleball', type: 'Clinics & play',
    location: 'Body Kinetics Sports Club · San Rafael, CA',
    blurb: 'Middle-school pickleball clinics and dedicated open-play sessions for middle- and high-school players at an indoor sports club.',
    ages: 'Middle- and high-school students',
    schedule: 'See the current youth calendar for dates and times',
    cost: 'Middle-school open play: $10; high-school open play: free; listed 3-session clinics: $200',
    description: 'The youth calendar includes middle-school open play, high-school open play and three-session middle-school clinics led by Michael Moon. The club has seven indoor pro-cushion pickleball courts. Choose a session in the youth calendar to see its details and register.',
    address: '1801 4th Street, San Rafael, CA 94901',
    note: 'Prices reflect the currently listed sessions. Check the live youth calendar for current fees, eligibility and availability.',
    links: [{label:'Youth schedule & registration',url:'https://widgets.courtreserve.com/Online/Public/EmbedCode/17859/106647'},{label:'Club pickleball programs',url:'https://www.bodykineticssportsclub.com/pickleball'}],
    contact: 'hello@bodykineticssportsclub.com',
    sourceNote: 'Official club website and its Youth Pickleball calendar reviewed November 28, 2026.'
  },
  {
    id: 'paragon-jr-pickleball',
    name: 'Paragon Jr. Pickleball', type: 'Classes & camp',
    location: 'Lafayette (classes) & Orinda (camp), CA',
    blurb: 'Weekly after-school classes for ages 7–13 in Lafayette, plus a spring-break morning camp in Orinda for ages 6–12.',
    ages: 'Jr. Picklers classes: 7–13 · Jr. Pickleball Camp: 6–12',
    schedule: 'Classes: Tuesdays or Thursdays, 3:30–4:45 PM, in multi-week sessions through May 27, 2027 · Camp: April 5–9, 2027, 9 AM–12 PM',
    cost: 'Classes: $179–$249 per session, depending on length · Camp: $285',
    description: 'Jr. Picklers is weekly after-school pickleball taught by the Paragon coaching team, covering rules, scoring, all the shots, games and match play. Choose a Tuesday or Thursday class in one of the multi-week sessions. The Jr. Pickleball Camp at Orinda’s Community Park Courts runs five weekday mornings with rules and strategy, singles and doubles scoring, essential shots, drills and match play tailored to age and level. Campers should bring a paddle if they have one (loaners are available), plus water, a hat, sunscreen and court shoes.',
    address: 'Classes: Lafayette Community Center, 500 Saint Marys Road, Lafayette, CA 94549 · Camp: Community Park Courts, 28 Orinda Way, Orinda, CA 94563',
    note: 'Registration and payment are handled by Lafayette Recreation (classes) and Orinda Parks & Rec (camp). Registration for January–May classes opens December 6, and camp registration opens December 7. The current fall Tuesday class is full. Check the Paragon class page for availability.',
    links: [{label:'Classes, camp & registration',url:'https://www.paragonpickleball.com/programs/classes'},{label:'Paragon Pickleball',url:'https://www.paragonpickleball.com/'}],
    contact: 'paragonpickleball@gmail.com',
    sourceNote: 'Official Paragon Pickleball class page reviewed November 29, 2026.'
  }
];
