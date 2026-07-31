const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "..", "content", "articles");
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

const IMG = {
  city: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1600&q=80",
  harbor: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1600&q=80",
  lighthouse: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80",
  statehouse: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=1600&q=80",
  meeting: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&q=80",
  office: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80",
  workshop: "https://images.unsplash.com/photo-1581091870627-3d8b6a0b0b6f?w=1600&q=80",
  street: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1600&q=80",
  bridge: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1600&q=80",
  restaurant: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80",
  chef: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80",
  market: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1200&q=80",
  coffee: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80",
  gallery: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1600&q=80",
  theater: "https://images.unsplash.com/photo-1503095396549-807759245b35?w=1600&q=80",
  coast: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&q=80",
  beach: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80",
  island: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1600&q=80",
  marsh: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=1600&q=80",
  salon: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80",
  spa: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80",
  wellness: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80",
  sports: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1600&q=80",
  sailing: "https://images.unsplash.com/photo-1500627964684-141351970a7f?w=1600&q=80",
  fieldhouse: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1600&q=80",
  night: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1600&q=80",
  music: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=80",
  housing: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80",
  construction: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&q=80",
  classroom: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&q=80",
};

function fm(a) {
  const tags = (a.tags || []).map((t) => `  - ${t}`).join("\n");
  return `---
title: "${a.title.replace(/"/g, '\\"')}"
slug: "${a.slug}"
excerpt: "${a.excerpt.replace(/"/g, '\\"')}"
date: "${a.date}"
author: "${a.author || "Rhode Island Harbor Staff"}"
${a.authorRole ? `authorRole: "${a.authorRole}"\n` : ""}category: "${a.category}"
${a.location ? `location: "${a.location}"\n` : ""}${a.region ? `region: "${a.region}"\n` : ""}image: "${a.image}"
featured: ${a.featured ? "true" : "false"}
breaking: ${a.breaking ? "true" : "false"}
tags:
${tags}
---

${a.body}
`;
}

const A = [];
let idx = 0;
function add(x) {
  idx += 1;
  A.push(x);
}

// ---------- RHODE ISLAND (statewide) ----------
add({
  title: "Rhode Island Communities Navigate Growth, Housing and Coastal Change",
  slug: "rhode-island-communities-growth-housing-coastal-change",
  excerpt: "Cities and towns across the state are balancing housing pressure, transportation upgrades, climate resilience and local identity as the Ocean State enters a new decade of change.",
  date: "2026-07-31",
  category: "rhode-island",
  location: "Statewide",
  region: "Statewide",
  image: IMG.city,
  featured: true,
  tags: ["Rhode Island", "Communities", "Growth", "Housing"],
  body: `Rhode Island's 39 cities and towns are each confronting a version of the same question this year: how does a small, densely settled state grow without losing what makes its neighborhoods distinct. From triple-decker rehabilitation in Providence to zoning debates in South County, the pressure points look different from town to town but share common roots in housing costs, aging infrastructure and a shifting coastline.

State planners say the challenge is compounded by Rhode Island's size. With no truly rural interior and a shoreline that touches nearly every region, land-use decisions in one community routinely affect commuting patterns, school enrollment and flood exposure in neighboring ones. Municipal officials have increasingly called for shared regional planning rather than town-by-town zoning fights.

## A Statewide Conversation

Housing advocates, coastal engineers and small-city mayors have all pointed to the same period — the next five to ten years — as decisive for how Rhode Island absorbs new residents and rebuilds aging water and transit systems. Several municipalities have begun updating comprehensive plans for the first time in over a decade, incorporating updated flood maps and housing-production targets set by the state.

Local officials caution that no single policy will resolve the tension between preservation and growth, but say transparent, community-driven planning remains the state's best tool for managing it.`,
});

add({
  title: "How Rhode Island Communities Are Planning for the Next Decade",
  slug: "rhode-island-communities-next-decade",
  excerpt: "Cities and towns across the state are balancing housing, transportation, climate resilience, economic growth, and local identity.",
  date: "2026-07-30",
  category: "rhode-island",
  location: "Statewide",
  region: "Statewide",
  image: IMG.bridge,
  tags: ["Rhode Island", "Planning", "Infrastructure"],
  body: `A wave of municipal comprehensive-plan updates is underway across Rhode Island, driven by a state mandate that requires every city and town to revisit its long-range land-use strategy at least once a decade. This cycle carries more weight than most, planners say, because it is the first to fully integrate updated coastal flood data and statewide housing-production goals.

Local planning boards in Warwick, Cranston and East Providence have each held public sessions this summer, drawing residents concerned about density near transit corridors and the future of aging commercial strips. In Woonsocket and Central Falls, the emphasis has leaned toward reinvestment in existing housing stock rather than new construction, reflecting tighter municipal budgets.

## Common Threads

Despite differing local priorities, officials across the state describe a shared set of pressures: an aging water and sewer system, a shortage of housing at prices attainable for middle-income workers, and a coastline that requires long-term adaptation planning. Regional councils of government have offered technical assistance to smaller towns without full-time planning staff.

State housing officials say they expect several municipalities to finalize updated plans by early next year, setting the stage for zoning changes that could shape development patterns well into the next decade.`,
});

add({
  title: "Rhode Island's Small Size Is Becoming Its Biggest Planning Advantage",
  slug: "rhode-island-small-size-planning-advantage",
  excerpt: "State and regional planners argue that Rhode Island's compact geography allows for coordination other states can't easily achieve.",
  date: "2026-07-22",
  category: "rhode-island",
  location: "Statewide",
  region: "Statewide",
  image: IMG.street,
  tags: ["Rhode Island", "Planning", "Regionalism"],
  body: `At just 1,214 square miles, Rhode Island is often described in terms of what it lacks — a large tax base, a rural interior, room to spread growth out. But state and regional planning officials increasingly frame that compactness as an asset: a resident in Woonsocket can be in downtown Providence in under half an hour, and Newport is closer to the State House than many Boston suburbs are to their own capitol.

That density has enabled forms of coordination that larger states struggle to replicate. A single statewide housing framework can meaningfully influence 39 municipalities at once. A regional transit change proposed in Providence has near-immediate implications for commuters in Pawtucket, Cranston and Warwick.

## Coordination Over Competition

Some officials argue the state has under-used this advantage, with municipalities historically competing for the same tax base rather than coordinating on shared infrastructure. Recent regional planning grants have tried to shift that dynamic, funding joint studies on water systems, transportation and flood resilience that cross municipal lines.

Whether that shift holds, planners say, will depend on whether state and local leaders continue treating Rhode Island's small footprint as a coordination advantage rather than a constraint.`,
});

add({
  title: "Statewide Water Infrastructure Upgrades Move Forward After Years of Delay",
  slug: "statewide-water-infrastructure-upgrades",
  excerpt: "Aging pipes and treatment systems across Rhode Island are finally seeing renewed investment, though officials say the work will take years.",
  date: "2026-07-15",
  category: "rhode-island",
  location: "Statewide",
  region: "Statewide",
  image: IMG.construction,
  tags: ["Rhode Island", "Infrastructure", "Water"],
  body: `Rhode Island's water utilities are moving ahead with a multi-year plan to replace sections of pipe that in some cases date to before World War II. Officials say deferred maintenance across the state's water systems has left many communities vulnerable to line breaks, especially during winter freeze-thaw cycles.

The upgrades, funded through a mix of state bonding and federal infrastructure allocations, will prioritize systems serving Providence, Pawtucket and Woonsocket first, where pipe age and population density create the greatest risk. Smaller systems in South County and Newport County are slated for later phases.

## A Long Timeline

Engineers caution that replacing legacy infrastructure is inherently slow work, requiring coordination with road crews, environmental permitting and, in older neighborhoods, careful excavation around utilities that were never fully mapped. Full modernization of the state's water systems is expected to take well over a decade.

Municipal officials say the investment is overdue but welcome, describing water infrastructure as the least visible — and most consequential — public system in daily Rhode Island life.`,
});

add({
  title: "Rhode Island's Coastline Defines More of the State Than Its Tourism Brand Suggests",
  slug: "rhode-island-coastline-beyond-tourism",
  excerpt: "From working harbors to flood-prone neighborhoods, the state's 400 miles of coastline shape policy far beyond the summer travel season.",
  date: "2026-07-08",
  category: "rhode-island",
  location: "Statewide",
  region: "Statewide",
  image: IMG.coast,
  tags: ["Rhode Island", "Coast", "Policy"],
  body: `Rhode Island's identity is often shorthand for beaches and sailing, but the state's roughly 400 miles of tidal shoreline shape year-round policy in ways that have little to do with tourism. Port operations in Providence, flood-vulnerable housing in Warwick's Buttonwoods and Oakland Beach neighborhoods, and shellfish beds in Narragansett Bay all depend on the same coastal systems.

State coastal regulators say the volume of permitting requests — from seawall repairs to dock replacements — has grown steadily as property owners respond to more frequent high-tide flooding. Much of that work happens outside of the summer season entirely, driven by insurance requirements and infrastructure maintenance rather than recreation.

## Beyond the Brochure

Coastal resource officials note that framing the shoreline purely as a scenic or recreational asset can obscure its role as working infrastructure — supporting cargo terminals, fishing fleets and drainage systems for inland neighborhoods that flood during storm surge.

That distinction, they say, matters for how the state prioritizes coastal investment: not as beautification, but as maintenance of systems residents depend on every month of the year.`,
});

add({
  title: "State Data Shows Rhode Island's Population Shifting Toward Smaller Cities",
  slug: "rhode-island-population-shift-smaller-cities",
  excerpt: "New demographic estimates suggest modest population gains are concentrating in mid-sized communities rather than Providence alone.",
  date: "2026-06-28",
  category: "rhode-island",
  location: "Statewide",
  region: "Statewide",
  image: IMG.city,
  tags: ["Rhode Island", "Demographics", "Communities"],
  body: `New population estimates reviewed by state demographers show modest but steady growth concentrated outside Providence, with Cranston, Warwick and Pawtucket each recording gains driven partly by residents priced out of the capital city's rental market. Woonsocket and Central Falls have also seen renewed interest tied to lower housing costs and proximity to the Blackstone Valley's employment corridor.

Housing economists say the pattern reflects a broader affordability squeeze rather than a preference shift away from urban living. Providence remains the state's job and cultural center, but its housing costs have pushed a portion of that demand into neighboring communities with existing transit and rail connections.

## What It Means Locally

Municipal leaders in the receiving communities describe mixed reactions: welcome tax-base growth paired with strain on schools and municipal services that were sized for smaller populations. Several towns have begun revisiting infrastructure budgets in response.

State officials say they expect the trend to continue in the near term, absent a significant shift in regional housing supply.`,
});

add({
  title: "Rhode Island's Small-State Advantage Meets a Big Infrastructure Bill",
  slug: "rhode-island-small-state-infrastructure-bill",
  excerpt: "The state's compact geography has long simplified coordination, but the cost of modernizing shared systems is testing that advantage.",
  date: "2026-06-14",
  category: "rhode-island",
  location: "Statewide",
  region: "Statewide",
  image: IMG.bridge,
  tags: ["Rhode Island", "Infrastructure", "Budget"],
  body: `Rhode Island's small tax base has long been cited as a constraint on major infrastructure spending, even as its compact geography makes statewide coordination comparatively simple. That tension is playing out in current budget discussions over bridge repairs, rail improvements and coastal resilience projects that officials say cannot be delayed much longer.

State transportation officials point to a backlog of structurally deficient bridges, many originally built in the mid-20th century, as the most urgent priority. Rail advocates, meanwhile, are pushing for expanded commuter service between Providence, Woonsocket and South County, arguing it would ease housing pressure by making a wider radius of towns commutable.

## Balancing Priorities

Budget officials say the state will likely need to sequence major projects over multiple bonding cycles rather than fund them simultaneously, given competing demands from housing, education and coastal programs.

Still, several officials noted that Rhode Island's size allows infrastructure decisions to be made with a genuinely statewide view — a advantage larger states rarely have when coordinating similarly scaled projects.`,
});

add({
  title: "A Statewide Look at Rhode Island's Changing Local Economies",
  slug: "rhode-island-changing-local-economies",
  excerpt: "From Blackstone Valley manufacturing to Newport's service economy, the state's local economies are diverging in ways that shape policy debates.",
  date: "2026-06-02",
  category: "rhode-island",
  location: "Statewide",
  region: "Statewide",
  image: IMG.workshop,
  tags: ["Rhode Island", "Economy", "Communities"],
  body: `Rhode Island's local economies have grown more distinct from one another over the past decade, a shift state economists say complicates one-size-fits-all policy. The Blackstone Valley retains a manufacturing and logistics base built on its mill-era infrastructure, while Newport County's economy leans heavily on tourism, marine trades and healthcare. Providence anchors a growing knowledge and design sector.

That divergence shows up in employment data: unemployment and wage trends in Woonsocket and Central Falls often move differently than in Providence or South County, reflecting different industry mixes and commuting patterns.

## Why It Matters

State workforce officials say policies aimed at "Rhode Island's economy" as a single entity risk missing these local differences, particularly for smaller cities whose employment bases are more concentrated and therefore more exposed to single-industry downturns.

Several economic development offices have begun tailoring workforce and small-business programs regionally rather than applying a uniform statewide template.`,
});

// ---------- POLITICS ----------
add({
  title: "State Leaders Review Housing and Transportation Priorities",
  slug: "rhode-island-housing-transportation-priorities",
  excerpt: "Officials are examining how new policy proposals may affect residents, cities, transit, and development.",
  date: "2026-07-30",
  category: "politics",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.statehouse,
  featured: true,
  tags: ["Politics", "Housing", "Transportation"],
  body: `State House leaders spent much of this week reviewing a package of housing and transportation proposals expected to shape the legislature's fall agenda. The measures, still in draft form, would adjust zoning incentives for transit-adjacent housing and direct additional funding toward bus and rail corridors linking Providence to Woonsocket and South County.

Committee members from both chambers said the proposals reflect years of pressure from municipalities struggling to meet state housing-production targets while managing aging transit infrastructure. Supporters argue linking housing incentives to transit access could ease commuting pressure without requiring new highway capacity.

## What It Means

**What happened:** Legislative leaders reviewed draft housing and transit proposals ahead of the fall session.
**Who is affected:** Renters and homebuyers in transit corridors, municipalities managing zoning changes, and commuters relying on state bus and rail service.
**What happens next:** Committees are expected to hold public hearings before any bill advances to a floor vote.

Advocacy groups on both sides of the housing debate say they plan to weigh in heavily once formal legislation is introduced.`,
});

add({
  title: "General Assembly Weighs Coastal Resilience Funding Ahead of Fall Session",
  slug: "general-assembly-coastal-resilience-funding",
  excerpt: "Lawmakers are debating how much of the state's infrastructure bond should be directed toward flood mitigation in low-lying communities.",
  date: "2026-07-24",
  category: "politics",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.meeting,
  tags: ["Politics", "Coastal Policy", "Budget"],
  body: `A proposed increase in coastal resilience funding is emerging as one of the more contested items in this year's infrastructure bond discussions. The measure would direct additional state dollars toward flood mitigation projects in low-lying neighborhoods of Warwick, East Providence and Newport, where high-tide flooding has become more frequent.

Supporters argue the funding is overdue given the pace of shoreline change, while some lawmakers from inland districts have questioned whether coastal investment should be prioritized over inland road and water-system repairs competing for the same bond capacity.

## What It Means

**What happened:** Legislators debated the size and scope of coastal resilience funding within the state's broader infrastructure bond.
**Who is affected:** Homeowners and renters in flood-prone coastal neighborhoods, and taxpayers statewide who would finance the bond.
**What happens next:** A final bond package is expected to go before voters if approved by the General Assembly this session.

Municipal officials in affected coastal communities say they are watching the outcome closely, given the scale of repairs already underway locally.`,
});

add({
  title: "Governor's Office Outlines Workforce Development Priorities for the Year Ahead",
  slug: "governors-office-workforce-development-priorities",
  excerpt: "New initiatives aim to connect Rhode Island workers with growing sectors including healthcare, design and marine trades.",
  date: "2026-07-18",
  category: "politics",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.office,
  tags: ["Politics", "Workforce", "Economy"],
  body: `The Governor's office this week outlined a set of workforce development priorities aimed at connecting Rhode Islanders with job growth in healthcare, design, marine trades and advanced manufacturing. The initiatives build on existing job-training partnerships with the Community College of Rhode Island and several Blackstone Valley employers.

Officials said the plan responds to persistent employer complaints about skills gaps in specialized trades, particularly in marine and manufacturing sectors where experienced workers are retiring faster than replacements are trained.

## What It Means

**What happened:** State officials announced expanded workforce training partnerships targeting several growth sectors.
**Who is affected:** Job seekers in targeted industries, employers reporting labor shortages, and community colleges administering the programs.
**What happens next:** Funding details will be finalized as part of the upcoming budget cycle, with enrollment expected to begin later this year.

Business groups largely welcomed the announcement, though some called for faster implementation given current hiring pressures.`,
});

add({
  title: "Local Officials Push Back on Proposed Changes to Municipal Aid Formula",
  slug: "local-officials-municipal-aid-formula",
  excerpt: "Smaller cities argue a proposed revision to state aid distribution could disproportionately affect already strained budgets.",
  date: "2026-07-10",
  category: "politics",
  location: "Woonsocket",
  region: "Blackstone Valley",
  image: IMG.meeting,
  tags: ["Politics", "Municipal Aid", "Budget"],
  body: `Mayors from several smaller Rhode Island cities have raised concerns about a proposed revision to the state's municipal aid formula, arguing the change could shift funding away from communities with the least capacity to absorb the loss. Woonsocket and Central Falls officials were among the most vocal, citing already constrained municipal budgets.

The proposed formula would reweight aid based partly on updated property assessments, a shift supporters say better reflects current fiscal need, but which critics argue disadvantages cities where assessed values have grown slower than the state average.

## What It Means

**What happened:** State officials proposed revising the formula used to distribute municipal aid across Rhode Island's cities and towns.
**Who is affected:** Municipal budgets, local services and, indirectly, residents in cities most reliant on state aid.
**What happens next:** Legislative finance committees are expected to hold hearings before including any formula change in the state budget.

Municipal finance officials say they are preparing alternative proposals ahead of upcoming hearings.`,
});

add({
  title: "State House Committee Advances Education Funding Review",
  slug: "state-house-education-funding-review",
  excerpt: "A legislative committee is examining whether the state's school-funding formula still reflects current enrollment and cost patterns.",
  date: "2026-06-26",
  category: "politics",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.classroom,
  tags: ["Politics", "Education", "Budget"],
  body: `A State House committee has begun a formal review of Rhode Island's school-funding formula, responding to concerns from several districts that enrollment shifts and rising special-education costs have outpaced the current allocation model. The review is expected to run through the fall.

Superintendents from Providence, Pawtucket and Central Falls told committee members that funding growth has not kept pace with the cost of services for English-language learners and students with disabilities, a gap they say forces difficult trade-offs elsewhere in school budgets.

## What It Means

**What happened:** Legislators opened a formal review of the state's school-funding formula.
**Who is affected:** School districts statewide, particularly those with growing enrollment of high-need students, and the families they serve.
**What happens next:** The committee plans to issue recommendations ahead of next year's budget cycle.

Education advocates say they hope the review leads to a more predictable funding model for districts managing rapid enrollment shifts.`,
});

add({
  title: "Transportation Officials Detail Plans for Aging Bridge Repairs",
  slug: "transportation-officials-bridge-repairs",
  excerpt: "State engineers outlined a multi-year schedule for repairing structurally deficient bridges across Rhode Island.",
  date: "2026-06-18",
  category: "politics",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.bridge,
  tags: ["Politics", "Transportation", "Infrastructure"],
  body: `The state Department of Transportation this week presented lawmakers with a multi-year schedule for repairing bridges classified as structurally deficient, a list that includes several heavily traveled crossings in Providence, Cranston and along Route 95's northern corridor. Officials described the current backlog as the result of decades of deferred maintenance on a bridge network built primarily in the mid-20th century.

The proposed schedule would prioritize repairs based on traffic volume and structural risk rather than geography, meaning some smaller rural crossings may wait years longer than heavily used urban bridges.

## What It Means

**What happened:** State transportation officials outlined a phased bridge-repair schedule to lawmakers.
**Who is affected:** Commuters and freight traffic relying on affected crossings, and municipalities coordinating detours during construction.
**What happens next:** Funding for the first phase is expected to be included in the upcoming transportation budget.

Officials cautioned that full completion of the repair backlog will likely take longer than a single legislative term.`,
});

add({
  title: "Coastal Communities Ask State for Clearer Rules on Shoreline Development",
  slug: "coastal-communities-shoreline-development-rules",
  excerpt: "Local officials say inconsistent guidance on setback requirements is complicating rebuilding after storm damage.",
  date: "2026-06-05",
  category: "politics",
  location: "Narragansett",
  region: "South County",
  image: IMG.coast,
  tags: ["Politics", "Coastal Policy", "Local Government"],
  body: `Officials from several coastal Rhode Island towns have asked the state's coastal resource management agency for clearer, more consistent guidance on shoreline setback requirements, saying ambiguity has slowed rebuilding permits for property owners recovering from recent storm damage.

Local planning boards in Narragansett, Westerly and Jamestown said conflicting interpretations of setback rules between state and municipal reviewers have created delays for homeowners attempting straightforward repairs, in some cases pushing projects into a second storm season before approval.

## What It Means

**What happened:** Coastal municipalities requested clarified state guidance on shoreline development setbacks.
**Who is affected:** Property owners rebuilding after storm damage and municipal permitting offices processing applications.
**What happens next:** The state coastal agency has said it will issue updated guidance later this year following consultation with affected towns.

Officials say the goal is to reduce permitting delays without weakening long-term coastal protection standards.`,
});

// ---------- BUSINESS ----------
add({
  title: "Providence Design Firms Are Quietly Becoming a Regional Export",
  slug: "providence-design-firms-regional-export",
  excerpt: "A cluster of architecture, branding and product-design studios in Providence is drawing clients from across New England.",
  date: "2026-07-29",
  category: "business",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.office,
  featured: true,
  tags: ["Business", "Design", "Providence"],
  body: `A cluster of small architecture, branding and product-design studios based in Providence has increasingly begun serving clients well outside Rhode Island, drawing on the city's design-school pipeline and comparatively low studio rents. Several firm owners point to Rhode Island School of Design graduates staying in the city after graduation as the backbone of the trend.

Economic development officials say the design sector remains small in raw employment terms but punches above its weight in export revenue, since much of the work is billed to out-of-state clients rather than competing for local business.

## A Model Worth Watching

Industry observers note that the sector's growth has been organic rather than the product of a specific incentive program, built instead on the accumulated presence of design talent and a relatively tight-knit professional network in the Providence area.

Local officials say they are studying whether targeted support — shared studio space, export-focused trade missions — could help the sector scale further without diluting what has made it work so far.`,
});

add({
  title: "Blackstone Valley Manufacturers Adapt to a Tighter Labor Market",
  slug: "blackstone-valley-manufacturers-labor-market",
  excerpt: "Legacy manufacturers in Pawtucket and Woonsocket are investing in automation and training as retirements outpace new hires.",
  date: "2026-07-21",
  category: "business",
  location: "Pawtucket",
  region: "Blackstone Valley",
  image: IMG.workshop,
  tags: ["Business", "Manufacturing", "Workforce"],
  body: `Manufacturers along the Blackstone Valley corridor are navigating a labor market where retirements are outpacing new hires, particularly in specialized machining and precision-metal trades. Several Pawtucket and Woonsocket firms have responded by investing in automation for repetitive tasks while dedicating more resources to in-house apprenticeship programs.

Company owners describe a widening gap between the skills younger workers bring from general education and the specific technical training required on modern factory floors, a gap they say community college partnerships have only partly closed.

## Adjusting the Model

Some firms have begun offering paid training periods of several months before new hires reach full production speed, a shift from earlier expectations that workers would arrive job-ready. Industry groups say this approach, while costly in the short term, has improved retention.

Regional workforce boards say they are expanding manufacturing-focused training tracks in response to consistent employer demand from the Blackstone Valley corridor.`,
});

add({
  title: "Small Businesses Along Providence's Neighborhood Corridors Report Steady Recovery",
  slug: "providence-neighborhood-corridors-small-business-recovery",
  excerpt: "Storefronts in Federal Hill, Elmwood and the West End describe a slow but steady return of foot traffic.",
  date: "2026-07-12",
  category: "business",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.street,
  tags: ["Business", "Small Business", "Providence"],
  body: `Independent business owners along several Providence neighborhood corridors describe a slow but steady return of foot traffic this year, following a stretch of turnover that left visible vacancies on some blocks. Federal Hill restaurateurs and West End shop owners point to a mix of local repeat customers and a modest uptick in weekend visitors from surrounding suburbs.

Neighborhood business associations say the recovery has been uneven, with well-established restaurants and service businesses recovering faster than newer retail concepts still building a customer base.

## Building Momentum

Several corridor groups have organized joint marketing efforts and evening events aimed at drawing visitors to multiple businesses in a single trip, a strategy owners say has modestly increased average spending per visit.

Business owners caution that rising commercial rents remain a concern even as sales recover, with some describing the current period as stable rather than a full rebound to pre-downturn levels.`,
});

add({
  title: "Newport's Marine Trades Sector Faces a Skilled-Labor Crunch",
  slug: "newport-marine-trades-labor-crunch",
  excerpt: "Boatyards and marine service companies say demand for skilled riggers, marine electricians and technicians outpaces the local workforce.",
  date: "2026-06-30",
  category: "business",
  location: "Newport",
  region: "Newport County",
  image: IMG.harbor,
  tags: ["Business", "Marine Economy", "Newport"],
  body: `Boatyards and marine service companies around Newport Harbor say demand for skilled labor — riggers, marine electricians, diesel technicians — has outpaced the local workforce for several seasons running, a gap that has pushed some yards to recruit from outside New England.

Owners describe an aging workforce in specialized marine trades, with fewer younger workers entering apprenticeship pipelines compared to a generation ago. Several yards have begun partnering with vocational programs to build interest earlier, though results remain gradual.

## A Seasonal Squeeze

The labor shortage is most acute during the spring commissioning season, when demand for technicians spikes sharply before easing over the summer. Some businesses have responded by extending offers earlier in the year to secure workers before competitors do.

Industry representatives say the sector's long-term health depends on rebuilding a steady pipeline of trained workers, rather than relying on seasonal recruitment each spring.`,
});

add({
  title: "Warwick Business Park Sees New Investment After Years of Vacancy",
  slug: "warwick-business-park-new-investment",
new_location_marker: true,
  location: "Warwick",
  region: "Providence Metro",
  date: "2026-06-20",
  category: "business",
  image: IMG.office,
  tags: ["Business", "Warwick", "Real Estate"],
  excerpt: "A long-underused commercial park near T.F. Green is drawing new tenants as logistics and light-manufacturing demand grows.",
  title: "Warwick Business Park Sees New Investment After Years of Vacancy",
  body: `A commercial park near T.F. Green Airport that sat largely vacant for much of the past decade is drawing new tenants, driven by growing demand for logistics and light-manufacturing space close to air, highway and rail connections. Property owners say inquiries have picked up noticeably over the past year.

City officials in Warwick describe the shift as part of a broader pattern of businesses seeking proximity to transportation infrastructure rather than city centers, a trend that has favored commercial parks near the airport corridor over traditional downtown office space.

## Filling the Gap

Several new tenants are logistics and distribution operations, though local officials say they are also fielding interest from smaller manufacturing firms looking to relocate from more expensive space in Providence.

Warwick's economic development office says it is prioritizing infrastructure upgrades around the park, including road improvements, to support continued occupancy growth.`,
});

add({
  title: "Economy Brief: Rhode Island Job Growth Concentrates in Healthcare and Logistics",
  slug: "economy-brief-job-growth-healthcare-logistics",
  excerpt: "State labor data shows the steadiest job gains this year coming from healthcare systems and warehousing operations near major highways.",
  date: "2026-06-08",
  category: "business",
  location: "Statewide",
  region: "Statewide",
  image: IMG.office,
  tags: ["Business", "Economy", "Jobs"],
  body: `**Economy Brief.** State labor data reviewed this month shows the steadiest job gains concentrated in two sectors: healthcare systems expanding outpatient services, and logistics operations tied to warehousing near major highway interchanges. Manufacturing employment has held roughly steady, neither growing nor contracting significantly.

Healthcare providers in Providence and Warwick have added positions across nursing, diagnostic imaging and outpatient administration, reflecting both an aging population and expanded service lines. Logistics gains are concentrated near Route 95 and the airport corridor, where warehouse space remains comparatively affordable relative to the Boston market.

Retail and hospitality employment, by contrast, has grown more slowly this year, a pattern economists attribute partly to labor availability rather than weak consumer demand.

State economists caution that a single-month snapshot can be volatile, but describe the healthcare and logistics trend as consistent with patterns observed over the past several quarters.`,
});

add({
  title: "Small-Business Profile: A Pawtucket Furniture Maker Builds a National Following",
  slug: "small-business-profile-pawtucket-furniture-maker",
  excerpt: "A husband-and-wife woodworking shop in a former mill building has grown from local commissions to shipping furniture nationwide.",
  date: "2026-05-28",
  category: "business",
  location: "Pawtucket",
  region: "Blackstone Valley",
  image: IMG.workshop,
  tags: ["Business", "Small Business", "Pawtucket"],
  body: `Inside a converted mill building in Pawtucket, a small furniture workshop has grown from taking local commissions to shipping handmade pieces to customers across the country. The owners, who started the business a decade ago building custom tables for neighbors, say the shift began when photographs of their work started circulating online.

The shop has kept its production small and deliberately slow, arguing that scale would compromise the joinery techniques that distinguish their furniture from mass-produced alternatives. They currently employ a handful of woodworkers, several trained through informal apprenticeships in the shop itself.

## Staying Small on Purpose

The owners describe turning down opportunities to expand into a larger factory space, preferring instead to grow revenue through higher prices and longer wait times rather than higher volume.

They credit the Blackstone Valley's supply of affordable mill space with making the business viable in its early years, when margins were thin and larger commercial rents would have been prohibitive.`,
});

// ---------- TECHNOLOGY ----------
add({
  title: "Providence's Software Startups Are Betting on Being Small on Purpose",
  slug: "providence-software-startups-small-on-purpose",
  excerpt: "A handful of Providence-based software companies are choosing deliberately modest growth over rapid scaling.",
  date: "2026-07-26",
  category: "technology",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.office,
  tags: ["Technology", "Startups", "Providence"],
  body: `A small cluster of Providence-based software companies is taking a deliberately different approach to growth than the venture-backed scaling model common in larger tech hubs. Several founders describe choosing profitability and steady, modest headcount growth over rapid fundraising and expansion.

Founders point to Rhode Island's lower cost of living and smaller professional network as advantages for this approach, allowing companies to operate profitably with leaner teams than would be feasible in Boston or New York.

## A Different Kind of Tech Hub

Local technology associations say the state's software sector remains small relative to neighboring Massachusetts, but describe steady, if unglamorous, growth built on a handful of profitable, moderately sized firms rather than a search for unicorn-scale outcomes.

Economic development officials say they are exploring whether targeted support for this "small on purpose" model could help retain more software talent in the state after graduation.`,
});

add({
  title: "State Agencies Modernize Aging Digital Systems After Years of Delay",
  slug: "state-agencies-digital-systems-modernization",
  excerpt: "Several Rhode Island state agencies are replacing decades-old software systems used for benefits processing and licensing.",
  date: "2026-07-05",
  category: "technology",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.office,
  tags: ["Technology", "State Government", "Modernization"],
  body: `Several Rhode Island state agencies are in the process of replacing software systems that in some cases date to the 1990s, a modernization effort officials describe as overdue given how central these systems are to processing benefits, licenses and tax filings.

IT officials say the transition has been deliberately incremental, running new and legacy systems in parallel during transition periods to avoid service disruptions for residents relying on benefits or licensing processing.

## A Careful Rollout

State technology leaders note that similar modernization efforts in other states have sometimes caused significant service disruptions when rushed, and say Rhode Island's smaller scale has allowed for more thorough testing before full cutover.

Full modernization across all affected agencies is expected to continue over the next several budget cycles.`,
});

add({
  title: "Rhode Island Manufacturers Adopt Automation Without Cutting Headcount",
  slug: "rhode-island-manufacturers-automation-headcount",
  excerpt: "Several Blackstone Valley manufacturers are using automation to offset labor shortages rather than reduce staff.",
  date: "2026-06-16",
  category: "technology",
  location: "Woonsocket",
  region: "Blackstone Valley",
  image: IMG.workshop,
  tags: ["Technology", "Manufacturing", "Automation"],
  body: `Several manufacturers in the Blackstone Valley have adopted automated equipment for repetitive tasks over the past two years, a shift company owners describe as a response to labor shortages rather than an effort to reduce headcount. Firms say the equipment has taken over tasks they were struggling to staff, freeing existing workers for higher-skill tasks.

Industry groups say this pattern — automation addressing unfilled positions rather than replacing filled ones — has been consistent across the small manufacturing base in Woonsocket and Pawtucket, where employers report persistent difficulty recruiting for entry-level production roles.

## Filling Gaps, Not Cutting Jobs

Company owners describe the investment as necessary to remain competitive, noting that without automation, some production lines would have had to reduce output due to unfilled positions rather than reduced demand.

Workforce officials say they are monitoring the trend closely as part of broader manufacturing workforce planning for the region.`,
});

add({
  title: "A Small State's Approach to Broadband Access in Rural South County",
  slug: "rhode-island-broadband-access-south-county",
  excerpt: "State officials say remaining broadband gaps in South County are nearly closed after a multi-year infrastructure push.",
  date: "2026-05-30",
  category: "technology",
  location: "South Kingstown",
  region: "South County",
  image: IMG.office,
  tags: ["Technology", "Broadband", "South County"],
  body: `State broadband officials say a multi-year infrastructure push has nearly closed remaining coverage gaps in South County, historically the region with the most limited high-speed internet access due to lower housing density and longer distances between service points.

The effort combined state and federal infrastructure funding with private internet provider investment, prioritizing areas identified in earlier mapping studies as unserved or underserved. Officials describe the remaining gap as limited to a small number of the most rural properties.

## Closing the Last Gap

Officials caution that the final stretch of unserved properties is often the most expensive to reach, given the cost of extending lines to low-density areas, and say completion timelines for the last remaining connections may extend into next year.

Local residents in previously unserved areas describe the improved access as significant for remote work and school use, particularly during winter months when travel to alternative connectivity points is harder.`,
});

// ---------- COMMUNITIES ----------
add({
  title: "Central Falls Redevelops Its Riverfront, One Small Project at a Time",
  slug: "central-falls-riverfront-redevelopment",
  excerpt: "Rhode Island's smallest and most densely populated city is reclaiming stretches of the Blackstone River for public use.",
  date: "2026-07-27",
  category: "communities",
  location: "Central Falls",
  region: "Blackstone Valley",
  image: IMG.bridge,
  featured: true,
  tags: ["Communities", "Central Falls", "Redevelopment"],
  body: `Central Falls, Rhode Island's smallest and most densely populated city, is reclaiming small stretches of its Blackstone River frontage for public use, a shift from the industrial access that dominated the waterway for more than a century. City officials describe the work as incremental, funded through a mix of state grants and modest municipal contributions.

Community groups have pushed for the changes for years, arguing that a city with limited open space per resident should prioritize public access to its most significant natural feature. Early projects have focused on small overlooks and walking paths rather than large-scale park construction.

## Small City, Big Ambitions

Given Central Falls' tight municipal budget, officials say redevelopment has proceeded through phased, grant-funded projects rather than a single comprehensive plan, a pragmatic approach city planners describe as necessary given the city's limited capacity for large capital projects.

Residents who have used the new riverfront access points describe them as a meaningful, if modest, addition to a city with few large public spaces.`,
});

add({
  title: "East Providence Neighborhoods Debate the Future of the Waterfront",
  slug: "east-providence-waterfront-future-debate",
  excerpt: "Residents are split over how much of the city's former industrial waterfront should become public parkland versus mixed development.",
  date: "2026-07-16",
  category: "communities",
  location: "East Providence",
  region: "Providence Metro",
  image: IMG.harbor,
  tags: ["Communities", "East Providence", "Waterfront"],
  body: `East Providence residents are debating competing visions for the city's former industrial waterfront, with some neighborhood groups pushing for the land to become predominantly public parkland while others favor mixed residential and commercial development that would generate ongoing tax revenue.

City planners say the site's size makes both outcomes technically feasible, but caution that the final balance will shape the neighborhood's character for decades. Public meetings on the matter have drawn larger-than-usual attendance in recent months.

## Weighing the Options

Supporters of parkland-focused development point to the shortage of public waterfront access in the area, while development advocates argue the city needs the tax base a mixed-use project would provide to fund other municipal priorities.

City officials say they expect to present a preferred concept plan later this year following additional community input sessions.`,
});

add({
  title: "Cranston's Aging Housing Stock Presents Both Challenge and Opportunity",
  slug: "cranston-aging-housing-stock",
  excerpt: "Much of Cranston's post-war housing is due for major maintenance, prompting new conversations about renovation assistance programs.",
  date: "2026-07-03",
  category: "communities",
  location: "Cranston",
  region: "Providence Metro",
  image: IMG.housing,
  tags: ["Communities", "Cranston", "Housing"],
  body: `A significant share of Cranston's housing stock was built during the post-World War II expansion of the 1950s and 1960s, and much of it is now reaching a point where major systems — roofing, plumbing, electrical — require substantial renovation. City officials say this has prompted new conversations about renovation assistance programs for long-time homeowners on fixed incomes.

Housing advocates argue that supporting renovation of existing homes is often more cost-effective than new construction, both for homeowners and for the city's broader housing supply, since it keeps moderately priced homes in usable condition rather than allowing them to deteriorate.

## A Different Kind of Housing Policy

City housing officials say a proposed low-interest renovation loan program, still under development, would specifically target older homeowners who may lack the savings for major repairs but are not otherwise housing-insecure.

Officials describe the approach as a complement to, rather than a replacement for, new housing construction elsewhere in the city.`,
});

add({
  title: "Middletown Balances Suburban Growth With Rural Character",
  slug: "middletown-suburban-growth-rural-character",
  excerpt: "Aquidneck Island's fastest-growing town is debating zoning changes that would allow more housing near its town center.",
  date: "2026-06-22",
  category: "communities",
  location: "Middletown",
  region: "Newport County",
  image: IMG.street,
  tags: ["Communities", "Middletown", "Zoning"],
  body: `Middletown, Aquidneck Island's fastest-growing town in recent years, is debating zoning changes that would allow more housing density near its town center while preserving the more rural character of its outlying farmland. The proposal has drawn a mix of support and concern at recent planning board meetings.

Supporters argue concentrating new housing near existing commercial areas would ease pressure on the town's remaining agricultural land, some of which has been protected through conservation easements. Opponents worry increased density could strain local schools and roads already handling growth from neighboring Newport.

## Finding a Balance

Town planners describe the effort as an attempt to accommodate growth without repeating patterns seen elsewhere on the island, where suburban expansion has gradually reduced open space over several decades.

A final vote on the zoning changes is expected later this year following additional public hearings.`,
});

add({
  title: "Portsmouth Considers Regional Approach to School Consolidation",
  slug: "portsmouth-regional-school-consolidation",
  excerpt: "Declining enrollment has prompted discussion of shared services with neighboring Newport County districts.",
  date: "2026-06-10",
  category: "communities",
  location: "Portsmouth",
  region: "Newport County",
  image: IMG.classroom,
  tags: ["Communities", "Portsmouth", "Education"],
  body: `Declining school enrollment in Portsmouth has prompted early discussions about shared services with neighboring Newport County districts, an approach school committee members describe as preferable to closing schools outright. Enrollment in the district has fallen gradually over the past several years, mirroring statewide demographic trends.

Officials say potential shared arrangements could include joint special-education services, shared administrative staff, or coordinated course offerings for smaller specialized programs that are difficult for any single small district to support alone.

## An Early Conversation

School committee members from Portsmouth, Middletown and Newport have held informal discussions but say no formal consolidation proposal has been drafted. Any shared-services agreement would require approval from each district's school committee.

Officials caution that consolidation discussions in small states often move slowly given local attachment to individual school identities, even when the financial case for coordination is clear.`,
});

add({
  title: "Westerly's Downtown Sees New Life After Years of Storefront Vacancies",
  slug: "westerly-downtown-storefront-revival",
  excerpt: "A mix of new small businesses and streetscape improvements has begun filling long-vacant storefronts in downtown Westerly.",
  date: "2026-05-25",
  category: "communities",
  location: "Westerly",
  region: "South County",
  image: IMG.street,
  tags: ["Communities", "Westerly", "Downtown"],
  body: `Downtown Westerly is seeing renewed activity after a stretch of years marked by visible storefront vacancies, as a mix of new small businesses and municipal streetscape improvements begin to reshape the town's commercial core. Local business association members describe the change as gradual but noticeable over the past two years.

Town officials point to a combination of factors: modest facade-improvement grants, expanded outdoor seating rules, and a handful of anchor businesses that drew steady weekday and weekend traffic to the area.

## A Model for Small Downtowns

Business owners say the recovery has depended on cooperation between neighboring shops rather than any single large investment, with joint events and shared marketing efforts helping distribute foot traffic across multiple storefronts.

Officials in neighboring South County towns say they are watching Westerly's approach as a possible model for their own downtown revitalization efforts.`,
});

// ---------- FOOD & CULTURE ----------
add({
  title: "How Providence Restaurants Are Strengthening Neighborhood Identity",
  slug: "providence-restaurants-neighborhood-identity",
  excerpt: "Chefs, small businesses, and community spaces are helping define the city's evolving food culture.",
  date: "2026-07-29",
  category: "food-culture",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.restaurant,
  featured: true,
  tags: ["Providence", "Food", "Restaurants", "Culture"],
  body: `Restaurants across Providence's neighborhoods are increasingly defined less by a single unifying style and more by how closely they reflect the specific community around them — Federal Hill's long Italian-American tradition, the West End's growing mix of Latin American and Southeast Asian kitchens, and Fox Point's evolving café culture near the university district.

Chefs in several neighborhoods describe deliberately sourcing from Rhode Island fishing fleets, Blackstone Valley farms and local producers, a practice that has strengthened over the past several years as diners have shown increasing interest in provenance.

## A City of Neighborhoods, on a Plate

Restaurant owners say Providence's small scale allows this kind of hyper-local identity to flourish in a way it might not in a larger city, since neighborhoods remain distinct even a short walk apart.

Food writers covering the local scene describe the current period as one of Providence's more dynamic in recent memory, driven less by a single trend than by the accumulated effect of many small, neighborhood-rooted restaurants.`,
});

add({
  title: "A New Generation of Fishermen Supplies Providence's Seafood Restaurants Directly",
  slug: "providence-seafood-restaurants-direct-supply",
  excerpt: "A small cooperative of Rhode Island fishermen is selling directly to restaurants, cutting out traditional wholesale distribution.",
  date: "2026-07-17",
  category: "food-culture",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.market,
  tags: ["Food", "Seafood", "Providence"],
  body: `A small cooperative of Rhode Island fishermen has begun selling catch directly to Providence restaurants, bypassing traditional wholesale distribution in favor of same-day delivery arrangements with a handful of local kitchens. Organizers say the model gives fishermen a larger share of the final sale price while giving chefs more consistent access to specific, seasonal catch.

Chefs participating in the arrangement describe adjusting menus more frequently to reflect whatever comes in on a given day, a shift from the more standardized seafood ordering common with wholesale distributors.

## Rebuilding a Local Supply Chain

Organizers say the cooperative remains small by design, serving a limited number of restaurant partners rather than scaling toward broader wholesale distribution, which they say would recreate the same margin pressures fishermen were trying to avoid.

Local food advocates describe the model as a meaningful, if modest, step toward strengthening the connection between Rhode Island's working waterfront and its restaurant industry.`,
});

add({
  title: "Providence Table: A Neighborhood Coffee Roaster Builds a Following Beyond Rhode Island",
  slug: "providence-coffee-roaster-following",
  excerpt: "A small West End coffee roastery has grown a wholesale business shipping beans to cafes across New England.",
  date: "2026-07-01",
  category: "food-culture",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.coffee,
  tags: ["Food", "Coffee", "Providence"],
  body: `A small coffee roastery in Providence's West End has quietly built a wholesale business supplying beans to cafes across New England, growth the owners attribute to word-of-mouth among baristas rather than any deliberate marketing push. The roastery started nearly a decade ago serving only its own small retail counter.

The owners describe maintaining a deliberately limited roasting capacity, arguing that quality control becomes harder to manage as volume scales, a philosophy they say has shaped every expansion decision since opening.

## Growth Without Losing the Neighborhood Feel

Regular customers describe the shop's retail counter as still feeling like a neighborhood spot despite its wider wholesale reach, with the same staff serving walk-in customers each morning before packaging wholesale orders later in the day.

The owners say they have no plans to open additional retail locations, preferring to grow through wholesale relationships rather than physical expansion.`,
});

add({
  title: "Local Producer Profile: A South County Dairy Keeps a Family Tradition Alive",
  slug: "south-county-dairy-family-tradition",
  excerpt: "A fourth-generation dairy farm in South Kingstown has adapted to shrinking margins by selling directly to consumers.",
  date: "2026-06-24",
  category: "food-culture",
  location: "South Kingstown",
  region: "South County",
  image: IMG.market,
  tags: ["Food", "Local Producer", "South County"],
  body: `A fourth-generation dairy farm in South Kingstown has adapted to the shrinking margins facing small dairy operations nationally by shifting a portion of its business toward direct-to-consumer sales, including a farm store and delivery route serving several South County towns.

The family that runs the farm says the shift began gradually, first with a small farm stand, then expanding into value-added products like yogurt and cheese that carry better margins than raw milk sold through traditional wholesale channels.

## Adapting to Survive

Farm operators describe the transition as necessary rather than purely aspirational, noting that wholesale milk prices have made the traditional dairy model increasingly difficult for small operations to sustain without diversifying revenue streams.

The farm now hosts seasonal visitors and school groups, a secondary revenue stream that has become increasingly important to the operation's overall finances.`,
});

add({
  title: "Providence Arts Community Finds New Space in Former Industrial Buildings",
  slug: "providence-arts-community-industrial-buildings",
  excerpt: "Artists and small cultural organizations are converting former mill and warehouse space into studios and gallery space.",
  date: "2026-06-12",
  category: "food-culture",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.gallery,
  tags: ["Culture", "Arts", "Providence"],
  body: `Artists and small cultural organizations across Providence have increasingly converted former mill and warehouse buildings into studio and gallery space, taking advantage of the city's stock of large, comparatively affordable industrial buildings left over from its manufacturing era.

Building owners in these conversions describe balancing the needs of working artists — who require durable, flexible space — with the practical costs of maintaining older industrial buildings, including aging heating systems and structural repairs.

## A Practical Kind of Preservation

Cultural organizers say the arrangement has been mutually beneficial: building owners gain steady tenants for otherwise hard-to-lease industrial space, while artists gain access to studio space at rates that would be unaffordable in converted residential or retail buildings.

Several of these buildings now host regular open-studio events, drawing visitors to parts of the city that saw little foot traffic a decade ago.`,
});

add({
  title: "Community Markets Return to Providence Neighborhoods This Summer",
  slug: "providence-neighborhood-community-markets",
  excerpt: "Weekly markets featuring Rhode Island farms and producers have expanded to several additional Providence neighborhoods.",
  date: "2026-05-20",
  category: "food-culture",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.market,
  tags: ["Food", "Community", "Providence"],
  body: `Weekly community markets featuring Rhode Island farms, fishermen and small producers have expanded to several additional Providence neighborhoods this summer, following steady attendance growth at longer-running markets in recent years. Organizers describe the expansion as demand-driven rather than centrally planned.

Vendors at the markets say direct sales to consumers have become an increasingly important part of their business, particularly for small farms and producers who lack the volume to compete effectively through traditional wholesale grocery channels.

## More Than a Shopping Trip

Neighborhood association members describe the markets as serving a community function beyond commerce, providing a regular gathering point in neighborhoods with limited public space.

Organizers say they are evaluating whether to add additional market days in the coming years based on continued vendor and attendee interest.`,
});

// ---------- ENVIRONMENT ----------
add({
  title: "Narragansett Bay's Eelgrass Recovery Offers a Rare Environmental Win",
  slug: "narragansett-bay-eelgrass-recovery",
  excerpt: "Decades of water-quality improvement work are showing measurable results in the Bay's underwater plant life.",
  date: "2026-07-25",
  category: "environment",
  location: "Narragansett",
  region: "South County",
  image: IMG.marsh,
  featured: true,
  tags: ["Environment", "Narragansett Bay", "Conservation"],
  body: `Eelgrass beds in Narragansett Bay have shown measurable recovery in recent surveys, a development marine scientists describe as a rare clear win following decades of water-quality improvement investment across the Bay's watershed. Eelgrass serves as critical habitat for young fish and shellfish, and its decline decades ago was widely seen as a signal of broader Bay health problems.

Researchers attribute the recovery primarily to reduced nitrogen loading from upgraded wastewater treatment facilities across the watershed, an investment that took years to show visible ecological results.

## A Slow but Real Recovery

Scientists caution that eelgrass recovery remains uneven across different parts of the Bay, with some areas showing strong regrowth and others showing little change, differences tied to local water depth, temperature and remaining pollution sources.

Bay advocates say the recovery underscores the value of sustained, patient investment in water-quality infrastructure, even when results take a decade or more to become measurable.`,
});

add({
  title: "Coastal Towns Update Flood Maps as High-Tide Flooding Becomes More Frequent",
  slug: "coastal-towns-flood-maps-high-tide-flooding",
  excerpt: "Several Rhode Island coastal communities are incorporating updated flood data into local planning for the first time in years.",
  date: "2026-07-11",
  category: "environment",
  location: "Warwick",
  region: "Providence Metro",
  image: IMG.coast,
  tags: ["Environment", "Coastal Policy", "Flooding"],
  body: `Several Rhode Island coastal communities, including Warwick and East Providence, are incorporating newly updated flood maps into local planning documents for the first time in years, reflecting a measurable increase in the frequency of high-tide flooding in low-lying neighborhoods.

Coastal engineers say the updated maps reflect both sea-level trends and improved modeling techniques, and generally show larger flood-risk zones than the maps they replace, particularly around Warwick's Buttonwoods and Oakland Beach neighborhoods.

## Planning for a Wetter Future

Municipal officials say the updated maps will affect building permits, insurance requirements and future zoning decisions in affected neighborhoods, though existing homes are not immediately required to make changes.

Residents in flood-prone neighborhoods describe mixed reactions, with some welcoming clearer risk information and others concerned about effects on property values and insurance costs.`,
});

add({
  title: "Block Island's Renewable Energy Legacy Faces Its Next Test",
  slug: "block-island-renewable-energy-next-test",
  excerpt: "A decade after the nation's first offshore wind farm began operating nearby, the island is weighing its next steps on energy resilience.",
  date: "2026-06-25",
  category: "environment",
  location: "Block Island",
  region: "Islands",
  image: IMG.island,
  tags: ["Environment", "Block Island", "Energy"],
  body: `More than a decade after an offshore wind farm began operating near Block Island — a project that drew national attention as an early U.S. offshore wind installation — island officials are now weighing next steps for broader energy resilience, including battery storage and grid upgrades to reduce reliance on undersea cable connections to the mainland.

Island utility officials say the original wind project meaningfully reduced the island's historical dependence on diesel generation, but note that grid resilience during storms remains a persistent concern given the island's isolated location.

## Building on an Early Start

Local officials describe current planning as an effort to build on the island's early renewable energy investment rather than a reaction to any specific failure, aiming to strengthen resilience ahead of future storm seasons.

Discussions on specific next steps are ongoing, with island officials saying a formal proposal is unlikely before next year.`,
});

add({
  title: "Volunteers Track Horseshoe Crab Populations Along South County Beaches",
  slug: "volunteers-horseshoe-crab-populations-south-county",
  excerpt: "A long-running citizen-science survey is helping researchers understand horseshoe crab spawning trends along Rhode Island's shoreline.",
  date: "2026-06-04",
  category: "environment",
  location: "South Kingstown",
  region: "South County",
  image: IMG.beach,
  tags: ["Environment", "Conservation", "South County"],
  body: `A long-running volunteer survey along South County beaches is helping researchers track horseshoe crab spawning trends, part of a regional effort to monitor a species whose numbers are watched closely due to its ecological and medical significance. Volunteers count spawning crabs during peak spring tides each year.

Marine biologists coordinating the survey say consistent long-term data, collected by the same trained volunteers over many seasons, has become increasingly valuable as researchers try to distinguish normal year-to-year variation from longer-term population trends.

## Citizen Science, Real Data

Organizers describe the volunteer program as a low-cost but scientifically meaningful way to gather data that would otherwise require significant paid staff time, allowing researchers to extend monitoring across more beaches than a funded program alone could cover.

Volunteers say the annual counts have become a community tradition in several South County towns, drawing repeat participants each spring.`,
});

add({
  title: "Jamestown Weighs Long-Term Options for an Eroding Shoreline",
  slug: "jamestown-eroding-shoreline-long-term-options",
  excerpt: "The island town is studying whether to reinforce, retreat from, or adapt sections of coastline facing accelerating erosion.",
  date: "2026-05-15",
  category: "environment",
  location: "Jamestown",
  region: "Islands",
  image: IMG.coast,
  tags: ["Environment", "Jamestown", "Coastal Policy"],
  body: `Jamestown officials are studying long-term options for sections of the town's shoreline facing accelerating erosion, weighing choices that range from shoreline reinforcement to managed retreat from the most vulnerable properties. A coastal engineering study commissioned by the town is expected to inform the decision.

Town planners say the options carry sharply different costs and trade-offs: reinforcement can protect existing structures but is expensive and sometimes only delays the underlying problem, while retreat avoids that cost but requires difficult conversations with affected property owners.

## No Easy Answers

Officials say no single approach will apply to the entire shoreline, with different sections likely requiring different strategies based on erosion rates, property density and infrastructure exposure.

A public presentation of the engineering study's findings is expected later this year, ahead of any formal policy decisions.`,
});

// ---------- TRAVEL ----------
add({
  title: "Newport's Off-Season Draws a Different Kind of Visitor",
  slug: "newport-off-season-visitors",
  excerpt: "Beyond the summer crowds, Newport's fall and winter months are attracting visitors interested in history, architecture and quieter streets.",
  date: "2026-07-28",
  category: "travel",
  location: "Newport",
  region: "Newport County",
  image: IMG.lighthouse,
  featured: true,
  tags: ["Travel", "Newport", "Newport County"],
  body: `Newport's tourism economy has traditionally concentrated around the summer months, but local visitor bureaus say fall and winter visitation has grown steadily, driven by travelers interested in the city's historic architecture, museums and quieter streets away from peak-season crowds.

Innkeepers and restaurant owners describe the shift as meaningful for a local economy historically dependent on a compressed summer season, allowing some businesses to extend staffing and operating hours further into the year than in the past.

## Beyond the Summer Season

Local historians note that Newport's off-season character — closer to how the city was experienced by many residents historically — offers a different kind of visit than the crowded summer months, with mansion tours and waterfront walks drawing steadier, if smaller, crowds.

Tourism officials say they expect the shoulder-season trend to continue as travelers increasingly seek less crowded alternatives to peak summer travel.`,
});

add({
  title: "Block Island Ferry Schedule Changes Aim to Ease Summer Congestion",
  slug: "block-island-ferry-schedule-changes",
  excerpt: "Adjusted ferry departure times are intended to spread visitor arrivals more evenly across the day.",
  date: "2026-07-14",
  category: "travel",
  location: "Block Island",
  region: "Islands",
  image: IMG.island,
  tags: ["Travel", "Block Island", "Transportation"],
  body: `Ferry operators serving Block Island have adjusted summer departure schedules this year in an effort to spread visitor arrivals more evenly across the day, responding to years of concentrated congestion around a small number of popular midday departures.

Island business owners say the previous schedule created sharp peaks in foot traffic around the ferry landing, straining local infrastructure during short windows rather than distributing demand more evenly across operating hours.

## Spreading Out the Crowds

Early feedback from island merchants suggests the adjusted schedule has modestly eased congestion around peak arrival times, though some visitors have noted the change requires more careful trip planning than the previous schedule.

Ferry officials say they will evaluate the schedule change's effectiveness at the end of the season before deciding whether to make it permanent.`,
});

add({
  title: "South County's Salt Ponds Offer a Quieter Alternative to Crowded Beaches",
  slug: "south-county-salt-ponds-quiet-alternative",
  excerpt: "Kayakers and birdwatchers are increasingly drawn to South County's coastal salt ponds as an alternative to peak-season beach crowds.",
  date: "2026-06-29",
  category: "travel",
  location: "Narragansett",
  region: "South County",
  image: IMG.marsh,
  tags: ["Travel", "South County", "Outdoors"],
  body: `South County's coastal salt ponds — shallow, brackish bodies of water separated from the ocean by barrier beaches — are drawing growing interest from kayakers, birdwatchers and paddleboarders looking for an alternative to crowded ocean beaches during peak summer weekends.

Local outfitters renting kayaks and paddleboards report steady growth in interest over recent seasons, describing the ponds as offering calmer water and more consistent wildlife viewing than the open ocean beaches nearby.

## A Different Kind of Coastal Experience

Environmental groups note that the ponds also support important habitat for shorebirds and juvenile fish, and have encouraged visitors to observe posted guidelines around sensitive nesting areas during spring and early summer.

Local tourism officials say they view the salt ponds as a way to distribute visitor activity away from the state's most congested beach parking areas during peak season.`,
});

add({
  title: "Historic Mill Villages Draw Heritage Tourism Interest in the Blackstone Valley",
  slug: "blackstone-valley-mill-villages-heritage-tourism",
  excerpt: "Preserved 19th-century mill villages are becoming a modest but growing draw for visitors interested in American industrial history.",
  date: "2026-06-17",
  category: "travel",
  location: "Woonsocket",
  region: "Blackstone Valley",
  image: IMG.bridge,
  tags: ["Travel", "Blackstone Valley", "History"],
  body: `Preserved 19th-century mill villages along the Blackstone Valley are becoming a modest but growing draw for visitors interested in American industrial history, part of a broader heritage corridor that spans the Rhode Island and Massachusetts border.

Local historical societies say guided tours of former textile mills and worker housing have seen steady, if modest, growth in attendance, drawn largely by visitors interested in the region's role in early American industrialization.

## A Different Kind of Attraction

Tourism officials describe the heritage corridor as complementary to, rather than competitive with, the state's coastal attractions, drawing a different type of visitor interested specifically in industrial and labor history rather than beaches or sailing.

Preservation groups say continued investment in restoring mill buildings will be necessary to sustain and grow visitor interest over the coming years.`,
});

add({
  title: "Weekend Guide: Exploring Jamestown Beyond the Newport Bridge",
  slug: "weekend-guide-jamestown-newport-bridge",
  excerpt: "Often overshadowed by neighboring Newport, Jamestown offers a quieter island visit with its own distinct character.",
  date: "2026-05-22",
  category: "travel",
  location: "Jamestown",
  region: "Islands",
  image: IMG.island,
  tags: ["Travel", "Jamestown", "Islands"],
  body: `Jamestown, connected to Newport by the bridge that bears its neighbor's name, is often treated as a pass-through on the way to more famous destinations. Local business owners say that undersells an island with its own distinct character, from Fort Wetherill's coastal trails to a compact village center with a handful of long-running local restaurants.

Visitor guides note that Jamestown's pace tends to be noticeably quieter than Newport's, a difference residents describe as central to the island's appeal for both day-trippers and longer stays.

## Worth the Stop

Local outfitters point to Jamestown's network of coastal walking trails as a lower-key alternative to more crowded coastal paths elsewhere in Newport County, with sweeping views of Narragansett Bay available without the crowds found on more famous routes.

Business owners say they hope continued modest promotion of the island helps sustain, without overwhelming, its current pace of visitation.`,
});

add({
  title: "Coast & Islands Dispatch: Public Beach Access Points Get Modest Improvements",
  slug: "coast-islands-public-beach-access-improvements",
  excerpt: "Several South County and Newport County beach access points are receiving modest infrastructure upgrades this season.",
  date: "2026-05-10",
  category: "travel",
  location: "Westerly",
  region: "South County",
  image: IMG.beach,
  tags: ["Travel", "Environment", "Coastal Access"],
  body: `Several public beach access points in South County and Newport County are receiving modest infrastructure improvements this season, including boardwalk repairs, updated signage and accessibility upgrades at select locations, part of a periodic state maintenance cycle for shoreline public-access points.

Coastal management officials say the improvements are targeted at access points identified as most heavily used or most in need of repair following recent storm seasons, rather than a comprehensive overhaul of every public access point statewide.

## Maintaining Public Access

Officials note that Rhode Island's public shoreline access, protected under the state's public trust doctrine, requires ongoing maintenance investment to remain usable, particularly at points where erosion has affected pathways or parking areas.

Local officials say they expect the current round of improvements to be completed before the busiest part of the summer season.`,
});

// ---------- BEAUTY & WELLNESS ----------
add({
  title: "What Rhode Island Customers Expect from Modern Beauty and Wellness Businesses",
  slug: "rhode-island-customers-modern-beauty-wellness-businesses",
  excerpt: "Customers increasingly expect transparent pricing, cleanliness, respectful communication, and consistent service.",
  date: "2026-07-28",
  category: "beauty-wellness",
  location: "Warwick",
  region: "Providence Metro",
  image: IMG.salon,
  featured: true,
  tags: ["Beauty", "Wellness", "Consumer Experience", "Local Business"],
  body: `Rhode Island consumers are increasingly vocal about expectations for local salons, spas and wellness businesses, with transparent pricing, visible cleanliness practices and respectful communication ranking consistently high in feedback gathered by industry associations and consumer groups.

Salon owners across the state say customer expectations have shifted noticeably in recent years, with clients more likely to ask directly about sanitation practices between appointments and less tolerant of unexpected price increases at checkout.

## Setting a Higher Bar

Industry groups representing beauty and wellness businesses say they have responded with expanded sanitation training and, in some cases, published price lists posted visibly in waiting areas, changes owners describe as building long-term customer trust rather than simply meeting a regulatory minimum.

Consumer advocates say the shift reflects broader expectations around service transparency that have grown across many industries, applied specifically to a sector where trust in cleanliness and technique is central to the customer relationship.`,
});

add({
  title: "Rhode Island Salons Navigate New Sanitation Standards",
  slug: "rhode-island-salons-sanitation-standards",
  excerpt: "State licensing officials have clarified sanitation requirements for nail and hair salons following consumer complaints.",
  date: "2026-07-19",
  category: "beauty-wellness",
  location: "Cranston",
  region: "Providence Metro",
  image: IMG.salon,
  tags: ["Beauty", "Wellness", "Consumer Awareness"],
  body: `State licensing officials have clarified sanitation and equipment-sterilization requirements for nail and hair salons following a period of consumer complaints about inconsistent practices across the industry. The clarified guidance specifies minimum standards for tool sterilization between clients and record-keeping salons must maintain.

Salon owners generally welcomed the clearer guidance, saying ambiguity in previous rules had made it difficult to know whether their practices met state expectations, particularly for smaller, independently owned salons without corporate compliance support.

## Raising the Floor

Consumer advocates say the clarified standards give customers clearer grounds to ask questions or file complaints when practices fall short, framing the update as a meaningful, if incremental, step toward consistent industry-wide standards.

State officials say enforcement will initially emphasize education and compliance support before moving toward stricter penalties for repeat violations.`,
});

add({
  title: "Small Spas Adapt Pricing Models as Customers Seek Transparency",
  slug: "small-spas-pricing-models-transparency",
  excerpt: "Independent spas across Rhode Island are moving toward flat, published pricing after years of variable add-on fees drew complaints.",
  date: "2026-07-06",
  category: "beauty-wellness",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.spa,
  tags: ["Beauty", "Wellness", "Pricing Transparency"],
  body: `Independent spas across Rhode Island are increasingly moving toward flat, clearly published pricing structures, a shift owners attribute directly to customer complaints about variable add-on fees that in the past sometimes led to unexpected charges at checkout.

Spa owners describe redesigning service menus to bundle previously separate add-on charges into single, published prices, a change that required recalculating margins but which owners say has reduced billing disputes and improved customer trust.

## A Response to Customer Feedback

Industry consultants working with small spas say the shift reflects broader consumer expectations for upfront pricing that have become standard in many service industries, applied belatedly to a sector where variable pricing was historically common.

Business owners say early feedback from customers on the new pricing model has been positive, though some acknowledge the transition required temporarily absorbing lower margins on certain services.`,
});

add({
  title: "Wellness Businesses Report Growing Demand for Mental Health-Adjacent Services",
  slug: "wellness-businesses-mental-health-adjacent-services",
  excerpt: "Massage therapists, yoga studios and wellness centers describe increased customer interest in stress-reduction services.",
  date: "2026-06-27",
  category: "beauty-wellness",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.wellness,
  tags: ["Wellness", "Health", "Providence"],
  body: `Massage therapists, yoga studios and wellness centers across Rhode Island describe steady growth in customer interest in services framed around stress reduction and general well-being rather than purely aesthetic treatments, a shift several business owners say has reshaped service offerings over the past few years.

Studio owners report expanding class schedules and adding shorter, more accessible session formats aimed at customers seeking regular stress management rather than occasional indulgence, describing the shift as customer-driven rather than a marketing repositioning.

## Meeting a Different Kind of Demand

Wellness industry associations say the trend has been consistent across both urban Providence studios and smaller suburban wellness centers, suggesting a broad-based shift in how customers view these services rather than a localized trend.

Business owners say pricing and scheduling flexibility have become increasingly important factors as customers seek to build wellness services into regular routines rather than treating them as occasional treats.`,
});

add({
  title: "Consumer Complaints Prompt Closer Look at Beauty Service Contracts",
  slug: "consumer-complaints-beauty-service-contracts",
  excerpt: "State consumer protection officials say complaints about long-term membership contracts at some wellness businesses have increased.",
  date: "2026-06-13",
  category: "beauty-wellness",
  location: "Warwick",
  region: "Providence Metro",
  image: IMG.spa,
  tags: ["Beauty", "Consumer Awareness", "Wellness"],
  body: `State consumer protection officials say complaints related to long-term membership contracts at some beauty and wellness businesses have increased modestly over the past year, prompting closer review of contract disclosure practices across the industry.

Common complaints center on difficulty canceling recurring membership plans and unclear terms around cancellation fees, issues officials say are not unique to Rhode Island but have drawn increased local attention as membership-based service models have grown more common.

## Consumer Protection Focus

Officials say they are working with industry associations to develop clearer model disclosure language businesses can adopt voluntarily, rather than pursuing new legislation as a first step.

Consumer advocates say clearer contract terms would benefit both customers and reputable businesses, arguing that ambiguous cancellation policies create disputes that damage trust even when businesses do not intend to mislead customers.`,
});

add({
  title: "Local Barbershops Balance Tradition and Modern Customer Expectations",
  slug: "local-barbershops-tradition-modern-expectations",
  excerpt: "Long-running neighborhood barbershops are adapting booking and payment practices while preserving their traditional character.",
  date: "2026-05-29",
  category: "beauty-wellness",
  location: "Pawtucket",
  region: "Blackstone Valley",
  image: IMG.salon,
  tags: ["Beauty", "Small Business", "Pawtucket"],
  body: `Long-running neighborhood barbershops in Pawtucket and surrounding communities are adapting booking and payment practices to meet modern customer expectations — online scheduling, card payments, text reminders — while working to preserve the traditional, walk-in-friendly character regular customers value.

Shop owners describe a careful balance: adding digital tools convenient for newer or younger customers without alienating longtime regulars accustomed to walk-in service and cash payment.

## Modernizing Without Losing Identity

Several shop owners say they have kept walk-in slots available alongside new online booking options, describing the hybrid approach as necessary to serve both loyal long-time customers and a growing number of customers who expect digital convenience.

Industry associations say this gradual, selective modernization has been common among independent barbershops statewide, in contrast to a full shift toward appointment-only booking seen at some larger chains.`,
});

add({
  title: "Beauty & Wellness Roundup: Local Businesses Respond to Sanitation Survey Results",
  slug: "beauty-wellness-roundup-sanitation-survey",
  excerpt: "A statewide consumer survey on salon and spa cleanliness prompted several local businesses to publish their sanitation protocols.",
  date: "2026-05-08",
  category: "beauty-wellness",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.salon,
  tags: ["Beauty", "Wellness", "Consumer Awareness"],
  body: `A statewide consumer survey gauging customer confidence in salon and spa cleanliness practices prompted several Rhode Island businesses to publish detailed sanitation protocols on their websites and in-store, a step business owners describe as a direct response to survey findings shared with industry associations.

The survey, conducted by a coalition of consumer groups, found that customers generally rated cleanliness as their top concern when choosing a salon or spa, ahead of price or service variety, prompting some businesses to make previously internal practices more visible to customers.

## Responding to What Customers Value Most

Salon owners who published their protocols say early customer feedback has been positive, describing increased visible transparency as a low-cost way to build trust, particularly for new customers unfamiliar with a business's practices.

Industry groups say they expect more businesses to adopt similar transparency measures as customer expectations around cleanliness continue to shape competitive dynamics in the sector.`,
});

// ---------- SPORTS ----------
add({
  title: "Rhode Island High School Football Enters a Season of Realignment",
  slug: "rhode-island-high-school-football-realignment",
  excerpt: "Shifting enrollment numbers have prompted the state's high school athletic league to reconsider division groupings.",
  date: "2026-07-30",
  category: "sports",
  location: "Statewide",
  region: "Statewide",
  image: IMG.sports,
  featured: true,
  tags: ["Sports", "High School Sports", "Rhode Island"],
  body: `Rhode Island's high school athletic league is reconsidering football division groupings ahead of the fall season, responding to enrollment shifts that have left some divisions with lopsided competitive balance in recent years. Several coaches have publicly supported the review, citing an increasing number of one-sided results within current divisions.

League officials say the realignment process weighs both enrollment figures and recent competitive performance, aiming for divisions where most teams can realistically compete for playoff spots rather than facing predetermined outcomes each week.

## Sample schedule note

*The following is sample schedule information for illustrative purposes only.*

| Division | Sample Matchup | Sample Date |
|---|---|---|
| Division I | Providence-area rivals | Early September |
| Division II | Blackstone Valley schools | Mid September |

Coaches statewide say they support the realignment goal in principle, though some have raised concerns about travel distances if divisions are redrawn to prioritize competitive balance over regional proximity.`,
});

add({
  title: "URI Basketball Programs Look to Build on Recent Momentum",
  slug: "uri-basketball-programs-recent-momentum",
  excerpt: "Both University of Rhode Island basketball programs are entering the season with renewed local attention.",
  date: "2026-07-09",
  category: "sports",
  location: "South Kingstown",
  region: "South County",
  image: IMG.fieldhouse,
  tags: ["Sports", "College Sports", "South County"],
  body: `The University of Rhode Island's basketball programs are entering the coming season with renewed local attention, following stretches of competitive play that drew larger crowds to home games last year. Athletic department officials describe steady growth in season-ticket interest over the past two seasons.

Coaches for both programs say roster continuity has been a focus this offseason, with an emphasis on retaining returning players rather than relying heavily on transfer additions, a philosophy they describe as building toward sustained, rather than one-season, competitiveness.

## Building Local Support

University officials say community engagement efforts, including youth clinics and local school visits, have helped strengthen ties between the program and South County communities beyond the campus itself.

Coaches say expectations for the coming season are cautiously optimistic, citing returning experience as a foundation for continued improvement.`,
});

add({
  title: "Newport's Sailing Programs Introduce More Rhode Island Youth to the Sport",
  slug: "newport-sailing-programs-youth",
  excerpt: "Community sailing programs in Newport are working to make the sport more accessible beyond its traditionally exclusive image.",
  date: "2026-06-19",
  category: "sports",
  location: "Newport",
  region: "Newport County",
  image: IMG.sailing,
  tags: ["Sports", "Sailing", "Newport"],
  body: `Community sailing programs based in Newport Harbor are working to broaden youth participation in a sport often associated with an exclusive image, offering scholarship spots and reduced-cost programs aimed at Rhode Island families who might not otherwise consider sailing accessible.

Program directors describe steady growth in enrollment from families outside Newport County, including a growing number of participants from Providence and the Blackstone Valley bused in for summer sessions.

## Widening the Pipeline

Instructors say the program's approach emphasizes basic seamanship and water safety as foundational skills applicable beyond competitive racing, aiming to build broad comfort on the water rather than exclusively developing competitive racers.

Organizers say they hope continued state and philanthropic support will allow the program to expand capacity further in coming seasons, citing waitlists in recent years as evidence of unmet demand.`,
});

add({
  title: "Community Athletics Programs Fill Gaps Left by School Budget Cuts",
  slug: "community-athletics-programs-school-budget-cuts",
  excerpt: "Local recreation leagues are stepping in as some school districts trim athletics offerings amid tight budgets.",
  date: "2026-06-01",
  category: "sports",
  location: "Woonsocket",
  region: "Blackstone Valley",
  image: IMG.sports,
  tags: ["Sports", "Community", "Blackstone Valley"],
  body: `Community recreation leagues in several Blackstone Valley communities are stepping in to fill gaps left as some school districts trim athletics offerings amid tight municipal budgets, offering youth sports programming outside the traditional school-sponsored model.

League organizers describe rising participation as families seek alternatives to reduced school offerings, though they note that recreation leagues generally charge participation fees that school programs historically did not, creating potential access gaps for lower-income families.

## A Patchwork Solution

Several leagues have introduced sliding-scale fees or scholarship spots to address affordability concerns, an approach organizers describe as necessary but not a complete substitute for fully funded school athletics programs.

Local officials say they view community athletics as a valuable complement to school programs, while acknowledging it should not be viewed as a long-term replacement for school-based athletics funding.`,
});

add({
  title: "Sample Scores: A Look at Recent Rhode Island Prep and Community Results",
  slug: "sample-scores-rhode-island-prep-community-results",
  excerpt: "The following is illustrative sample result information used to demonstrate a static results format.",
  date: "2026-05-18",
  category: "sports",
  location: "Statewide",
  region: "Statewide",
  image: IMG.sports,
  tags: ["Sports", "Rhode Island"],
  body: `*The scores below are sample content used to illustrate a static results format and do not represent actual game outcomes.*

**Sample Baseball Results**
- Providence Metro Regional 6, Blackstone Valley Regional 4
- Newport County Regional 3, South County Regional 2

**Sample Soccer Results**
- Cranston Community 2, Warwick Community 1
- Westerly Community 1, Narragansett Community 1

Community sports organizers say consistent, easy-to-read result summaries remain useful for parents and fans following multiple local leagues across a busy weekend schedule, even as more programs shift toward digital scheduling tools.

League representatives say static weekly summaries continue to serve families who prefer a simple printed or lightweight digital format over more complex live-scoring apps.`,
});

// ---------- CULTURE / ARTS AFTER DARK ----------
add({
  title: "Providence's Theater Scene Finds New Audiences After a Quiet Stretch",
  slug: "providence-theater-scene-new-audiences",
  excerpt: "Small and mid-sized theater companies across Providence describe rebuilding audiences through community partnerships.",
  date: "2026-07-27",
  category: "culture",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.theater,
  featured: true,
  tags: ["Culture", "Theater", "Providence"],
  body: `Small and mid-sized theater companies across Providence describe a gradual rebuilding of audiences following a quieter stretch in recent years, crediting partnerships with community organizations and schools for helping reintroduce theatergoing to a wider, more varied audience.

Theater directors say programming choices have shifted somewhat toward locally relevant stories, including works drawing on Rhode Island's immigrant communities and industrial history, a change they say has resonated with newer, more diverse audiences.

## Rebuilding, Neighborhood by Neighborhood

Several companies have experimented with reduced-price preview nights and community-partner ticket programs aimed at removing cost barriers for first-time theatergoers, describing early results as encouraging though still building toward pre-downturn attendance levels.

Arts organizers say Providence's compact size allows theater companies to build close relationships with specific neighborhoods and community groups in a way that would be harder to sustain in a larger city.`,
});

add({
  title: "Providence Gallery Night Draws Steady Crowds to the City's Arts District",
  slug: "providence-gallery-night-arts-district",
  excerpt: "The long-running monthly arts walk continues to draw visitors to studios and galleries across downtown Providence.",
  date: "2026-07-04",
  category: "culture",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.gallery,
  tags: ["Culture", "Arts", "Providence"],
  body: `Providence's long-running monthly gallery walk continues to draw steady crowds to studios and galleries across the city's downtown arts district, an event organizers describe as a reliable anchor for the local arts economy even as individual galleries have opened and closed over the years.

Participating gallery owners say the event provides consistent foot traffic that individual studios would struggle to generate on their own, particularly for smaller or newer galleries still building a regular customer base.

## An Anchor Event Event Notes

**Selected event notes for the current season:**
- Extended evening hours at several downtown galleries
- Rotating featured-artist showcases at participating studios
- Free shuttle service connecting outlying studio clusters to the downtown core

Organizers say they continue to look for ways to draw visitors from neighboring communities without diluting the event's identity as a genuinely local, artist-centered gathering.`,
});

add({
  title: "Newport's Historic Venues Adapt to a Changing Concert Landscape",
  slug: "newport-historic-venues-concert-landscape",
  excerpt: "Longstanding music venues in Newport are adjusting booking strategies as touring patterns shift industry-wide.",
  date: "2026-06-21",
  category: "culture",
  location: "Newport",
  region: "Newport County",
  image: IMG.music,
  tags: ["Culture", "Music", "Newport"],
  body: `Longstanding music venues in Newport are adjusting booking strategies in response to broader shifts in touring patterns affecting mid-sized venues nationally, with some historic Newport venues placing greater emphasis on smaller, more intimate bookings rather than competing for larger touring acts.

Venue operators describe a deliberate move toward showcasing regional and emerging artists alongside occasional larger acts, a mix they say better fits the scale and character of Newport's historic performance spaces.

## Event Notes

**Selected upcoming programming notes:**
- Midweek acoustic series featuring regional songwriters
- Weekend programming mixing jazz, folk and chamber music
- Continued partnership with local music education programs

Venue operators say Newport's historic character remains a draw for both audiences and performers, even as the broader touring business model continues to shift.`,
});

add({
  title: "Local Museums Expand Community Access Programs",
  slug: "local-museums-community-access-programs",
  excerpt: "Rhode Island museums are expanding free-admission days and school partnerships to broaden their visitor base.",
  date: "2026-06-07",
  category: "culture",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.gallery,
  tags: ["Culture", "Museums", "Providence"],
  body: `Several Rhode Island museums are expanding free-admission days and school partnership programs as part of a broader effort to reach visitors who might not otherwise consider museum admission affordable, particularly families in Providence's core neighborhoods.

Museum directors describe the expanded access programs as core to their educational mission rather than purely promotional, citing data showing repeat visits increase significantly among families introduced to a museum through a free or reduced-cost first visit.

## Expanding Reach

Programs include expanded free days for Rhode Island residents, discounted family memberships, and curriculum-aligned school partnerships that bring student groups in during weekday mornings when attendance is otherwise lower.

Museum officials say they view these access programs as a long-term investment in cultivating future visitors and members, rather than a short-term attendance boost.`,
});

add({
  title: "Creative Businesses Cluster Around Providence's Design District",
  slug: "creative-businesses-providence-design-district",
  excerpt: "Independent designers, illustrators and small creative studios are increasingly locating near one another in a loosely defined district.",
  date: "2026-05-14",
  category: "culture",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.office,
  tags: ["Culture", "Design", "Providence"],
  body: `Independent designers, illustrators and small creative studios have increasingly clustered near one another in a loosely defined district on Providence's west side, drawn by shared studio space, proximity to the Rhode Island School of Design, and informal professional networks built over years of overlapping graduates.

Studio owners describe the clustering as organic rather than the result of any formal district designation, though several business associations have discussed whether more formal recognition could help promote the area to visitors and clients.

## An Organic Creative Hub

Several studios share equipment and occasionally collaborate on larger client projects that would be difficult for any single small studio to take on alone, describing the informal network as one of the practical advantages of the cluster.

Local economic development officials say they are studying whether light-touch support — shared marketing, small grants — could strengthen the district without disrupting the organic, artist-driven character that created it.`,
});

// ---------- OPINION ----------
add({
  title: "Rhode Island's Small Size Should Be an Asset, Not an Excuse",
  slug: "opinion-rhode-island-small-size-asset",
  excerpt: "Our compact geography allows for coordination most states can't achieve — if our institutions choose to use it.",
  date: "2026-07-26",
  category: "opinion",
  location: "Statewide",
  region: "Statewide",
  image: IMG.city,
  featured: true,
  author: "Marguerite Alves",
  authorRole: "Contributing Columnist",
  tags: ["Opinion", "Rhode Island", "Regionalism"],
  body: `Rhode Islanders have heard the jokes about our size for so long that we sometimes forget to ask what that size actually enables. A state where the capital, the ocean and the countryside are all within a half-hour drive of nearly every resident has an opportunity that Texas or California simply do not: the ability to coordinate policy across an entire population at a scale most countries would envy.

We don't always use it. Municipal boundaries in Rhode Island can feel more consequential than they should, with 39 separate governments sometimes competing over the same modest tax base rather than pooling resources on shared problems like water infrastructure or regional transit.

> "Our smallness is not a limitation. It is a coordination advantage we have been slow to use."

The next decade of housing and infrastructure decisions will test whether Rhode Island treats its scale as a genuine asset or continues to let old rivalries between neighboring towns get in the way of solutions that would benefit nearly everyone. I hope it's the former. We have less excuse than almost any other state not to get this right.`,
});

add({
  title: "Housing Policy Should Follow Transit, Not the Other Way Around",
  slug: "opinion-housing-policy-follow-transit",
  excerpt: "If Rhode Island wants more housing near jobs, it needs to invest in the transit that makes that housing livable first.",
  date: "2026-07-13",
  category: "opinion",
  location: "Providence",
  region: "Providence Metro",
  image: IMG.bridge,
  author: "David Correia",
  authorRole: "Contributing Columnist",
  tags: ["Opinion", "Housing", "Transportation"],
  body: `Every housing debate in Rhode Island eventually arrives at the same argument: build more near where people already work. It's a reasonable instinct, but it gets the sequencing backward. Dense housing without reliable transit doesn't reduce congestion — it just adds more cars to roads that are already strained during peak commuting hours.

Providence's own recent zoning debates illustrate the problem. Proposals to allow taller buildings near downtown routinely draw the same objection: where will everyone park, and how will they get around without adding to traffic that's already bad at rush hour. It's a fair question, and one that housing advocates too often wave away rather than answer directly.

If the state is serious about adding housing near job centers, transit investment needs to come first, or at minimum simultaneously — not as an afterthought once the buildings are already approved. Otherwise we'll keep having the same fight every time a new project is proposed, and housing will keep losing.`,
});

add({
  title: "Small Cities Deserve More Than Leftover Attention",
  slug: "opinion-small-cities-leftover-attention",
  excerpt: "Central Falls and Woonsocket carry a disproportionate share of the state's challenges and too little of its investment.",
  date: "2026-06-23",
  category: "opinion",
  location: "Central Falls",
  region: "Blackstone Valley",
  image: IMG.street,
  author: "Renata Ferreira",
  authorRole: "Contributing Columnist",
  tags: ["Opinion", "Communities", "Blackstone Valley"],
  body: `Central Falls is a single square mile, the smallest and most densely populated municipality in Rhode Island, and it carries a share of the state's challenges — constrained municipal finances, aging housing stock, limited open space — that is wildly out of proportion to its size. Woonsocket, its larger Blackstone Valley neighbor, faces a similar mismatch between need and resources.

It's easy for state attention to drift toward Providence, where the population and press corps are both concentrated, or toward Newport, where the tourism dollars are. But the state's smallest cities often have the least capacity to solve their own problems without state partnership, precisely because their tax bases are thinnest.

Recent state investment in Blackstone Valley water infrastructure and riverfront redevelopment is a welcome sign, but it shouldn't be treated as a one-time gesture. These communities need sustained attention, not occasional headlines when a grant gets announced.`,
});

add({
  title: "The Coastline Is Infrastructure. We Should Fund It Like Infrastructure.",
  slug: "opinion-coastline-infrastructure-funding",
  excerpt: "Treating shoreline resilience as a tourism amenity rather than critical infrastructure undersells what's actually at stake.",
  date: "2026-06-09",
  category: "opinion",
  location: "Narragansett",
  region: "South County",
  image: IMG.coast,
  author: "Marguerite Alves",
  authorRole: "Contributing Columnist",
  tags: ["Opinion", "Environment", "Coastal Policy"],
  body: `When the state debates coastal resilience funding, the conversation too often gets framed around beaches and tourism revenue, as though the primary thing at stake is a summer visitor's experience. That framing understates what's actually on the line: drainage systems for inland neighborhoods, port infrastructure that moves real cargo, and housing for year-round residents in flood-prone areas who have nowhere else to go.

Narragansett Bay's shoreline is working infrastructure in the same category as our bridges and water pipes, not a scenic backdrop we maintain for postcard value. When we fund coastal resilience like it's a tourism amenity, it gets deprioritized against "real" infrastructure the moment budgets tighten.

The legislature's current bond discussion is an opportunity to correct that framing. Coastal resilience isn't competing with roads and water systems for funding — it is that kind of infrastructure, and our budget priorities should reflect that plainly.`,
});

fs.readdirSync(OUT_DIR).forEach((f) => {
  if (f.endsWith(".md")) fs.unlinkSync(path.join(OUT_DIR, f));
});

let written = 0;
for (const a of A) {
  if (a.new_location_marker) delete a.new_location_marker;
  const filePath = path.join(OUT_DIR, `${a.slug}.md`);
  fs.writeFileSync(filePath, fm(a), "utf8");
  written += 1;
}

console.log(`Wrote ${written} articles to ${OUT_DIR}`);
