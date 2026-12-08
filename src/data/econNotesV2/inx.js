// Interactive-notes data per topic id, extracted verbatim from the portal.
// It contains functions (graph curves, calculator outputs), so it is a JS module, not JSON.
export const INX_DATA = {};
Object.assign(INX_DATA, {
"low-level-economic-development": {
  hook: "The colonial government never properly measured India's income. Five economists tried — **Naoroji, Digby, Shirras, Rao, Desai (NDSRD)** — and **V.K.R.V. Rao's** estimate was the most significant. Output grew **< 2%** a year; per-capita just **~0.5%**.",
  cuet: "The 5 estimators + growth figures: guaranteed fact-recall",
  tiles: [["< 2%","Aggregate real output growth per year (1st half of 20th c.)"],["~0.5%","Per-capita output growth"],["Rao","Most significant estimator"],["5","Named estimators"]],
  learn: [
    {i:"📏",h:"No sincere measurement",p:"The colonial government never made a sincere attempt to estimate national or per-capita income. Individual attempts gave **conflicting and inconsistent** results."},
    {i:"🧑‍🏫",h:"The five estimators",p:"**Dadabhai Naoroji, William Digby, Findlay Shirras, V.K.R.V. Rao, R.C. Desai.** Rao's estimates were considered very significant."},
    {i:"🐢",h:"Stagnation",p:"Aggregate real output grew under 2% per year; with population growing, per-capita output rose only about **half a per cent** — 'a meagre half per cent'."},
    {i:"🎯",h:"Why?",p:"Colonial policy was concerned **more with protecting and promoting the economic interests of Britain** than with developing the Indian economy."}
  ],
  charts: [{type:"bar", title:"Growth in the first half of the 20th century", unit:" % a year", max:2.5, d:[["Aggregate real output (under 2%)",2,"Plotted at the ceiling: NCERT says 'less than 2%'"],["Per-capita output",0.5,"'A meagre half per cent'"]], cc:["var(--coral)","var(--error)"], note:"The aggregate bar is drawn at 2% — the NCERT upper limit."}],
  table: {title:"The five estimators", head:["Estimator","Note"], rows:[["Dadabhai Naoroji","Among the early national-income estimators"],["William Digby","Independent colonial-era estimator"],["Findlay Shirras","Independent colonial-era estimator"],["V.K.R.V. Rao","Estimate considered 'very significant'"],["R.C. Desai","Independent colonial-era estimator"]], hl:[3]},
  try: {title:"Try this first", q:"Aggregate output grew < 2% a year yet per-capita growth was only ~0.5%. Why?", steps:["Per-capita growth ≈ aggregate growth − population growth.","Aggregate growth was already small.","Population growth ate most of it."], a:"Population growth absorbed most of the small gain."},
  defs: [["Colonial income estimates","Attempts by Naoroji, Digby, Shirras, Rao, Desai — conflicting and inconsistent."],["V.K.R.V. Rao","His estimates were considered very significant."],["Stagnation","Aggregate growth < 2%, per-capita ≈ 0.5%."]],
  tf: [["Dadabhai Naoroji was among the colonial-era income estimators.",true,"One of five named."],["Per-capita output growth was about 5% a year.",false,"About **0.5%**."],["Colonial policy mainly aimed at developing India's economy.",false,"It protected British interests."]],
  cloze: ["The most significant estimator was [[V.K.R.V. Rao]].","Per-capita output growth ≈ [[half a per cent]] a year."],
  mn: "**NDSRD — Naoroji, Digby, Shirras, Rao, Desai.** Rao's is the 'very significant' one.",
  traps: ["'Less than 2%' is aggregate; 0.5% is per capita.","The estimates were *conflicting*, not a single agreed number."]
},

"agricultural-sector-colonial": {
  hook: "**85%** of India lived off agriculture, yet the sector stagnated. Under the **zamindari system** (Bengal Presidency) profits went to zamindars, not cultivators — so **no incentive to invest**.",
  cuet: "'Why did zamindari cause stagnation?' + the 85% figure",
  tiles: [["85%","Population depending on agriculture"],["Zamindari","Bengal Presidency"],["Fixed deadlines","Miss it, lose rights"],["Cash crops","Commercialisation for British industry"]],
  learn: [
    {i:"🌾",h:"Stagnation, not growth",p:"Absolute output grew somewhat because **area under cultivation expanded** — but **productivity** (output per unit of land) stagnated or fell."},
    {i:"🏰",h:"Zamindari mechanism",p:"Profit went to **zamindars**; revenue settlement fixed dates for depositing sums — miss it and lose your rights. So zamindars cared about **collecting rent on time**, not about raising output; cultivators were too poor to invest."},
    {i:"🌿",h:"Other causes",l:["Low technology, negligible fertiliser use","Lack of irrigation facilities","**Commercialisation** — shifting to cash crops for British industry rather than food security"]},
    {i:"📖",h:"Bernier",p:"French traveller Bernier (17th c.) described pre-British Bengal producing rice, sugar, silk, cotton **in abundance** — in contrast to stagnation two centuries later."}
  ],
  charts: [{type:"donut", title:"Who depended on agriculture?", unit:" %", center:["85%","in villages, on agriculture"], d:[["Depended directly/indirectly on agriculture",85],["Others",15,"Worked out as 100 − 85"]], cc:["var(--teal)","var(--line)"]}],
  table: {title:"Cause → effect", head:["Cause of stagnation","Effect"], rows:[["Zamindari land settlement","Profits to zamindars; no incentive to invest"],["Low technology, little fertiliser","Persistently low yields"],["Lack of irrigation","Output vulnerable to weather"],["Commercialisation","Cash crops for British industry, not food security"]]},
  flow: {title:"Why zamindari led to stagnation", items:[["Profits to zamindars","Not to cultivators"],["Fixed revenue deadlines","Miss → lose rights"],["Zamindar's aim","Collect rent on time"],["No investment","Cultivators too poor; stagnation"]]},
  try: {title:"Try this first", q:"Why did zamindars have little incentive to improve the land?", steps:["Profits went to zamindars, not cultivators.","Deadlines made rent collection their only interest.","Cultivators lacked means → stagnation."], a:"Their only interest was timely rent collection."},
  defs: [["Zamindari system","Land settlement in the Bengal Presidency; profits accrued to zamindars."],["Commercialisation of agriculture","Shift from food crops to cash crops."],["Productivity","Output per unit of land."]],
  tf: [["About 85% of India's population depended on agriculture.",true,"Mostly in villages."],["Agricultural output grew mainly through higher productivity.",false,"Through expansion of area; productivity stagnated."],["Zamindars invested heavily in irrigation.",false,"They had no incentive."]],
  cloze: ["About [[85%]] of the population depended on agriculture.","Under zamindari, profit went to the [[zamindars]], not the [[cultivators]]."],
  mn: "**Zamindari = rent collector, not risk-taker.**",
  traps: ["Growth in output ≠ growth in productivity.","Zamindari was implemented in the Bengal Presidency."]
},

"industrial-sector-deindustrialisation": {
  hook: "India's handicrafts were deliberately run down with a **two-fold motive**: (1) make India a **supplier of raw materials** to British industry, (2) make India a **captive market** for British finished goods.",
  cuet: "'Two-fold motive' — know BOTH parts",
  tiles: [["2","Motives of de-industrialisation"],["Raw materials out","Motive 1"],["Finished goods in","Motive 2"],["TISCO 1907","Iron & steel, Jamshedpur"]],
  learn: [
    {i:"🔻",h:"De-industrialisation",p:"Systematic decline of India's traditional handicrafts, with no modern base to replace them. Mass **unemployment** followed — and a fresh **demand for manufactured goods** that cheap British imports filled."},
    {i:"🎯",h:"Two-fold motive",l:["**First**: reduce India to a mere exporter of important raw materials for Britain's new industries","**Second**: turn India into a sprawling **market for finished products** of those industries"]},
    {i:"🏭",h:"Modern industry that did arise",p:"Cotton textile mills (Maharashtra, Gujarat) — dominated by **Indians**; jute mills (Bengal) — dominated by **foreigners**; TISCO (1907, Jamshedpur) — Indian (Tata)."},
    {i:"⚠️",h:"What was missing",p:"Hardly any **capital goods industry**; the public sector was confined to railways, power, communications, ports and a few departmental undertakings."}
  ],
  table: {title:"Modern industry under colonial rule", head:["Industry","Location","Dominated by"], rows:[["Cotton textile mills","Maharashtra, Gujarat","Indians"],["Jute mills","Bengal","Foreigners"],["Iron & Steel (TISCO, 1907)","Jamshedpur","Indian (Tata)"]]},
  flow: {title:"The two-fold strategy", items:[["Handicrafts decline","Mass unemployment"],["Raw materials OUT","India exports raw materials to Britain"],["New demand","Local supply vanished"],["Finished goods IN","Cheap British imports fill the gap"]]},
  try: {title:"Try this first", q:"What two motives does NCERT give for de-industrialising India?", steps:["1: reduce India to an exporter of raw materials for Britain.","2: make India a captive market for British finished goods."], a:"Raw-material supplier + finished-goods market."},
  sort: {title:"Which industry — and who dominated?", cats:["Indians","Foreigners"], items:[["Cotton textile mills (Maharashtra, Gujarat)",0,"Indian-dominated."],["Jute mills (Bengal)",1,"Foreign-dominated."],["TISCO, Jamshedpur (1907)",0,"Tata — Indian."]]},
  defs: [["De-industrialisation","Systematic decline of India's traditional industries."],["Capital goods industry","Makes machine tools to produce other goods — largely absent."],["TISCO","Tata Iron and Steel Company, 1907, Jamshedpur."]],
  tf: [["Jute mills were mainly Indian-owned.",false,"Foreigners dominated."],["The colonial public sector was broad and covered all industries.",false,"Confined to railways, power, communications, ports etc."],["De-industrialisation had a two-fold motive.",true,"Raw materials out, finished goods in."]],
  cloze: ["Motive 1: reduce India to an exporter of [[raw materials]]; Motive 2: make India a [[market]] for British finished goods."],
  mn: "**Raw materials OUT, finished goods IN.**",
  traps: ["Don't cite only one motive.","Lack of capital goods industries kept India dependent on imported machinery."]
},

"foreign-trade-drain-wealth": {
  hook: "India ran an **export surplus** throughout — but it brought **no gold or silver** into India. It paid for Britain's office expenses, wars and invisibles: the **drain of wealth**.",
  cuet: "Counter-intuitive: surplus ≠ prosperity here",
  tiles: [[">50%","Of India's trade restricted to Britain"],["1869","Suez Canal opened"],["0","Gold/silver flowing into India from the surplus"],["Drain","One-way outflow of wealth"]],
  learn: [
    {i:"📤",h:"What India traded",p:"**Exported** primary products — raw silk, cotton, wool, sugar, indigo, jute. **Imported** finished cotton/silk/woollen clothes and light machinery."},
    {i:"🔒",h:"Monopoly control",p:"Britain held monopoly control over India's exports and imports; over half of foreign trade was with Britain, the rest mostly with China, Ceylon and Persia. The **Suez Canal (1869)** cut transport costs and tightened British control."},
    {i:"💸",h:"The drain",p:"The export surplus did **not** result in any flow of gold or silver into India. It paid for the colonial government's **office in Britain**, **war expenses** and import of **invisible items** — the **drain of Indian wealth**."},
    {i:"🍚",h:"Domestic shortage",p:"Essential commodities — **food grains, clothes, kerosene** — were scarce in the domestic market even as they were exported."}
  ],
  cmp: {a:"India exported", b:"India imported", rows:[["Goods","Raw silk, cotton, wool, sugar, indigo, jute (primary products)","Finished cotton/silk/woollen clothes, light machinery"],["Nature","Raw materials","Manufactured goods"]]},
  flow: {title:"Where the export surplus went", items:[["Export surplus","India exports > imports"],["No gold / silver in","Payment didn't come back"],["Used for…","Britain's office expenses, war costs, invisibles"],["Drain of wealth","One-way flow out of India"]]},
  try: {title:"Try this first", q:"India had a trade surplus. Did gold/silver flow into India?", steps:["Normally a surplus brings payment in.","NCERT: the surplus did **not** bring gold or silver.","It financed Britain's expenses → the drain of wealth."], a:"No."},
  tf: [["India's export surplus led to a large inflow of gold and silver.",false,"No inflow — it was drained."],["The Suez Canal opened in 1869 and tightened British control.",true,"Lower transport costs."],["Food grains were abundant in the domestic market despite exports.",false,"They were scarce."]],
  cloze: ["The export surplus was used for office expenses in Britain, [[war]] expenses and [[invisible]] imports — the drain of wealth."],
  mn: "**Export surplus + zero gold inflow = Drain of Wealth.**",
  traps: ["A surplus is only good if payments come back to you.","More than half of trade was with Britain."]
},

"demographic-occupational-structure": {
  hook: "**1881** first census. **1921** the 'Great Divide' — end of stage 1 of the demographic transition. Colonial indicators: **literacy < 16%**, **female ≈ 7%**, **IMR ≈ 218**, **life expectancy 32**.",
  cuet: "Precise numbers: literacy, IMR, life expectancy, workforce shares",
  tiles: [["1881","First census"],["< 16%","Overall literacy"],["≈ 218","Infant mortality per 1000"],["32 yrs","Life expectancy"]],
  learn: [
    {i:"📊",h:"Census & transition",p:"First census in **1881**. Before **1921** India was in the **first stage** of the demographic transition; **1921 = 'the Great Divide'** — after it, the **second stage** begins. Even so, neither population nor growth rate was very high."},
    {i:"🎓",h:"Social indicators",p:"Overall literacy under **16%**; female literacy about **7%**. IMR about **218 per thousand**; life expectancy **32 years**."},
    {i:"👷",h:"Occupational structure",p:"Agriculture 70–75%, manufacturing ≈ 10%, services 15–20%. **Madras, Bombay, Bengal**: falling dependence on agriculture; **Orissa, Rajasthan, Punjab**: rising."}
  ],
  charts: [
    {type:"col", title:"Infant mortality rate (per 1,000)", unit:"", min:0, max:250, d:[["Colonial period",218],["Today (NCERT)",28]], cc:["var(--error)","var(--teal)"]},
    {type:"col", title:"Life expectancy (years)", unit:"", min:0, max:80, d:[["Colonial period",32],["Today (NCERT)",70]], cc:["var(--error)","var(--teal)"]},
    {type:"donut", title:"Workforce by sector (colonial period)", unit:" %", center:["70–75%","agriculture"], d:[["Agriculture",72.5,"NCERT: 70–75%"],["Services",17.5,"NCERT: 15–20%"],["Manufacturing",10,"NCERT: ≈ 10%"]], cc:["var(--teal)","var(--coral)","var(--warning)"], note:"NCERT gives ranges; the chart uses representative mid-points (72.5 / 17.5 / 10)."}
  ],
  table: {title:"Colonial vs today (NCERT's own comparison)", head:["Indicator","Then","Now"], rows:[["Infant mortality rate","≈ 218 per 1000","28 per 1000"],["Life expectancy","32 years","70 years"],["Overall literacy","< 16%","—"],["Female literacy","≈ 7%","—"]], hl:[0,1]},
  sort: {title:"Agricultural dependence: rising or falling?", cats:["Falling","Rising"], items:[["Madras Presidency",0,"Declining dependence."],["Bombay",0,"Declining dependence."],["Bengal",0,"Declining dependence."],["Orissa",1,"Rising."],["Rajasthan",1,"Rising."],["Punjab",1,"Rising."]]},
  try: {title:"Try this first", q:"What marked the shift from stage 1 to stage 2 of India's demographic transition?", steps:["Before 1921: stage 1.","1921 is 'the Great Divide'.","After 1921: stage 2."], a:"The year 1921."},
  tf: [["India's first census was held in 1881.",true,"British India."],["Overall literacy under colonial rule was about 40%.",false,"**Under 16%**."],["After 1921 India entered the second stage of demographic transition.",true,"The Great Divide."]],
  cloze: ["First census: [[1881]]; the 'Great Divide': [[1921]].","IMR ≈ [[218]]; life expectancy [[32]] years."],
  mn: "**1881 = first census. 1921 = Great Divide.**",
  traps: ["NCERT gives ranges for workforce shares (70–75, 15–20).","Female literacy ≈ 7% — don't mix with overall 16%."]
},

"infrastructure-colonial": {
  hook: "Railways, roads, ports, posts and telegraphs **were** built — but to **extract**, not to **serve**. 'The real motive… was not to provide basic amenities to the people but to subserve various colonial interests.'",
  cuet: "Reasoning: why infrastructure didn't mean real benefit",
  tiles: [["Roads","Army + raw materials to stations/ports"],["Railways","Extraction to ports"],["Ports","British trade"],["Posts & telegraphs","Administrative control"]],
  learn: [
    {i:"🚂",h:"Railways",p:"Brought real benefits — long-distance travel, breaking geographical/cultural isolation, some market integration — but those were **outweighed by the country's huge economic loss**."},
    {i:"🛣️",h:"Roads",p:"Built mainly to move the **British army** and to haul **raw materials** to railway stations/ports. Rural areas lacked **all-weather roads**."},
    {i:"🚢",h:"Coast Canal",p:"On the Orissa coast; built at huge cost yet failed to compete with railways — an example of uneconomical investment."}
  ],
  table: {title:"Infrastructure ↔ real colonial motive", head:["Infrastructure","Real colonial motive"], rows:[["Roads","Army mobilisation + raw materials to stations/ports"],["Railways","Efficient extraction of raw materials to ports for Britain"],["Ports","Handling the export-import trade serving British interests"],["Posts & telegraphs","Administrative control of the colony"]]},
  try: {title:"Try this first", q:"Roads were built, yet rural India lacked all-weather roads. Why?", steps:["Roads served the **army** and **raw-material transport**.","Neither needed villages connected to each other.","So rural areas stayed cut off in the rains."], a:"Roads were built for extraction and military needs."},
  sort: {title:"Infrastructure — motive", cats:["Army movement","Raw material extraction","Administrative control"], items:[["Roads (one purpose)",0,"Moving the British army."],["Railways",1,"Extraction to ports."],["Posts and telegraphs",2,"Administration."],["Roads (second purpose)",1,"Hauling raw materials to stations/ports."]]},
  tf: [["Colonial infrastructure was primarily built for the welfare of Indians.",false,"For colonial interests."],["Railways brought some benefits but were outweighed by economic loss.",true,"NCERT."],["The Coast Canal was a success that outcompeted railways.",false,"It failed to compete."]],
  cloze: ["Infrastructure was built to [[extract]], not to [[serve]]."],
  mn: "**Infrastructure existed — built to extract, not to serve.**",
  traps: ["Railways had *genuine* benefits too — don't deny them.","Answer 'why' with the colonial extraction motive."]
}
});

Object.assign(INX_DATA, {
"goals-five-year-plans": {
  hook: "India chose a **mixed economy** — neither Soviet-style socialism nor pure capitalism. Plans were judged on four goals: **G-M-S-E — Growth, Modernisation, Self-reliance, Equity.** Goals can **conflict**.",
  cuet: "'Name the four goals' / 'explain a conflict between two'",
  tiles: [["4","Goals: growth · modernisation · self-reliance · equity"],["Mixed economy","Strong public sector + private property + democracy"],["Mahalanobis","'Architect of Indian planning'"],["2nd Plan","'Real beginning' of planning"]],
  learn: [
    {i:"📈",h:"Growth",p:"Increase in the country's capacity to produce goods and services — measured via **GDP**."},
    {i:"🤖",h:"Modernisation",p:"Adopting **new technology** AND changing **social outlook** (e.g. equal rights for women at work)."},
    {i:"🛡️",h:"Self-reliance",p:"Avoiding imports of goods that could be produced at home — protects **sovereignty**."},
    {i:"⚖️",h:"Equity",p:"Ensuring the benefits of growth reach the **poor**, not just the rich."},
    {i:"🏛️",h:"Why a mixed economy?",p:"Nehru sympathised with socialism but rejected the Soviet model where government owned ALL means of production — impossible in a **democracy**. India: strong public sector + private property, with the government planning."},
    {i:"🧑‍🔬",h:"Mahalanobis",p:"**P.C. Mahalanobis**, a statistician, shaped the **Second Five Year Plan** — 'the real beginning of Indian planning'. Founded the **Indian Statistical Institute** and the journal **Sankhya**.",wide:true}
  ],
  sort: {title:"Which planning goal?", cats:["Growth","Modernisation","Self-reliance","Equity"], items:[["Raising GDP",0,"Capacity to produce."],["Adopting new technology; equal rights for women at work",1,"Technology + social outlook."],["Avoiding imports of goods that can be made at home",2,"Protects sovereignty."],["Ensuring benefits reach the poor",3,"Fairness."]]},
  try: {title:"Try this first", q:"A factory adopts a machine that raises output but needs fewer workers. Which two goals clash?", steps:["New technology = **Modernisation**.","Fewer workers → hurts employment → **Equity**.","NCERT names this exact tension."], a:"Modernisation vs Equity (employment)."},
  defs: [["Mixed economy","Public sector + private sector + democracy."],["Five Year Plans","India's planning blueprint; judged on four goals."],["Self-reliance","Avoid imports of goods producible at home."]],
  tf: [["India adopted the Soviet model of total government ownership.",false,"A mixed economy."],["All four goals can always be given equal weight in every plan.",false,"They may conflict."],["P.C. Mahalanobis is called the 'Architect of Indian Planning'.",true,"2nd Plan."]],
  cloze: ["The four goals: [[Growth]], [[Modernisation]], [[Self-reliance]], [[Equity]]."],
  mn: "**G-M-S-E.** No plan maximises all four at once.",
  traps: ["Modernisation includes *social outlook*, not just technology.","Self-reliance ≠ zero imports — avoid imports of what can be produced domestically."]
},

"agriculture-land-reforms": {
  hook: "**Land to the tiller** + abolishing intermediaries (zamindars). **Ownership = incentive.** Reforms worked best in **Kerala and West Bengal**; loopholes and weak will limited them elsewhere.",
  cuet: "'Explain the need for and types of land reforms'",
  tiles: [["~200 lakh","Tenants freed from zamindars"],["Land ceiling","Max landholding per person"],["Kerala · W. Bengal","Reforms succeeded"],["Ownership","= incentive"]],
  learn: [
    {i:"🍎",h:"The Soviet-fruit logic",p:"Soviet collective farmers, not owning the land, packed rotten fruit with fresh. No ownership → no incentive for efficiency. India's reforms apply the **opposite** logic."},
    {i:"🔨",h:"Policies",l:["**Abolition of intermediaries** (zamindars) — ~200 lakh tenants got direct government contact and ownership incentive","**Land ceiling** — fixed the maximum landholding per individual to curb concentration"]},
    {i:"🕳️",h:"Where it fell short",p:"Zamindars exploited loopholes — evicted tenants, claimed self-cultivation; big landlords challenged ceilings in court and registered land in relatives' names. **Sharecroppers and landless labourers** often didn't benefit."},
    {i:"✅",h:"Where it worked",p:"**Kerala and West Bengal** — thanks to government commitment to 'land to the tiller'. Elsewhere inequality in landholding continues."}
  ],
  table: {title:"Land reform policies", head:["Policy","Purpose"], rows:[["Abolition of intermediaries","Free tenants from zamindars; give ownership incentive"],["Land ceiling","Cap holding size to reduce concentration of ownership"]]},
  flow: {title:"Why ownership improves output", items:[["Tiller owns land","Directly gains from higher output"],["Incentive to invest","Improves land and care"],["Higher output","Greater equity and productivity"]]},
  try: {title:"Try this first", q:"Why does NCERT cite Soviet farmers packing rotten fruit?", steps:["They didn't own the land, so neither gained nor lost.","No ownership → no incentive to be careful.","India's reforms give tillers ownership → incentive."], a:"To show that ownership creates incentive."},
  sort: {title:"Which land reform measure?", cats:["Abolition of intermediaries","Land ceiling"], items:[["Freed ~200 lakh tenants from zamindars",0,"Direct government contact."],["Fixed the maximum landholding size",1,"Curbs concentration."],["Zamindars lost their role as collectors",0,"Intermediaries abolished."],["Landlords registered land in relatives' names to escape it",1,"Evading the ceiling."]]},
  tf: [["Land reforms worked well in Kerala and West Bengal.",true,"Government commitment."],["Sharecroppers and landless labourers always benefited.",false,"Often they did not."],["Land ceiling sets the minimum holding size.",false,"The **maximum**."]],
  cloze: ["Land reforms mainly changed [[ownership]] of landholdings; success states: [[Kerala]] and [[West Bengal]]."],
  mn: "**Ownership = Incentive.**",
  traps: ["Reforms were an *equity* policy.","Loopholes (evictions, relatives' names) limited the ceiling law."]
},

"agriculture-green-revolution-subsidies": {
  hook: "**HYV seeds + irrigation + fertiliser** broke colonial stagnation. **Phase 1** (mid-1960s–mid-1970s): affluent states, mainly **wheat**. **Phase 2** (mid-1970s–mid-1980s): more states and crops. Plus the **subsidy debate**.",
  cuet: "Both phases + two-sided subsidy question",
  tiles: [["Phase 1","Mid-60s–mid-70s: Punjab, AP, TN; wheat"],["Phase 2","Mid-70s–mid-80s: more states and crops"],["Marketed surplus","Portion sold in the market"],["Self-sufficiency","In food grains"]],
  learn: [
    {i:"🌱",h:"What is it?",p:"Large increase in food-grain output from **HYV seeds**, especially for **wheat and rice**. It made India **self-sufficient in food grains**."},
    {i:"🔗",h:"Why uneven at first?",p:"HYV needed **reliable irrigation + money for fertiliser and pesticide**; only affluent states/farmers had both, and it worked best for wheat."},
    {i:"🛒",h:"Marketed surplus",p:"Rose → **lowered food-grain prices**, helping low-income consumers who spend a large share of income on food. Govt supports (cheap loans, subsidised fertiliser) helped small farms match large-farm output."}
  ],
  cmp: {a:"Phase 1 (mid-1960s – mid-1970s)", b:"Phase 2 (mid-1970s – mid-1980s)", rows:[["Spread","Affluent states: Punjab, AP, Tamil Nadu","More states"],["Crops","Mainly wheat","More crop varieties"]]},
  table: {title:"The subsidy debate", head:["Side","Argument"], rows:[["Phase out","Technology is proven; much of the fertiliser subsidy benefits the fertiliser industry and prosperous farmers; huge fiscal burden"],["Continue","Farming is risky; poor farmers can't afford inputs; removing subsidies widens rich–poor farmer inequality — violates equity"]]},
  steps: {title:"Why the first phase was uneven", items:[["Needs","HYV seeds + irrigation + fertiliser + pesticide."],["Who had all three?","Only the more affluent states/farmers."],["Which crop?","Mainly wheat."],["Phase 2","Technology spread to more states and crops."]]},
  try: {title:"Try this first", q:"Why didn't all farmers benefit equally in phase 1?", steps:["HYV needed irrigation plus money for inputs.","Only affluent states/farmers had both.","Worked best for wheat."], a:"Unequal access to irrigation and finance."},
  sort: {title:"Which argument on subsidies?", cats:["Phase out","Continue"], items:[["Much of the subsidy benefits the fertiliser industry and prosperous farmers",0,"Mis-targeted."],["Poor farmers cannot afford inputs without them",1,"Equity argument."],["Subsidies create a huge fiscal burden",0,"Fiscal cost."],["Removal would widen inequality between rich and poor farmers",1,"Violates equity."]]},
  defs: [["Green Revolution","Large rise in food-grain output from HYV seeds (wheat, rice)."],["Marketed surplus","Portion of produce actually sold in the market."],["HYV","High-yielding variety seeds."]],
  tf: [["The first phase of the Green Revolution mainly benefited wheat.",true,"In affluent states."],["Marketed surplus fell during the Green Revolution.",false,"It rose."],["Subsidies are agreed by all economists to be useless.",false,"The debate is two-sided."]],
  cloze: ["Phase 1: [[mid-1960s]] to mid-1970s; Phase 2: mid-1970s to [[mid-1980s]]."],
  mn: "**HYV seeds + irrigation + fertiliser** — missing any one means no adoption.",
  traps: ["Phase 1 states: Punjab, AP, Tamil Nadu.","Marketed surplus lowers food prices — helping the poor."]
},

"industry-policy-licensing": {
  hook: "**IPR 1956**: three categories — **(1) govt-only, (2) govt-led with private help, (3) private**. Even category 3 needed a **licence**. The 'permit-licence raj' became a tool to **block competitors**.",
  cuet: "IPR 1956 three categories: guaranteed fact-recall",
  tiles: [["1956","Industrial Policy Resolution"],["3","Categories"],["Karve 1955","Small-scale industry committee"],["₹5 lakh → ₹1 cr","SSI investment limit, 1950 → today"]],
  learn: [
    {i:"🏛️",h:"IPR 1956",p:"Classified industries into **three categories**: (1) exclusively government-owned; (2) public sector leads, private sector may **supplement**; (3) the **private sector**."},
    {i:"📜",h:"Licensing",p:"Even private firms needed a **licence** to start, expand or diversify. Licences were easier to get in **backward regions** (with tax and power concessions) — a regional-equity tool."},
    {i:"🚫",h:"Permit-licence raj",p:"Big industrialists sometimes obtained licences just to **block a competitor**; they spent more time lobbying than improving products."},
    {i:"🧶",h:"Small-scale industry",p:"Defined by a maximum investment limit (₹5 lakh in 1950; ₹1 crore today); **labour-intensive**, protected by **reserved products**, lower excise duty, cheaper bank loans (Karve Committee, 1955)."},
    {i:"📞",h:"PSU critique",p:"PSUs monopolised sectors (e.g. telecom) long after private firms could compete — years-long waits for a phone. Loss-making PSUs were almost impossible to shut down.",wide:true}
  ],
  table: {title:"IPR 1956 — three categories", head:["Category","Ownership"], rows:[["Category 1","Exclusively government-owned"],["Category 2","Public sector leads; private may supplement"],["Category 3","Private sector"]]},
  sort: {title:"Which IPR 1956 category?", cats:["Category 1","Category 2","Category 3"], items:[["Industries exclusively owned by the government",0,"Govt-only."],["Public sector leads; private sector may supplement",1,"Category 2."],["Industries left to the private sector (but needing licence)",2,"Category 3."]]},
  try: {title:"Try this first", q:"A big industrialist took a licence just to stop a rival entering. What flaw does this reveal?", steps:["Licences were meant as a planning tool.","But holding one also blocked others.","So they prevented competition and encouraged lobbying."], a:"Licences were misused to block competition."},
  defs: [["IPR 1956","Industrial Policy Resolution 1956: three categories of industry."],["Industrial licensing","Govt permission needed to start, expand or diversify."],["Karve Committee","1955 committee on small-scale industry."]],
  tf: [["Under IPR 1956 category 3 industries needed no licence at all.",false,"They still needed a licence."],["Small-scale industries had products reserved for them.",true,"Plus lower excise duty and cheaper loans."],["Licences were easier to get in backward regions.",true,"A regional-equity tool."]],
  cloze: ["IPR [[1956]] had [[three]] categories; Karve Committee: [[1955]]."],
  mn: "**3 IPR categories: Govt-only, Govt-led-with-private-help, Private.** Even Cat. 3 needed a licence.",
  traps: ["IPR 1956 and Karve (1955) are different documents.","Licensing served regional equity AND became a control mechanism."]
},

"trade-policy-import-substitution": {
  hook: "**Import substitution** = replace imports with domestic production, protected by **tariffs (tax on imports)** and **quotas (limit on quantity)**. Hidden cost: no competition → **low quality, high prices**.",
  cuet: "Tariffs vs quotas",
  tiles: [["Tariff","Tax on imported goods"],["Quota","Limit on quantity imported"],["13% → 24.6%","Industry's share of GDP, 1950-51 → 1990-91"],["Mid-1980s","Export promotion gets attention"]],
  learn: [
    {i:"🛡️",h:"The logic",p:"Infant industries couldn't compete with developed economies yet — protection would let them **learn to compete**. Planners also feared wasting forex on luxury imports."},
    {i:"💵",h:"Tariffs",p:"A **tax** on imports — makes them costlier, discourages use."},
    {i:"🔢",h:"Quotas",p:"A **limit on the quantity** that can be imported."},
    {i:"💔",h:"Cost to consumers",p:"A captive market meant no pressure to improve — consumers paid high prices for low-quality goods."},
    {i:"🏭",h:"Result",p:"Industry's share rose from **13% to 24.6%** of GDP; ~6% annual growth — 'commendable'. Protection let electronics and automobiles develop. But **export promotion** got no serious attention until the mid-1980s."}
  ],
  charts: [{type:"col", title:"Industry's share of GDP", unit:" %", min:0, max:30, d:[["1950-51",13],["1990-91",24.6,"~6% annual growth in industry"]], cc:["var(--line)","var(--teal)"]}],
  cmp: {a:"Tariff", b:"Quota", rows:[["What it is","A tax on imports","A limit on the quantity imported"],["Barrier type","Price barrier","Volume barrier"],["Effect","Imports cost more","Imports capped"]]},
  try: {title:"Try this first", q:"What hidden cost did protection impose on consumers?", steps:["Imports restricted → no alternative.","Producers had a captive market → no pressure.","Consumers got low quality at high prices."], a:"Poor quality, high prices."},
  sort: {title:"Tariff or quota?", cats:["Tariff","Quota"], items:[["A 30% tax on imported cars",0,"A tax."],["No more than 10,000 imported cars allowed",1,"A quantity cap."],["Makes imports more expensive",0,"Price barrier."],["Caps the volume of imports",1,"Volume barrier."]]},
  tf: [["Import substitution replaced domestic output with imports.",false,"The reverse."],["A quota limits the quantity of imports.",true,"Volume barrier."],["Export promotion received serious attention from the 1950s.",false,"Only from the mid-1980s."]],
  cloze: ["Protection took two forms: [[tariffs]] and [[quotas]]."],
  mn: "**Tariff = tax on imports (price). Quota = cap on quantity (volume).**",
  traps: ["Tariffs raise prices; quotas limit quantities.","Protection helped industry grow, but at the cost of quality and exports."]
},

"assessment-planning-merits-limitations": {
  hook: "A balanced verdict: **real achievements** (food self-sufficiency, zamindari abolished, industrial diversification 13% → 24.6%) and **real failures** (workforce stuck in agriculture 67.5% → 64.9%, PSU losses, licence raj, weak exports).",
  cuet: "'Discuss the usefulness of PSUs' — present both sides",
  tiles: [["67.5% → 64.9%","Workforce in agriculture, 1950 → 1990"],["13% → 24.6%","Industry's share of GDP"],["Inward-oriented","Policies that weakened exports"],["1991","Crisis sets up the next chapter"]],
  learn: [
    {i:"🏆",h:"Achievements",l:["Self-sufficiency in food grains (Green Revolution)","Abolition of the 'hated' zamindari system","Industrial diversification (13% → 24.6% of GDP)","Growth of small-scale/labour-intensive industry"]},
    {i:"⚠️",h:"Limitations",l:["Population stuck in agriculture while GDP share fell — 'an important failure'","PSU losses — a continuous drain","'Permit-licence raj' — licences used to block competitors","Protection removed the incentive for quality; weak export sector"]},
    {i:"⚖️",h:"Two views of PSUs",p:"Judged on **profitability**, many failed. But some argue PSUs exist for **welfare**, not profit, so profit is the wrong yardstick. NCERT presents both."},
    {i:"➡️",h:"Setting up 1991",p:"These limitations are what led to the **new economic policy of 1991**."}
  ],
  charts: [{type:"col", title:"Share of workforce in agriculture", unit:" %", min:0, max:80, d:[["1950",67.5],["1990",64.9,"Barely moved"]], cc:["var(--line)","var(--error)"], hint:"While agriculture's share of **GDP** fell sharply, its share of **workers** hardly changed."},{type:"col", title:"Industry's share of GDP", unit:" %", min:0, max:30, d:[["1950-51",13],["1990-91",24.6]], cc:["var(--line)","var(--teal)"]}],
  cmp: {a:"Genuine achievements", b:"Genuine limitations", rows:[["Agriculture","Food-grain self-sufficiency; zamindari abolished","Workforce stuck in agriculture (67.5% → 64.9%)"],["Industry","Diversification (13% → 24.6%)","PSU losses; licence raj"],["Trade","—","Protection removed quality incentive; weak exports"]]},
  try: {title:"Try this first", q:"Agriculture's GDP share fell but its workforce share stayed ~65%. What does NCERT call this?", steps:["Normally both shares fall together.","Here industry and services couldn't absorb workers.","NCERT: 'an important failure' of 1950–90 policies."], a:"A failure to shift workers out of agriculture."},
  sort: {title:"Achievement or limitation?", cats:["Achievement","Limitation"], items:[["Self-sufficiency in food grains",0,"Green Revolution."],["Permit-licence raj",1,"Misuse of licences."],["Abolition of zamindari",0,"Land reform."],["Loss-making PSUs hard to close",1,"A drain."],["Weak export sector",1,"Inward-oriented policy."]]},
  tf: [["NCERT's assessment of planning is entirely negative.",false,"It is balanced."],["Agriculture's workforce share fell sharply between 1950 and 1990.",false,"67.5% → 64.9%."],["Some economists argue PSUs should be judged by welfare, not profit.",true,"One of two views."]],
  cloze: ["Workforce in agriculture: [[67.5%]] (1950) → [[64.9%]] (1990)."],
  mn: "**Real achievements, real failures — both happened.** Don't pick one side.",
  traps: ["Don't confuse GDP share with workforce share.","A strong PSU answer includes BOTH welfare and loss-making arguments."]
}
});

Object.assign(INX_DATA, {
"background-1991-crisis": {
  hook: "1991 was a **forced U-turn**: unpayable external debt + forex reserves for **under a fortnight** of imports + **rising prices**. All three together made the reforms a necessity.",
  cuet: "'Why were reforms introduced?' — name all three",
  tiles: [["< 2 weeks","Forex cover for essential imports"],["External debt","Couldn't repay foreign borrowings"],["Inflation","Prices of essentials rising"],["1991","The turning point"]],
  learn: [
    {i:"🚨",h:"The crisis",p:"India met an economic crisis relating to its **external debt** — the government could not repay foreign borrowings; **forex reserves dropped to levels insufficient for even a fortnight**; the crisis was **compounded by rising prices of essential goods**."},
    {i:"🛢️",h:"Why reserves matter",p:"Forex reserves are kept to pay for **essential imports** — NCERT names **petroleum**. Under a fortnight's worth meant risk of being unable to pay."},
    {i:"🤔",h:"Two framings",p:"Some say decades of regulation **hampered** growth; others say India had made real gains from near-stagnation — **savings growth, a diversified industrial sector, food security**. NCERT presents both."}
  ],
  flow: {title:"The three simultaneous pressures", items:[["Unpayable debt","External debt crisis"],["Forex < 2 weeks","Essential imports at risk"],["Rising prices","Essentials dearer"],["1991 reforms","Forced by necessity"]]},
  try: {title:"Try this first", q:"By 1991 forex reserves couldn't cover even two weeks of imports. Why dangerous?", steps:["Reserves exist to pay for essential imports (e.g. petroleum).","Under a fortnight's cover → risk of non-payment.","Plus rising prices and unpayable debt → crisis."], a:"India risked being unable to pay for essential imports."},
  sort: {title:"Crisis element?", cats:["External debt","Forex reserves","Inflation"], items:[["Government couldn't repay foreign borrowings",0,"Debt problem."],["Reserves dropped below two weeks' import cover",1,"Forex shortage."],["Rising prices of essential goods",2,"Inflation."]]},
  defs: [["1991 crisis","External debt + forex shortage + rising prices."],["Forex reserves","Foreign currency held to pay for essential imports."]],
  tf: [["India's forex reserves in 1991 could cover several months of imports.",false,"Under a fortnight."],["Rising prices compounded the crisis.",true,"Along with external debt."],["NCERT endorses only one framing of the crisis.",false,"Presents two views."]],
  cloze: ["Reserves fell below [[a fortnight's]] import cover; the crisis was compounded by rising [[prices]]."],
  mn: "**Three pressures: unpayable debt, near-empty forex, rising prices.**",
  traps: ["All three elements are expected together.","Reforms were *forced*, not a smooth evolution."]
},

"liberalisation-industrial-financial": {
  hook: "**Industrial reforms**: licensing abolished except a few sensitive categories; **financial reforms**: the **RBI shifts from regulator to facilitator**; private and foreign banks allowed.",
  cuet: "'Why did the RBI change role from regulator to facilitator?'",
  tiles: [["Licensing","Abolished for almost all industries"],["Reserved","Atomic energy, some railway activities"],["RBI","Regulator → facilitator"],["~74%","FDI cap in banks"]],
  learn: [
    {i:"🔓",h:"Industrial deregulation",p:"Licensing abolished except **alcohol, cigarettes, hazardous chemicals, industrial explosives, electronics, aerospace, drugs & pharmaceuticals**. Small-scale reservations reduced; the **market** decides prices."},
    {i:"🔒",h:"Still reserved for the public sector",p:"Only **atomic energy** and some core **railway** activities."},
    {i:"🏦",h:"Financial sector",p:"**RBI** shifted from **regulator to facilitator**: previously it decided how much money banks could keep, fixed interest rates and dictated lending patterns; now the sector decides much without consulting the RBI. Private (Indian and foreign) banks set up; FDI limit in banks ~**74%**; qualifying banks open branches freely."}
  ],
  cmp: {a:"Before 1991", b:"After 1991", rows:[["Industrial licence","Needed to start, close or choose production","Abolished for almost all industries"],["RBI's role","Regulator — micromanaged banks","Facilitator — banks decide more"],["Prices","Regulated","Market-determined (mostly)"]]},
  sort: {title:"Still licensed or free?", cats:["Licence still required","Licence abolished"], items:[["Alcohol",0,"Retained."],["Aerospace",0,"Retained."],["Drugs and pharmaceuticals",0,"Retained."],["Textiles (typical consumer goods)",1,"Abolished."],["Industrial explosives",0,"Retained."]]},
  try: {title:"Try this first", q:"What was the intended effect of removing industrial licensing?", steps:["Before, every decision needed prior approval.","Post-1991 licensing abolished for almost all industries.","Market now determines prices and output."], a:"The market, not government, decides."},
  defs: [["Regulator","Controls and directs banks."],["Facilitator","Helps the financial sector function with fewer controls."],["Industrial licensing","Prior government approval to start/close/produce."]],
  tf: [["Licensing was abolished for alcohol and cigarettes.",false,"Retained for them."],["After reforms the RBI was a facilitator, not a regulator.",true,"NCERT's phrase."],["Atomic energy remains exclusively reserved for the public sector.",true,"Plus some railway activities."]],
  cloze: ["RBI: from [[regulator]] to [[facilitator]]; licensing retained for alcohol, cigarettes, [[hazardous chemicals]], explosives, electronics, aerospace, drugs."],
  mn: "**Industrial = fewer licences. Financial = RBI steps back from micromanaging.**",
  traps: ["Don't say licensing was abolished for *all* industries.","FDI in banks is capped around 74%."]
},

"liberalisation-tax-forex-trade": {
  hook: "Three more fronts — **tax**, **forex**, **trade** — all moving toward 'let the market decide'. **GST (2016 amendment): one nation, one tax, one market.** Rupee freed from government control.",
  cuet: "GST date; devaluation; tariff vs non-tariff barriers",
  tiles: [["Tax","Lower rates, simpler, GST (2016)"],["Forex","Rupee value set by market"],["Trade","Fewer quotas, lower tariffs"],["Moderate rates","Encourage savings & disclosure"]],
  learn: [
    {i:"🧾",h:"Tax reforms",p:"Reduced income and corporation tax rates; simpler procedures; **GST** introduced after the **2016** constitutional amendment — 'one nation, one tax and one market'. Moderate rates encourage **savings and voluntary disclosure**."},
    {i:"💱",h:"Foreign exchange reforms",p:"The rupee's value freed from government control — **market determined** by demand and supply of forex."},
    {i:"🚢",h:"Trade & investment reforms",l:["Dismantle **quantitative restrictions** on imports/exports","Reduce **tariff** rates","Remove **import licensing** (kept only for hazardous/environmentally sensitive industries)"]}
  ],
  table: {title:"Three fronts", head:["Reform area","Key change"], rows:[["Tax","Lower income & corporation tax rates; simplified; GST (2016 amendment)"],["Foreign exchange","Rupee value market-determined"],["Trade & investment","Quotas dismantled; tariffs cut; import licensing removed (except hazardous)"]]},
  sort: {title:"Which reform area?", cats:["Tax","Foreign exchange","Trade"], items:[["GST introduced",0,"Tax reform."],["Rupee value freed from government control",1,"Forex reform."],["Import quotas dismantled",2,"Trade reform."],["Reduced corporation tax rates",0,"Tax reform."],["Tariffs lowered",2,"Trade reform."]]},
  try: {title:"Try this first", q:"What changed about the rupee's exchange rate after reform?", steps:["It was previously set by government control.","Now it's determined by demand and supply of forex."], a:"It became market-determined."},
  tf: [["Reforms increased income tax rates to raise revenue.",false,"They reduced rates."],["GST followed a constitutional amendment in 2016.",true,"'One nation, one tax, one market'."],["The rupee's value is still fixed by the government.",false,"Market-determined."]],
  cloze: ["GST: constitutional amendment in [[2016]]; the rupee is now [[market]]-determined."],
  mn: "**Tax: lower, simpler, GST. Forex: market. Trade: fewer quotas, lower tariffs, less licensing.**",
  traps: ["GST rollout (2017) vs constitutional amendment (2016) — know both.","Moderate tax rates *reduce* evasion according to NCERT."]
},

"privatisation-disinvestment": {
  hook: "**Privatisation** = shedding ownership or management. **Disinvestment** = selling **part** of a PSE's equity to the public. Not identical! Plus **Navratnas/Maharatnas/Miniratnas** — autonomy without ownership change.",
  cuet: "Disinvestment ≠ privatisation; strategic vs minority sale",
  tiles: [["Privatisation","Shed ownership or management"],["Disinvestment","Sell PART of equity"],["Maharatna","e.g. Indian Oil Corporation"],["₹2,500 cr","1991-92 disinvestment target"]],
  learn: [
    {i:"🏷️",h:"Privatisation",p:"Shedding the **ownership or management** of a government enterprise — either **withdrawal** of ownership/management or **outright sale**."},
    {i:"✂️",h:"Disinvestment",p:"Privatisation of PSEs by selling **part of the equity** to the public. If the government keeps majority control, nothing fundamental has shifted."},
    {i:"⭐",h:"Navratnas, Maharatnas, Miniratnas",p:"Select PSEs given greater **financial, managerial and operational autonomy** to improve efficiency and competitiveness — without full ownership change."},
    {i:"⚠️",h:"Critics",p:"PSE assets are often **undervalued** and sold cheaply; proceeds plug **revenue shortfalls** instead of being reinvested in PSEs or social infrastructure."}
  ],
  cmp: {a:"Privatisation", b:"Disinvestment", rows:[["What changes","Ownership or management itself","Part of the equity is sold to the public"],["Control","Moves to private hands","May remain with the government"],["Routes","Withdrawal of ownership/management; outright sale","Sale of a portion of equity"]]},
  charts: [{type:"bar", title:"Disinvestment — NCERT's figures (₹ crore)", unit:"", max:50000, d:[["1991-92 target",2500],["2022-23 mobilised (≈)",46000]], cc:["var(--warning)","var(--teal)"], note:"Both figures are as quoted in NCERT."}],
  try: {title:"Try this first", q:"The government sells a small part of its equity in a PSE but keeps majority control. Privatisation or disinvestment?", steps:["Privatisation means shedding ownership or management.","Control hasn't shifted.","Selling PART of the equity = **disinvestment**."], a:"Disinvestment."},
  sort: {title:"Privatisation or disinvestment?", cats:["Privatisation","Disinvestment"], items:[["Outright sale of a PSE to a private firm",0,"Ownership shifts."],["Selling 10% equity to the public; govt keeps control",1,"Part of the equity."],["Withdrawing government management",0,"Management shed."],["Selling a portion of PSE shares",1,"Equity sale."]]},
  tf: [["Disinvestment and privatisation are identical.",false,"Related but not identical."],["Navratnas are granted greater autonomy.",true,"Efficiency without ownership change."],["Critics say PSE assets may be undervalued.",true,"Sold cheaply."]],
  cloze: ["Selling [[part]] of a PSE's equity to the public = [[disinvestment]]."],
  mn: "**Privatisation = ownership/control actually changes hands. Disinvestment = selling PART of the equity.**",
  traps: ["Ask: does control actually change?","Maharatna ≠ privatised."]
},

"globalisation-outsourcing-wto": {
  hook: "**Globalisation** = integration with the world economy — a 'borderless world'. **Outsourcing** is its everyday face (BPO). **GATT (1948, 23 countries) → WTO (1995).**",
  cuet: "WTO year + GATT; why India is an outsourcing hub",
  tiles: [["GATT","1948 · 23 countries"],["WTO","1995 · successor to GATT"],["BPO","Voice-based outsourcing"],["Tata Steel","Operates in 26 countries"]],
  learn: [
    {i:"🌐",h:"Globalisation",p:"Integration of a country's economy with the world economy — 'creating a **borderless world**'."},
    {i:"📞",h:"Outsourcing",p:"Hiring an external source — often abroad — for a service once provided in-house: **BPO/call centres, record keeping, accountancy, banking, even teaching**. Intensified by **IT**."},
    {i:"🇮🇳",h:"Why India?",p:"Skilled, **English-speaking**, relatively **cheap manpower**."},
    {i:"🏛️",h:"WTO",p:"Founded **1995** as successor to **GATT (1948, 23 countries)**: a **rule-based trade regime**, optimum use of world resources, covers **goods and services**."},
    {i:"🗣️",h:"Debate",p:"Critics: most trade occurs among developed nations anyway, and developing countries must open markets while developed countries still restrict textile imports from India/China."},
    {i:"🚀",h:"Indian firms going global",p:"**ONGC Videsh** — 16 countries; **Tata Steel** — operates in 26, sells in 50; **HCL Technologies** — offices in 31 countries.",wide:true}
  ],
  charts: [{type:"bar", title:"Indian companies going global (countries)", unit:"", max:55, d:[["ONGC Videsh operates in",16],["HCL offices in",31],["Tata Steel operates in",26],["Tata Steel sells in",50]], cc:["var(--coral)","var(--teal)","var(--warning)","var(--error)"]}],
  flow: {title:"From GATT to WTO", items:[["1948","GATT established with 23 countries"],["1995","WTO founded — successor to GATT"],["Mandate","Rule-based trade regime; goods AND services"]]},
  try: {title:"Try this first", q:"A US firm hires an Indian call centre instead of its in-house department. Term? Why intensified?", steps:["External sourcing for an in-house service = **outsourcing**.","Voice-based BPO is NCERT's example.","Intensified by IT; India: skilled, English-speaking, cheap labour."], a:"Outsourcing — driven by IT growth."},
  sort: {title:"GATT or WTO?", cats:["GATT","WTO"], items:[["Established 1948 with 23 countries",0,"Predecessor."],["Founded 1995",1,"Successor."],["Rule-based trade regime covering goods and services",1,"WTO's remit."],["Predecessor organisation",0,"GATT."]]},
  defs: [["Globalisation","Integration of national economies with the world economy."],["Outsourcing","Hiring an outside source for services once done in-house."],["BPO","Business process outsourcing, e.g. call centres."],["WTO","World Trade Organisation, 1995, successor to GATT."]],
  tf: [["WTO was founded in 1948.",false,"That's GATT; WTO is **1995**."],["Outsourcing intensified because of IT growth.",true,"Fast communication."],["GATT began with 23 countries.",true,"1948."]],
  cloze: ["GATT: [[1948]], [[23]] countries; WTO: [[1995]]."],
  mn: "**GATT (1948) → WTO (1995).** Outsourcing is globalisation's most visible face.",
  traps: ["Don't swap 1948 and 1995.","WTO covers goods *and* services."]
},

"economy-during-reforms-gdp-growth": {
  hook: "GDP growth rose from **5.6% (1980-91)** to **9.4% (2021-22)**. **Agriculture ↓, industry fluctuates, services ↑** — 'GDP growth is mainly driven by the service sector.'",
  cuet: "Read Table 3.1; service-sector driver",
  tiles: [["5.6% → 9.4%","GDP growth, 1980-91 → 2021-22"],["Services","Main driver of growth"],["~$100 M → ~$23 bn","Foreign investment 1990-91 → 2022-23"],["~$6 bn → ~$646 bn","Forex reserves 1990-91 → 2023-24"]],
  learn: [
    {i:"📊",h:"The pattern",p:"During reforms agriculture's growth **declined**; industry **fluctuated**; services **went up** and stayed above overall GDP growth."},
    {i:"💹",h:"Other gains",p:"**Foreign investment** (FDI + FII) from ~US$100 million to ~US$23 billion; **forex reserves** from ~US$6 billion to ~US$646 billion; India became a successful exporter of **auto parts, pharmaceuticals, engineering goods, IT software, textiles**."},
    {i:"ℹ️",h:"Note",p:"The 2021-22 sector figures are **Gross Value Added (GVA)**, not GDP directly."}
  ],
  graphs: [{
    title:"Growth by sector (NCERT Table 3.1)", x:"Period (1 = 1980-91, 2 = 2002-07, 3 = 2021-22)", y:"Growth rate (%)", xmin:0.5, xmax:3.5, ymax:15, gridx:[1,2,3], gridy:[0,3,6,9,12],
    hint:"Slide through the periods. Services rise steadily; agriculture dips then recovers; industry fluctuates.",
    params:[{k:"p",label:"Period",min:1,max:3,step:1,val:3}],
    curves:[{n:"Agri", pts:function(){ return [[1,3.6],[2,2.3],[3,4.8]]; }, c:1},{n:"Industry", pts:function(){ return [[1,7.1],[2,9.4],[3,12.7]]; }, c:2},{n:"Services", pts:function(){ return [[1,6.7],[2,7.8],[3,9.2]]; }, c:0, w:4},{n:"Total", pts:function(){ return [[1,5.6],[2,7.8],[3,9.4]]; }, c:3, dash:true}],
    pts:[{n:"Agri", at:function(P){ return [P.p,[0,3.6,2.3,4.8][P.p]]; }, c:1, guide:false},{n:"Industry", at:function(P){ return [P.p,[0,7.1,9.4,12.7][P.p]]; }, c:2, guide:false},{n:"Services", at:function(P){ return [P.p,[0,6.7,7.8,9.2][P.p]]; }, c:0, guide:false}],
    reads:[function(P){ var a=[0,3.6,2.3,4.8][P.p], i=[0,7.1,9.4,12.7][P.p], s=[0,6.7,7.8,9.2][P.p], t=[0,5.6,7.8,9.4][P.p]; return "Agri "+a+" · Industry "+i+" · Services "+s+" · Total "+t; }]
  }],
  table: {title:"NCERT Table 3.1 — growth of GDP and major sectors (%)", head:["Sector","1980-91","2002-07","2021-22*"], rows:[["Agriculture","3.6","2.3","4.8"],["Industry","7.1","9.4","12.7"],["Services","6.7","7.8","9.2"],["Total","5.6","7.8","9.4"]], num:[1,2,3], hl:[2], note:"*2021-22 figures are GVA."},
  charts: [{type:"col", title:"Foreign investment (US$ billion)", unit:" bn", min:0, max:30, d:[["1990-91",0.1],["2022-23",23]], cc:["var(--line)","var(--teal)"]},{type:"col", title:"Forex reserves (US$ billion)", unit:" bn", min:0, max:700, d:[["1990-91",6],["2023-24",646]], cc:["var(--line)","var(--teal)"]}],
  try: {title:"Try this first", q:"Which sector does NCERT say mainly drives post-1991 GDP growth?", steps:["Agriculture's growth declined.","Industry fluctuated.","Services consistently rose above overall growth."], a:"The service sector."},
  tf: [["Agriculture's growth rate increased steadily in the reform period.",false,"It declined."],["GDP growth is mainly driven by the service sector.",true,"NCERT's conclusion."],["Forex reserves fell after 1991.",false,"~$6 bn → ~$646 bn."]],
  cloze: ["GDP growth: [[5.6%]] (1980-91) → [[9.4%]] (2021-22); main driver: the [[service]] sector."],
  mn: "**Agriculture down, industry fluctuates, services drive GDP up.**",
  traps: ["2021-22 sector figures are GVA, not GDP.","Services' growth stays above total GDP growth in 2007-22."]
},

"critiques-of-reforms": {
  hook: "**High growth ≠ inclusive growth.** Reforms didn't generate **enough employment**; **agriculture** (falling public investment, fertiliser subsidy cuts, import competition) and **industry** were left behind. 'Siricilla tragedy' and Mahadeva's groundnut story.",
  cuet: "'Discuss reforms in light of social justice and welfare' — both sides",
  tiles: [["Employment","Reform-led growth: not enough jobs"],["Agriculture","Growth decelerating"],["Industry","Slowdown from cheaper imports"],["Siricilla","50 powerloom workers died by suicide"]],
  learn: [
    {i:"🧑‍🌾",h:"Agriculture",p:"Falling public investment (irrigation, roads, R&D), **reduced fertiliser subsidy**, import competition after tariffs fell and quotas were lifted, and a shift toward **cash crops for export** over food grains."},
    {i:"🥜",h:"Mahadeva's story",p:"A groundnut farmer in drought-prone **Anantapur**: rising costs + cheap imported edible oil left him unable to recover his cost of cultivation."},
    {i:"🏭",h:"Industry & fiscal",p:"Slowdown from **cheaper imports** and **inadequate infrastructure investment**. Tax cuts didn't raise revenue → less room for welfare spending."},
    {i:"⚖️",h:"Inequality",p:"Gains concentrated in **high-income groups** and select services (**telecom, IT, finance, real estate**) rather than agriculture and industry, which employ most Indians."},
    {i:"💡",h:"Siricilla (Box 3.3)",p:"Power-sector reforms removed subsidised electricity; powerloom weavers' wages were linked to cloth production (cut by power cuts) → a livelihood crisis in **Siricilla, Andhra Pradesh**; **50** powerloom workers died by suicide.",wide:true}
  ],
  cmp: {a:"What reforms delivered", b:"What critics point out", rows:[["Growth","Higher GDP growth; service-sector boom","Jobs didn't keep pace; agriculture decelerated"],["External","FDI & forex reserves ↑","Import competition hurt farmers, industry"],["Equity","—","Gains concentrated; welfare space shrank"]]},
  try: {title:"Try this first", q:"Which group of farmers was hit hardest by reduced subsidies and cheaper imports?", steps:["Fertiliser subsidy cut raised costs for all.","Small and marginal farmers have least ability to absorb costs.","Cheap imports added competition (Mahadeva's story)."], a:"Small and marginal farmers."},
  sort: {title:"Which sector is the criticism about?", cats:["Employment","Agriculture","Industry","Fiscal policy"], items:[["Reform-led growth not creating enough jobs",0,"Employment."],["Falling investment in irrigation, roads and R&D",1,"Agriculture."],["Slowdown from cheaper imports",2,"Industry."],["Tax cuts haven't raised revenue",3,"Fiscal."],["Fertiliser subsidy reduced",1,"Agriculture."]]},
  defs: [["Jobless growth","GDP growth without sufficient employment generation."],["Siricilla tragedy","Powerloom worker suicides after power-sector reforms (Andhra Pradesh)."]],
  tf: [["Reform-led growth generated large-scale employment.",false,"Not sufficient employment."],["Agriculture's growth decelerated in the reform period.",true,"NCERT's criticism."],["The gains were evenly shared across all sectors.",false,"Concentrated."]],
  cloze: ["Growth was [[not inclusive]]: reforms generated insufficient [[employment]]."],
  mn: "**High growth ≠ inclusive growth.** Agriculture, industry and equity were the casualties.",
  traps: ["A strong answer cites BOTH gains (GDP, forex) and critiques (jobs, agriculture, inequality).","Siricilla is in Andhra Pradesh; Mahadeva farmed in Anantapur."]
}
});

Object.assign(INX_DATA, {
"what-is-human-capital": {
  hook: "Land becomes a factory through investment; people become **human capital** the same way. But unlike a bus, **a driver's skill can't be separated from the driver** — only its **services** can be sold.",
  cuet: "Box 4.1: physical vs human capital — every year",
  tiles: [["Physical","Separable, mobile, private benefit only"],["Human","Inseparable, limited mobility, social benefit too"],["Education","≈ capital goods investment"],["Services","Only these can be sold"]],
  learn: [
    {i:"🏭",h:"The idea",p:"Just as a country turns **land into factories**, it can turn **nurses, farmers, teachers, students** into **engineers and doctors** — human capital. 'We need good human capital to produce other human capital.'"},
    {i:"📚",h:"Education as investment",p:"'Spending on education by individuals is similar to spending on capital goods by companies with the objective of increasing future profits.'"}
  ],
  cmp: {a:"Physical capital", b:"Human capital", rows:[["Separability from owner","Separable — can be sold / used by others","Inseparable — only its **services** can be sold"],["Mobility across countries","Completely mobile (barring trade restrictions)","Not perfectly mobile — nationality / culture"],["Depreciation","Wears out with use; obsolete with new technology","Depreciates with ageing; reducible by continued education/health investment"],["Nature of benefits","Private benefit only","Private **and** external / social"],["Formation","Purely economic/technical, conscious decision","Partly social process; often decided by parents/society"]]},
  try: {title:"Try this first", q:"A bus can be owned by someone who never drives it; a driver's skill is useless unless the driver is present. What does this show?", steps:["Physical capital is **separable** from its owner.","Human capital is **inseparable** — only its services are sold.","So the owner must be present wherever it is used."], a:"Human capital is inseparable from its owner."},
  sort: {title:"Physical or human capital?", cats:["Physical capital","Human capital"], items:[["Can be sold to another person",0,"Separable."],["Only its services can be sold",1,"Inseparable."],["Completely mobile across countries (barring restrictions)",0,"Physical."],["Gives private AND social benefits",1,"Human."],["Wears out with use and becomes obsolete",0,"Physical."],["Formation partly decided by parents/society",1,"Human."]]},
  defs: [["Human capital","People turned into capital by investment in education, health, etc."],["Physical capital","Machines, factories, land turned into capital."],["Inseparability","Human capital can't be separated from its owner."]],
  tf: [["Human capital can be sold separately from its owner.",false,"Only its services can."],["Human capital yields both private and social benefits.",true,"Box 4.1."],["Physical capital is perfectly immobile.",false,"Completely mobile, barring trade restrictions."]],
  cloze: ["Only the [[services]] of human capital can be sold; the capital itself is [[inseparable]] from its owner."],
  mn: "**Physical: separable, mobile, private-benefit-only. Human: inseparable, restricted mobility, social benefit too.**",
  traps: ["Don't mix 'depreciates with ageing' (human) and 'wears out with use' (physical).","Human capital formation is partly *social*."]
},

"sources-of-human-capital": {
  hook: "**E-H-T-M-I: Education, Health, On-the-job Training, Migration, Information.** All five pass one test: **future return > present cost**. Education and health are the two major sources.",
  cuet: "List-recall of the 5 sources",
  tiles: [["5","Sources of human capital"],["Education","Main source"],["Health","Prevents productivity loss"],["Psychic costs","Part of migration costs"]],
  learn: [
    {i:"🎓",h:"Education",p:"Raises future income-earning capacity, like a firm's capital-goods investment."},
    {i:"🩺",h:"Health",p:"Prevents productivity loss from illness: **preventive, curative and social medicine**, clean water and sanitation."},
    {i:"🛠️",h:"On-the-job training",p:"(1) Training **within the firm** under a skilled worker; (2) **off-campus** training. Workers must stay a specified period so the firm recovers its cost."},
    {i:"✈️",h:"Migration",p:"Enhanced earnings at the new location outweigh **transport, living and 'psychic' costs** of a new socio-cultural setup."},
    {i:"ℹ️",h:"Information",p:"Needed to make good decisions about jobs, education and health markets."}
  ],
  flow: {title:"E-H-T-M-I", items:[["Education","Future earnings ↑"],["Health","Fewer lost days"],["Training","Firm recovers cost via productivity"],["Migration","Earnings > costs"],["Information","Better investment decisions"]]},
  sort: {title:"Which source?", cats:["Education","Health","On-the-job training","Migration","Information"], items:[["Clean water and sanitation",1,"Part of health investment."],["An engineer moves abroad for a higher salary",3,"Earnings outweigh costs."],["A firm sends workers off-campus for training",2,"On-the-job training."],["Learning about job markets before choosing a course",4,"Information."],["Attending school and college",0,"Education."]]},
  try: {title:"Try this first", q:"An engineer migrates for a much higher salary despite relocation and psychic costs. Why is migration a source of human capital?", steps:["It has real upfront costs.","Enhanced earnings outweigh them.","Return > cost → an **investment**."], a:"Because the future return exceeds the cost."},
  defs: [["On-the-job training","Training within the firm or off-campus, with a commitment period."],["Psychic costs","Costs of adjusting to a new socio-cultural setup."],["Preventive medicine","Health care that prevents illness."]],
  tf: [["Migration counts as a source of human capital formation.",true,"Earnings > costs."],["On-the-job training requires no commitment from workers.",false,"They must stay a specific period."],["Information is a source of human capital.",true,"The fifth source."]],
  cloze: ["The five sources: Education, [[Health]], [[On-the-job training]], [[Migration]], [[Information]]."],
  mn: "**E-H-T-M-I** — all pass the 'future benefit exceeds present cost' test.",
  traps: ["'Two major sources' = education and health.","Psychic costs belong under migration."]
},

"human-capital-vs-human-development": {
  hook: "**Human capital = means to an end** (productivity). **Human development = end in itself** (well-being). Human development is the **broader** concept.",
  cuet: "'Differences between human capital and human development'",
  tiles: [["Means","Human capital view"],["Ends in themselves","Human development view"],["Broader","Human development"],["Nebulous","Evidence that human capital causes growth"]],
  learn: [
    {i:"⚙️",h:"Human capital",p:"Treats human beings as a **means to an end** — the end being higher **productivity**. Education/health valued if they raise output."},
    {i:"🌱",h:"Human development",p:"Human beings are **ends in themselves**; every individual has a **right to be literate and healthy**, regardless of the productivity effect."},
    {i:"🔬",h:"Evidence is uncertain",p:"Evidence that more human capital **causes** growth is 'rather nebulous' — measurement issues (years of schooling ≠ quality) and **causality may run both ways**."}
  ],
  cmp: {a:"Human capital", b:"Human development", rows:[["Education/health seen as","A means to raise labour productivity","Integral to well-being — ends in themselves"],["Justified by","Whether it raises output","Right to be literate / healthy"],["Scope","Narrower — productivity-focused","Broader — all valued choices"]]},
  try: {title:"Try this first", q:"A govt funds literacy classes for elderly citizens who will never re-enter the workforce. Which view justifies it?", steps:["Human capital: valuable only if it raises productivity — this looks unproductive.","Human development: literacy is valuable in itself.","So the **human development** view justifies it."], a:"Human development."},
  sort: {title:"Which view?", cats:["Human capital","Human development"], items:[["Education as a means of raising productivity",0,"Means to an end."],["Every person has a right to be literate",1,"End in itself."],["Spending judged by its effect on output",0,"Productivity lens."],["Broader — includes all valued choices",1,"Human development."]]},
  tf: [["Human development is narrower than human capital.",false,"It is broader."],["NCERT says the proof that human capital causes growth is strong.",false,"'Rather nebulous'."],["In human development, people are ends in themselves.",true,"NCERT."]],
  cloze: ["Human capital: a [[means]] to an end; human development: an [[end in itself]]."],
  mn: "**Capital = means (productivity). Development = end (well-being).** Development is broader.",
  traps: ["Causality can run both ways: income ↔ human capital.","Years of schooling is an imperfect measure of quality."]
},

"state-of-human-capital-india": {
  hook: "Education and health spending have **long-term, hard-to-reverse effects**, and consumers have **incomplete information** — so **government intervention is essential**. 1951 → 2018-22: IMR 146 → 28; life expectancy 37.2 → 68.6; literacy 16.67% → 78%.",
  cuet: "Two reasons for intervention; Table 4.1 indicators",
  tiles: [["2","Reasons for intervention"],["IMR 146 → 28","1951 → 2018-22"],["LE 37.2 → 68.6","Life expectancy (years)"],["Literacy 16.67 → 78%","1951 → 2018-22"]],
  learn: [
    {i:"🔒",h:"Two reasons",l:["Education and health spending have a **substantial long-term impact** and **cannot be easily reversed**","Consumers lack **complete information** about quality and costs — letting providers gain **monopoly power**"]},
    {i:"🏛️",h:"Institutions",p:"**Education**: NCERT, UGC, AICTE. **Health**: National Medical Commission, ICMR."},
    {i:"💰",h:"Education spending (1952–2020)",p:"As % of total govt expenditure: **7.92% → 16.54%**; as % of GDP: **0.64% → 4.47%** — irregular, and still below the 6% target."}
  ],
  charts: [
    {type:"col", title:"Infant mortality rate (per 1,000)", unit:"", min:0, max:160, d:[["1951",146],["2018-22",28]], cc:["var(--error)","var(--teal)"]},
    {type:"col", title:"Life expectancy at birth (years)", unit:"", min:0, max:80, d:[["1951",37.2],["2018-22",68.6]], cc:["var(--line)","var(--teal)"]},
    {type:"col", title:"Literacy rate (%)", unit:" %", min:0, max:100, d:[["1951",16.67],["2018-22",78]], cc:["var(--line)","var(--teal)"]},
    {type:"col", title:"Education spending as % of GDP", unit:" %", min:0, max:7, d:[["1952",0.64],["2020",4.47],["Target",6]], cc:["var(--line)","var(--teal)","var(--warning)"], note:"6% is the Education Commission's recommended level."}
  ],
  table: {title:"NCERT Table 4.1 — Development indicators", head:["Indicator","1951","2018-22"], rows:[["Real per capita income (₹)","7,651","94,054"],["Infant mortality rate","146","28"],["Life expectancy at birth (years)","37.2","68.6"],["Literacy rate (%)","16.67","78"]], num:[1,2]},
  try: {title:"Try this first", q:"A parent enrols a child in a poor private school and discovers the problem years later. Why does NCERT justify regulation?", steps:["By the time poor quality shows, damage is done.","Consumers lack complete information.","Providers can gain monopoly power."], a:"Irreversible harm + incomplete information."},
  defs: [["UGC","University Grants Commission — a facilitating body in education."],["AICTE","All India Council of Technical Education."],["ICMR","Indian Council of Medical Research."],["National Medical Commission","Regulatory body for medical education."]],
  tf: [["Education and health outcomes are easily reversed.",false,"Not easily reversed."],["Consumers have complete information about education quality.",false,"Incomplete."],["Life expectancy rose from 37.2 to 68.6 years between 1951 and 2018-22.",true,"Table 4.1."]],
  cloze: ["Reasons for intervention: irreversible long-term impact and [[incomplete information]] to consumers."],
  mn: "**Irreversible harm + incomplete consumer information = government must intervene.**",
  traps: ["UGC and AICTE are education bodies; NMC and ICMR are health bodies.","6% of GDP is a recommendation; actual is ~4.47%."]
},

"education-govt-expenditure": {
  hook: "The Education Commission (1964-66) recommended **6% of GDP**; actual spending is only a little over **4%**. Per-student elementary spending ranges from **₹96,968 (Sikkim)** to **₹10,710 (Bihar)** — fuelling regional inequality.",
  cuet: "'6% of GDP' target; why regional differences?",
  tiles: [["6%","Recommended % of GDP on education"],["~4.47%","Actual (2020)"],["₹96,968 vs ₹10,710","Sikkim vs Bihar per elementary student"],["2%","Education cess on Union taxes"]],
  learn: [
    {i:"🎯",h:"Target vs reality",p:"Education Commission (1964-66): at least **6% of GDP**. The actual level of a little over 4% is 'quite inadequate'."},
    {i:"📜",h:"Milestones",l:["**Tapas Majumdar Committee (1999)**: ~₹1.37 lakh crore needed over 1998-99 to 2006-07 for all children aged 6-14","**Right of Children to Free and Compulsory Education Act, 2009**: free education a fundamental right for ages 6-14","**Education cess**: 2% levy on all Union taxes, earmarked for elementary education"]},
    {i:"🗺️",h:"Regional gap",p:"Unequal state spending per student 'leads to differences in educational opportunities and attainments across states'."},
    {i:"⚖️",h:"Elementary vs tertiary",p:"Elementary takes the **largest share** of education spending, tertiary the **least** — yet spending **per student** is higher in tertiary. NCERT says funds shouldn't just shift: more schools need more teachers, trained in tertiary education."}
  ],
  charts: [{type:"bar", title:"Per-capita public spending on elementary education, 2020-21 (₹)", unit:"", max:100000, d:[["Sikkim",96968],["Bihar",10710]], cc:["var(--teal)","var(--error)"]},{type:"bar", title:"Education spending as % of GDP", unit:" %", max:7, d:[["1952",0.64],["2020 (actual)",4.47],["Recommended",6]], cc:["var(--line)","var(--coral)","var(--warning)"]}],
  try: {title:"Try this first", q:"Sikkim spends ₹96,968 per elementary student; Bihar ₹10,710. What does this gap cause, per NCERT?", steps:["Spending shapes the quality of schooling.","It 'leads to differences in educational opportunities and attainments across states'."], a:"Regional differences in opportunity and attainment."},
  sort: {title:"Which policy milestone?", cats:["Tapas Majumdar Committee","RTE Act 2009","Education cess"], items:[["Estimated ~₹1.37 lakh crore for all 6-14 children",0,"1999."],["Free education a fundamental right for ages 6-14",1,"2009."],["2% levy on all Union taxes for elementary education",2,"A tax earmark."]]},
  defs: [["6% of GDP","Education Commission's recommended spending level."],["Education cess","2% levy on Union taxes for elementary education."],["RTE Act 2009","Free and compulsory education for ages 6-14."]],
  tf: [["India has met the 6% of GDP education target.",false,"A little over 4%."],["Tertiary spending per student is higher than elementary.",true,"Despite smaller total share."],["The RTE Act covers ages 14-18.",false,"6-14."]],
  cloze: ["Recommended education spending: [[6%]] of GDP; actual: a little over [[4%]]."],
  mn: "**Target 6% of GDP. Reality ~4%.** The gap is the key fact.",
  traps: ["Elementary has the largest *share* but tertiary has higher *per-student* spending.","Education cess is 2%, on all Union taxes."]
},

"education-achievements-attainment": {
  hook: "Three indicators of educational achievement: **adult literacy, primary completion rate, youth literacy.** All improved 1990 → 2017-18, and the **gender gap narrowed** (female primary completion 96% now exceeds male 93%).",
  cuet: "Name the 3 indicators; interpret Table 4.2",
  tiles: [["3","Indicators"],["24 → 16 pts","Adult literacy gender gap"],["96% vs 93%","Female vs male primary completion, 2017-18"],["15-24","Youth literacy age band"]],
  learn: [
    {i:"📏",h:"The three indicators",l:["**Adult literacy rate** — % of people aged 15+ who can read/write","**Primary completion rate** — % of the relevant age group completing primary education","**Youth literacy rate** — % of people aged 15–24 who are literate (forward-looking)"]},
    {i:"⚖️",h:"Gender",p:"Gaps narrowed but haven't closed. NCERT stresses women's education for its effects on **fertility** and on **children's health**."}
  ],
  charts: [
    {type:"bar", title:"Adult literacy rate (%)", unit:" %", max:100, d:[["Male 1990",61.9],["Female 1990",37.9],["Male 2017-18",82],["Female 2017-18",66]], cc:["var(--coral)","#EC4899","var(--coral)","#EC4899"]},
    {type:"bar", title:"Primary completion rate (%)", unit:" %", max:100, d:[["Male 1990",78],["Female 1990",61],["Male 2017-18",93],["Female 2017-18",96]], cc:["var(--coral)","#EC4899","var(--coral)","#EC4899"]},
    {type:"bar", title:"Youth literacy rate (%)", unit:" %", max:100, d:[["Male 1990",76.6],["Female 1990",54.2],["Male 2017-18",93],["Female 2017-18",90]], cc:["var(--coral)","#EC4899","var(--coral)","#EC4899"]}
  ],
  table: {title:"NCERT Table 4.2 — educational attainment (male / female)", head:["Indicator","1990","2017-18"], rows:[["Adult literacy (15+)","61.9 / 37.9","82 / 66"],["Primary completion","78 / 61","93 / 96"],["Youth literacy (15-24)","76.6 / 54.2","93 / 90"]]},
  calcs: [{title:"Gender gap (percentage points)", inputs:[{k:"m",label:"Male rate (%)",min:0,max:100,step:1,val:82},{k:"f",label:"Female rate (%)",min:0,max:100,step:1,val:66}], outs:[{label:"Gap (male − female)", f:function(P){ return P.m-P.f; }, unit:" pts"}], note:"1990 adult literacy: 61.9 − 37.9 = 24 pts. 2017-18: 82 − 66 = 16 pts — narrowed."}],
  try: {title:"Try this first", q:"Adult literacy: 1990 male 61.9, female 37.9; 2017-18 male 82, female 66. Gap widened or narrowed?", steps:["1990: 61.9 − 37.9 = 24.","2017-18: 82 − 66 = 16.","The gap **narrowed**."], a:"Narrowed from 24 to 16 points."},
  sort: {title:"Which indicator?", cats:["Adult literacy","Primary completion","Youth literacy"], items:[["% aged 15+ who can read/write",0,"Adult."],["% of relevant age group finishing primary school",1,"Primary completion."],["% aged 15-24 who are literate",2,"Youth."]]},
  tf: [["By 2017-18 female primary completion exceeded male.",true,"96% vs 93%."],["The gender gap in adult literacy widened between 1990 and 2017-18.",false,"It narrowed."],["Youth literacy covers ages 15 and above.",false,"15–24."]],
  cloze: ["Three indicators: [[adult literacy]], [[primary completion]], [[youth literacy]]."],
  mn: "**3 indicators: Adult literacy, Primary completion, Youth literacy.** Progress + narrowing (not closed) gender gaps.",
  traps: ["Youth = 15–24, adult = 15+.","Primary completion is the one where females overtook males."]
},

"future-prospects-education": {
  hook: "Literacy is rising, yet the **absolute number of illiterates** is still about India's population at independence. And the **educated-unemployment paradox**: graduates (esp. rural women, ~30%) face **higher** unemployment than primary-educated youth (3–6%).",
  cuet: "'Why is educated unemployment higher?' — the paradox",
  tiles: [["~30%","Rural young female graduates unemployed"],["19% · 16%","Rural · urban young male graduates"],["3–6%","Primary-educated youth"],["1950","Directive Principle: free education to 14 in 10 years"]],
  learn: [
    {i:"📉",h:"Gaps that remain",l:["Absolute number of illiterates ≈ India's population at independence","1950 Directive Principles promised free, compulsory education up to age 14 within 10 years — not met","Gender gaps narrowing but women's education still needs promoting (lower fertility, better child health)"]},
    {i:"🎓",h:"The paradox",p:"Primary-educated workers take any available work, so few remain 'unemployed'. **Graduates** hold out for jobs matching their qualifications — which are scarce — and institutions may not impart **employable skills**."},
    {i:"🛠️",h:"NCERT's recommendation",p:"Increase higher-education allocation **and** improve institutional standards so graduates gain real **employable skills**."}
  ],
  charts: [{type:"bar", title:"Unemployment among graduates vs primary-educated (NSSO 2011-12)", unit:" %", max:35, d:[["Rural young female graduates",30,"Almost 30% — most severely affected"],["Rural young male graduates",19],["Urban young male graduates",16],["Primary-educated youth (upper limit)",6,"3–6%"]], cc:["var(--error)","var(--warning)","var(--warning)","var(--teal)"], note:"Female graduates ≈ 30% and primary-educated 3–6% are plotted at 30 and 6 (the upper limit)."}],
  table: {title:"NSSO 2011-12 — unemployment rates", head:["Group","Unemployment"], rows:[["Rural young male graduates","19%"],["Urban young male graduates","16%"],["Rural young female graduates","~30% (most severely affected)"],["Primary-educated youth","3–6%"]], hl:[2]},
  flow: {title:"The educated-unemployment paradox", items:[["Graduate","Holds out for a suitable job"],["Few matching jobs","Scarce"],["Skill mismatch","Institutions don't impart employable skills"],["Higher unemployment","Than primary-educated workers"]]},
  try: {title:"Try this first", q:"Why are highly educated youth more likely to be unemployed than primary-educated youth?", steps:["Primary-educated take any available work.","Graduates wait for jobs matching qualifications — scarce.","Education may not impart employable skills."], a:"A credentials-vs-skills mismatch."},
  sort: {title:"Highest to lowest unemployment bracket", cats:["~30%","16–19%","3–6%"], items:[["Rural young female graduates",0,"Most severely affected."],["Urban young male graduates",1,"16%."],["Rural young male graduates",1,"19%."],["Primary-level educated youth",2,"Lowest."]]},
  tf: [["Educated youth are less likely to be unemployed than primary-educated youth.",false,"More likely."],["The Directive Principle (1950) promised free education to age 14 within 10 years.",true,"Not achieved on time."],["India's absolute number of illiterates is now negligible.",false,"About the size of the 1947 population."]],
  cloze: ["Rural young female graduates: about [[30%]] unemployed; primary-level educated: only [[3–6%]]."],
  mn: "**Steep pyramid: those who reach higher education face higher unemployment — a mismatch of credentials and skills.**",
  traps: ["It's a skills mismatch, not a failure of education itself.","Literacy rates rose, but the absolute illiterate number is still huge."]
}
});

Object.assign(INX_DATA, {
"what-is-rural-development": {
  hook: "Gandhi: real progress means **developing the villages**. Rural development focuses on **five areas**: human resources, land reforms, productive resources, infrastructure, poverty alleviation. Over **⅔ depend on agriculture**, and **¼ of rural India** is in abject poverty.",
  cuet: "List the 5 focus areas of rural development",
  tiles: [["⅔","Population depending on agriculture"],["¼","Rural India in abject poverty"],["~3%","Agri growth 1991-2012"],["~2%","Agri GVA growth, 2023-24"]],
  learn: [
    {i:"🌾",h:"What it is",p:"A **comprehensive** term — action for the development of areas that are **lagging behind**. Gandhi: real progress is 'mainly the development of the villages'."},
    {i:"📌",h:"Five focus areas",l:["**Human resources** — literacy (esp. female), education, skills, health, sanitation","**Land reforms** — ownership and land use","**Productive resources** — each locality's own resources","**Infrastructure** — electricity, irrigation, credit, marketing, transport, village roads, agricultural research & extension","**Poverty alleviation** — measures for weaker sections; productive employment"]},
    {i:"⚠️",h:"Stagnation after 1991",p:"Agriculture's growth slowed to ~**3% per year (1991–2012)**; agricultural GVA growth was only ~**2%** by 2023-24 — linked to falling public investment, poor infrastructure and few non-farm jobs."}
  ],
  charts: [{type:"donut", title:"Rural India in poverty", unit:" %", center:["¼","abject poverty"], d:[["In abject poverty",25],["Others",75,"Worked out as 100 − 25"]], cc:["var(--error)","var(--line)"]},{type:"col", title:"Agricultural growth rate (% a year)", unit:" %", min:0, max:5, d:[["1991–2012 (~)",3],["2023-24 (~)",2]], cc:["var(--coral)","var(--error)"]}],
  flow: {title:"The five focus areas", items:[["Human resources","Literacy, health, skills"],["Land reforms","Ownership & use"],["Productive resources","Local resources"],["Infrastructure","Power, roads, credit, markets"],["Poverty alleviation","Weaker sections; jobs"]]},
  try: {title:"Try this first", q:"More than ⅔ depend on agriculture yet ¼ of rural India is in abject poverty. Why is rural development central?", steps:["Most Indians depend on agriculture.","It is not yet productive enough for them.","So national progress can't be real while it stays underdeveloped."], a:"Because most Indians depend on a still-underdeveloped sector."},
  sort: {title:"Which focus area?", cats:["Human resources","Land reforms","Infrastructure","Poverty alleviation"], items:[["Female literacy and health",0,"Human resources."],["Change in ownership of land",1,"Land reforms."],["Village roads and irrigation",2,"Infrastructure."],["Special measures for weaker sections",3,"Poverty alleviation."],["Credit and marketing",2,"Infrastructure."]]},
  tf: [["Rural development concerns only agricultural output.",false,"It is comprehensive."],["Agricultural growth accelerated after 1991.",false,"It decelerated to about 3%."],["Land reform is one of the focus areas.",true,"Ownership and use."]],
  cloze: ["Five areas: [[human resources]], land reforms, [[productive resources]], [[infrastructure]], poverty alleviation."],
  mn: "**H-L-P-I-P: Human resources, Land reforms, Productive resources, Infrastructure, Poverty alleviation.**",
  traps: ["Rural development isn't just about farms.","Poverty figure: about one-fourth of rural India."]
},

"rural-credit": {
  hook: "**1969** social banking begins. **NABARD (1982)** is the apex body. **SHGs** fill the gap for those without **collateral**. **Kudumbashree** (Kerala) — 'the poor women's bank'.",
  cuet: "NABARD 1982; why SHGs emerged",
  tiles: [["1969","Social banking & multi-agency approach"],["1982","NABARD set up"],["~6 crore","Women in 54 lakh SHGs (May 2019)"],["1995","Kudumbashree begins"]],
  learn: [
    {i:"🦈",h:"Before 1969",p:"Moneylenders and traders charged high interest and **manipulated accounts**, trapping small and marginal farmers in debt."},
    {i:"🏦",h:"Multi-agency network",p:"Commercial banks, **RRBs**, cooperatives, land development banks. **NABARD (1982)** coordinates all rural financing as the **apex body**."},
    {i:"🤝",h:"Self-Help Groups",p:"Formal banks need **collateral**; many poor households have none. SHGs pool small contributions (thrift) and lend to needy members, repayable in small instalments — **micro-credit**."},
    {i:"💳",h:"Jan-Dhan Yojana",p:"Universal bank accounts + accidental insurance + overdraft facility, **no minimum balance**."},
    {i:"🏘️",h:"Kudumbashree (Box 5.1)",p:"Kerala women's poverty-reduction programme (from 1995); thrift and credit society mobilising ₹1 crore of savings; hailed as one of Asia's largest informal banking networks."},
    {i:"⚖️",h:"Critical appraisal",p:"Banking expansion helped post-Green-Revolution farmers and ended famines — but loan **default rates remain high**, and most formal institutions never built a strong culture of deposit mobilisation and loan recovery.",wide:true}
  ],
  table: {title:"Institution / policy → role", head:["Institution / policy","Role"], rows:[["Multi-agency network","Commercial banks, RRBs, cooperatives, land development banks"],["NABARD (1982)","Apex body coordinating all rural financing"],["Self-Help Groups","Micro-credit from pooled savings — no collateral"],["Jan-Dhan Yojana","Universal accounts, accident insurance, overdraft"]], hl:[1]},
  try: {title:"Try this first", q:"Banks, cooperatives and RRBs existed. What gap did SHGs fill?", steps:["Formal credit needs collateral.","Many poor households have none.","SHGs lend from pooled savings → reach them."], a:"Credit for those without collateral."},
  sort: {title:"Which year / body?", cats:["1969","1982","1995"], items:[["Social banking and multi-agency approach adopted",0,"Pivot after moneylender exploitation."],["NABARD set up",1,"Apex rural-finance body."],["Kudumbashree starts in Kerala",2,"Women's programme."]]},
  defs: [["NABARD","National Bank for Agriculture and Rural Development — apex body, 1982."],["SHG","Self-Help Group: pools thrift and lends to members — micro-credit."],["Collateral","Security required by formal lenders."]],
  tf: [["NABARD was set up in 1982.",true,"Apex body."],["SHGs require collateral from every member.",false,"The point is no collateral."],["Loan defaults in agriculture are rare.",false,"Chronically high."]],
  cloze: ["NABARD was set up in [[1982]]; social banking began in [[1969]]."],
  mn: "**1969 = social banking. 1982 = NABARD (apex). SHGs = no-collateral fix.**",
  traps: ["NABARD coordinates; it doesn't replace banks.","Jan-Dhan: no minimum balance required."]
},

"agricultural-marketing-system": {
  hook: "Four government measures: **R-I-C-P** — **Regulate markets, build physical Infrastructure, promote Cooperative marketing, use Policy instruments (MSP, buffer stock, PDS)**. Plus new channels like **e-NAM (2016)**.",
  cuet: "Name the four measures",
  tiles: [["4","Government marketing measures"],["MSP","Minimum Support Price"],["FCI","Buffer stock agency"],["e-NAM 2016","Pan-India online portal"]],
  learn: [
    {i:"⚖️",h:"Why intervene?",p:"Before independence farmers suffered **faulty weighing and manipulation of accounts**."},
    {i:"🔢",h:"The four measures",l:["**Regulation of markets** — orderly, transparent conditions (regulated mandis)","**Physical infrastructure** — roads, railways, warehouses, godowns, cold storage, processing","**Cooperative marketing** — fair prices (e.g. Gujarat milk cooperatives)","**Policy instruments** — MSP, buffer stocks (FCI), PDS"]},
    {i:"🆕",h:"Alternate channels",p:"Direct-to-consumer: **Apni Mandi** (Punjab, Haryana, Rajasthan), **Hadaspar Mandi** (Pune), **Rythu Bazars** (AP, Telangana), **Uzhavar Sandies** (Tamil Nadu). **e-NAM** (2016)."},
    {i:"🕳️",h:"Unresolved gaps",p:"Private traders still predominate; **> 10% of produce is wasted** for lack of storage; ~27,000 more rural periodic markets need regulation."}
  ],
  table: {title:"Four government measures", head:["#","Measure","Purpose"], rows:[["1","Regulation of markets","Orderly, transparent marketing"],["2","Physical infrastructure","Roads, railways, warehouses, godowns, cold storage, processing"],["3","Cooperative marketing","Fair prices to farmers"],["4","Policy instruments","MSP, buffer stocks (FCI), PDS"]]},
  sort: {title:"Which measure addresses it?", cats:["Regulation","Infrastructure","Cooperatives","Policy instruments"], items:[["Farmer unaware of fair market price",0,"Orderly, transparent markets."],["Produce rots for lack of cold storage",1,"Physical infrastructure."],["Gujarat's milk producers get fair prices",2,"Cooperative marketing."],["Government fixes a minimum support price",3,"Policy instrument."]]},
  try: {title:"Try this first", q:"A farmer sells to a trader at a very low price, unaware of the fair rate. Which measure addresses this?", steps:["The issue: lack of price transparency.","Regulated markets create orderly, transparent conditions.","So: **regulation of markets**."], a:"Regulation of markets."},
  defs: [["MSP","Minimum Support Price — a policy instrument."],["Buffer stock","Stock held by FCI to stabilise prices."],["e-NAM","Pan-India online portal connecting mandis (2016)."],["Regulated market","Market with orderly, transparent conditions."]],
  tf: [["MSP, buffer stocks and PDS are 'policy instruments'.",true,"Measure #4."],["After the four measures, private trade no longer dominates.",false,"It still predominates."],["More than 10% of farm produce is wasted for lack of storage.",true,"NCERT."]],
  cloze: ["Four measures: regulation, [[infrastructure]], [[cooperative]] marketing, and [[policy instruments]]."],
  mn: "**Regulate, build, cooperate, use policy tools (MSP/buffer/PDS).**",
  traps: ["Each measure targets a different market failure.","e-NAM = 2016, online."]
},

"diversification-productive-activities": {
  hook: "**Diversification = change the cropping pattern + move the workforce into allied/non-farm activities.** Reduces seasonal idleness (Kharif vs Rabi gap) and risk.",
  cuet: "Two aspects of diversification; livestock/fisheries/horticulture figures",
  tiles: [["2","Aspects of diversification"],["12×","Milk production rise, 1951–2021"],["1.5%","Fisheries' share of GDP"],["~6%","Horticulture's share of GDP"]],
  learn: [
    {i:"🌾",h:"Two aspects",l:["**Change in cropping pattern**","**Shift of workforce** from agriculture to allied activities (livestock, poultry, fisheries) and the non-agriculture sector"]},
    {i:"📅",h:"Why diversify?",p:"Without irrigation, workers find plenty of work in **Kharif** but little in **Rabi** → supplementary employment needed; also reduces exposure to one weather-dependent income."},
    {i:"🐄",h:"Allied activities",l:["**Livestock**: alternate livelihood for 70+ million small/marginal farmers and landless labourers; poultry = 61% of distribution","**Dairy (Operation Flood)**: milk output rose ~12× (1951–2021); Gujarat cooperatives","**Fisheries**: inland sources = 75% of value; ~1.5% of GDP; women = 60% of export-marketing workforce","**Horticulture**: ~⅓ of agricultural output value; ~6% of GDP; India = 2nd largest fruit & vegetable producer"]},
    {i:"🏭",h:"Non-farm economy",p:"**Dynamic**: agro-processing, food processing, leather, tourism. **Subsistence/low productivity**: pottery, crafts, handlooms."},
    {i:"👩‍🌾",h:"TANWA (Box 5.2)",p:"Late-1980s Tamil Nadu project training women in modern techniques and organic farming — vermicompost, micro-credit 'mini banks', mushroom cultivation, soap- and doll-making.",wide:true}
  ],
  charts: [{type:"bar", title:"Share of GDP (%)", unit:" %", max:8, d:[["Horticulture",6],["Fisheries",1.5]], cc:["var(--teal)","var(--coral)"]}],
  table: {title:"Allied activities at a glance", head:["Activity","Key fact"], rows:[["Animal husbandry","Livelihood for 70+ million; poultry 61% of livestock distribution"],["Dairy (Operation Flood)","Milk output ≈ 12× (1951–2021); Gujarat success"],["Fisheries","Inland = 75% of value; ~1.5% of GDP; women 60% of export workforce"],["Horticulture","~⅓ of agri output value; ~6% of GDP; 2nd largest fruit & veg producer"]]},
  try: {title:"Try this first", q:"Without irrigation, workers have Kharif work but not Rabi work. Why does that justify diversification?", steps:["Agricultural jobs are Kharif-heavy.","Rabi has little farm work.","Allied/non-farm activities fill the idle months and spread risk."], a:"To provide supplementary work in idle periods."},
  sort: {title:"Cropping pattern change or workforce shift?", cats:["Change in cropping pattern","Shift of workforce"], items:[["Farmers move from cereals to fruits and flowers",0,"Different crops."],["Workers move into poultry and fisheries",1,"Allied activities."],["Landless labourers take up food processing",1,"Non-farm."],["A farmer plants more vegetables instead of wheat",0,"Cropping pattern."]]},
  tf: [["Diversification includes only changes in cropping pattern.",false,"Plus workforce shift."],["Horticulture contributes about 6% of GDP.",true,"NCERT."],["Inland sources provide most of fish production value.",true,"75%."]],
  cloze: ["Diversification: change in [[cropping pattern]] and shift of [[workforce]] to allied/non-farm activities."],
  mn: "**Change WHAT you grow + change WHERE the workforce works.**",
  traps: ["Operation Flood → dairy; milk output ~12× between 1951 and 2021.","Handlooms and pottery = subsistence segment of non-farm economy."]
},

"organic-farming-sustainable-development": {
  hook: "Chemical farming boosted output but harmed soil, water and food. **Organic farming** restores ecological balance — cheaper local inputs, higher nutrition, **more rural jobs** (an advantage in India) — but **lower initial yields** and **shorter shelf life**. Always present BOTH sides.",
  cuet: "Benefits AND limitations of organic farming",
  tiles: [["10–100%","Higher prices for organic produce (Box 5.4)"],["130 farmers","Organic cotton, 1,200 ha (Maharashtra)"],["78%","Indian farmers who are marginal (< 0.8 ha)"],["Labour-intensive","A plus for India"]],
  learn: [
    {i:"🌱",h:"What is it?",p:"'A whole system of farming that restores, maintains and enhances the **ecological balance**.' It substitutes costlier chemical inputs with **cheaper local organic inputs**."},
    {i:"👷",h:"Labour-intensity is an advantage here",p:"India has abundant, cheap rural labour → organic farming creates **more rural employment**."},
    {i:"🧵",h:"Organic cotton (Box 5.5)",p:"Proposed in 1995 by NGO Prakruti; a research director scoffed ('Do you want India to go naked?'). Today **130 farmers** grow it on **1,200 hectares**, certified by German agency **AGRECO**."},
    {i:"🔗",h:"Closing theme",p:"'We cannot look at the environment and rural development as two distinct subjects.'"}
  ],
  cmp: {a:"Benefits", b:"Limitations", rows:[["Inputs","Cheaper local inputs replace costly chemicals","Yields lower, especially initially"],["Market","Rising export demand; 10–100% higher prices","Marketing & infrastructure problems"],["Product","Higher nutritional value; pesticide-free","More blemishes; shorter shelf life; limited off-season crops"],["People","More labour-intensive → more rural jobs","Needs farmer awareness / willingness to adopt"]]},
  try: {title:"Try this first", q:"Organic farming needs MORE labour. Why is that an ADVANTAGE for India?", steps:["Labour-intensity would raise costs in a labour-scarce economy.","But India's rural labour is abundant and cheap.","It creates more rural employment."], a:"Abundant cheap labour → more jobs."},
  sort: {title:"Benefit or limitation?", cats:["Benefit","Limitation"], items:[["Cheaper local inputs",0,"Replace costly chemicals."],["Lower yields in the initial years",1,"Trade-off."],["Higher export prices",0,"10–100% more."],["Shorter shelf life",1,"Limitation."],["More rural employment",0,"Labour-intensive."],["Inadequate infrastructure and marketing",1,"Limitation."]]},
  tf: [["Organic farming has lower yields in its initial years.",true,"A limitation."],["Organic farming is less labour-intensive than chemical farming.",false,"More labour-intensive."],["Environment and rural development are two distinct subjects.",false,"NCERT: not distinct."]],
  cloze: ["Organic farming = more [[labour]]-intensive, a plus for India's [[abundant]] rural labour."],
  mn: "**Cheaper inputs + higher nutrition + more jobs — BUT lower initial yields + shorter shelf life.**",
  traps: ["Never answer one-sidedly — NCERT lists both sides.","78% of Indian farmers are marginal (< 0.8 ha)."]
}
});

Object.assign(INX_DATA, {
"workers-employment-concepts": {
  hook: "A **worker** is anyone engaged in **economic activities, in any capacity — high or low** — including the **self-employed** and those **temporarily absent**. Unpaid household work is a debated exclusion.",
  cuet: "'Who is a worker?' — scenario MCQs",
  tiles: [["545 M","India's workforce, 2022-23"],["77% · 23%","Men · women in the workforce"],["Economic activity","Contributes to GNP"],["GDP","Final goods & services in a year"]],
  learn: [
    {i:"👷",h:"Worker",p:"'All those who are engaged in economic activities, in whatever capacity — high or low, are workers.' Includes the **self-employed** and workers **temporarily absent** (illness, injury, bad weather, festivals, social/religious functions)."},
    {i:"💰",h:"Economic activity",p:"Activities which contribute to the **gross national product**."},
    {i:"🏠",h:"The unpaid-work debate",p:"Women doing unpaid household work, farm labour, cooking, fetching water/fuelwood are **not** categorised as workers under the current definition, though economists argue they should be — partly explaining the 77:23 gap."},
    {i:"🔎",h:"Why study workers?",p:"Reveals the **quality and nature** of employment, helps plan human resources, shows each sector's contribution to national income, and helps address exploitation and **child labour**."}
  ],
  charts: [{type:"donut", title:"India's workforce by sex, 2022-23 (~545 million)", unit:" %", center:["545 M","workers"], d:[["Men",77],["Women",23,"Partly an artefact of the narrow definition of 'work'"]], cc:["var(--coral)","#EC4899"]}],
  try: {title:"Try this first", q:"A pavement vegetable vendor (self-employed) and a farmer absent from work because of illness — workers?", steps:["Workers = those in economic activity in any capacity.","Self-employed are included.","Temporary absence (illness, festival…) doesn't disqualify.","So yes to both."], a:"Yes — both are workers."},
  sort: {title:"Worker or not under NCERT's definition?", cats:["Worker","Not counted as a worker"], items:[["A self-employed street vendor",0,"Any capacity counts."],["A farmer temporarily absent due to illness",0,"Temporary absence is counted."],["A woman doing unpaid household cooking",1,"Excluded by the current definition."],["A salaried bank cashier",0,"Counts."],["Someone fetching fuelwood for the household (unpaid)",1,"Excluded currently."]]},
  defs: [["Economic activity","Activity that contributes to GNP."],["Worker","One engaged in economic activity in any capacity."],["GDP","Total money value of final goods and services produced in a country in a year."]],
  tf: [["Self-employed people are not counted as workers.",false,"They are."],["Workers temporarily absent because of festivals still count.",true,"NCERT."],["Unpaid household work is counted as economic activity.",false,"Excluded (and debated)."]],
  cloze: ["A worker is anyone engaged in [[economic activities]], in whatever [[capacity]]."],
  mn: "**Paid OR self-employed, present OR temporarily absent — both count.**",
  traps: ["The definition is about contributing to economic activity, not about receiving a wage.","The men-women gap is partly definitional."]
},

"worker-population-ratio-participation": {
  hook: "**WPR = (Workers ÷ Population) × 100.** 2023-24: **men 56.4**, **women 30.7** — and women's WPR swings sharply: **34.8 rural vs 20.7 urban**.",
  cuet: "Define WPR; read Table 6.1",
  tiles: [["43.7","Overall WPR 2023-24"],["56.4","Men"],["30.7","Women"],["34.8 vs 20.7","Rural vs urban women"]],
  learn: [
    {i:"🧮",h:"Worker-population ratio",p:"An indicator of employment: **total workers ÷ total population × 100**."},
    {i:"👩",h:"Why urban women's WPR is lower",p:"Where men earn high incomes, families often discourage women from taking jobs; much rural women's work (farm labour) counts as economic activity, while similar urban household work often doesn't → **under-recognition**."},
    {i:"📍",h:"Rural vs urban overall",p:"Rural people have fewer resources for extended education and can't afford to stay out of work; urban people study longer and can be more selective."}
  ],
  formula: [{title:"Worker–population ratio", eq:"WPR = (Total workers ÷ Total population) × 100"}],
  calcs: [{title:"WPR calculator", inputs:[{k:"w",label:"Workers (crore)",min:10,max:80,step:1,val:60},{k:"p",label:"Population (crore)",min:50,max:160,step:1,val:140}], outs:[{label:"WPR", f:function(P){ return P.w/P.p*100; }, unit:" %"}]}],
  charts: [{type:"bar", title:"WPR by sex and area, 2023-24 (NCERT Table 6.1)", unit:"", max:60, d:[["Men — total",56.4],["Men — rural",56.3],["Men — urban",56.4],["Women — total",30.7],["Women — rural",34.8],["Women — urban",20.7],["All — rural",45.6],["All — urban",38.9],["All — total",43.7]], cc:["var(--coral)","var(--coral)","var(--coral)","#EC4899","#EC4899","#EC4899","var(--teal)","var(--teal)","var(--teal)"]}],
  table: {title:"NCERT Table 6.1 — WPR, 2023-24", head:["Sex","Total","Rural","Urban"], rows:[["Men","56.4","56.3","56.4"],["Women","30.7","34.8","20.7"],["Total","43.7","45.6","38.9"]], num:[1,2,3], hl:[1]},
  try: {title:"Try this first", q:"Only ~21 of 100 urban women are workers vs ~35 of 100 rural women. Why does urban participation look lower?", steps:["Families with high male incomes may discourage women from jobs.","Rural women's farm work counts; similar urban household work often doesn't.","So urban participation is *under-recorded*."], a:"Narrow definition + social factors."},
  defs: [["WPR","Total workers ÷ total population × 100."],["Participation gap","Women's WPR is far below men's."]],
  tf: [["Men's WPR is roughly the same in rural and urban areas.",true,"≈ 56."],["Women's WPR is higher in urban areas.",false,"Rural 34.8 vs urban 20.7."],["Overall WPR in 2023-24 was 43.7.",true,"Table 6.1."]],
  cloze: ["WPR = ([[workers]] ÷ [[population]]) × 100."],
  mn: "**Men's WPR is flat (~56). Women's swings (35 rural vs 21 urban).** The gender gap is the real story.",
  traps: ["Don't divide workers by labour force — NCERT's WPR divides by population.","Lower urban female WPR partly reflects under-recording."]
},

"self-employed-hired-workers": {
  hook: "Three employment statuses: **self-employed** (own it) ~58%, **regular salaried** (one employer, fixed wages) ~22%, **casual wage labourers** (task-by-task) ~20%. Casual labour is the **most vulnerable**.",
  cuet: "3-way scenario-matching question",
  tiles: [["~58%","Self-employed"],["~22%","Regular salaried"],["~20%","Casual wage"],["Most vulnerable","Casual wage labourers"]],
  learn: [
    {i:"🏪",h:"Self-employed",p:"Own and operate an enterprise to earn a livelihood."},
    {i:"💼",h:"Regular salaried",p:"Engaged by someone/an enterprise and **paid wages on a regular basis**."},
    {i:"🧱",h:"Casual wage labourers",p:"Casually engaged on others' farms/sites and paid per task or day. **Most vulnerable**: no ownership, no regular income security, typically no social security."},
    {i:"🏙️",h:"Rural vs urban",p:"Self-employment dominates in rural areas; in urban areas both self-employment and regular salaried work are significant."}
  ],
  charts: [{type:"donut", title:"Employment status of India's workforce", unit:" %", center:["~58%","self-employed"], d:[["Self-employed",58],["Regular salaried",22],["Casual wage labourers",20]], cc:["var(--teal)","var(--coral)","var(--error)"]}],
  sort: {title:"Which employment status?", cats:["Self-employed","Regular salaried","Casual wage labourer"], items:[["A saloon owner",0,"Owns and operates."],["A cashier employed permanently by a bank",1,"Regular wages."],["A construction worker paid per day on different sites",2,"Casual."],["A handloom weaver running his own loom",0,"Own enterprise."],["A civil engineer with a monthly salary at one firm",1,"Regular salaried."]]},
  try: {title:"Try this first", q:"A labourer works on different building sites, paid per day; an engineer has a fixed monthly salary at one firm. Statuses?", steps:["Casual engagement, paid per task → casual wage labourer.","One enterprise, regular wages → regular salaried.","Neither owns an enterprise."], a:"Casual wage labourer; regular salaried employee."},
  defs: [["Self-employed","Owns and operates an enterprise."],["Regular salaried employee","Paid wages regularly by one employer."],["Casual wage labourer","Engaged on a task/day basis, no security."]],
  tf: [["Casual wage labourers are the most secure category.",false,"Most vulnerable."],["Self-employment dominates rural India.",true,"Landowning cultivators."],["Regular salaried employees make up ~58% of the workforce.",false,"Self-employed ~58%."]],
  cloze: ["Own it = [[self-employed]]; one employer, fixed wage = [[regular salaried]]; task-by-task = [[casual wage labourer]]."],
  mn: "**Own it = self-employed. One regular employer = salaried. Task-by-task = casual.**",
  traps: ["Status depends on the relationship to the enterprise, not the job's prestige.","Self-employed ≈ 58%, salaried ≈ 22%, casual ≈ 20% — keep them straight."]
},

"growth-changing-structure-employment": {
  hook: "GDP grew steadily but **employment grew ≤ 2%** — **'jobless growth'**. And workers shifted toward casual work — **casualisation**. Primary share of workforce: **74.3% → 46.1%** (1972-73 → 2023-24).",
  cuet: "'Jobless growth' and 'casualisation' by name",
  tiles: [["≤ 2%","Employment growth per year, 1950-2010"],["Jobless growth","GDP ↑, jobs lag"],["Casualisation","Shift to casual work"],["74.3% → 46.1%","Primary sector's share of workers"]],
  learn: [
    {i:"📈",h:"Jobless growth",p:"Employment grew 'not more than 2 per cent' while GDP grew faster — the gap widening from the late 1990s. 'Without generating employment, we have been able to produce more goods and services.'"},
    {i:"⬇️",h:"Casualisation",p:"Between 1972 and 2024 workers moved from self-employment and regular salaried work **toward casual wage work** — more vulnerable (no job security or benefits). Self-employment remains the largest category."},
    {i:"🔄",h:"Sectoral shift",p:"Primary share of employment fell; secondary and services rose — but the shift from primary has been slow relative to GDP."}
  ],
  charts: [
    {type:"bar", title:"Share of employment by sector, 1972-73", unit:" %", max:80, d:[["Primary",74.3],["Services",14.8],["Secondary",10.9]], cc:["var(--teal)","var(--coral)","var(--warning)"]},
    {type:"bar", title:"Share of employment by sector, 2023-24", unit:" %", max:80, d:[["Primary",46.1],["Services",29.8],["Secondary",24.1]], cc:["var(--teal)","var(--coral)","var(--warning)"]}
  ],
  graphs: [{
    title:"The sectoral shift, 1972-73 → 2023-24", x:"Time (0 = 1972-73, 1 = 2023-24)", y:"Share of workforce (%)", xmin:-0.1, xmax:1.4, ymax:85, gridx:[0,1], gridy:[0,20,40,60,80],
    hint:"Slide to the end of the period: primary drops sharply; secondary and services climb.",
    params:[{k:"t",label:"Time (0 → 1)",min:0,max:1,step:1,val:1}],
    curves:[{n:"Primary", pts:function(){ return [[0,74.3],[1,46.1]]; }, c:1},{n:"Secondary", pts:function(){ return [[0,10.9],[1,24.1]]; }, c:2},{n:"Services", pts:function(){ return [[0,14.8],[1,29.8]]; }, c:0}],
    pts:[{n:"Primary", at:function(P){ return [P.t, P.t?46.1:74.3]; }, c:1, guide:false},{n:"Secondary", at:function(P){ return [P.t, P.t?24.1:10.9]; }, c:2, guide:false},{n:"Services", at:function(P){ return [P.t, P.t?29.8:14.8]; }, c:0, guide:false}],
    reads:[function(P){ return P.t?"2023-24: Primary 46.1 · Secondary 24.1 · Services 29.8":"1972-73: Primary 74.3 · Secondary 10.9 · Services 14.8"; }]
  }],
  table: {title:"NCERT Table 6.3 — sectoral shares of employment", head:["Sector","1972-73","2023-24"], rows:[["Primary","74.3%","46.1%"],["Secondary","10.9%","24.1%"],["Services","14.8%","29.8%"]], num:[1,2]},
  try: {title:"Try this first", q:"GDP kept rising but employment growth never exceeded ~2% a year. What is this called?", steps:["More goods and services were produced.","Employment didn't keep pace.","Scholars call it **jobless growth**."], a:"Jobless growth."},
  sort: {title:"Jobless growth or casualisation?", cats:["Jobless growth","Casualisation"], items:[["Output rises but jobs don't keep pace",0,"Growth without jobs."],["Workers shift from regular salaried to casual work",1,"Less secure."],["Employment growth capped at ~2% while GDP rises faster",0,"Jobless growth."],["More workers lack job security and benefits",1,"Casualisation."]]},
  tf: [["Jobless growth means GDP does not grow.",false,"GDP grows; jobs don't keep pace."],["Casualisation makes workers more vulnerable.",true,"No security or benefits."],["The primary sector's share of employment rose from 1972-73 to 2023-24.",false,"It fell (74.3% → 46.1%)."]],
  cloze: ["[[Jobless growth]] = output rises without proportional jobs; [[casualisation]] = shift to casual work."],
  mn: "**Jobless growth = output ↑, jobs lag. Casualisation = the jobs that exist become less secure.**",
  traps: ["They are two *distinct* problems.","Self-employment remains the largest category throughout."]
},

"informalisation-workforce": {
  hook: "**Formal** = public sector + private establishments with **10+ hired workers**. **Everyone else = informal.** In 2019-20 only ~59 M of ~535 M workers (~11%) were formal — about **89% informal**.",
  cuet: "The 10-worker threshold and the ~89% figure",
  tiles: [["10+","Hired workers → formal"],["~11% / ~89%","Formal / informal workers"],["59 M of 535 M","Formal workers, 2019-20"],["1/6","Women's share of the formal workforce"]],
  learn: [
    {i:"🏢",h:"Formal (organised)",p:"All **public-sector** establishments and private ones employing **10 hired workers or more**. Social security benefits, regulation, higher earnings."},
    {i:"🧺",h:"Informal (unorganised)",p:"All other enterprises/workers — farmers, self-employed without hired staff, casual non-farm labourers. No regular income protection, no regulation, outdated technology, no formal accounts."},
    {i:"🧵",h:"Ahmedabad's textile mills (Box 6.2)",p:"Once gave **150,000** workers secure jobs and unions. After closure in the 1980s–90s, 80,000+ permanent and 50,000 non-permanent workers were pushed into the informal sector — recession, riots, alcoholism, suicides and child labour followed."},
    {i:"👩",h:"Gender",p:"Women are only about **one-sixth** of the formal workforce — formalisation hasn't reached them equally."}
  ],
  charts: [{type:"donut", title:"Formal vs informal workers, 2019-20", unit:" %", center:["~89%","informal"], d:[["Informal sector",89,"About 476 million"],["Formal sector",11,"About 59 million of 535 million"]], cc:["var(--error)","var(--teal)"]}],
  calcs: [{title:"Informal share", hint:"Defaults: 535 M workers, 59 M formal.", inputs:[{k:"t",label:"Total workers (million)",min:100,max:700,step:5,val:535},{k:"f",label:"Formal workers (million)",min:5,max:300,step:1,val:59}], outs:[{label:"Formal share", f:function(P){ return P.f/P.t*100; }, unit:" %"},{label:"Informal share", f:function(P){ return 100-P.f/P.t*100; }, unit:" %"}]}],
  cmp: {a:"Formal sector", b:"Informal sector", rows:[["Who","Public sector + private firms with 10+ hired workers","All other enterprises and workers"],["Protection","Social security, regulated, higher earnings","No regular income protection or regulation"],["Technology","Modern","Outdated; no formal accounts"]]},
  try: {title:"Try this first", q:"2019-20: ~535 M workers, ~59 M formal. What % is informal?", steps:["Formal ≈ 59 ÷ 535 ≈ 11%.","Informal ≈ 100 − 11 = **89%**.","Planners had expected formal jobs to expand."], a:"About 89%."},
  sort: {title:"Formal or informal?", cats:["Formal","Informal"], items:[["A public-sector bank",0,"Public sector."],["A private factory with 200 hired workers",0,"10+ hired workers."],["A farmer working his own land",1,"Informal."],["A shop with 3 hired workers",1,"Fewer than 10."],["A casual non-farm labourer",1,"Informal."]]},
  tf: [["A private firm with 10 hired workers is part of the formal sector.",true,"10 or more."],["About 11% of Indian workers are in the informal sector.",false,"About **89%**."],["Women are a large majority of the formal workforce.",false,"About one-sixth."]],
  cloze: ["Formal sector: public sector + private firms with [[10]] or more hired workers; about [[89%]] of workers are informal."],
  mn: "**10+ hired workers (or public sector) = formal. Everyone else = informal.**",
  traps: ["The threshold is *10 hired workers*, not 10 workers in total.","Formal share ~11%, informal ~89% — don't swap."]
},

"unemployment-types": {
  hook: "**Open** = visibly jobless. **Disguised** = 'employed' but redundant (farms, ~⅓ of agricultural workers in the late-1950s study). **Seasonal** = jobless in off-season. NSO defines unemployment as **not working but seeking work**.",
  cuet: "Disguised vs seasonal vs open — scenario identification",
  tiles: [["Open","Seeking work, can't find any"],["Disguised","Extra workers add zero marginal output"],["Seasonal","Work only in some months"],["~⅓","Agri workers disguised-unemployed (late 1950s)"]],
  learn: [
    {i:"👀",h:"Open",p:"Actively seeking work but unable to find any — the everyday sense."},
    {i:"🎭",h:"Disguised",p:"More workers than needed, hidden within family/farm labour; the extra workers add essentially **zero marginal output**. A 4-acre farm needing 2 workers + the farmer but employing 5."},
    {i:"🌧️",h:"Seasonal",p:"No work in certain months because agriculture is seasonal (e.g. the rainy season)."},
    {i:"📊",h:"NSO & data sources",p:"NSO: not working but **actively seeking** work (exchanges, intermediaries, friends, direct applications) or willing/available. Sources: **Census, NSO reports, PLFS (annual), DGE&T employment exchanges**."},
    {i:"💢",h:"Why complete unemployment is rare",p:"Desperation forces Indians to take unpleasant, dangerous or unhealthy jobs rather than stay jobless."}
  ],
  cmp: {a:"Disguised", b:"Seasonal", rows:[["What","Surplus workers hidden in a job","No work in the off-season"],["Visible?","No — looks like employment","Yes, but only part of the year"],["Marginal output of extra worker","≈ zero","—"]]},
  sort: {title:"Which type of unemployment?", cats:["Open","Disguised","Seasonal"], items:[["A graduate registered at an employment exchange, finding no job",0,"Actively seeking."],["Five workers on a farm that needs two",1,"Redundant labour."],["Farm labourers idle during the rainy season",2,"Off-season."],["Family members on a farm adding no extra output",1,"Disguised."],["A rickshaw puller out of work in the monsoon",2,"Seasonal."]]},
  try: {title:"Try this first", q:"A 4-acre farm needs 2 workers + the farmer but employs 5. Why is this unemployment?", steps:["Everyone appears employed.","The 'extra' workers add essentially zero output.","That's **disguised unemployment**."], a:"Disguised unemployment."},
  defs: [["Open unemployment","Seeking work, unable to find any."],["Disguised unemployment","Surplus labour with zero marginal output."],["Seasonal unemployment","Joblessness in particular months."],["PLFS","Periodic Labour Force Survey — annual."]],
  tf: [["Disguised unemployment is visible as joblessness.",false,"It is hidden within employment."],["The late-1950s study found about one-third of agricultural workers disguisedly unemployed.",true,"NCERT."],["Seasonal unemployment is common in agriculture.",true,"Off-season gaps."]],
  cloze: ["Disguised unemployment: extra workers add [[zero]] marginal output."],
  mn: "**Open = visibly jobless. Disguised = 'employed' but redundant. Seasonal = jobless in the off-season.**",
  traps: ["Disguised unemployment is the one most students confuse with 'being employed'.","Types can coexist in the economy."]
},

"government-employment-generation": {
  hook: "**Direct**: the government is the employer. **Indirect**: government enterprise growth raises private output and jobs elsewhere. Flagship: **MGNREGA (2005)** — **100 days** of guaranteed wage employment.",
  cuet: "Direct vs indirect; MGNREGA 2005, 100 days",
  tiles: [["2005","MGNREGA"],["100 days","Guaranteed wage employment"],["Direct","Government hires"],["Indirect","Ripple effect on private firms"]],
  learn: [
    {i:"🏛️",h:"Direct generation",p:"The government **directly employs** people — administration, government-run industries, hotels, transport companies."},
    {i:"🔁",h:"Indirect generation",p:"When government enterprises' output rises, **private firms that buy their raw materials** raise output and hire more — jobs the government never directly funds (steel-company example)."},
    {i:"🌾",h:"MGNREGA 2005",p:"Mahatma Gandhi National Rural Employment Guarantee Act: **100 days** of guaranteed wage employment a year to any rural household volunteering for **unskilled manual work**."},
    {i:"📦",h:"Beyond jobs",p:"Programmes bundle employment with health, education, drinking water, nutrition, housing/sanitation, rural roads and wasteland development."},
    {i:"🌐",h:"Closing tension",p:"New jobs concentrate in **services**, outsourcing grows, the home becomes a workplace — but employment is increasingly **informal**, so initiatives remain necessary.",wide:true}
  ],
  flow: {title:"Indirect generation — the steel example", items:[["Govt steel firm ↑","Hires more directly (direct)"],["Cheaper/more steel","Private buyers get inputs"],["Private output ↑","Private firm hires more"],["Indirect jobs","Government never employed them"]]},
  cmp: {a:"Direct", b:"Indirect", rows:[["Employer","The government itself","Private enterprises"],["Mechanism","Admin, govt industries, hotels, transport","Output growth in govt enterprises raises private demand/output"]]},
  try: {title:"Try this first", q:"A govt steel company hires more; a private buyer of its steel also hires more. Which is direct, which indirect?", steps:["The government firm's own hires: **direct**.","The private firm's extra hires (because of the steel supply): **indirect**."], a:"Steel firm: direct. Private buyer: indirect."},
  sort: {title:"Direct or indirect?", cats:["Direct","Indirect"], items:[["The government hires officers for administration",0,"Direct."],["A private firm hires more after getting more govt steel",1,"Indirect."],["A government-run hotel recruits staff",0,"Direct."],["A private supplier expands because a PSU expands",1,"Indirect."]]},
  tf: [["MGNREGA guarantees 100 days of wage employment to any rural household volunteering for unskilled manual work.",true,"2005."],["Indirect generation means the government itself hires.",false,"Private firms hire."],["Employment programmes provide only jobs, nothing else.",false,"They bundle services too."]],
  cloze: ["MGNREGA: [[2005]], [[100]] days of guaranteed wage employment."],
  mn: "**Direct = govt is the employer. Indirect = govt's output growth creates jobs elsewhere. MGNREGA (2005, 100 days).**",
  traps: ["MGNREGA is for *unskilled manual* work in *rural* households.","Indirect jobs are in private enterprises."]
}
});

Object.assign(INX_DATA, {
"environment-functions": {
  hook: "The environment does **four jobs**: **supplies resources, assimilates waste, sustains life, provides aesthetic services** — all within its **carrying capacity**. Cross that line and a crisis begins.",
  cuet: "4 functions + renewable vs non-renewable classification",
  tiles: [["4","Functions of the environment"],["Biotic","Living elements"],["Abiotic","Non-living elements"],["Carrying capacity","The invisible line"]],
  learn: [
    {i:"🌍",h:"Definition",p:"'The total planetary inheritance and the totality of all resources' — including all **biotic and abiotic** factors that influence each other."},
    {i:"⚙️",h:"Four functions",l:["**Supplies resources** — renewable (trees, fish) and non-renewable (fossil fuels)","**Assimilates waste** generated by human activity","**Sustains life** — genetic and biodiversity","**Provides aesthetic services** — scenery"]},
    {i:"⚖️",h:"Carrying capacity",p:"The functions continue without interruption **as long as demand stays within carrying capacity** — extraction below the rate of regeneration and waste within absorptive capacity. Beyond it, life-sustenance fails → crisis."}
  ],
  cmp: {a:"Biotic elements", b:"Abiotic elements", rows:[["Definition","Living elements","Non-living elements"],["Examples","Birds, animals, plants, forests, fisheries","Air, water, land, rocks, sunlight"]]},
  sort: {title:"Renewable or non-renewable?", cats:["Renewable","Non-renewable"], items:[["Trees",0,"Renewable (if not over-extracted)."],["Fish",0,"Renewable."],["Water",0,"Renewable."],["Petroleum",1,"Exhausted by use."],["Coal",1,"Non-renewable."],["Iron ore",1,"Non-renewable."]]},
  try: {title:"Try this first", q:"Classify: trees, fish, petroleum, coal, iron ore, water.", steps:["Renewable: trees, fish, water.","Non-renewable: petroleum, coal, iron ore.","Even renewables can behave like non-renewables if over-extracted."], a:"3 renewable, 3 non-renewable."},
  defs: [["Environment","Total planetary inheritance — all biotic and abiotic factors."],["Carrying capacity","The load the environment can bear while performing its functions."],["Biotic","Living elements."],["Abiotic","Non-living elements."]],
  tf: [["Trees can behave like non-renewable resources if over-extracted.",true,"Faster than regeneration."],["Sunlight is a biotic element.",false,"Abiotic."],["Beyond carrying capacity the environment's life-sustaining function fails.",true,"Leads to a crisis."]],
  cloze: ["Four functions: supplies [[resources]], assimilates [[waste]], sustains [[life]], provides [[aesthetic]] services."],
  mn: "**Supply, Assimilate, Sustain, Aesthetics.** Carrying capacity = the invisible line.",
  traps: ["Renewable ≠ unlimited.","Biotic = living, abiotic = non-living."]
},

"environmental-degradation-causes": {
  hook: "Before industrialisation, **demand for environmental resources was below supply**. Population explosion + industrial revolution **reversed** it: demand now exceeds regeneration and waste exceeds absorption. **Global warming** (CO₂ +31%, methane +149% since 1750) and **ozone depletion** (CFCs).",
  cuet: "Supply–demand reversal; global warming & ozone mechanisms",
  tiles: [["+31%","CO₂ since 1750"],["+149%","Methane since 1750"],["0.6°C","Rise in temperature over the past century"],["70%","India's water that is polluted"]],
  learn: [
    {i:"🔁",h:"The reversal",p:"Earlier: demand for resources/services **below** supply; extraction below regeneration. Now: demand for production and consumption resources has risen so far that extraction exceeds regeneration and **waste exceeds absorptive capacity**."},
    {i:"🌡️",h:"Global warming (Box 7.1)",p:"Greenhouse gases (**CO₂, methane**) from fossil fuels and deforestation trap heat. CO₂ +31%, methane +149% since 1750; temperature up ~0.6°C in a century; **Kyoto Protocol (1997)**."},
    {i:"🛡️",h:"Ozone depletion (Box 7.2)",p:"**CFCs** (ACs, fridges, aerosols) and **halons** (fire extinguishers) destroy stratospheric ozone; ~5% reduction detected 1979–1990; the **Montreal Protocol** banned CFCs."},
    {i:"💰",h:"Cost in India",p:"**70%** of India's water is polluted → more respiratory and water-borne diseases and higher health spending: 'the opportunity costs of negative environmental impacts are high'."}
  ],
  charts: [{type:"bar", title:"Rise since 1750 (%)", unit:" %", max:160, d:[["Methane",149],["CO₂",31]], cc:["var(--error)","var(--warning)"]},{type:"donut", title:"India's water quality", unit:" %", center:["70%","polluted"], d:[["Polluted",70],["Not polluted",30,"Worked out as 100 − 70"]], cc:["var(--error)","var(--teal)"]}],
  cmp: {a:"Global warming", b:"Ozone depletion", rows:[["Cause","Greenhouse gases: CO₂, methane","CFCs and halons"],["Sources","Fossil fuels, deforestation","ACs, fridges, aerosols, fire extinguishers"],["Treaty","Kyoto Protocol (1997)","Montreal Protocol (bans CFCs)"]]},
  flow: {title:"Reversal of supply-demand for environmental quality", items:[["Population ↑","Explosion"],["Industrialisation","Production & consumption demand ↑"],["Demand > regeneration","Extraction faster than regrowth"],["Waste > absorption","Environmental crisis"]]},
  try: {title:"Try this first", q:"What reversed to make environmental problems critical after industrialisation?", steps:["Demand for resources used to be below supply.","Population and industry pushed demand up.","Demand now exceeds regeneration; waste exceeds absorptive capacity."], a:"The supply–demand relationship for environmental quality."},
  sort: {title:"Which problem?", cats:["Global warming","Ozone depletion"], items:[["CO₂ and methane trap heat",0,"Greenhouse effect."],["CFCs from refrigerators destroy stratospheric ozone",1,"Ozone."],["Kyoto Protocol (1997)",0,"Warming."],["Montreal Protocol banned CFCs",1,"Ozone."]]},
  tf: [["Methane has risen by more than CO₂ since 1750.",true,"149% vs 31%."],["The Montreal Protocol relates to CFCs.",true,"Banned."],["India's water is mostly unpolluted.",false,"About 70% is polluted."]],
  cloze: ["Global warming is caused by [[greenhouse gases]]; ozone depletion by [[CFCs]] and halons."],
  mn: "**Global warming = too much heat-trapping gas. Ozone depletion = CFCs destroying the shield.**",
  traps: ["Kyoto ≠ Montreal.","'Reversal' = demand now exceeds supply."]
},

"state-of-india-environment": {
  hook: "India faces a **dichotomy**: poverty-induced degradation **and** affluence-driven pollution. **Five priority issues**: land degradation, biodiversity loss, air pollution (vehicles), fresh water, solid waste.",
  cuet: "Name the 5 priority issues; poverty vs affluence",
  tiles: [["5","Priority environmental issues"],["3 lakh → 35 crore","Motor vehicles, 1951 → 2022"],["0.06 vs 0.47 ha","Per-capita forest land (actual vs required)"],["5.3 bn t","Soil erosion per year"]],
  learn: [
    {i:"⚖️",h:"The dichotomy",p:"Poverty → households use wood/dung/biomass fuel → deforestation. Affluence → industry and **vehicles** → urban air pollution."},
    {i:"🔢",h:"Key numbers",l:["Forest land per capita: 0.06 ha vs 0.47 ha needed","Soil erosion: 5.3 billion tonnes a year","~17% of humans and ~20% of livestock on 2.5% of the world's land","~85% of vehicles are two-wheelers and cars","17 categories of significantly polluting industries (CPCB)"]},
    {i:"🌳",h:"Appiko Movement (Box 7.3)",p:"8 Sept 1983: **160 villagers** hugged trees in **Sirsi, Karnataka** ('Appiko' = to hug) to stop commercial felling — saving **12,000 trees**; modelled on the Himalayan **Chipko**."},
    {i:"🏛️",h:"CPCB (1974, Box 7.4)",p:"Set up for water and air pollution; monitors water quality across **125 rivers**, sets emission/effluent standards, inspects industry."}
  ],
  charts: [{type:"bar", title:"Per-capita forest land (hectares)", unit:" ha", max:0.6, d:[["Actual",0.06],["Required",0.47]], cc:["var(--error)","var(--teal)"]},{type:"col", title:"Motor vehicles in India", unit:"", min:0, max:40, d:[["1951 (3 lakh = 0.03 cr)",0.03],["2022 (35 crore)",35]], cc:["var(--line)","var(--error)"], note:"In crore."}],
  sort: {title:"Poverty-induced or affluence-induced?", cats:["Poverty-induced","Affluence-induced"], items:[["Burning wood and dung cake as fuel",0,"Poor households."],["Rising vehicle ownership causing urban air pollution",1,"Affluence."],["Deforestation by poor rural households",0,"Poverty."],["Rapid industrial growth → pollution",1,"Affluence."]]},
  try: {title:"Try this first", q:"Give one example each of poverty-induced and affluence-induced threats.", steps:["Poverty: biomass fuel → deforestation.","Affluence: vehicles and industry → urban air pollution.","Both operate simultaneously."], a:"Biomass fuel use; vehicular pollution."},
  tf: [["India's environmental threat is only poverty-driven.",false,"A dichotomy of poverty and affluence."],["CPCB was set up in 1974.",true,"Box 7.4."],["The Appiko movement was in Karnataka.",true,"Sirsi district, 1983."]],
  cloze: ["Five priority issues: [[land degradation]], [[biodiversity loss]], air pollution, [[fresh water]], [[solid waste]]."],
  mn: "**Two threats, same country: poverty degrades, affluence pollutes.** Land · Biodiversity · Air (vehicles) · Fresh water · Solid waste.",
  traps: ["Appiko (hug, Karnataka) vs Chipko (Himalaya).","India: ~17% of people and ~20% of livestock on 2.5% of land."]
},

"sustainable-development-concept": {
  hook: "**Brundtland (UNCED):** 'development that meets the **need** of the present generation without compromising the ability of the **future generation** to meet their own needs.' Two catch-phrases: **need** and **future generations**.",
  cuet: "The verbatim definition; why 'need' and 'future generations' matter",
  tiles: [["Need","Ties SD to distribution"],["Future generations","Today can't be paid for by tomorrow"],["Daly","5 conditions; Plimsoll line"],["17 SDGs","UN goals for 2030 (set in 2015)"]],
  learn: [
    {i:"📜",h:"Brundtland definition",p:"Meets the need of the present without compromising the ability of the future to meet theirs. Meeting everyone's needs is a **moral issue** about redistribution."},
    {i:"🧑‍🔬",h:"Edward Barbier",p:"Raising the **material standard of living of the poor at the grassroots** — measured by income, education, health, sanitation, water."},
    {i:"🧑‍🏫",h:"Herman Daly's 5 conditions",l:["Population within carrying capacity","Input-efficient technology","Renewable extraction ≤ regeneration rate","Non-renewable depletion ≤ rate of creating substitutes","Correct pollution inefficiencies"]},
    {i:"🚢",h:"Plimsoll line",p:"Carrying capacity is like a ship's **Plimsoll line** (load limit mark). Loaded beyond it, the ship sinks — an economy growing past carrying capacity deviates from sustainable development."},
    {i:"🎯",h:"SDGs",p:"In **2015** the UN formulated **17 Sustainable Development Goals**, to be achieved by **2030**.",wide:true}
  ],
  table: {title:"Who framed sustainable development how?", head:["Thinker / body","Framing"], rows:[["Brundtland Commission / UNCED","Present needs met without compromising future generations' ability to meet theirs"],["Edward Barbier","Raise the poor's material standard of living at the grassroots"],["Herman Daly","Five conditions, including extraction ≤ regeneration; Plimsoll line"]]},
  try: {title:"Try this first", q:"Why does NCERT flag 'need' and 'future generations' in the Brundtland definition?", steps:["'Need' ties SD to distribution — basic needs for everyone.","'Future generations' means today's development can't be funded by tomorrow's people.","Together they make it a moral issue."], a:"They turn SD into a moral/redistribution issue."},
  sort: {title:"Who said it?", cats:["Brundtland","Barbier","Daly"], items:[["Meet present needs without compromising the future",0,"The classic definition."],["Raise the standard of living of the poor at the grassroots",1,"Barbier."],["Non-renewable depletion ≤ rate of substitute creation",2,"Daly's condition."],["Carrying capacity as a Plimsoll line",2,"Daly's analogy."]]},
  tf: [["The UN formulated 17 SDGs in 2015, targeted for 2030.",true,"NCERT."],["Herman Daly compared carrying capacity to a Plimsoll line.",true,"A ship's load limit."],["Sustainable development concerns only the present generation.",false,"Future generations too."]],
  cloze: ["Brundtland catch-phrases: '[[need]]' and '[[future generations]]'."],
  mn: "**'Need' + 'future generations' = the two catch-phrases.** Plimsoll line = hard load limit.",
  traps: ["The 17 SDGs are for 2030, set in 2015.","Brundtland → UNCED."]
},

"strategies-sustainable-development": {
  hook: "Each strategy has **one ideal niche**: LPG/gobar gas → rural homes; CNG → urban transport; wind → windy areas; **solar** → remote/off-grid; **mini-hydel** → mountain streams. Plus biocomposting and biopest control.",
  cuet: "Scenario matching strategy ↔ situation",
  tiles: [["Gobar gas","Rural cooking; slurry = fertiliser"],["CNG","Cut Delhi's air pollution"],["Solar","Remote, off-grid; ISA"],["Mini-hydel","Perennial mountain streams"]],
  learn: [
    {i:"🔥",h:"LPG & gobar gas (rural)",p:"Replace wood/dung burning — less deforestation and indoor air pollution; slurry is **organic fertiliser**."},
    {i:"🚌",h:"CNG (urban)",p:"Public transport fuel — **sharply lowered Delhi's air pollution**."},
    {i:"🌬️",h:"Wind power",p:"For high-wind areas; high initial cost but no adverse environmental impact."},
    {i:"☀️",h:"Solar (photovoltaic)",p:"For remote areas without grid access; pollution-free; India leads the **International Solar Alliance**."},
    {i:"💧",h:"Mini-hydel",p:"Perennial streams in hills — environment-friendly, no land-use change, **no transmission loss**."},
    {i:"🌿",h:"Traditional knowledge",p:"About **15,000 medicinal plant species**, ~**8,000** in regular use (Ayurveda, Unani, Tibetan, folk).",wide:true},
    {i:"🐛",h:"Biocomposting & biopest control",p:"Compost (earthworm-aided) instead of chemical fertiliser; **neem-based** pesticides, mixed cropping, natural predators (snakes, owls, peacocks, lizards) — reversing Green Revolution side-effects.",wide:true}
  ],
  table: {title:"Strategy → best suited for", head:["Strategy","Best suited for / key benefit"], rows:[["LPG & gobar gas","Rural households — less deforestation/pollution; slurry fertiliser"],["CNG","Urban public transport — cleaner air (Delhi)"],["Wind power","High-wind areas — no adverse environmental effect"],["Solar (PV)","Remote, off-grid areas — pollution-free; ISA"],["Mini-hydel","Mountain regions with perennial streams — no land-use change or transmission loss"]]},
  sort: {title:"Best strategy for…", cats:["LPG / gobar gas","CNG","Wind","Solar","Mini-hydel"], items:[["A rural kitchen burning dung cakes",0,"Gobar gas / LPG."],["Public buses in a polluted city",1,"CNG."],["A coastal plain with strong winds",2,"Wind."],["A remote village with no grid",3,"Solar."],["A hill village with a perennial stream",4,"Mini-hydel."]]},
  try: {title:"Try this first", q:"A remote hill village has no grid but a small perennial stream. Best strategy?", steps:["Remote; grid is costly.","Perennial stream → mini-hydel.","No transmission loss, no land-use change."], a:"A mini-hydel plant."},
  defs: [["Biocomposting","Using organic waste/dung compost instead of chemical fertiliser."],["Biopest control","Neem-based pesticides, mixed cropping, natural predators."],["ISA","International Solar Alliance — India leads."],["Mini-hydel","Small hydro plant on perennial streams."]],
  tf: [["CNG is mainly a rural cooking strategy.",false,"CNG is for urban transport."],["Gobar gas slurry can be used as organic fertiliser.",true,"A by-product."],["Mini-hydel plants cause large land-use changes.",false,"They don't change land use."]],
  cloze: ["Solar suits [[remote]] areas; mini-hydel suits [[mountain]] areas with perennial streams."],
  mn: "**LPG/gobar → rural. CNG → urban transport. Solar → remote. Mini-hydel → mountain streams. Wind → windy zones.**",
  traps: ["Wind has high initial cost, but no adverse environmental impact.","India leads the ISA."]
}
});

Object.assign(INX_DATA, {
"common-starting-points": {
  hook: "India and Pakistan: **1947**; China: **1949**. First Five Year Plans: **India 1951-56, Pakistan 1956, China 1953**. Until the **1980s** all three had similar growth and per-capita income — despite very different political systems.",
  cuet: "Independence years & first-plan years: near-guaranteed",
  tiles: [["1947 · 1947 · 1949","India · Pakistan · China"],["1951 · 1956 · 1953","First plan: India · Pakistan · China"],["1980s","Similar growth & income until then"],["SAARC · BRICS · G-20","Regional / global groupings"]],
  learn: [
    {i:"🗓️",h:"Similar timing",p:"India and Pakistan became independent in **1947**, the People's Republic of China was established in **1949**; all began five-year planning within a few years."},
    {i:"🏛️",h:"Different systems",p:"India: secular liberal democracy. Pakistan: militarist power structure. China: one-party command economy (only recently moving toward democracy)."},
    {i:"🤝",h:"Shared early strategy",p:"India and Pakistan both adopted a **large public sector** and raised **public expenditure on social development**."},
    {i:"🔍",h:"Why compare neighbours?",p:"Developing countries compete not only with developed nations but with each other in a limited economic space — hence groupings like **SAARC, BRICS, G-20**."}
  ],
  table: {title:"Independence and first plans", head:["Country","Independence / founding","First Five Year Plan"], rows:[["India","1947","1951–56"],["Pakistan","1947","1956 (now Medium Term Development Plan)"],["China (PRC)","1949","1953"]], hl:[0]},
  graphs: [{
    title:"Timeline of the three neighbours", x:"Year", y:"", xmin:1945, xmax:1960, ymax:4, gridx:[1947,1949,1951,1953,1956], gridy:[],
    hint:"Slide the year to see who has become independent and who has begun planning.",
    params:[{k:"y",label:"Year",min:1946,max:1958,step:1,val:1950}],
    curves:[{n:"India", pts:function(){ return [[1947,3],[1951,3],[1956,3]]; }, c:1},{n:"Pakistan", pts:function(){ return [[1947,2],[1956,2]]; }, c:3},{n:"China", pts:function(){ return [[1949,1],[1953,1]]; }, c:2}],
    pts:[{n:"Now", at:function(P){ return [P.y,0.4]; }, c:0, guide:false}],
    reads:[function(P){ var y=P.y; return "India: "+(y>=1951?"1st Plan under way":y>=1947?"independent":"colony")+" · Pakistan: "+(y>=1956?"1st Plan":y>=1947?"independent":"—")+" · China: "+(y>=1953?"1st Plan":y>=1949?"People's Republic":"—"); }],
    cap:"Lines mark the span from founding to the first plan year."
  }],
  try: {title:"Try this first", q:"All three had similar income until the 1980s but very different political systems. What does that show?", steps:["India & Pakistan began in 1947, China 1949; planning started within a few years.","Politics: democracy, militarism, one-party command economy.","So starting point and political system are *separate* variables."], a:"Shared starting conditions ≠ shared political systems."},
  sort: {title:"Which country?", cats:["India","Pakistan","China"], items:[["Independent 1947; first plan 1951–56",0,"India."],["Independent 1947; first plan 1956",1,"Pakistan."],["Founded 1949; first plan 1953",2,"China."],["Militarist power structure",1,"Pakistan."],["One-party command economy",2,"China."]]},
  tf: [["China became a People's Republic in 1947.",false,"1949."],["India and Pakistan both adopted a large public sector.",true,"A shared early strategy."],["The three countries had very different growth rates until the 1980s.",false,"Similar."]],
  cloze: ["Independence: India [[1947]], Pakistan [[1947]], China [[1949]]; first plans: [[1951]], [[1956]], [[1953]]."],
  mn: "**1947 / 1947 / 1949 → 1951 / 1956 / 1953.** Order: India, Pakistan, China.",
  traps: ["Pakistan's first plan (1956) is later than China's (1953).","Pakistan's 1956 plan is now called the Medium Term Development Plan."]
},

"china-development-strategy": {
  hook: "**1958 Great Leap Forward** failed (~30 million deaths in famine). **1978 reforms** began with agriculture, then industry, with SEZs and dual pricing — and China reformed **by choice**, not IMF/World Bank pressure.",
  cuet: "GLF failure + two-phase 1978 reforms",
  tiles: [["1958","Great Leap Forward"],["~30 million","Deaths (drought/famine)"],["1978","Reforms begin"],["2 phases","Agriculture → industry"]],
  learn: [
    {i:"🏭",h:"Pre-reform (1949 on)",p:"All sectors, enterprises and land under **government control**. The **Great Leap Forward (1958)** — mass industrialisation drive, 26,000 communes — **failed**; a severe drought killed about **30 million**. 1966–76: Cultural Proletarian Revolution — students/professionals sent to the countryside."},
    {i:"🌾",h:"1978 reforms — phase 1",p:"**Agriculture, foreign trade and investment**: commune land divided into small plots allocated to households for **use (not ownership)**; households kept income after tax → incentive → prosperity."},
    {i:"🏗️",h:"1978 reforms — phase 2",p:"**Industry**: private firms and **township/village enterprises** allowed; State-Owned Enterprises faced competition; **dual pricing**; **Special Economic Zones**."},
    {i:"💱",h:"Dual pricing",p:"Fixed quantities at **government-set prices**; anything beyond the quota at **market prices**. As output rose, the market-priced share grew — a **gradual** transition."},
    {i:"🧭",h:"Why China reformed",p:"Unlike India and Pakistan, **not under World Bank/IMF pressure**; leaders were unhappy with slow growth — by 1978, per-capita grain output was no higher than in the mid-1950s.",wide:true}
  ],
  charts: [{type:"donut", title:"Great Leap Forward — scale of the famine", unit:" million", center:["~30 M","deaths"], d:[["Estimated deaths (drought, famine)",30]], cc:["var(--error)"]}],
  steps: {title:"China's timeline", items:[["1949 on","Everything under government control."],["1958","Great Leap Forward: communes; fails; ~30 million die."],["1966–76","Cultural Proletarian Revolution."],["1978 — phase 1","Agriculture: plots for households; foreign trade & investment."],["1978 — phase 2","Industry: private firms, TVEs, SEZs, dual pricing."]]},
  try: {title:"Try this first", q:"Why did China's 1978 agricultural reform matter for what followed?", steps:["Households kept income after tax.","This raised output and prosperity.","It built support for more reforms and rural industries."], a:"It created incentives and a base for further reforms."},
  sort: {title:"Phase of the 1978 reforms?", cats:["Phase 1","Phase 2"], items:[["Commune land divided into household plots",0,"Agriculture."],["Township and village enterprises allowed",1,"Industry."],["Special Economic Zones for foreign investment",1,"Industry phase."],["Foreign trade and investment opened",0,"Phase 1 (with agriculture)."],["Dual pricing introduced",1,"Industrial sector."]]},
  tf: [["China reformed in 1978 under IMF pressure.",false,"By choice."],["The Great Leap Forward succeeded in raising output.",false,"It failed — ~30 million died."],["Land under the 1978 reform was allocated for use, not ownership.",true,"Individual plots."]],
  cloze: ["GLF: [[1958]], about [[30 million]] deaths; reforms: [[1978]] — agriculture first, then [[industry]]."],
  mn: "**1958 GLF = failure. 1978 reforms = success: agriculture first, industry second, SEZs for foreign capital.**",
  traps: ["Households got land for use, not ownership.","Dual pricing is gradual — fixed quota at state prices, the rest at market prices."]
},

"pakistan-development-strategy": {
  hook: "Pakistan's strategy: **import-substitution (1950s-60s)** → **nationalisation (1970s)** → **denationalisation (late 1970s-80s)** → **reforms (1988)**. Growth leaned on **good harvests**, not institutionalised technical change.",
  cuet: "Nationalisation → denationalisation → 1988 reforms (sequence)",
  tiles: [["1970s","Nationalisation of capital goods industries"],["Late 70s–80s","Denationalisation & private sector"],["1988","Formal reforms"],["40% → 25%","Poverty fall, 1960s → 1980s"]],
  learn: [
    {i:"🛡️",h:"1950s–60s",p:"**Import-substitution industrialisation** — tariff protection + direct import controls."},
    {i:"🌾",h:"Green Revolution era",p:"Mechanisation, public investment in infrastructure, rise in foodgrain production."},
    {i:"🏛️",h:"1970s vs late 1970s–80s",p:"**Nationalisation** of capital goods industries (1970s) → **denationalisation**, private sector encouraged, helped by **western financial support** and **Middle-East remittances**."},
    {i:"📉",h:"After reform",p:"Scholars argue indicators **worsened**; GDP and sectoral growth no better than in the 1980s. Poverty (official) fell from **>40% (1960s)** to **25% (1980s)** but later rose again."},
    {i:"🌦️",h:"Structural weakness",p:"Agricultural growth and food supply depended on **good harvests**, not an **institutionalised process of technical change** — good harvest, good economy; bad harvest, stagnation.",wide:true}
  ],
  charts: [{type:"col", title:"Poverty in Pakistan (official data)", unit:" %", min:0, max:50, d:[["1960s (> 40)",40,"'Over 40%' plotted at 40"],["1980s",25]], cc:["var(--error)","var(--teal)"], note:"Poverty later began rising again in recent decades."}],
  steps: {title:"Pakistan's policy sequence", items:[["Late 1950s–1960s","Import-substituting industrialisation; tariffs and import controls."],["Green Revolution era","Mechanisation, infrastructure, rising foodgrain production."],["1970s","Nationalisation of capital goods industries."],["Late 1970s–1980s","Denationalisation; private sector; Western support + Middle-East remittances."],["1988","Formal reforms initiated."]]},
  try: {title:"Try this first", q:"Why does Pakistan's 1970s nationalisation → 1980s denationalisation reversal matter?", steps:["It shows policy volatility, not a steady strategy.","Growth was helped by external support and remittances.","Growth depended on harvests, not institutional technical change."], a:"It highlights policy volatility and weather dependence."},
  sort: {title:"Which period?", cats:["Late 1950s–60s","1970s","Late 1970s–80s","1988"], items:[["Import-substitution industrialisation",0,"Tariff protection + import controls."],["Nationalisation of capital goods industries",1,"State control ↑."],["Denationalisation and private-sector encouragement",2,"Policy reversal."],["Formal reforms initiated",3,"Reform year."]]},
  tf: [["Pakistan denationalised its capital goods industries in the 1970s.",false,"It *nationalised* them."],["Pakistan's growth was weather-dependent.",true,"Good harvest, good economy."],["Pakistan's reforms began in 1978.",false,"1988."]],
  cloze: ["[[Nationalise]] (1970s) → [[denationalise]] (late 1970s-80s) → reform ([[1988]])."],
  mn: "**Nationalise (1970s) → Denationalise (late 1970s–80s) → Reform (1988).** Relied on good harvests.",
  traps: ["Don't swap nationalisation and denationalisation.","Pakistan's poverty fell, then rose again."]
},

"demographic-gdp-sectoral-comparison": {
  hook: "**One in every six** people on Earth is Indian, another Chinese. **GDP (PPP): China $35 tn, India $15 tn, Pakistan $1.5 tn.** India: **18% of GVA but 43% of workforce** in agriculture — a productivity mismatch. China grew via manufacturing **and** services; India mainly via services.",
  cuet: "PPP figures; GVA-share vs workforce-share mismatch",
  tiles: [["$35 tn · $15 tn · $1.5 tn","GDP (PPP): China · India · Pakistan"],["1428 · 1411 · 240","Population (mn): India · China · Pakistan"],["18% vs 43%","India's agri GVA vs workforce"],["0.81 · −0.10 · 1.96","Population growth: India · China · Pakistan"]],
  learn: [
    {i:"👥",h:"Demography (Table 8.1, 2021-23)",p:"India 1428 mn (growth 0.81, density 473, sex ratio 930, 36% urban); China 1411 mn (−0.10, 150, 898, 65%); Pakistan 240 mn (1.96, 300, 948, 38%). China's **one-child policy** explains low growth and skewed sex ratio — later a two-child policy as the population aged."},
    {i:"📐",h:"Productivity mismatch",p:"India agriculture: **18% of GVA, 43% of workers** → low output per worker. Industry: 28% GVA, 26% workers."},
    {i:"⚙️",h:"Growth engines",p:"**China**: manufacturing + services. **India**: mainly services. India and Pakistan shifted workers directly to services, **bypassing** the industrial-employment stage China went through."}
  ],
  charts: [
    {type:"bar", title:"GDP (PPP), $ trillion", unit:" tn", max:40, d:[["China",35],["India",15],["Pakistan",1.5]], cc:["var(--error)","var(--coral)","var(--teal)"]},
    {type:"bar", title:"Population (million)", unit:"", max:1500, d:[["India",1428],["China",1411],["Pakistan",240]], cc:["var(--coral)","var(--error)","var(--teal)"]},
    {type:"bar", title:"Urbanisation (%)", unit:" %", max:70, d:[["China",65],["Pakistan",38],["India",36]], cc:["var(--error)","var(--teal)","var(--coral)"]}
  ],
  graphs: [{
    title:"GVA share vs workforce share, 2022 — pick a sector", x:"% of workforce", y:"% of GVA", xmax:70, ymax:70, gridx:[0,10,20,30,40,50,60], gridy:[0,10,20,30,40,50,60],
    hint:"Points **below** the diagonal mean the sector's output share is smaller than its workforce share (low productivity). *Diagonal = parity.*",
    params:[{k:"s",label:"Sector (1 = Agriculture, 2 = Industry, 3 = Services)",min:1,max:3,step:1,val:1}],
    curves:[{n:"parity", f:function(x){ return x; }, dom:function(){ return [0,70]; }, c:7, dash:true}],
    pts:[{n:"India", at:function(P){ var w=[0,43,26,31], g=[0,18,28,54]; return [w[P.s],g[P.s]]; }, c:3},{n:"China", at:function(P){ var w=[0,23,32,45], g=[0,8,38,54]; return [w[P.s],g[P.s]]; }, c:1},{n:"Pakistan", at:function(P){ var w=[0,36,26,38], g=[0,24,21,55]; return [w[P.s],g[P.s]]; }, c:0}],
    reads:[function(P){ var n=["","Agriculture","Industry","Services"][P.s]; var g={1:"India 18/43 · China 8/23 · Pakistan 24/36",2:"India 28/26 · China 38/32 · Pakistan 21/26",3:"India 54/31 · China 54/45 · Pakistan 55/38"}[P.s]; return n+" — GVA % / workforce %: "+g; }]
  }],
  table: {title:"NCERT Table 8.3 — sectoral share, 2022 (% GVA / % workforce)", head:["Sector","India","China","Pakistan"], rows:[["Agriculture","18 / 43","8 / 23","24 / 36"],["Industry","28 / 26","38 / 32","21 / 26"],["Services","54 / 31","54 / 45","55 / 38"]], hl:[0]},
  try: {title:"Try this first", q:"India's agriculture: 43% of workers, 18% of GVA; industry: 26% of workers, 28% of GVA. What does this say?", steps:["Agriculture: output share ≪ workforce share.","Industry: output share ≥ workforce share.","So output per worker is far lower in agriculture."], a:"Agricultural productivity is much lower than industry's."},
  sort: {title:"Which country?", cats:["India","China","Pakistan"], items:[["GDP (PPP) of $35 trillion",1,"Second largest GDP (PPP)."],["Population growth of 1.96%",2,"Highest of the three."],["Urbanisation of 65%",1,"Highest."],["Growth driven mainly by services",0,"Not manufacturing."],["Negative population growth (−0.10)",1,"One-child policy legacy."]]},
  tf: [["China has the second-largest GDP (PPP) in the world.",true,"$35 trillion."],["India's growth has been driven by manufacturing and services equally.",false,"Mainly services."],["Pakistan's population growth rate is the highest of the three.",true,"1.96."]],
  cloze: ["GDP (PPP): China $[[35]] tn, India $[[15]] tn, Pakistan $[[1.5]] tn."],
  mn: "**China = manufacturing + services. India = services only.** India and Pakistan skipped the industrial-employment stage.",
  traps: ["Table 8.3 lists GVA / workforce — read the order carefully.","One-child policy → low growth and skewed sex ratio."]
},

"human-development-strategies-appraisal": {
  hook: "China leads India and Pakistan on almost every HDI indicator — but NCERT says HDI is **incomplete without 'liberty indicators'** (democratic participation, constitutional protection of rights, independence of the judiciary). **Reform years: China 1978 → Pakistan 1988 → India 1991.**",
  cuet: "'Why is HDI incomplete?' — liberty indicators; reform years",
  tiles: [["0.797 · 0.685 · 0.544","HDI: China · India · Pakistan"],["78 · 130 · 168","HDI rank"],["78 · 72 · 67.6","Life expectancy: China · India · Pakistan"],["1978 · 1988 · 1991","Reform years"]],
  learn: [
    {i:"📊",h:"Table 8.5 snapshot",p:"China leads on income, health and education. India sits between; Pakistan lowest."},
    {i:"🗽",h:"Liberty indicators",p:"HDI doesn't measure **democratic participation**, **constitutional protection of citizens' rights**, or **independence of the judiciary and rule of law** (only one such indicator has been added, without extra weight). Without them HDI is 'incomplete and its usefulness limited'."},
    {i:"🧪",h:"Why China's reforms worked",p:"Pre-existing **education and health infrastructure**, **land reforms**, **decentralised planning**, **small enterprises**; each reform was **tested small-scale first**."},
    {i:"🗓️",h:"Reform contrast",p:"China (1978) reformed by **internal choice**; India (1991) needed **IMF/World Bank support** to fix a balance-of-payments crisis."}
  ],
  charts: [
    {type:"bar", title:"HDI value", unit:"", max:1, d:[["China",0.797],["India",0.685],["Pakistan",0.544]], cc:["var(--error)","var(--coral)","var(--teal)"]},
    {type:"bar", title:"Life expectancy (years)", unit:"", max:80, d:[["China",78],["India",72],["Pakistan",67.6]], cc:["var(--error)","var(--coral)","var(--teal)"]},
    {type:"bar", title:"Infant mortality (per 1,000)", unit:"", max:55, d:[["Pakistan",51],["India",25.5],["China",4.8]], cc:["var(--teal)","var(--coral)","var(--error)"]},
    {type:"bar", title:"Maternal mortality (per lakh births)", unit:"", max:160, d:[["Pakistan",154],["India",103],["China",23]], cc:["var(--teal)","var(--coral)","var(--error)"]}
  ],
  table: {title:"NCERT Table 8.5 — human development indicators", head:["Indicator","India","China","Pakistan"], rows:[["HDI value / rank","0.685 / 130","0.797 / 78","0.544 / 168"],["Life expectancy","72.0","78.0","67.6"],["GNI per capita (PPP US$)","9,047","22,029","5,501"],["Infant mortality (per 1000)","25.5","4.8","51"],["Maternal mortality (per lakh births)","103","23","154"]], hl:[0]},
  flow: {title:"Reform years, in order", items:[["China — 1978","Internal choice; no IMF/World Bank push"],["Pakistan — 1988","Formal reforms initiated"],["India — 1991","BoP crisis; IMF/World Bank support"]]},
  try: {title:"Try this first", q:"China ranks well ahead on HDI. Why does NCERT still warn against judging only by HDI?", steps:["HDI covers income, health, education.","It leaves out 'liberty indicators' (rights, judiciary, rule of law).","So the index is 'incomplete and its usefulness limited'."], a:"HDI lacks liberty indicators."},
  sort: {title:"Which country reformed in…", cats:["1978","1988","1991"], items:[["China",0,"By internal choice."],["Pakistan",1,"Formal reforms initiated."],["India",2,"After a BoP crisis."]]},
  defs: [["Liberty indicators","Measures of democratic participation, constitutional protection of rights, independence of judiciary and rule of law."],["HDI","Index of income, health and education."],["Small-scale testing","China trialled reforms locally before scaling up."]],
  tf: [["India's HDI value (0.685) is higher than China's.",false,"China 0.797."],["Pakistan reformed in 1988.",true,"Formal reforms."],["HDI fully captures everything about a good life.",false,"Needs liberty indicators."]],
  cloze: ["Reform years: China [[1978]], Pakistan [[1988]], India [[1991]]."],
  mn: "**China leads on HDI's own measures — but HDI is incomplete without 'liberty indicators'.** Reforms: 1978 → 1988 → 1991.",
  traps: ["Don't call HDI complete.","India's 1991 reforms followed IMF/World Bank support; China's did not."]
}
});

Object.assign(INX_DATA, {
"central-problems": {
  hook: "Resources are **limited**, wants are **unlimited** — so every economy must answer three questions: **What** to produce, **How** to produce, **For whom** to produce.",
  cuet: "PPF table questions: asked almost every year",
  tiles: [["3","Central problems: What · How · For whom"],["PPF","Shows maximum output when all resources are fully used"],["↑","Opportunity cost rises as you move along the PPF"],["A–E","NCERT's 5-point corn–cotton schedule"]],
  learn: [
    {i:"🎯",h:"Why a problem exists at all",p:"**Scarcity** — resources (land, labour, capital) are limited but human wants are many. So an economy must **allocate** scarce resources among competing uses and **distribute** what is produced."},
    {i:"❓",h:"WHAT to produce",p:"Which goods and services, and in what quantities? Food vs clothing vs housing? **Consumption goods** vs **investment goods** (machines)?"},
    {i:"🛠",h:"HOW to produce",p:"Which technique? **More labour or more machines?** Choosing among available technologies — the cheapest efficient combination."},
    {i:"👥",h:"FOR WHOM to produce",p:"**Who gets how much?** How should output be shared — and is a minimum consumption level guaranteed for everyone?"},
    {i:"📈",h:"The PPF idea",p:"The **Production Possibility Frontier** shows all the **maximum** combinations of two goods an economy can produce with its resources and technology — when resources are **fully and efficiently** used.",l:["On the PPF → efficient, all resources used","Below the PPF → attainable but resources wasted / unemployed","Above the PPF → **unattainable** with current resources"]},
    {i:"💸",h:"Opportunity cost",p:"The cost of an extra unit of one good, measured by the **other good given up**. Also called the **economic cost**. Along a PPF it **rises** — that's why the curve bends outward (concave)."}
  ],
  graphs: [{
    title:"Corn–Cotton PPF — slide to move along the frontier", x:"Corn (units)", y:"Cotton (units)", xmax:4.6, ymax:11, gridx:[0,1,2,3,4], gridy:[0,2,4,6,8,10],
    hint:"Move the slider to produce more corn and watch how much cotton you must **give up** for each extra unit of corn.",
    params:[{k:"c",label:"Corn produced",min:0,max:4,step:1,val:2}],
    curves:[{n:"PPF", pts:function(){ return [[0,10],[1,9],[2,7],[3,4],[4,0]]; }, c:0, w:3.5, smooth:true}],
    pts:[{n:"You are here", at:function(P){ var cot=[10,9,7,4,0]; return [P.c, cot[P.c]]; }, c:1},
         {n:"U (unattainable)", at:function(){ return [3,9]; }, c:3, guide:false},
         {n:"W (wasteful)", at:function(){ return [1,5]; }, c:2, guide:false}],
    reads:[function(P){ var cot=[10,9,7,4,0]; return "At "+P.c+" corn → "+cot[P.c]+" cotton"; },
           function(P){ var cot=[10,9,7,4,0]; if(P.c===0) return "Start: all resources on cotton"; var oc=cot[P.c-1]-cot[P.c]; return "Opportunity cost of the last corn = "+oc+" cotton"; }],
    cap:"Points A(0,10), B(1,9), C(2,7), D(3,4), E(4,0) are NCERT's own schedule. Opportunity cost of one more corn rises 1 → 2 → 3 → 4."
  }],
  tables: [{title:"NCERT's corn–cotton production possibilities", head:["Possibility","Corn","Cotton","Cotton given up for 1 more corn"], rows:[["A","0","10","—"],["B","1","9","1"],["C","2","7","2"],["D","3","4","3"],["E","4","0","4"]], num:[1,2,3], hl:[2], note:"Opportunity cost = cotton lost for each extra unit of corn: 1, 2, 3, 4 (rising)."}],
  try: {title:"Try this first", q:"An economy can produce at most 4 corn (all resources on corn) or 10 cotton (all on cotton). It makes 2 corn and 7 cotton using ALL resources. Is this point on, above or below the PPF?", steps:["The PPF shows the maximum combinations with all resources fully used.","The economy uses ALL its resources for (2 corn, 7 cotton) — so it must lie **on** the PPF.","A point **below** (e.g. 1 corn, 5 cotton) means wasted/underused resources.","A point **above** (e.g. 3 corn, 9 cotton) is unattainable."], a:"**On** the PPF (point C)."},
  flow: {title:"The allocation → distribution chain", items:[["Scarcity","Limited resources, unlimited wants"],["WHAT?","Which goods and quantities"],["HOW?","Which technique — labour or machines"],["FOR WHOM?","Who gets how much"]]},
  defs: [["Scarcity","Limited resources relative to unlimited wants."],["Production Possibility Frontier","Curve of maximum output combinations with all resources fully and efficiently used."],["Opportunity cost","Cost of an extra unit of one good measured in units of the other good given up (also 'economic cost')."],["Allocation","Deciding what and how to produce with scarce resources."],["Distribution","Deciding for whom — how output is shared among individuals."]],
  sort: {title:"Which central problem?", cats:["WHAT","HOW","FOR WHOM"], items:[["Should more land be used for food crops or for cotton?",0,"Choosing the goods and quantities = WHAT."],["Should the factory use more machines or more workers?",1,"Choice of technique = HOW."],["Is a minimum consumption level guaranteed to the poor?",2,"Sharing output = FOR WHOM."],["Consumption goods or investment goods?",0,"Choice of output mix = WHAT."]]},
  tf: [["A point below the PPF means resources are fully used.",false,"Below the PPF = resources **underemployed or wasted**."],["A point above the PPF is unattainable with current resources and technology.",true,"The PPF is the maximum."],["Opportunity cost along the PPF stays constant.",false,"It **rises** (1, 2, 3, 4 in NCERT's schedule)."],["Allocation covers WHAT and HOW; distribution covers FOR WHOM.",true,"The memory split."]],
  cloze: ["The three central problems are [[What]], [[How]] and [[For whom]].","Opportunity cost is also called [[economic cost]].","A point on the PPF means resources are [[fully used]]."],
  mn: "**WHAT–HOW–FOR WHOM.** What/How = allocation; For whom = distribution.",
  traps: ["'On the PPF' = efficient; 'below' = attainable but wasteful — not 'unattainable'.","Opportunity cost is measured in the **other good**, not in money."]
},

"economic-organisation": {
  hook: "The same three problems can be solved two ways — by **a planner's orders** or by **prices**. Real economies are always **mixed**.",
  cuet: "Country ↔ economy-type MCQs",
  tiles: [["Planned","Government decides what, how, for whom"],["Market","Prices coordinate millions of free decisions"],["Mixed","All real economies — a blend"],["USA · China","NCERT's market / planned examples"]],
  learn: [
    {i:"🏛",h:"Centrally planned economy",p:"A **central authority (government)** decides what, how and for whom to produce. Coordination is by **plans and directives**. NCERT's example: **China** for most of the 20th century."},
    {i:"🏪",h:"Market economy",p:"Individuals pursue their own objectives and **prices**, mutually agreed by buyers and sellers, coordinate everything. NCERT's closest example: **USA** (minimal government role)."},
    {i:"🔀",h:"Mixed economy",p:"\"In reality, all economies are mixed economies\" — important decisions by the government, but activity mostly through markets. Countries differ only in **how much** government role. India's government role has **reduced considerably** since Independence."},
    {i:"🌐",h:"What is a market?",p:"\"A set of arrangements where economic agents can freely exchange their endowments or products.\" Buyers and sellers need **not meet physically** — a phone or internet exchange counts."}
  ],
  cmp: {a:"Centrally planned", b:"Market economy", rows:[["Who decides","Government / central authority","Free interaction of individuals pursuing their own objectives"],["Coordination by","Central planning and directives","**Prices** agreed by buyers and sellers"],["NCERT example","China (most of 20th century)","USA — minimal government role"]]},
  flow: {title:"How a price signal works — no government order needed", items:[["Demand rises","Buyers willing to pay more"],["Price rises","Signal: society wants more of this good"],["Producers respond","Chasing profit, they raise output"],["Supply increases","Coordinated by price alone"]]},
  try: {title:"Try this first", q:"Demand for a good rises sharply. In a market economy, what happens to its price — and how does supply increase without any government instruction?", steps:["Higher demand → buyers pay more → **price rises**.","The higher price **signals** that society wants more of the good.","Producers, chasing profit, **increase production** on their own.","That is what NCERT means by prices achieving **coordination**."], a:"Price rises → producers raise supply through self-interest — no central instruction."},
  sort: {title:"Which type of economy?", cats:["Centrally planned","Market","Mixed"], items:[["Government sets targets and issues directives",0,"Central planning."],["Prices movements drive firms' output choices",1,"Market coordination."],["Government takes key decisions, markets do most activity",2,"Mixed economy."],["Closest NCERT example: USA",1,"Minimal government role."],["Closest NCERT example: China (20th century)",0,"Planned for most of the 20th century."]]},
  tf: [["A market requires buyers and sellers to meet physically.",false,"A phone or internet exchange still counts."],["All real economies are mixed economies.",true,"NCERT's own statement."],["India's government role has increased since Independence.",false,"It has been **reduced considerably** in recent decades (per NCERT)."],["In a market economy, prices coordinate decisions.",true,"Mutually agreed by buyers and sellers."]],
  cloze: ["Planned economy: coordination by [[central planning]]; market: coordination by [[prices]].","NCERT cites [[China]] as planned and the [[USA]] as market."],
  mn: "**Planned = plan. Market = price.** Directive or fixed target → planned; price movement driving a response → market.",
  traps: ["'Market' ≠ marketplace — no physical meeting needed.","Mixed economies differ only in the *degree* of government role."]
},

"positive-normative-economics": {
  hook: "**Positive** = what **IS** (testable). **Normative** = what **SHOULD BE** (value judgement). CUET gives you a one-line statement — classify it.",
  cuet: "Near-guaranteed 'classify this statement' MCQ",
  tiles: [["Positive","How a mechanism functions — descriptive"],["Normative","Whether it's desirable — prescriptive"],["should","The normative giveaway word"],["If X → Y","Still positive, even without the word 'is'"]],
  learn: [
    {i:"🔬",h:"Positive economics",p:"Studies **how mechanisms function**. Statements can, in principle, be **checked against facts**. Wording: *is, will, causes*."},
    {i:"⚖️",h:"Normative economics",p:"Asks whether mechanisms are **desirable or not**. Depends on **value judgements**, so cannot be tested against facts. Wording: *should, ought to, must*."},
    {i:"🔗",h:"NCERT's caution",p:"\"This distinction… is not a very sharp one.\" Positive and normative issues are **closely related** — understanding one needs the other."}
  ],
  cmp: {a:"Positive", b:"Normative", rows:[["Nature","Descriptive — how it functions","Prescriptive — whether desirable"],["Testable?","Yes, against facts","No — value-based"],["Wording","is, will, causes","should, ought to, must"]]},
  try: {title:"Try this first", q:"\"A rise in the minimum support price for wheat increases farmers' income.\" Positive or normative?", steps:["Ask: is it a **testable cause-and-effect** claim or a judgement on what's desirable?","It claims how a mechanism works — checkable against data.","So it is **positive**.","\"The government should raise MSP to help farmers\" would be **normative**."], a:"**Positive**."},
  sort: {title:"Positive or normative?", cats:["Positive","Normative"], items:[["Raising MSP increases farmers' income.",0,"A testable cause–effect claim."],["The government should raise MSP to help farmers.",1,"'Should' → value judgement."],["If prices rise, quantity demanded falls.",0,"Predicts an effect — positive."],["Income inequality ought to be reduced.",1,"'Ought' → normative."],["Unemployment rose to 7.8% this quarter.",0,"A factual statement."],["Free education must be given to all.",1,"'Must' → normative."]]},
  tf: [["Only statements containing 'should' can be normative.",false,"Check the *nature* — value judgement vs testable claim."],["'If X rises, Y falls' is a positive statement.",true,"Predicts an effect, testable."],["Normative statements can be tested against data.",false,"They depend on value judgements."],["NCERT says the positive/normative line is razor sharp.",false,"It says it is **not a very sharp** one."]],
  cloze: ["Positive economics: how mechanisms [[function]]; normative: whether they are [[desirable]]."],
  mn: "**Positive = what IS. Normative = what SHOULD BE.**",
  traps: ["Don't rely only on the word 'should' — an 'if X, then Y' prediction is positive.","A value-laden topic can still have a positive statement inside it."]
},

"micro-macro-branches": {
  hook: "**Micro** = one market, one price, one quantity. **Macro** = the whole economy's **aggregates**. This book is **micro**.",
  cuet: "Classify micro vs macro — repeated in both books",
  tiles: [["Micro","Individual agents, markets, prices"],["Macro","Total output, employment, price level"],["total / aggregate","Macro signal words"],["Single commodity","This book's micro focus"]],
  learn: [
    {i:"🔍",h:"Microeconomics",p:"Studies the behaviour of **individual economic agents** in the markets for different goods and services — how **prices and quantities** are determined."},
    {i:"🌍",h:"Macroeconomics",p:"Studies the **economy as a whole** through **aggregate measures** — total output, employment and the aggregate price level."},
    {i:"📘",h:"This book's plan",p:"Focuses on **individual consumers and producers of a single commodity** and how the price and quantity of that commodity are determined — what Chapters 2–5 build."}
  ],
  cmp: {a:"Microeconomics", b:"Macroeconomics", rows:[["Scope","Individual markets and agents","The economy as a whole — aggregates"],["Sample questions","How is the price of one commodity determined?","What is total output? Why do prices rise overall? Is unemployment rising?"],["Key words","one firm, one good, price of a commodity","total, aggregate, the economy's"]]},
  try: {title:"Try this first", q:"\"The unemployment rate in the country rose to 7.8% this quarter.\" Micro or macro?", steps:["Is it about one agent/market or the aggregate economy?","'The unemployment rate in the country' is an **aggregate**.","Aggregates (total output, employment, price level) = **macro**.","One firm's hiring decision would be micro."], a:"**Macroeconomic**."},
  sort: {title:"Micro or macro?", cats:["Micro","Macro"], items:[["The price of one commodity falls when supply rises.",0,"One market."],["India's total output grew by 7%.",1,"Aggregate output."],["A firm decides how many workers to hire.",0,"One agent."],["The aggregate price level rose (inflation).",1,"Economy-wide."],["A consumer chooses how much tea to buy.",0,"Individual agent."],["Unemployment in the country rose.",1,"Aggregate."]]},
  tf: [["Macroeconomics studies aggregate measures like total output and employment.",true,"The whole economy."],["Determination of the price of a single commodity is a macro topic.",false,"That is **micro**."],["This NCERT book focuses on a single commodity market.",true,"Its stated plan."]],
  cloze: ["Microeconomics studies [[individual]] agents; macroeconomics studies [[aggregates]]."],
  mn: "**Micro = one market's price & quantity. Macro = total, aggregate, the economy's.**",
  traps: ["Words like 'total', 'aggregate', 'the country's' → macro.","One firm or one good → micro, even if the number is big."]
}
});

Object.assign(INX_DATA, {
"cardinal-utility": {
  hook: "Satisfaction can be **counted**. Each extra unit adds **less** than the one before — that single idea (**Diminishing MU**) is why demand curves slope **down**.",
  cuet: "TU/MU table fill-ins: guaranteed calculation",
  tiles: [["MU = ΔTU","Marginal Utility = TUₙ − TUₙ₋₁"],["MU = 0","exactly where TU peaks"],["MU < 0","where TU starts falling"],["12→6→4→2→0→−2","NCERT Table 2.1 MU"]],
  learn: [
    {i:"🔢",h:"Cardinal approach",p:"Assumes satisfaction (**utility**) can be measured in numbers, like 12 'utils'. **TU** = total satisfaction from a given quantity. **MU** = change in TU from **one additional unit**."},
    {i:"📉",h:"Law of Diminishing MU",p:"\"Marginal utility from each additional unit declines as consumption increases, keeping other consumption constant.\" The 6th banana is worth less than the 5th."},
    {i:"🔻",h:"Why demand slopes down",p:"A consumer won't pay as much for a unit worth less to her. So each additional unit is bought only at a **lower price**. At ₹40 she buys 5 units; the 6th will be bought only if price drops below ₹40."},
    {i:"🧮",h:"TU is a running total",p:"TUₙ = MU₁ + MU₂ + … + MUₙ. So TU rises while MU > 0, peaks when **MU = 0**, and falls when MU turns **negative**."}
  ],
  formula: [{title:"Marginal utility", eq:"MUₙ = TUₙ − TUₙ₋₁", note:"Change in total utility from the nth unit."},{title:"Total utility", eq:"TUₙ = MU₁ + MU₂ + … + MUₙ"}],
  graphs: [{
    title:"TU and MU — slide the units consumed", x:"Units consumed", y:"Utility", xmax:6.6, ymin:-4, ymax:26, gridx:[0,1,2,3,4,5,6], gridy:[-2,0,6,12,18,24],
    hint:"NCERT's Table 2.1. Watch TU rise, flatten at the peak, then fall — exactly where **MU = 0**, and then turns negative.",
    params:[{k:"n",label:"Units consumed",min:1,max:6,step:1,val:3}],
    curves:[{n:"TU", pts:function(){ return [[0,0],[1,12],[2,18],[3,22],[4,24],[5,24],[6,22]]; }, c:0, smooth:true},{n:"MU", pts:function(){ return [[1,12],[2,6],[3,4],[4,2],[5,0],[6,-2]]; }, c:3, smooth:true}],
    lines:[{h:function(){ return 0; }, c:7}],
    pts:[{n:"TU", at:function(P){ return [P.n,[0,12,18,22,24,24,22][P.n]]; }, c:0, guide:false},{n:"MU", at:function(P){ return [P.n,[0,12,6,4,2,0,-2][P.n]]; }, c:3, guide:false}],
    reads:[function(P){ var tu=[0,12,18,22,24,24,22], mu=[0,12,6,4,2,0,-2]; return "Unit "+P.n+": TU = "+tu[P.n]+", MU = "+mu[P.n]; },function(P){ var mu=[0,12,6,4,2,0,-2]; return mu[P.n]===0 ? "MU = 0 → TU is at its maximum" : mu[P.n]<0 ? "!MU is negative → TU is falling (too much!)" : "MU positive → TU still rising"; }]
  }],
  tables: [{title:"NCERT Table 2.1 — TU and MU schedule", head:["Units","Total utility","Marginal utility"], rows:[["1","12","12"],["2","18","6"],["3","22","4"],["4","24","2"],["5","24","0"],["6","22","−2"]], num:[0,1,2], hl:[4], note:"MU keeps falling even while TU is rising — the Law of Diminishing MU."}],
  calcs: [{title:"MU calculator", hint:"Enter total utility from the previous and the current unit.", inputs:[{k:"a",label:"TU of previous unit",min:0,max:40,step:1,val:24},{k:"b",label:"TU of this unit",min:0,max:40,step:1,val:24}], outs:[{label:"Marginal utility", f:function(P){ return P.b-P.a; }},{label:"What it means", f:function(P){ var m=P.b-P.a; return m>0?"TU rising":m===0?"TU at peak":"TU falling"; }}]}],
  try: {title:"Try this first", q:"4 bananas give TU = 24. 5 bananas also give TU = 24. What is the MU of the 5th banana, and what does it tell you?", steps:["MUₙ = TUₙ − TUₙ₋₁.","MU₅ = 24 − 24 = **0**.","TU unchanged means the newest MU added is zero.","If TU fell next, MU would turn **negative** — the consumer is too full."], a:"MU₅ = 0 → TU is at its maximum."},
  defs: [["Total Utility (TU)","Total satisfaction from consuming a given amount of a commodity."],["Marginal Utility (MU)","Change in TU due to one additional unit."],["Law of Diminishing MU","MU from each extra unit falls as consumption rises (other consumption constant)."],["Utils","Imaginary units used to measure utility in the cardinal approach."]],
  tf: [["MU is zero exactly where TU is maximum.",true,"TU = running sum of MUs."],["When MU is negative, TU is still rising.",false,"Negative MU means TU is **falling**."],["Diminishing MU explains the downward-sloping demand curve (cardinal approach).",true,"Lower valuation → lower price."],["TU is the change in MU from one extra unit.",false,"That is the definition of **MU** from TU, not the reverse."]],
  cloze: ["MUₙ = [[TUₙ − TUₙ₋₁]].","MU = 0 where TU is at its [[maximum]].","MU keeps falling: 12, 6, 4, 2, [[0]], −2."],
  mn: "**TU = running total; MU = today's addition.** MU = 0 at TU's peak; MU < 0 once TU falls.",
  traps: ["MU can be positive yet *falling* while TU keeps rising — don't call that 'TU falling'.","The Law needs *other consumption held constant*."]
},

"ordinal-utility-ic": {
  hook: "No need to count utils — just **rank bundles**. An indifference curve joins bundles that give the **same satisfaction**; its slope is the **MRS**.",
  cuet: "IC properties + MRS: the most tested concept in the chapter",
  tiles: [["MRS","Rate at which she swaps one good for another, utility constant"],["Convex","IC bows toward the origin (diminishing MRS)"],["Never cross","Two ICs can't intersect"],["Higher IC","= greater utility"]],
  learn: [
    {i:"🧭",h:"Indifference curve",p:"A curve joining all bundles among which the consumer is **indifferent** (equal satisfaction). The full set is her **indifference map**."},
    {i:"🔁",h:"MRS",p:"**Marginal Rate of Substitution** = the rate at which she'll substitute bananas for mangoes so total utility stays constant. It **falls** as bananas increase: 3:1 → 2:1 → 1:1."},
    {i:"🧠",h:"Why MRS diminishes",p:"As bananas pile up, MU of each extra banana falls; as mangoes get scarce, MU of mangoes rises. She needs **less compensation** per extra banana → the IC is **convex** to the origin."},
    {i:"🪙",h:"Exception: perfect substitutes",p:"For ₹5 coins and ₹5 notes, MRS stays constant (1:1). Their IC is a **straight line**."},
    {i:"📜",h:"Three properties",p:"Negative slope · higher IC = more utility (monotonic preferences) · two ICs never intersect (contradictory rankings).",wide:true}
  ],
  graphs: [{
    title:"An indifference curve — pick a bundle", x:"Bananas", y:"Mangoes", xmax:5.2, ymax:17, gridx:[0,1,2,3,4,5], gridy:[0,3,6,9,12,15],
    hint:"All four bundles give the **same** satisfaction. Notice how the mangoes she's willing to give up per extra banana shrink.",
    params:[{k:"c",label:"Bundle (1=A, 2=B, 3=C, 4=D)",min:1,max:4,step:1,val:2}],
    curves:[{n:"IC", pts:function(){ return [[1,15],[2,12],[3,10],[4,9]]; }, c:0, smooth:true, w:3.5}],
    pts:[{n:"You are here", at:function(P){ var m=[0,15,12,10,9]; return [P.c,m[P.c]]; }, c:1}],
    reads:[function(P){ var m=[0,15,12,10,9]; return "Bundle "+"ABCD".charAt(P.c-1)+": "+P.c+" banana(s), "+m[P.c]+" mangoes"; },function(P){ var r=["","MRS: —","MRS = 3 : 1","MRS = 2 : 1","MRS = 1 : 1"]; return r[P.c]+(P.c>1?" (mangoes given up per extra banana)":""); }]
  }],
  tables: [{title:"NCERT Table 2.2 — diminishing MRS", head:["Combination","Bananas","Mangoes","MRS"], rows:[["A","1","15","—"],["B","2","12","3 : 1"],["C","3","10","2 : 1"],["D","4","9","1 : 1"]], num:[1,2], note:"Mangoes sacrificed for each extra banana: 3 → 2 → 1."}],
  cmp: {a:"Convex IC", b:"Straight-line IC", rows:[["MRS","Diminishing","Constant"],["Goods","Ordinary goods","Perfect substitutes (₹5 coin vs ₹5 note)"],["Shape","Bowed toward origin","Straight line, negative slope"]]},
  try: {title:"Try this first", q:"From A to B she gives up 3 mangoes for 1 banana. From B to C she gives up only 2 mangoes for 1 more banana. What law is this?", steps:["Mangoes given up per extra banana = **MRS**: falls from 3:1 to 2:1.","A falling MRS = **Law of Diminishing MRS**.","It happens because MU of bananas falls and MU of mangoes rises.","It makes the IC **convex** to the origin."], a:"Law of Diminishing MRS."},
  defs: [["Indifference curve","Curve joining bundles among which the consumer is indifferent."],["MRS","Rate at which the consumer substitutes one good for another so total utility stays constant."],["Monotonic preferences","Bundle with more of at least one good and no less of the other is always preferred."],["Indifference map","A consumer's full set of indifference curves."],["Perfect substitutes","Goods with constant MRS — straight-line IC."]],
  sort: {title:"Property check", cats:["True of an IC","Not true"], items:[["Slopes downward, left to right",0,"More of one good must offset less of the other."],["Two ICs can intersect",1,"Would imply contradictory utility rankings."],["A higher IC means greater utility",0,"Positive MU → monotonic preferences."],["MRS rises as bananas increase",1,"MRS **diminishes**."]]},
  tf: [["MRS diminishes as the consumer has more bananas.",true,"3:1 → 2:1 → 1:1."],["Two indifference curves can cross.",false,"Impossible — contradictory rankings."],["A straight-line IC means constant MRS.",true,"Perfect substitutes."],["A curve further from the origin shows lower satisfaction.",false,"Further out = **higher** utility."]],
  cloze: ["IC convex to the origin ⇒ [[diminishing]] MRS.","Perfect substitutes: MRS is [[constant]] and IC is a [[straight line]]."],
  mn: "**Convex IC = diminishing MRS = normal goods. Straight-line IC = constant MRS = perfect substitutes.**",
  traps: ["MRS is the *absolute value* of the IC's slope.","Don't confuse 'higher IC' with 'more units of both' — it means higher utility."]
},

"budget-set-line": {
  hook: "Preferences aren't enough — she must **afford** it. The **budget line** p₁x₁ + p₂x₂ = M is the boundary of what she can buy.",
  cuet: "Slope, intercepts, shift direction: formula-heavy favourite",
  tiles: [["M/p₁","Horizontal intercept"],["M/p₂","Vertical intercept"],["−p₁/p₂","Slope of the budget line"],["Income ↑","Parallel shift outward"]],
  learn: [
    {i:"🧺",h:"Budget set",p:"All bundles the consumer **can buy** with her income at prevailing prices: p₁x₁ + p₂x₂ ≤ M."},
    {i:"📏",h:"Budget line",p:"Bundles costing **exactly M**: p₁x₁ + p₂x₂ = M. Intercepts are M/p₁ and M/p₂; slope = −p₁/p₂."},
    {i:"↔️",h:"Income changes",p:"Income rises → **parallel outward** shift (slope same). Income falls → parallel inward."},
    {i:"🔄",h:"Price changes",p:"Price of good 1 rises → line **pivots inward** around the vertical intercept (steeper). Falls → pivots outward (flatter). The good whose price didn't change keeps its own intercept."}
  ],
  formula: [{title:"Budget constraint", eq:"p₁x₁ + p₂x₂ ≤ M"},{title:"Budget line, intercepts, slope", eq:"p₁x₁ + p₂x₂ = M   ·   M/p₁ , M/p₂   ·   slope = −p₁/p₂"}],
  graphs: [{
    title:"Build your own budget line", x:"Good 1 (bananas)", y:"Good 2 (mangoes)", xmax:22, ymax:22, gridx:[0,5,10,15,20], gridy:[0,5,10,15,20],
    hint:"Change income and prices. See the line shift in parallel (income) or pivot (price). The shaded triangle is the **budget set**.",
    params:[{k:"M",label:"Income M",min:10,max:40,step:5,val:20,unit:" ₹"},{k:"p1",label:"Price of good 1",min:2,max:10,step:1,val:5,unit:" ₹"},{k:"p2",label:"Price of good 2",min:2,max:10,step:1,val:5,unit:" ₹"}],
    areas:[{f1:function(x,P){ return (P.M-P.p1*x)/P.p2; }, dom:function(P){ return [0,P.M/P.p1]; }, c:1, op:.18}],
    curves:[{n:"Budget line", f:function(x,P){ return (P.M-P.p1*x)/P.p2; }, dom:function(P){ return [0,P.M/P.p1]; }, c:0, w:3.5}],
    pts:[{n:"(3,3)", at:function(){ return [3,3]; }, c:3, guide:false}],
    reads:[function(P){ return "Intercepts: "+inxNum(P.M/P.p1)+" bananas, "+inxNum(P.M/P.p2)+" mangoes"; },function(P){ return "Slope = −p₁/p₂ = −"+inxNum(P.p1/P.p2); },function(P){ var c=3*P.p1+3*P.p2; return (c<=P.M?"(3,3) costs ₹"+c+" ≤ ₹"+P.M+" → affordable":"!(3,3) costs ₹"+c+" > ₹"+P.M+" → NOT affordable"); }]
  }],
  tables: [{title:"What shifts the budget line?", head:["Change","Effect on the line"], rows:[["Income rises (prices constant)","Parallel outward shift; slope unchanged"],["Income falls","Parallel inward shift"],["Price of good 1 rises","Pivots inward around the vertical intercept; steeper"],["Price of good 1 falls","Pivots outward around the vertical intercept; flatter"]]}],
  try: {title:"Try this first", q:"She has ₹20; bananas and mangoes cost ₹5 each. Can she afford (3, 3)?", steps:["Cost = 5(3) + 5(3) = ₹30.","Income is only ₹20; 30 > 20.","So (3,3) violates p₁x₁ + p₂x₂ ≤ M."], a:"**No** — it is outside her budget set."},
  defs: [["Budget set","Collection of all bundles affordable at given income and prices."],["Budget line","Bundles costing exactly the whole income."],["Slope of budget line","−p₁/p₂ — the rate at which the market lets her swap good 2 for good 1."],["Intercepts","M/p₁ on the horizontal axis; M/p₂ on the vertical axis."]],
  sort: {title:"Income change or price change?", cats:["Parallel shift","Pivot (slope changes)"], items:[["Income rises, prices constant",0,"Parallel shift outward."],["Price of good 1 doubles",1,"Pivots around the vertical intercept."],["Income falls by 20%",0,"Parallel inward."],["Price of good 2 falls",1,"Pivots around the horizontal intercept."]]},
  tf: [["Slope of the budget line is −p₁/p₂.",true,"The price ratio."],["A rise in income changes the slope of the budget line.",false,"It shifts the line **in parallel**."],["Horizontal intercept = M/p₁.",true,"All income spent on good 1."],["If p₁ rises, the horizontal intercept rises.",false,"It **falls**; the line becomes steeper."]],
  cloze: ["Budget line: p₁x₁ + p₂x₂ = [[M]].","Income change → [[parallel]] shift; price change → [[pivot]]."],
  mn: "**Income = parallel. Price = pivot.** The unchanged good keeps its own intercept.",
  traps: ["Which axis does the pivot happen around? The axis of the good whose price did **not** change.","Slope is in absolute terms p₁/p₂ — don't flip it."]
},

"consumer-equilibrium": {
  hook: "Equilibrium = where the **highest affordable IC just touches** the budget line. There **MRS = p₁/p₂**.",
  cuet: "MRS = Price ratio: asked almost every year",
  tiles: [["Tangency","IC just touches the budget line"],["MRS = p₁/p₂","The equilibrium condition"],["MRS > ratio","Buy more of good 1"],["MRS < ratio","Buy less of good 1"]],
  learn: [
    {i:"🎯",h:"The optimum bundle",p:"Located where the budget line is **tangent** to an indifference curve. There, the |slope of IC| (MRS) equals the |slope of budget line| (price ratio)."},
    {i:"⚖️",h:"Why that point?",p:"MRS is the rate she is **willing** to trade; the price ratio is the rate the market **lets** her trade. Equal → no gain from moving."},
    {i:"✅",h:"Two conditions",l:["Lies **exactly on the budget line** (unspent income could buy more)","On the **highest attainable** IC — every other point on the line lies on a lower IC"]}
  ],
  formula: {title:"Equilibrium condition", eq:"MRS = p₁ / p₂", note:"Equivalently: highest attainable indifference curve."},
  graphs: [{
    title:"Find the tangency — move along the budget line", x:"Good 1 (bananas)", y:"Good 2 (mangoes)", xmax:14, ymax:14, gridx:[0,2,4,6,8,10,12], gridy:[0,2,4,6,8,10,12],
    hint:"*Illustration:* the smooth IC is drawn from U = x·y (so MRS = y/x). The **rule** MRS = p₁/p₂ is NCERT's. Slide to see which way she should move.",
    params:[{k:"x",label:"Bananas she buys (along the budget line)",min:1,max:9,step:0.5,val:2}],
    curves:[{n:"Budget line", f:function(x){ return 12-x*1.0*(12/12); }, dom:function(){ return [0,12]; }, c:0, w:3.5},
            {n:"IC through your bundle", f:function(x,P){ var y=12-P.x, U=P.x*y; return U/x; }, dom:function(){ return [1.6,13]; }, c:2, w:3},
            {n:"Best IC", f:function(x){ return 36/x; }, dom:function(){ return [2.6,13]; }, c:1, w:2.5, dash:true}],
    pts:[{n:"Your bundle", at:function(P){ return [P.x,12-P.x]; }, c:2},{n:"Equilibrium", at:function(){ return [6,6]; }, c:1}],
    reads:[function(P){ var y=12-P.x; return "MRS = y/x = "+inxNum(y/P.x)+"  vs  price ratio = 1"; },function(P){ var m=(12-P.x)/P.x; return m>1.0001?"!MRS > price ratio → buy MORE bananas":m<0.9999?"!MRS < price ratio → buy FEWER bananas":"MRS = price ratio → EQUILIBRIUM ✔"; }]
  }],
  steps: {title:"MRS vs price ratio — what should she do?", items:[["Compare","MRS (willing) vs p₁/p₂ (market)."],["MRS > p₁/p₂","Gives up more mangoes than the market requires → buys **more of good 1**."],["MRS < p₁/p₂","Not willing to give up that much → buys **less of good 1**, more of good 2."],["MRS = p₁/p₂","Balanced — no incentive to move: **equilibrium**."]]},
  try: {title:"Try this first", q:"At her bundle MRS = 2 but the price ratio = 1. Is she at the optimum?", steps:["MRS = 2: willing to give up 2 mangoes for 1 banana.","Market asks only 1 mango per banana.","MRS > price ratio → buying a banana costs less than she'd pay.","She should **buy more bananas** until MRS falls to 1."], a:"**Not at equilibrium** — buy more of good 1."},
  defs: [["Optimum bundle","Point where the budget line is tangent to an IC."],["Tangency","The IC touches (not crosses) the budget line."],["Highest attainable IC","The highest IC she can reach with her budget."]],
  sort: {title:"Which way will she move?", cats:["Buy more of good 1","Buy less of good 1","Stay put"], items:[["MRS = 3, price ratio = 2",0,"MRS > ratio."],["MRS = 1, price ratio = 2",1,"MRS < ratio."],["MRS = 2, price ratio = 2",2,"Equilibrium."],["MRS = 5, price ratio = 1",0,"MRS far above the ratio."]]},
  tf: [["At equilibrium, MRS equals the price ratio.",true,"Tangency."],["The optimum can lie strictly inside the budget set.",false,"Monotonic preferences → it lies **on** the budget line."],["If MRS < p₁/p₂ she should buy more of good 1.",false,"She should buy **less** of good 1."]],
  cloze: ["Equilibrium: MRS = [[p₁/p₂]].","The optimum lies on the [[highest attainable]] indifference curve."],
  mn: "**Tangency = equilibrium.** 'Rate I want to trade' (MRS) = 'rate the market lets me trade' (price ratio).",
  traps: ["Tangency means touching, not crossing.","MRS > ratio → move *toward* good 1 (the good whose MRS is quoted)."]
},

"price-effect-demand-derivation": {
  hook: "Lower the price of bananas, track each **new equilibrium** — plot price against quantity and you've **derived the demand curve**.",
  cuet: "Links IC theory to the demand curve",
  tiles: [["Demand fn","X = f(P), other things equal"],["Law","Price ↑ ⇒ quantity ↓"],["Linear","d(p) = a − bp"],["2 effects","Substitution + income effect"]],
  learn: [
    {i:"🔽",h:"Price effect",p:"A fall in price of bananas **flattens** the budget line and pushes its horizontal intercept (M/p₁) out. The new tangency usually lands on a **higher IC**, with **more bananas**."},
    {i:"📈",h:"Derivation",p:"Each price gives one equilibrium bundle. Plot each (price, quantity) pair → the **demand curve**, sloping downward."},
    {i:"🔀",h:"Two reasons demand rises",p:"**Substitution effect**: bananas relatively cheaper → swap mangoes for bananas. **Income effect**: lower price raises real purchasing power (normal good → buy more)."},
    {i:"📜",h:"Law of Demand",p:"\"Other things being equal, there is a **negative relation** between demand for a commodity and its price.\""}
  ],
  formula: {title:"Linear demand function", eq:"d(p) = a − bp   (0 ≤ p ≤ a/b),   d(p) = 0 for p > a/b", note:"Quantity demanded at p = 0 is a; demand falls by b units for every ₹1 rise in price."},
  graphs: [{
    title:"A linear demand curve — q = a − bp", x:"Quantity demanded", y:"Price (₹)", xmax:110, ymax:55, gridx:[0,20,40,60,80,100], gridy:[0,10,20,30,40,50],
    hint:"Move the price slider along the curve; change **a** and **b** to see the whole curve move.",
    params:[{k:"a",label:"a (demand at zero price)",min:40,max:100,step:10,val:100},{k:"b",label:"b (fall in demand per ₹1)",min:1,max:4,step:0.5,val:2},{k:"p",label:"Price",min:0,max:50,step:1,val:20,unit:" ₹"}],
    curves:[{n:"D", f:function(x,P){ return (P.a-x)/P.b; }, dom:function(P){ return [0,P.a]; }, c:0, w:3.5}],
    pts:[{n:"Point", at:function(P){ var q=Math.max(0,P.a-P.b*P.p); return [q,P.p]; }, c:1}],
    reads:[function(P){ var q=Math.max(0,P.a-P.b*P.p); return "At ₹"+P.p+" → quantity = "+inxNum(q); },function(P){ return "Choke price a/b = ₹"+inxNum(P.a/P.b)+" (demand = 0 beyond)"; }]
  }],
  flow: {title:"From IC theory to the demand curve", items:[["p₁ falls","Budget line flattens"],["New tangency","On a higher IC"],["More good 1","New optimal quantity"],["Plot (p, q)","Join the points → demand curve"]]},
  try: {title:"Try this first", q:"Banana price falls; mango price and income unchanged. What happens to the budget line and to banana demand?", steps:["The line flattens; M/p₁ moves outward.","The new tangency lands on a **higher IC**.","She typically consumes **more bananas**.","Plotting each (p, q) pair traces a **downward-sloping demand curve**."], a:"Budget line pivots outward; demand for bananas rises."},
  defs: [["Demand function","The amount she chooses at different prices, other things unchanged: X = f(P)."],["Substitution effect","Swapping toward the relatively cheaper good."],["Income effect","Change in demand because a price change alters real purchasing power."],["Law of demand","Negative relation between price and quantity demanded."]],
  tf: [["A fall in the price of bananas pivots the budget line outward.",true,"Horizontal intercept M/p₁ increases."],["Demand curve is derived by joining equilibrium bundles at different incomes.",false,"At different **prices**."],["In d(p) = a − bp, demand falls by b for every unit rise in price.",true,"b is the slope parameter."]],
  cloze: ["The law of demand shows a [[negative]] relation between price and quantity.","Both substitution and [[income]] effects push banana demand up when its price falls (normal good)."],
  mn: "**Each point on the demand curve is a tangency point in disguise.**",
  traps: ["Demand curve is traced by changing the *good's own price* — nothing else.","Don't mix up *a* (quantity at zero price) with the price intercept (a/b)."]
},

"income-effect-goods": {
  hook: "If income rises, do you buy **more** (normal good) or **less** (inferior good)? And the trap word: **Giffen**.",
  cuet: "Normal vs inferior classification; Giffen as a distractor",
  tiles: [["Normal","Demand moves WITH income"],["Inferior","Demand moves AGAINST income"],["Giffen","Inferior good where price and demand move together"],["Coarse cereals","NCERT's inferior-good example"]],
  learn: [
    {i:"📈",h:"Normal good",p:"For most goods, quantity chosen **increases** as income increases. Demand curve shifts **right** when income rises."},
    {i:"📉",h:"Inferior good",p:"Demand moves in the **opposite** direction of income (e.g. low-quality food like coarse cereals). Demand curve shifts **left** when income rises."},
    {i:"🔄",h:"Not permanent",p:"A good can be normal at low income and inferior at higher income — she switches to better cereals only past some income level."},
    {i:"⚠️",h:"Giffen good",p:"For some inferior goods a price drop raises real income so much that the consumer buys **less** of it. If the income effect outweighs the substitution effect, demand moves **with** price."}
  ],
  graphs: [{
    title:"Income rises: where does the demand curve move?", x:"Quantity", y:"Price (₹)", xmax:100, ymax:60, gridx:[0,20,40,60,80], gridy:[0,10,20,30,40,50],
    hint:"Move the income slider. *Illustrative numbers.* The normal good's curve moves right; the inferior good's curve moves left.",
    params:[{k:"I",label:"Change in consumer's income",min:-20,max:20,step:5,val:0,unit:" %"}],
    curves:[{n:"D (normal)", f:function(x,P){ return 50-(x-P.I*0.8)*0.6-0; }, dom:function(){ return [0,100]; }, c:0},
            {n:"D (inferior)", f:function(x,P){ return 50-(x+P.I*0.8)*0.6-0; }, dom:function(){ return [0,100]; }, c:3}],
    reads:[function(P){ return P.I>0?"Income ↑: normal → RIGHT, inferior → LEFT":P.I<0?"Income ↓: normal → LEFT, inferior → RIGHT":"No income change — curves overlap"; }]
  }],
  cmp: {a:"Normal good", b:"Inferior good", rows:[["Demand vs income","Same direction","Opposite direction"],["Income rises","Demand curve shifts **right**","Demand curve shifts **left**"],["Example","Most goods","Low-quality food such as coarse cereals"]]},
  try: {title:"Try this first", q:"As her income rises a student buys fewer coarse cereals and more rice. What kind of good are coarse cereals — and is that always true?", steps:["Demand fell when income rose → opposite direction.","That is an **inferior good**.","NCERT names coarse cereals as an example.","At very low income they can behave as a normal good — the classification can depend on the income range."], a:"Inferior (over that income range)."},
  defs: [["Normal good","Demand rises with income."],["Inferior good","Demand falls as income rises."],["Giffen good","An inferior good whose demand rises with its own price (income effect > substitution effect)."]],
  sort: {title:"Classify", cats:["Normal","Inferior","Giffen"], items:[["Demand rises as income rises",0,"Normal."],["Demand falls as income rises",1,"Inferior."],["Price rises and demand rises too (income effect dominates)",2,"Giffen."],["Coarse cereals when income is high",1,"NCERT's inferior example."]]},
  tf: [["For an inferior good, the demand curve shifts left when income rises.",true,"Demand moves opposite to income."],["Every inferior good is a Giffen good.",false,"Giffen is the **extreme** case."],["A good can be both normal and inferior at different income levels.",true,"Coarse cereals example."]],
  cloze: ["Normal good: demand curve shifts [[right]] when income rises.","Giffen good: income effect is [[stronger]] than the substitution effect."],
  mn: "**Normal = together. Inferior = apart. Giffen = even price and demand move together.**",
  traps: ["Giffen ⊂ inferior, not the other way round.","A scenario describing a plain inferior good isn't a Giffen good."]
},

"substitutes-complements": {
  hook: "**Substitutes move together** (price of coffee ↑ → demand for tea ↑). **Complements move apart** (price of sugar ↑ → demand for tea ↓).",
  cuet: "Tea–sugar–coffee: NCERT's running example",
  tiles: [["Tea & coffee","Substitutes"],["Tea & sugar","Complements"],["Shoes & socks","Complements"],["Pen & ink","Complements"]],
  learn: [
    {i:"🔀",h:"Substitutes",p:"Used **instead of** each other. A rise in the price of one → **rise** in demand for the other (demand curve shifts **right**)."},
    {i:"🤝",h:"Complements",p:"Consumed **together**. A rise in the price of one → **fall** in demand for the other (demand curve shifts **left**)."},
    {i:"🧪",h:"The test",p:"Look at the **direction** demand for good X moves when the price of good Y rises: same direction → substitutes; opposite → complements."}
  ],
  graphs: [{
    title:"Price of coffee changes — what happens to tea?", x:"Quantity of tea", y:"Price of tea (₹)", xmax:100, ymax:60, gridx:[0,20,40,60,80], gridy:[0,10,20,30,40,50],
    hint:"Raise the price of **coffee** (substitute) and of **sugar** (complement); see tea's demand curve shift.",
    params:[{k:"c",label:"Change in price of COFFEE",min:-10,max:10,step:2,val:0,unit:" ₹"},{k:"s",label:"Change in price of SUGAR",min:-10,max:10,step:2,val:0,unit:" ₹"}],
    curves:[{n:"D tea (start)", f:function(x){ return 50-x*0.6; }, dom:function(){ return [0,80]; }, c:7, dash:true},
            {n:"D tea (new)", f:function(x,P){ var sh=P.c*2.5-P.s*2.5; return 50-(x-sh)*0.6; }, dom:function(){ return [0,100]; }, c:0}],
    reads:[function(P){ var d=P.c-P.s; return d>0?"Demand for tea shifts RIGHT":d<0?"Demand for tea shifts LEFT":"No net shift"; },function(P){ return P.c>0?"Coffee dearer → tea (substitute) ↑":P.c<0?"Coffee cheaper → tea ↓":""; },function(P){ return P.s>0?"Sugar dearer → tea (complement) ↓":P.s<0?"Sugar cheaper → tea ↑":""; }],
    cap:"Illustrative numbers — the *directions* are NCERT's."
  }],
  cmp: {a:"Substitutes", b:"Complements", rows:[["Consumed","Instead of each other","Together"],["Price of other ↑","Demand ↑ (same direction)","Demand ↓ (opposite)"],["Demand curve","Shifts right","Shifts left"],["NCERT examples","Tea and coffee","Tea & sugar; shoes & socks; pen & ink"]]},
  try: {title:"Try this first", q:"The price of coffee rises sharply. What happens to demand for tea?", steps:["Coffee is dearer, so people look for a cheaper alternative.","Tea fills that role → demand for tea **rises**.","Tea's demand moved in the same direction as coffee's price → **substitutes**.","Had they been used together (tea & sugar), it would fall → complements."], a:"Tea demand rises: tea and coffee are substitutes."},
  sort: {title:"Substitutes or complements?", cats:["Substitutes","Complements"], items:[["Tea and coffee",0,"Used instead of each other."],["Shoes and socks",1,"Used together."],["Pen and ink",1,"Used together."],["Tea and sugar",1,"Used together."],["Two brands of pulses",0,"Close alternatives."]]},
  tf: [["An increase in the price of a substitute shifts demand rightward.",true,"Consumers switch."],["Complements: price of one rises → demand for the other rises.",false,"It **falls**."],["Tea and sugar are substitutes.",false,"They are **complements**."]],
  cloze: ["Substitute price ↑ → demand curve shifts [[right]]; complement price ↑ → shifts [[left]]."],
  mn: "**Substitutes move together. Complements move apart.**",
  traps: ["It's about the OTHER good's price moving demand of THIS good.","Own-price changes cause *movement*, not shift."]
},

"market-demand-shifts": {
  hook: "Add every consumer's demand **horizontally** to get **market demand**. And remember: **own price → movement along; anything else → shift**.",
  cuet: "Movement vs shift: one of the most repeated distinctions",
  tiles: [["Σ horizontal","Market demand = sum of quantities at each price"],["25 − 2p","Market demand for p ≤ 10 (NCERT example)"],["Movement","Own price changes"],["Shift","Income, related prices, tastes change"]],
  learn: [
    {i:"➕",h:"Market demand",p:"Total demand of **all consumers** at a price — obtained by **horizontal summation** of individual demand curves."},
    {i:"↔️",h:"Movement along",p:"Caused only by a change in the good's **own price**. Same curve, different point."},
    {i:"⇢",h:"Shift of the curve",p:"Caused by a change in **anything else** — income, price of related goods, tastes. Right: income↑ (normal good), substitute's price↑, favourable taste. Left: the opposite."},
    {i:"🍦",h:"NCERT's example",p:"Ice-cream demand shifts **right in summer**; a health scare about cold drinks shifts it **left** — own price unchanged both times."}
  ],
  graphs: [{
    title:"Horizontal summation: d₁ = 10 − p,  d₂ = 15 − p", x:"Quantity", y:"Price (₹)", xmax:27, ymax:17, gridx:[0,5,10,15,20,25], gridy:[0,5,10,15],
    hint:"Move the price slider and read the market demand at that price.",
    params:[{k:"p",label:"Price",min:0,max:16,step:1,val:6,unit:" ₹"}],
    curves:[{n:"d₁", pts:function(){ return [[0,10],[10,0]]; }, c:0},{n:"d₂", pts:function(){ return [[0,15],[15,0]]; }, c:2},{n:"Market", pts:function(){ return [[0,15],[5,10],[25,0]]; }, c:1, w:4}],
    pts:[{n:"Market demand", at:function(P){ var q=Math.max(0,10-P.p)+Math.max(0,15-P.p); return [q,P.p]; }, c:1}],
    reads:[function(P){ var a=Math.max(0,10-P.p), b=Math.max(0,15-P.p); return "d₁ = "+a+", d₂ = "+b+" → market = "+(a+b); },function(P){ return P.p<=10?"For p ≤ 10 market demand = 25 − 2p":P.p<=15?"For 10 < p ≤ 15 only consumer 2 buys: 15 − p":"Beyond p = 15 market demand = 0"; }],
    cap:"NCERT's worked example: the market curve has a kink at p = 10."
  },{
    title:"Movement along vs shift of the curve", x:"Quantity", y:"Price (₹)", xmax:100, ymax:60, gridx:[0,20,40,60,80], gridy:[0,10,20,30,40,50],
    hint:"Slide **price** → you move along the curve. Slide **shift** (income, tastes) → the whole curve moves.",
    params:[{k:"p",label:"Own price of the good",min:5,max:45,step:5,val:25,unit:" ₹"},{k:"s",label:"Shift (tastes / income)",min:-20,max:20,step:5,val:0}],
    curves:[{n:"D₀", f:function(x){ return 50-x*0.6; }, dom:function(){ return [0,80]; }, c:7, dash:true},{n:"D (now)", f:function(x,P){ return 50-(x-P.s)*0.6; }, dom:function(){ return [0,100]; }, c:0}],
    pts:[{n:"You are here", at:function(P){ return [P.s+(50-P.p)/0.6, P.p]; }, c:1}],
    reads:[function(P){ return P.s===0?"Same curve — pure movement along":P.s>0?"Curve shifted RIGHT (e.g. summer, income↑)":"Curve shifted LEFT (e.g. health scare)"; }]
  }],
  sort: {title:"Movement or shift?", cats:["Movement along","Shift"], items:[["The good's own price falls",0,"Same curve, new point."],["Summer arrives — ice-cream preferred",1,"Taste-driven shift right."],["Income rises (normal good)",1,"Shift right."],["Price of a substitute rises",1,"Shift right."],["A health scare about cold drinks",1,"Shift left."]]},
  tf: [["Market demand is the horizontal sum of individual demands.",true,"Add quantities at each price."],["A change in the good's own price shifts the demand curve.",false,"It causes a **movement along** it."],["For d₁ = 10−p and d₂ = 15−p, market demand is 25 − 2p for p ≤ 10.",true,"NCERT's worked example."]],
  cloze: ["Market demand = [[horizontal]] summation of individual curves.","Its OWN price changes → [[movement]] along; anything else → [[shift]]."],
  mn: "**OWN price = move along. Anything else = the curve SHIFTS.**",
  traps: ["Add *quantities* at the same price — not prices at the same quantity.","Beyond a consumer's maximum price, that consumer drops out of the sum (kinks!)."]
},

"price-elasticity-demand": {
  hook: "How **much** does demand respond? **eD = %ΔQ ÷ %ΔP**. Elastic > 1, inelastic < 1, unit = 1. The most numerically tested formula in the chapter.",
  cuet: "Calculate eD from a price–quantity pair: almost every year",
  tiles: [["eD < 1","Inelastic (necessities)"],["eD > 1","Elastic (luxuries)"],["eD = 1","Unitary"],["0 · ∞","Vertical · horizontal demand curve"]],
  learn: [
    {i:"📐",h:"Definition",p:"Price elasticity of demand = **% change in demand ÷ % change in price**. It is negative; by convention we quote the **absolute value**."},
    {i:"🧭",h:"Classification",l:["eD < 1 → **inelastic** (essentials)","eD > 1 → **elastic** (luxuries)","eD = 1 → unitary","eD = 0 → perfectly inelastic (vertical curve)","eD = ∞ → perfectly elastic (horizontal curve)"]},
    {i:"📏",h:"Along a straight-line demand curve",p:"For q = a − bp: eD = **0** at p = 0 · **∞** at q = 0 · exactly **1 at the midpoint** (p = a/2b). Above the midpoint eD > 1; below, eD < 1."}
  ],
  formula: {title:"Elasticity", eq:"eD = (%ΔQ) ÷ (%ΔP) = (ΔQ/Q) ÷ (ΔP/P)", note:"Quote the absolute value."},
  calcs: [{title:"Elasticity calculator", hint:"Defaults are NCERT's Example 2.2: 15 bananas at ₹5; at ₹7 she buys 12.", inputs:[{k:"p1",label:"Old price (₹)",min:1,max:50,step:1,val:5},{k:"q1",label:"Old quantity",min:1,max:100,step:1,val:15},{k:"p2",label:"New price (₹)",min:1,max:50,step:1,val:7},{k:"q2",label:"New quantity",min:0,max:100,step:1,val:12}], outs:[{label:"% change in price", f:function(P){ return (P.p2-P.p1)/P.p1*100; }, unit:" %"},{label:"% change in quantity", f:function(P){ return (P.q2-P.q1)/P.q1*100; }, unit:" %"},{label:"|eD|", f:function(P){ return Math.abs(((P.q2-P.q1)/P.q1)/((P.p2-P.p1)/P.p1)); }},{label:"Verdict", f:function(P){ var e=Math.abs(((P.q2-P.q1)/P.q1)/((P.p2-P.p1)/P.p1)); return isFinite(e)?(e>1.0001?"Elastic":e<0.9999?"Inelastic":"Unitary"):"—"; }}]}],
  graphs: [{
    title:"Elasticity along a straight demand curve", x:"Quantity", y:"Price (₹)", xmax:110, ymax:55, gridx:[0,20,40,60,80,100], gridy:[0,10,20,30,40,50],
    hint:"Slide the price: above the midpoint the curve is **elastic**, below it **inelastic**.",
    params:[{k:"p",label:"Price",min:2,max:48,step:2,val:30,unit:" ₹"}],
    curves:[{n:"D: q = 100 − 2p", f:function(x){ return (100-x)/2; }, dom:function(){ return [0,100]; }, c:0, w:3.5}],
    lines:[{h:function(){ return 25; }, n:"midpoint (eD = 1)", c:2}],
    pts:[{n:"Point", at:function(P){ return [100-2*P.p, P.p]; }, c:1}],
    reads:[function(P){ var q=100-2*P.p; var e=2*P.p/q; return "eD = bp/q = "+inxNum(e); },function(P){ var q=100-2*P.p; var e=2*P.p/q; return e>1.0001?"Elastic (above midpoint)":e<0.9999?"!Inelastic (below midpoint)":"Unitary — the midpoint"; }]
  }],
  try: {title:"Try this first", q:"She buys 15 bananas at ₹5; at ₹7 she buys 12. Find eD.", steps:["%ΔQ = (12−15)/15 × 100 = −20%.","%ΔP = (7−5)/5 × 100 = +40%.","eD = −20 ÷ 40 = −0.5 → quote **0.5**.","0.5 < 1 → inelastic."], a:"|eD| = 0.5 — inelastic (NCERT Example 2.2)."},
  defs: [["Price elasticity of demand","% change in demand ÷ % change in price."],["Inelastic","|eD| < 1: demand barely responds."],["Elastic","|eD| > 1: demand responds strongly."],["Perfectly inelastic","eD = 0; vertical demand curve."],["Perfectly elastic","eD = ∞; horizontal demand curve."]],
  sort: {title:"Elastic or inelastic?", cats:["Elastic (> 1)","Inelastic (< 1)","Unitary (= 1)"], items:[["Price ↑ 10%, quantity ↓ 12%",0,"12/10 = 1.2."],["Price ↑ 20%, quantity ↓ 10%",1,"10/20 = 0.5."],["Price ↑ 10%, quantity ↓ 10%",2,"10/10 = 1."],["Necessities like food",1,"Typically inelastic."],["Luxuries",0,"Typically elastic."]]},
  tf: [["A vertical demand curve is perfectly inelastic (eD = 0).",true,"Quantity doesn't change with price."],["At the midpoint of a straight-line demand curve eD = 1.",true,"p = a/2b."],["Above the midpoint, eD is less than 1.",false,"Above → eD > 1."],["eD is quoted with its negative sign by convention.",false,"We quote the **absolute value**."]],
  cloze: ["eD = [[%ΔQ]] ÷ [[%ΔP]].","Midpoint of linear demand: eD = [[1]]."],
  mn: "**Vertical = 0 (inelastic). Horizontal = ∞. Midpoint = 1.** High price end = elastic.",
  traps: ["Use *percentage* changes, not absolute changes.","Ignore the sign when classifying."]
},

"elasticity-expenditure-factors": {
  hook: "Elasticity decides whether a price **hike** makes sellers richer or poorer: **Elastic → expenditure moves opposite to price. Inelastic → with price.**",
  cuet: "Elasticity–expenditure rule: guaranteed reasoning MCQ",
  tiles: [["Elastic","Price ↑ → expenditure ↓"],["Inelastic","Price ↑ → expenditure ↑"],["Unitary","Expenditure unchanged"],["pq = k","Rectangular hyperbola (eD = 1 everywhere)"]],
  learn: [
    {i:"💰",h:"Expenditure = P × Q",p:"If %ΔQ is bigger than %ΔP, the quantity effect dominates; if smaller, the price effect dominates."},
    {i:"🔑",h:"The rule",l:["**Elastic (eD > 1):** price ↑ → expenditure ↓; price ↓ → expenditure ↑","**Inelastic (eD < 1):** price ↑ → expenditure ↑; price ↓ → expenditure ↓","**Unit elastic:** expenditure unchanged either way"]},
    {i:"🏷️",h:"What decides elasticity",p:"**Nature of the good** (necessities inelastic, luxuries elastic) and **availability of close substitutes** (more substitutes → more elastic)."},
    {i:"📐",h:"Unit-elastic curve",p:"pq = constant is a **rectangular hyperbola**; expenditure is the same at every point."}
  ],
  calcs: [{title:"Will expenditure rise or fall?", hint:"Defaults are the example below: price ↑ 10%, quantity ↓ 12%.", inputs:[{k:"dp",label:"% change in price",min:-30,max:30,step:1,val:10,unit:" %"},{k:"dq",label:"% change in quantity",min:-40,max:40,step:1,val:-12,unit:" %"}], outs:[{label:"|eD|", f:function(P){ return P.dp===0?NaN:Math.abs(P.dq/P.dp); }},{label:"Good is", f:function(P){ if(P.dp===0) return "—"; var e=Math.abs(P.dq/P.dp); return e>1.0001?"Elastic":e<0.9999?"Inelastic":"Unitary"; }},{label:"Change in expenditure", f:function(P){ var n=(1+P.dp/100)*(1+P.dq/100); return Math.round((n-1)*1000)/10; }, unit:" %"}], note:"Expenditure new/old = (1 + %ΔP)(1 + %ΔQ). Sign says whether it rises or falls."}],
  graphs: [{
    title:"Unit-elastic demand: pq = k", x:"Quantity", y:"Price (₹)", xmax:42, ymax:42, gridx:[0,10,20,30,40], gridy:[0,10,20,30,40],
    hint:"Slide along the hyperbola: price × quantity (expenditure) never changes.",
    params:[{k:"q",label:"Quantity",min:5,max:40,step:5,val:10}],
    curves:[{n:"pq = 100", f:function(x){ return 100/x; }, dom:function(){ return [2.5,40]; }, c:0, w:3.5}],
    pts:[{n:"Point", at:function(P){ return [P.q,100/P.q]; }, c:1}],
    reads:[function(P){ return "p × q = "+inxNum(100/P.q)+" × "+P.q+" = 100 (constant)"; }]
  }],
  table: {title:"Elasticity ↔ expenditure rule (NCERT Table 2.5)", head:["Elasticity","Price rises →","Price falls →"], rows:[["Elastic (eD > 1)","Expenditure falls","Expenditure rises"],["Inelastic (eD < 1)","Expenditure rises","Expenditure falls"],["Unitary (eD = 1)","Unchanged","Unchanged"]], hl:[0]},
  try: {title:"Try this first", q:"Price ↑ 10% and demand ↓ 12%. Does expenditure rise or fall? Elastic or inelastic?", steps:["eD = 12/10 = 1.2 > 1 → **elastic**.","Expenditure = P × Q: price +10%, quantity −12%.","The bigger fall in quantity dominates → expenditure **falls**."], a:"Elastic; expenditure falls."},
  defs: [["Total expenditure","Price × quantity bought."],["Close substitutes","If available, demand is more elastic."],["Rectangular hyperbola","pq = constant; unit elasticity at all points."]],
  sort: {title:"Direction of expenditure", cats:["Rises","Falls","Unchanged"], items:[["Elastic good, price ↑",1,"Quantity falls proportionally more."],["Inelastic good, price ↑",0,"Quantity falls proportionally less."],["Unit-elastic good, price ↓",2,"Expenditure same."],["Elastic good, price ↓",0,"Quantity rises more than price falls."]]},
  tf: [["For an inelastic good, a price rise raises expenditure.",true,"Same direction."],["Goods with many close substitutes tend to be inelastic.",false,"More substitutes → **more elastic**."],["pq = constant has the same expenditure at every point.",true,"Rectangular hyperbola."]],
  cloze: ["Elastic: expenditure moves in the [[opposite]] direction to price.","The two determinants are nature of the good and availability of close [[substitutes]]."],
  mn: "**Elastic = expenditure opposes price. Inelastic = expenditure follows price. Unitary = no change.**",
  traps: ["Expenditure ≠ quantity — it's P × Q.","Necessities → inelastic; but check substitutes in the scenario."]
}
});

Object.assign(INX_DATA, {
"production-function-run": {
  hook: "A firm asks: what is the **maximum output** I can get from these inputs? The answer is the **production function** q = f(L, K). **Short run** = at least one input fixed; **long run** = all inputs variable.",
  cuet: "Isoquant concept mirrors indifference curves",
  tiles: [["q = f(L,K)","Maximum output from given inputs"],["Isoquant","Equal-output curve"],["Short run","≥ 1 fixed factor"],["Long run","No fixed factor"]],
  learn: [
    {i:"🏭",h:"Production function",p:"A relationship between **inputs used and output produced**; for each input combination it gives the **maximum** output. Defined for a **given technology** — better technology means a new production function."},
    {i:"〰️",h:"Isoquant",p:"A curve joining all input combinations that give the **same maximum output** ('equal quantity'). Like an indifference curve, it is **negatively sloped** — more of one input lets you use less of the other."},
    {i:"⏱️",h:"Short run vs long run",p:"Defined by **whether inputs can be varied — NOT by calendar time**. Short run: at least one **fixed factor**, only the variable factor can change. Long run: **all** factors can change."}
  ],
  formula: {title:"Two-factor production function", eq:"q = f(L, K)", note:"L = labour, K = capital, q = maximum output."},
  graphs: [{
    title:"The q = 10 isoquant — pick a combination", x:"Labour (L)", y:"Capital (K)", xmax:5, ymax:5, gridx:[0,1,2,3,4], gridy:[0,1,2,3,4],
    hint:"From NCERT's Table 3.1: three combinations give exactly 10 units of output.",
    params:[{k:"c",label:"Combination (1,2,3)",min:1,max:3,step:1,val:2}],
    curves:[{n:"q = 10", pts:function(){ return [[1,4],[2,2],[4,1]]; }, c:0, smooth:true, w:3.5}],
    pts:[{n:"You are here", at:function(P){ return [[1,2,4][P.c-1],[4,2,1][P.c-1]]; }, c:1}],
    reads:[function(P){ var L=[1,2,4][P.c-1], K=[4,2,1][P.c-1]; return L+" labour + "+K+" capital → 10 units"; }]
  }],
  tables: [{title:"NCERT Table 3.1 (excerpt) — output for each (L, K)", head:["L \\ K","K = 1","K = 2","K = 4"], rows:[["L = 1","1","3","10"],["L = 2","3","10","24"],["L = 4","10","24","50"]], num:[1,2,3], hl:[0,1,2], note:"The diagonal (4L,1K), (2L,2K), (1L,4K) all give 10 — three points on one isoquant."}],
  cmp: {a:"Short run", b:"Long run", rows:[["Fixed factor","At least one","None — all variable"],["Who can change","Only the variable factor","All factors together"],["Defined by","Whether inputs can vary","Same criterion — NOT days/months"]]},
  try: {title:"Try this first", q:"4L+1K, 2L+2K and 1L+4K all produce exactly 10 units. What do you call the curve joining them?", steps:["All three give the same maximum output.","A curve joining equal-output input combinations is an **isoquant**.","Structurally like an indifference curve, but ranks **inputs by output**.","Hence negatively sloped."], a:"An **isoquant**."},
  defs: [["Production function","Relationship between inputs and the maximum output they can produce."],["Isoquant","Curve joining input combinations that yield equal output."],["Fixed factor","A factor that cannot be varied in the short run."],["Variable factor","A factor the firm can vary in the short run."]],
  tf: [["Short run and long run are defined by calendar time.",false,"By whether **all inputs can be varied**."],["An isoquant is negatively sloped.",true,"More of one input → less of the other."],["The production function gives the minimum output for given inputs.",false,"It gives the **maximum** output."]],
  cloze: ["Isoquant = curve of [[equal]] output.","In the [[long]] run, no factor is fixed."],
  mn: "**Isoquant = 'equal quantity' of output. Indifference curve = 'equal quantity' of utility.**",
  traps: ["'Short run' is NOT a fixed number of months.","Better technology creates a *new* production function — not a move along the old one."]
},

"tp-ap-mp": {
  hook: "Vary **one** input, hold the rest fixed — and three numbers tell the story: **TP**, **AP = TP/L**, **MP = ΔTP**. MP **above** AP pulls AP **up**.",
  cuet: "Fill-in-the-table TP/MP/AP: guaranteed calculation",
  tiles: [["AP","TP ÷ L"],["MP","TPₗ − TPₗ₋₁"],["Σ MP = TP","Sum of marginal products equals TP"],["MP > AP","⇒ AP rising"]],
  learn: [
    {i:"📦",h:"TP, AP, MP",p:"**TP**: output from varying one input, others constant. **AP**: output per unit of variable input. **MP**: change in output per unit change in the input."},
    {i:"🏏",h:"Batting-average idea",p:"AP is the average of all MPs so far. A new innings **above** the current average pulls it **up**; **below** pulls it **down**."},
    {i:"⛔",h:"MP at zero",p:"MP is **undefined at zero input** — there's no preceding unit to subtract from."}
  ],
  formula: [{title:"Average product", eq:"APₗ = TPₗ / L"},{title:"Marginal product", eq:"MPₗ = ΔTPₗ / ΔL = TP(L) − TP(L−1)"}],
  graphs: [{
    title:"MP and AP — slide the labour units", x:"Labour", y:"Product", xmax:6.6, ymax:18, gridx:[0,1,2,3,4,5,6], gridy:[0,4,8,12,16],
    hint:"NCERT's Table 3.2 (capital fixed at 4). Watch MP rise, then fall, and AP follow behind it.",
    params:[{k:"L",label:"Units of labour",min:1,max:6,step:1,val:3}],
    curves:[{n:"MP", pts:function(){ return [[1,10],[2,14],[3,16],[4,10],[5,6],[6,1]]; }, c:3, smooth:true},{n:"AP", pts:function(){ return [[1,10],[2,12],[3,13.33],[4,12.5],[5,11.2],[6,9.5]]; }, c:0, smooth:true}],
    pts:[{n:"MP", at:function(P){ return [P.L,[0,10,14,16,10,6,1][P.L]]; }, c:3, guide:false},{n:"AP", at:function(P){ return [P.L,[0,10,12,13.33,12.5,11.2,9.5][P.L]]; }, c:0, guide:false}],
    reads:[function(P){ var tp=[0,10,24,40,50,56,57]; return "L = "+P.L+": TP = "+tp[P.L]; },function(P){ var mp=[0,10,14,16,10,6,1], ap=[0,10,12,13.33,12.5,11.2,9.5]; return mp[P.L]>ap[P.L]?"MP > AP → AP is rising":mp[P.L]<ap[P.L]?"!MP < AP → AP is falling":"MP = AP"; }]
  }],
  tables: [{title:"NCERT Table 3.2 — capital fixed at 4 units", head:["Labour","TP","MPₗ","APₗ"], rows:[["1","10","10","10"],["2","24","14","12"],["3","40","16","13.33"],["4","50","10","12.5"],["5","56","6","11.2"],["6","57","1","9.5"]], num:[0,1,2,3], hl:[2], note:"MP peaks at L = 3; AP peaks near the same place and then falls."}],
  calcs: [{title:"MP and AP calculator", hint:"Defaults: NCERT's L = 2 row (TP 10 → 24).", inputs:[{k:"t1",label:"TP with (L−1) units",min:0,max:60,step:1,val:10},{k:"t2",label:"TP with L units",min:0,max:60,step:1,val:24},{k:"L",label:"L (units of labour)",min:1,max:10,step:1,val:2}], outs:[{label:"MP", f:function(P){ return P.t2-P.t1; }},{label:"AP", f:function(P){ return P.t2/P.L; }},{label:"AP is…", f:function(P){ var m=P.t2-P.t1, a=P.t2/P.L; return m>a?"rising":m<a?"falling":"at maximum"; }}]}],
  try: {title:"Try this first", q:"With capital fixed: 1 labour → 10 units; 2 labour → 24 units. Find MP of the 2nd labour and AP at 2 labour.", steps:["MP = 24 − 10 = **14**.","AP = 24 ÷ 2 = **12**.","MP (14) > AP (12) → AP is still rising."], a:"MP = 14, AP = 12."},
  defs: [["Total Product (TP)","Output from the variable input, all others constant."],["Average Product (AP)","Output per unit of variable input."],["Marginal Product (MP)","Change in output per unit change in the input."]],
  tf: [["If MP > AP, AP is rising.",true,"New innings above the average."],["MP is defined at zero input.",false,"It is **undefined** there."],["Sum of all MPs up to L units equals TP.",true,"TP is the running total of MPs."]],
  cloze: ["AP = [[TP]] ÷ L.","MP = TP(L) − TP([[L−1]])."],
  mn: "**AP is the average of all MPs so far** — like a batting average.",
  traps: ["MP is a *change* in TP, AP is a *ratio*.","AP can keep rising even when MP has started to fall (as long as MP > AP)."]
},

"diminishing-mp-stages": {
  hook: "Add more workers to fixed land: MP **rises** first (better factor proportions), then **falls** (crowding). That rise-and-fall is the **Law of Variable Proportions**.",
  cuet: "Why is MP falling? — 'the fixed factor is getting crowded'",
  tiles: [["Rises first","Factor proportions improve"],["Then falls","Fixed factor gets crowded"],["Inverse-U","Shape of the MP curve"],["Variable proportions","= Law of diminishing MP"]],
  learn: [
    {i:"🌾",h:"The law",p:"\"The marginal product of a factor input **initially rises** with its employment level. But after reaching a certain level, it **starts falling**.\""},
    {i:"⚖️",h:"Factor proportions",p:"The **ratio** in which two inputs are combined. With a fixed factor and a rising variable factor, proportions first become **more suitable** (MP rises) and then **too crowded** (MP falls)."},
    {i:"🧑‍🌾",h:"Farmer example",p:"With few workers on 4 hectares, each has too much land. By the 4th worker, land is crowded — extra output per worker falls."}
  ],
  graphs: [{
    title:"MP curve — the two stages", x:"Labour on fixed land", y:"Marginal product", xmax:6.6, ymax:19, gridx:[0,1,2,3,4,5,6], gridy:[0,4,8,12,16],
    hint:"MP from NCERT's table: 10, 14, 16, 10, 6, 1.",
    params:[{k:"L",label:"Workers",min:1,max:6,step:1,val:4}],
    curves:[{n:"MP", pts:function(){ return [[1,10],[2,14],[3,16],[4,10],[5,6],[6,1]]; }, c:3, smooth:true, w:3.5}],
    lines:[{v:function(){ return 3; }, n:"peak", c:2}],
    pts:[{n:"You are here", at:function(P){ return [P.L,[0,10,14,16,10,6,1][P.L]]; }, c:1}],
    reads:[function(P){ return P.L<=3?"Stage: MP is RISING (factor proportions improving)":"!Stage: MP is FALLING (fixed factor crowded)"; },function(P){ var tp=[0,10,24,40,50,56,57]; return "TP at "+P.L+" workers = "+tp[P.L]; }]
  }],
  steps: {title:"Why MP rises, then falls", items:[["Few workers","Each has 'too much land' — an extra worker makes the **factor proportion more suitable**, so MP rises."],["Peak","Best mix of labour and land — MP is at its maximum."],["More workers","Land becomes **crowded**; each worker has insufficient land."],["MP falls","Extra output added by each new worker gets smaller — **diminishing MP**."]]},
  try: {title:"Try this first", q:"On fixed 4 hectares, the 4th worker adds less than the 3rd. Why, in NCERT's reasoning?", steps:["Early on, workers have 'too much land' → MP rises.","By the 4th, land is **crowded**.","Each worker has insufficient land → extra output falls.","This is the **Law of Variable Proportions**."], a:"Fixed factor is crowded relative to the variable factor."},
  defs: [["Factor proportions","Ratio in which the two inputs are combined."],["Law of Variable Proportions","MP of a factor first rises, then falls, as employment rises."],["Law of Diminishing MP","Another name for the same law (focus on the falling stage)."]],
  tf: [["MP of a factor first rises and then falls.",true,"The inverse-U."],["MP curve is a straight line.",false,"Never — it is inverse-U shaped."],["Diminishing MP arises because the fixed factor gets crowded.",true,"NCERT's reasoning."]],
  cloze: ["MP initially [[rises]] with employment, then starts [[falling]].","This is driven by changing [[factor proportions]]."],
  mn: "**Rises first (proportions improve), then falls (input crowded).** Always inverse-U.",
  traps: ["The law needs a *fixed* factor — that's why it is a short-run law.","Falling MP does not mean falling TP — TP keeps rising while MP > 0."]
},

"shapes-tp-ap-mp-curves": {
  hook: "**MP cuts AP from above, at AP's maximum.** Never from below. Same rule reappears for MC and AC in costs.",
  cuet: "Diagram reasoning MCQ: guaranteed",
  tiles: [["MP > AP","AP rising"],["MP < AP","AP falling"],["MP = AP","AP at maximum"],["Inverse-U","Both MP and AP"]],
  learn: [
    {i:"〽️",h:"The three curves",l:["**TP**: rises throughout the relevant range","**MP**: inverse-U (Law of Variable Proportions)","**AP**: inverse-U, peaks **after** MP, falls more gently"]},
    {i:"✂️",h:"The one rule",p:"MP > AP ⇒ AP rising · MP < AP ⇒ AP falling · MP = AP ⇒ AP is at its **maximum**. So MP always cuts AP **from above** at AP's peak."}
  ],
  graphs: [{
    title:"MP and AP — where do they cross?", x:"Labour", y:"Product", xmax:6.6, ymax:19, gridx:[0,1,2,3,4,5,6], gridy:[0,4,8,12,16],
    hint:"Move along labour; notice MP leaves AP's peak behind and cuts it from above.",
    params:[{k:"L",label:"Labour",min:1,max:6,step:1,val:3}],
    curves:[{n:"MP", pts:function(){ return [[1,10],[2,14],[3,16],[4,10],[5,6],[6,1]]; }, c:3, smooth:true},{n:"AP", pts:function(){ return [[1,10],[2,12],[3,13.33],[4,12.5],[5,11.2],[6,9.5]]; }, c:0, smooth:true}],
    pts:[{n:"MP", at:function(P){ return [P.L,[0,10,14,16,10,6,1][P.L]]; }, c:3, guide:false},{n:"AP", at:function(P){ return [P.L,[0,10,12,13.33,12.5,11.2,9.5][P.L]]; }, c:0, guide:false}],
    reads:[function(P){ var mp=[0,10,14,16,10,6,1][P.L], ap=[0,10,12,13.33,12.5,11.2,9.5][P.L]; return mp>ap?"MP ("+mp+") > AP ("+ap+") → AP rising":mp<ap?"!MP ("+mp+") < AP ("+ap+") → AP falling":"MP = AP → AP at maximum"; }]
  }],
  cmp: {a:"MP–AP (product)", b:"MC–AC (cost, next topics)", rows:[["Curve shape","Inverse-U","U-shaped"],["Crossing","MP cuts AP from **above**","MC cuts AC from **below**"],["Crossing point","AP's maximum","AC's minimum"]]},
  try: {title:"Try this first", q:"At some labour level MP > AP. Is AP rising, falling or at its maximum?", steps:["AP is the running average of MPs.","A new MP above the average pulls it up.","So AP is **rising**.","AP is at its maximum when MP = AP."], a:"AP is rising."},
  defs: [["MP cuts AP from above","At AP's peak, MP falls through AP."],["AP maximum","Occurs where MP = AP."]],
  sort: {title:"What's happening to AP?", cats:["AP rising","AP falling","AP at maximum"], items:[["MP > AP",0,"Pulls the average up."],["MP < AP",1,"Pulls the average down."],["MP = AP",2,"Flat — at the peak."]]},
  tf: [["MP cuts AP from above at AP's maximum.",true,"NCERT's rule."],["AP peaks before MP peaks.",false,"AP peaks **after** MP."],["TP keeps rising while MP is positive.",true,"TP is the running sum of MP."]],
  cloze: ["MP > AP ⇒ AP is [[rising]].","MP cuts AP from [[above]]."],
  mn: "**Above the average pulls it up; below pulls it down; equal = flat (peak).**",
  traps: ["Cost side flips: MC cuts AC from *below* — don't carry the product-side direction over.","MP peaks first, AP peaks later."]
},

"returns-to-scale": {
  hook: "Law of Variable Proportions: add ONE input. **Returns to scale**: scale ALL inputs. Output more-than-doubles → **IRS**; exactly doubles → **CRS**; less → **DRS**.",
  cuet: "Doubling-inputs test and Cobb-Douglas shortcut: every year",
  tiles: [["CRS","Output rises in same proportion"],["IRS","Output rises more"],["DRS","Output rises less"],["α + β","Cobb-Douglas shortcut vs 1"]],
  learn: [
    {i:"📏",h:"The idea",p:"A **long-run** question: scale up every input by the same factor t and see how output responds."},
    {i:"🧮",h:"Cobb-Douglas shortcut",p:"For q = x₁^α · x₂^β, scaling both inputs t times multiplies output by **t^(α+β)**. So: α+β = 1 → CRS · > 1 → IRS · < 1 → DRS."},
    {i:"🏢",h:"Real-world pattern",p:"A typical firm: **IRS** initially, then **CRS**, then **DRS** — which is why the long-run average cost curve is U-shaped."}
  ],
  formula: [{title:"Test (scale inputs by t > 1)", eq:"f(tx₁,tx₂) = t·f → CRS  ·  > t·f → IRS  ·  < t·f → DRS"},{title:"Cobb-Douglas", eq:"q = x₁^α · x₂^β   →   α + β = 1 (CRS), > 1 (IRS), < 1 (DRS)"}],
  calcs: [{title:"Classify the returns to scale", hint:"Defaults: inputs doubled, output 100 → 250 (the example below).", inputs:[{k:"t",label:"Inputs scaled by t =",min:2,max:5,step:1,val:2},{k:"q1",label:"Old output",min:10,max:200,step:10,val:100},{k:"q2",label:"New output",min:10,max:1000,step:10,val:250}], outs:[{label:"Output multiplied by", f:function(P){ return P.q2/P.q1; }, unit:"×"},{label:"Returns to scale", f:function(P){ var m=P.q2/P.q1; return m>P.t+1e-9?"IRS":m<P.t-1e-9?"DRS":"CRS"; }}]},{title:"Cobb-Douglas exponents", inputs:[{k:"a",label:"α",min:0.1,max:1.2,step:0.1,val:0.5},{k:"b",label:"β",min:0.1,max:1.2,step:0.1,val:0.5}], outs:[{label:"α + β", f:function(P){ return Math.round((P.a+P.b)*10)/10; }},{label:"Returns to scale", f:function(P){ var s=Math.round((P.a+P.b)*10)/10; return s>1?"IRS":s<1?"DRS":"CRS"; }}]}],
  try: {title:"Try this first", q:"Labour and capital both double and output rises from 100 to 250. CRS, IRS or DRS?", steps:["Inputs ×2.","Exactly doubling would give 200 (CRS).","Output rose to **250 > 200**.","Output rises by a larger proportion → IRS."], a:"**IRS**."},
  cmp: {a:"Variable proportions", b:"Returns to scale", rows:[["Inputs changed","ONE input varies, others fixed","ALL inputs scale together"],["Time frame","Short run","Long run"]]},
  defs: [["CRS","Output rises in the same proportion as inputs."],["IRS","Output rises by a larger proportion than inputs."],["DRS","Output rises by a smaller proportion than inputs."]],
  sort: {title:"Classify the returns", cats:["IRS","CRS","DRS"], items:[["Inputs ×3, output ×2",2,"Output rose less than inputs."],["Inputs ×2, output ×2",1,"Same proportion."],["Inputs ×2, output ×3",0,"More than proportional."],["Cobb-Douglas with α+β = 1.4",0,"> 1."],["Cobb-Douglas with α+β = 0.7",2,"< 1."]]},
  tf: [["If α + β = 1 in a Cobb-Douglas function, there are constant returns to scale.",true,"Output scales as t¹."],["Returns to scale is a short-run concept.",false,"All inputs vary → **long run**."],["A typical firm shows IRS, then CRS, then DRS.",true,"Leads to a U-shaped LRAC."]],
  cloze: ["Output scales by t^[[(α+β)]]."],
  mn: "**Double the inputs — more-than-double (IRS), exactly (CRS), less (DRS).** C-D: add the exponents, compare to 1.",
  traps: ["Compare output growth to the *input scale factor t*, not to 1.","Don't mix this with diminishing MP (one input varying)."]
},

"short-run-costs": {
  hook: "Every cost splits into **fixed** (never changes) and **variable** (rises with output). **TC = TFC + TVC**; **SAC = AVC + AFC**; **SMC = ΔTC/Δq**.",
  cuet: "Fill-in-the-cost-table: mirrors NCERT Table 3.3 every year",
  tiles: [["TC","TFC + TVC"],["SAC","TC ÷ q = AVC + AFC"],["SMC","ΔTC ÷ Δq"],["AFC","Rectangular hyperbola"]],
  learn: [
    {i:"🧱",h:"Fixed cost (TFC)",p:"Cost of employing **fixed inputs** — doesn't change with output."},
    {i:"📈",h:"Variable cost (TVC)",p:"Cost of employing **variable inputs** — rises as output rises."},
    {i:"➗",h:"Per-unit costs",p:"**SAC = TC/q**, **AVC = TVC/q**, **AFC = TFC/q**, and SAC = AVC + AFC. **SMC** is undefined at zero output (like MP at zero input)."},
    {i:"〰️",h:"AFC curve",p:"AFC × q = TFC (constant) → a **rectangular hyperbola**. AFC → ∞ as q → 0, → 0 as q → ∞."}
  ],
  formula: [{title:"Total & per-unit costs", eq:"TC = TVC + TFC   ·   SAC = TC/q   ·   AVC = TVC/q   ·   AFC = TFC/q   ·   SAC = AVC + AFC"},{title:"Marginal cost", eq:"SMC = ΔTC / Δq"}],
  calcs: [{title:"Cost calculator", hint:"Defaults: NCERT example (TFC 20, TVC 29 at q = 4).", inputs:[{k:"tfc",label:"TFC (₹)",min:0,max:100,step:1,val:20},{k:"tvc",label:"TVC (₹)",min:0,max:200,step:1,val:29},{k:"q",label:"Output q",min:1,max:20,step:1,val:4}], outs:[{label:"TC", f:function(P){ return P.tfc+P.tvc; }},{label:"AFC", f:function(P){ return P.tfc/P.q; }},{label:"AVC", f:function(P){ return P.tvc/P.q; }},{label:"SAC", f:function(P){ return (P.tfc+P.tvc)/P.q; }}]}],
  graphs: [{
    title:"AFC — the rectangular hyperbola (TFC = 20)", x:"Output", y:"AFC (₹)", xmax:10.5, ymax:22, gridx:[0,2,4,6,8,10], gridy:[0,5,10,15,20],
    hint:"AFC × output is always 20. Slide output and watch AFC fall toward zero.",
    params:[{k:"q",label:"Output",min:1,max:10,step:1,val:4}],
    curves:[{n:"AFC", f:function(x){ return 20/x; }, dom:function(){ return [0.95,10]; }, c:0, w:3.5}],
    pts:[{n:"Point", at:function(P){ return [P.q,20/P.q]; }, c:1}],
    reads:[function(P){ return "AFC × q = "+inxNum(20/P.q)+" × "+P.q+" = 20"; }]
  }],
  tables: [{title:"NCERT Table 3.3 (excerpt, TFC = ₹20)", head:["q","TVC","TC","AFC","AVC","SAC","SMC"], rows:[["1","10","30","20","10","30","10"],["2","18","38","10","9","19","8"],["5","33","53","4","6.6","10.6","4"]], num:[0,1,2,3,4,5,6]}],
  try: {title:"Try this first", q:"TFC = ₹20 always; at q = 4, TVC = ₹29. Find TC, AFC, SAC.", steps:["TC = 20 + 29 = **₹49**.","AFC = 20 ÷ 4 = **₹5**.","SAC = 49 ÷ 4 = **₹12.25**.","Check: AVC 7.25 + AFC 5 = 12.25 ✓."], a:"TC = 49, AFC = 5, SAC = 12.25."},
  defs: [["TFC","Cost of fixed inputs; unchanged with output."],["TVC","Cost of variable inputs; rises with output."],["SAC","Short-run average cost = TC/q."],["SMC","Change in TC per unit change in output."],["AFC","TFC/q — falls continuously."]],
  tf: [["SAC = AVC + AFC.",true,"Per-unit version of TC = TVC + TFC."],["TFC rises with output.",false,"It is constant."],["AFC is a rectangular hyperbola.",true,"AFC × q = TFC."]],
  cloze: ["TC = TVC + [[TFC]].","SMC = [[ΔTC]] ÷ Δq."],
  mn: "**Fixed never moves; variable always rises; SMC undefined at zero output.**",
  traps: ["Marginal cost uses *total* cost change, so fixed cost drops out of SMC.","AFC always falls — it never has a U shape."]
},

"ac-mc-relationship": {
  hook: "**SMC cuts AVC and SAC from below, at their minimum.** SAC's minimum lies **to the right** of AVC's. Same average–marginal rule as MP–AP, flipped.",
  cuet: "'SMC cuts AVC/SAC from below at minimum': almost every year",
  tiles: [["U-shaped","SMC, AVC and SAC"],["Cuts from below","SMC through AVC/SAC at minimum"],["SAC min →","To the right of AVC min"],["MC < AC","⇒ AC falling"]],
  learn: [
    {i:"✂️",h:"Average–marginal rule",l:["Marginal < Average → average **falling**","Marginal > Average → average **rising**","Marginal = Average → average at its **minimum** (cost) / maximum (product)"]},
    {i:"➡️",h:"Why SAC's minimum is to the right of AVC's",p:"SAC = AVC + AFC. Even after AVC starts rising, SAC keeps falling while AFC's fall outweighs AVC's rise — so SAC bottoms out later."}
  ],
  graphs: [{
    title:"Cost curves — slide the output", x:"Output", y:"Cost (₹)", xmax:8.2, ymax:40, gridx:[0,1,2,3,4,5,6,7,8], gridy:[0,10,20,30,40],
    hint:"*Illustration:* TVC = q³ − 6q² + 14q and TFC = 20. The rules shown (SMC cuts from below, at the minimum) are NCERT's.",
    params:[{k:"q",label:"Output",min:1,max:8,step:0.5,val:2}],
    curves:[{n:"SMC", f:function(x){ return 3*x*x-12*x+14; }, dom:function(){ return [0.5,8]; }, c:3},{n:"AVC", f:function(x){ return x*x-6*x+14; }, dom:function(){ return [0.5,8]; }, c:1},{n:"SAC", f:function(x){ return x*x-6*x+14+20/x; }, dom:function(){ return [0.9,8]; }, c:0}],
    pts:[{n:"SMC", at:function(P){ return [P.q,3*P.q*P.q-12*P.q+14]; }, c:3, guide:false},{n:"SAC", at:function(P){ return [P.q,P.q*P.q-6*P.q+14+20/P.q]; }, c:0, guide:false}],
    reads:[function(P){ var q=P.q, mc=3*q*q-12*q+14, ac=q*q-6*q+14+20/q; return "SMC = "+inxNum(mc)+" · SAC = "+inxNum(ac); },function(P){ var q=P.q, mc=3*q*q-12*q+14, ac=q*q-6*q+14+20/q; return mc<ac-0.05?"SMC < SAC → SAC is falling":mc>ac+0.05?"!SMC > SAC → SAC is rising":"SMC = SAC → SAC at its minimum"; }]
  }],
  cmp: {a:"SMC, AVC, SAC shapes", b:"Crossing rule", rows:[["SMC","U-shaped","—"],["AVC","U-shaped","SMC cuts it from **below** at AVC's minimum"],["SAC","U-shaped","SMC cuts it from below at SAC's minimum, which lies to the **right** of AVC's"]]},
  try: {title:"Try this first", q:"At some output SMC < SAC. Is SAC rising or falling?", steps:["SAC is the running average of cost per unit.","A marginal cost below the average pulls it down.","So SAC is **falling**.","SAC is at its minimum where SMC = SAC."], a:"SAC is falling."},
  defs: [["SMC cuts AVC from below","At AVC's minimum point."],["SAC minimum","Lies to the right of AVC's minimum."]],
  sort: {title:"Direction of average cost", cats:["Falling","Rising","At minimum"], items:[["SMC < SAC",0,"Marginal pulls average down."],["SMC > SAC",1,"Marginal pulls average up."],["SMC = SAC",2,"Minimum point of SAC."]]},
  tf: [["SMC cuts SAC from below at SAC's minimum.",true,"NCERT's rule."],["SAC's minimum lies to the left of AVC's minimum.",false,"To the **right**."],["MC cuts AC from above.",false,"MC cuts AC from **below**; MP cuts AP from above."]],
  cloze: ["SMC cuts AVC from [[below]] at AVC's [[minimum]].","The minimum of SAC lies to the [[right]] of AVC's."],
  mn: "**MP cuts AP from ABOVE (AP's max). SMC cuts AVC/SAC from BELOW (their min).**",
  traps: ["Crossing direction flips between product and cost curves.","AVC and SAC have *different* minimum points."]
},

"long-run-costs": {
  hook: "No fixed costs in the long run — so the **U-shape of LRAC** comes purely from **returns to scale**: IRS → LRAC falls, CRS → flat at minimum, DRS → LRAC rises.",
  cuet: "'Why is LRAC U-shaped?' — favourite linking question",
  tiles: [["IRS","LRAC falls"],["CRS","LRAC at minimum"],["DRS","LRAC rises"],["TC = TVC","In the long run"]],
  learn: [
    {i:"🔓",h:"Everything is variable",p:"All inputs are variable; there are **no fixed costs**. TC and TVC **coincide**."},
    {i:"🧩",h:"IRS ⇒ LRAC falls",p:"Under IRS, to raise output by X% you need to raise inputs by **less** than X% → cost per unit falls."},
    {i:"🎯",h:"LRMC",p:"LRMC = change in TC per unit change in output. At the first unit LRMC = LRAC. Then LRMC is U-shaped and cuts LRAC **from below** at its minimum (the CRS point)."}
  ],
  formula: [{title:"Long-run costs", eq:"LRAC = TC / q   ·   LRMC = TC(q₁) − TC(q₁ − 1)"}],
  graphs: [{
    title:"The U-shaped LRAC — slide the scale of output", x:"Output", y:"Cost per unit (₹)", xmax:20.5, ymax:16, gridx:[0,5,10,15,20], gridy:[0,4,8,12],
    hint:"*Illustration:* LRAC = (q−10)²/10 + 4. The phase rule (IRS/CRS/DRS ↔ falling/flat/rising) is NCERT's.",
    params:[{k:"q",label:"Output",min:2,max:19,step:1,val:5}],
    curves:[{n:"LRMC", f:function(x){ return ((x-10)*(x-10))/10+4+x*(x-10)/5; }, dom:function(){ return [2,19]; }, c:3},{n:"LRAC", f:function(x){ return ((x-10)*(x-10))/10+4; }, dom:function(){ return [1,20]; }, c:0, w:3.5}],
    pts:[{n:"LRAC", at:function(P){ return [P.q,((P.q-10)*(P.q-10))/10+4]; }, c:1}],
    reads:[function(P){ return P.q<10?"IRS phase — LRAC is FALLING":P.q>10?"!DRS phase — LRAC is RISING":"CRS point — LRAC at its MINIMUM"; },function(P){ var q=P.q; var mc=((q-10)*(q-10))/10+4+q*(q-10)/5, ac=((q-10)*(q-10))/10+4; return "LRMC "+(mc<ac-0.01?"<":mc>ac+0.01?">":"=")+" LRAC"; }]
  }],
  table: {title:"Returns to scale ↔ LRAC", head:["Phase","LRAC behaviour"], rows:[["IRS (initial)","Falls — downward-sloping part of the U"],["CRS (middle)","Constant — the minimum point"],["DRS (later)","Rises — upward-sloping part"]], hl:[1]},
  try: {title:"Try this first", q:"A firm has IRS. What is happening to LRAC as output rises, and why?", steps:["IRS: output rises more than proportionally to inputs.","So inputs (and cost) rise by less than output.","Cost per unit — LRAC — **falls**.","That's the downward-sloping part of the U."], a:"LRAC falls."},
  flow: {title:"LRAC's U shape, step by step", items:[["IRS","Output ↑ more than inputs"],["LRAC ↓","Falling segment"],["CRS","LRAC flat at minimum"],["DRS → LRAC ↑","Rising segment"]]},
  defs: [["LRAC","Long-run average cost = TC/q."],["LRMC","Change in TC per unit change in output (long run)."],["Why TC = TVC (LR)","No fixed costs in the long run."]],
  tf: [["In the long run total cost equals total variable cost.",true,"No fixed inputs."],["DRS makes LRAC fall.",false,"DRS → LRAC **rises**."],["LRMC cuts LRAC from below at LRAC's minimum.",true,"The CRS point."]],
  cloze: ["IRS → LRAC [[falls]]; CRS → LRAC at [[minimum]]; DRS → LRAC [[rises]]."],
  mn: "**IRS → LRAC falls. CRS → flat at minimum. DRS → LRAC rises.** The U is just returns to scale replotted.",
  traps: ["Don't explain LRAC's U with 'fixed cost spreading' — there's no fixed cost in the long run.","LRMC minimum is below LRAC minimum."]
}
});

Object.assign(INX_DATA, {
"perfect-competition-features": {
  hook: "Four conditions → one consequence: **price-taking**. No single firm or buyer can influence the market price.",
  cuet: "'List the features' / 'which feature is violated?' MCQ",
  tiles: [["4","Defining features"],["Price-taker","The consequence"],["Homogeneous","Identical product"],["Free entry/exit","Keeps firms numerous"]],
  learn: [
    {i:"👥",h:"1 · Many buyers and sellers",p:"No individual is big enough to influence the market price."},
    {i:"🧪",h:"2 · Homogeneous product",p:"A buyer gets the identical product from any firm — no brand loyalty possible."},
    {i:"🚪",h:"3 · Free entry and exit",p:"Keeps the number of firms large; prevents any firm from dominating."},
    {i:"📣",h:"4 · Perfect information",p:"Everyone knows the prevailing price, quality and other details."},
    {i:"🏷️",h:"Price-taking",p:"**Firm's view:** price above market → sells nothing; at or below → sells as much as it wants. **Buyer's view:** asks below market → no firm sells; at or above → buys any amount.",wide:true}
  ],
  graphs: [{
    title:"Market sets the price, the firm just takes it", x:"Quantity", y:"Price (₹)", xmax:100, ymax:60, gridx:[0,20,40,60,80], gridy:[0,10,20,30,40,50],
    hint:"Shift the market **supply** and watch the market price move — the firm's demand line is just a **horizontal line** at that price.",
    params:[{k:"s",label:"Market supply shift (+ = more supply)",min:-15,max:15,step:5,val:0}],
    curves:[{n:"Market D", f:function(x){ return 50-x*0.5; }, dom:function(){ return [0,100]; }, c:0},{n:"Market S", f:function(x,P){ return 10+(x-P.s*2)*0.4; }, dom:function(){ return [0,100]; }, c:3},{n:"Firm's demand (price line)", f:function(x,P){ var q=(50-10+P.s*0.8)/(0.5+0.4); return 50-q*0.5; }, dom:function(){ return [0,100]; }, c:1, w:3.5, lab:"start"}],
    reads:[function(P){ var q=(50-10+P.s*0.8)/(0.9); return "Market price = ₹"+inxNum(50-q*0.5)+" — the firm must accept it"; }],
    cap:"*Illustrative curves.* The point: the firm's own demand curve is perfectly elastic at the market price."
  }],
  try: {title:"Try this first", q:"A competitive firm prices a little above the market price. What happens to its sales?", steps:["The product is identical; buyers know the market price.","No one will pay more than necessary.","It loses all buyers → sales fall to **zero**.","That's what **price-taking** means."], a:"Sales fall to zero."},
  sort: {title:"Which feature is violated?", cats:["Large number","Homogeneous product","Free entry/exit","Perfect information"], items:[["Only 2 firms supply the whole market",0,"Not a large number of sellers."],["Branded goods with loyal customers",1,"Products aren't identical."],["Licence needed to start a firm",2,"Entry isn't free."],["Buyers don't know prices at other shops",3,"Information is imperfect."]]},
  defs: [["Perfect competition","Market with many buyers/sellers, identical products, free entry/exit and perfect information."],["Price-taker","Firm that must accept the market price."],["Homogeneous product","Identical product across firms."]],
  tf: [["A competitive firm can charge above the market price and keep some customers.",false,"It loses **all** buyers."],["Free entry and exit keeps the number of firms large.",true,"One of the four features."],["Perfect competition requires brand loyalty.",false,"Homogeneous products make it impossible."]],
  cloze: ["The four features: many [[buyers and sellers]], [[homogeneous]] product, free [[entry and exit]], perfect [[information]]."],
  mn: "**Many + Identical + Free entry/exit + Perfect information = nobody sets their own price.**",
  traps: ["Price-taking is the *result*, not a fifth feature.","Both buyers and firms are price-takers."]
},

"revenue-tr-ar-mr": {
  hook: "Under perfect competition **AR = MR = Price**. TR is a straight line through the origin with slope = p.",
  cuet: "Find MR from a jump in TR: near-guaranteed numerical",
  tiles: [["TR","p × q"],["AR","TR/q = p"],["MR","ΔTR/Δq = p"],["AR = MR = p","The core identity"]],
  learn: [
    {i:"💵",h:"Three revenue concepts",p:"**TR** = price × output. **AR** = TR per unit. **MR** = increase in TR for a one-unit increase in output."},
    {i:"➖",h:"The price line",p:"Because p is fixed regardless of the firm's output, AR plotted against quantity is a **horizontal line at p** — also the **demand curve facing the firm**, perfectly elastic."},
    {i:"📈",h:"The TR curve",p:"A straight line through the **origin** with slope p."}
  ],
  formula: [{title:"Revenue", eq:"TR = p × q   ·   AR = TR/q = p   ·   MR = ΔTR/Δq = p"}],
  graphs: [{
    title:"TR, and the AR = MR price line", x:"Output (q)", y:"₹", xmax:12, ymax:130, gridx:[0,2,4,6,8,10], gridy:[0,20,40,60,80,100,120],
    hint:"Change the market price: TR's slope changes; AR and MR sit together on the price line.",
    params:[{k:"p",label:"Market price",min:2,max:12,step:1,val:10,unit:" ₹"},{k:"q",label:"Output",min:0,max:10,step:1,val:3}],
    curves:[{n:"TR", f:function(x,P){ return P.p*x; }, dom:function(){ return [0,12]; }, c:0, w:3.5},{n:"AR = MR = p", f:function(x,P){ return P.p; }, dom:function(){ return [0,12]; }, c:3, w:3}],
    pts:[{n:"TR", at:function(P){ return [P.q,P.p*P.q]; }, c:0, guide:false}],
    reads:[function(P){ return "TR = "+P.p+" × "+P.q+" = "+(P.p*P.q); },function(P){ return "AR = MR = ₹"+P.p+" at every output"; }]
  }],
  calcs: [{title:"MR from a TR jump", hint:"Defaults: NCERT's candle box example (₹10 price; TR ₹20 → ₹30).", inputs:[{k:"t1",label:"TR at q₁ (₹)",min:0,max:200,step:5,val:20},{k:"t2",label:"TR at q₂ (₹)",min:0,max:200,step:5,val:30},{k:"q1",label:"q₁",min:0,max:10,step:1,val:2},{k:"q2",label:"q₂",min:1,max:12,step:1,val:3}], outs:[{label:"MR", f:function(P){ return (P.t2-P.t1)/(P.q2-P.q1); }},{label:"AR at q₂", f:function(P){ return P.t2/P.q2; }}], note:"For a price-taker both come out equal to the market price."}],
  try: {title:"Try this first", q:"Candles sell at a fixed ₹10. 2 boxes → TR ₹20; 3 boxes → TR ₹30. MR of the 3rd box?", steps:["MR = ΔTR/Δq = (30−20)/(3−2) = **₹10**.","It equals the market price.","TR = p×q → every extra unit adds exactly p.","So MR = p and AR = p → AR = MR = p."], a:"MR = ₹10 = price."},
  defs: [["TR","Price × output."],["AR","Total revenue per unit of output."],["MR","Increase in TR for a unit increase in output."],["Price line","Horizontal line at the market price = firm's AR and demand curve."]],
  tf: [["For a price-taking firm, MR = AR = price.",true,"Because p doesn't change with q."],["The TR curve is a horizontal line.",false,"A straight line through the origin with slope p."],["The firm's demand curve is perfectly elastic.",true,"It sells any quantity at p, nothing above."]],
  cloze: ["Under perfect competition AR = [[MR]] = [[price]].","TR is a straight line through the [[origin]] with slope [[p]]."],
  mn: "**AR = MR = Price, always.** This single identity drives the rest of the chapter.",
  traps: ["TR starts at (0,0); AR/MR are flat lines.","AR = MR holds for price-takers only (not for monopolies)."]
},

"profit-maximisation-conditions": {
  hook: "**p = MC** — but only where **MC is rising**. A falling-MC intersection is a false signal. Plus: keep producing only if **p ≥ AVC** (short run) / **p ≥ AC** (long run).",
  cuet: "'Which P = MC point is the TRUE maximum?'",
  tiles: [["Condition 1","p = MC"],["Condition 2","MC non-decreasing"],["Condition 3 SR","p ≥ AVC"],["Condition 3 LR","p ≥ AC"]],
  learn: [
    {i:"🎯",h:"Why MR = MC",p:"Profit π = TR − TC. If MR > MC one more unit adds profit → expand. If MR < MC → cut back. Profit is maximised at MR = MC; with MR = p this is **p = MC**."},
    {i:"↗️",h:"MC must be rising",p:"At a point where MC is falling, output just to the left has p < MC → cutting back raises profit. So that point is **not** a maximum."},
    {i:"🛑",h:"Continue only if…",p:"Short run: p ≥ AVC. Long run: p ≥ AC. Otherwise the firm is better off at zero output."}
  ],
  graphs: [{
    title:"Where does the firm produce? — move the price line", x:"Output", y:"₹", xmax:8, ymax:40, gridx:[0,1,2,3,4,5,6,7,8], gridy:[0,10,20,30,40],
    hint:"*Illustrative costs:* TVC = q³ − 6q² + 14q, TFC = 20. P = MC meets the MC curve **twice** — only the **rising** intersection is the maximum.",
    params:[{k:"p",label:"Market price",min:4,max:30,step:1,val:14,unit:" ₹"}],
    curves:[{n:"SMC", f:function(x){ return 3*x*x-12*x+14; }, dom:function(){ return [0,8]; }, c:3},{n:"AVC", f:function(x){ return x*x-6*x+14; }, dom:function(){ return [0.2,8]; }, c:1},{n:"p = MR", f:function(x,P){ return P.p; }, dom:function(){ return [0,8]; }, c:0, dash:true}],
    pts:[{n:"✘ false (MC falling)", at:function(P){ var d=(P.p-2)/3; return d<0?null:[2-Math.sqrt(d),P.p]; }, c:3, guide:false},{n:"✔ profit max", at:function(P){ var d=(P.p-2)/3; return d<0?null:[2+Math.sqrt(d),P.p]; }, c:1}],
    reads:[function(P){ var q=2+Math.sqrt((P.p-2)/3); var avc=q*q-6*q+14; return "Optimal output q = "+inxNum(q)+" (rising part of MC)"; },function(P){ return P.p>=5?"p ≥ min AVC (5) → the firm produces":"!p < min AVC (5) → SHUT DOWN (produce zero)"; }]
  }],
  table: {title:"The three conditions", head:["#","Condition","Why"], rows:[["1","p = MC","Where MR = MC"],["2","MC non-decreasing","Rules out falling-MC intersections"],["3 (SR)","p ≥ AVC","Otherwise loss > fixed cost; shut down"],["3 (LR)","p ≥ AC","Otherwise the firm exits"]], hl:[1]},
  try: {title:"Try this first", q:"At q₁, p = MC but MC is **downward sloping**. Can q₁ be profit-maximising?", steps:["Just to the left of q₁, p < MC (MC falling toward q₁).","p < MC → an extra unit costs more than it earns.","Cutting back raises profit.","So q₁ is **not** the maximum — Condition 2 rules it out."], a:"No."},
  sort: {title:"Which condition fails?", cats:["Cond. 1 (p = MC)","Cond. 2 (MC rising)","Cond. 3 (p ≥ AVC/AC)"], items:[["p = 20 but MC = 12 at this output",0,"p ≠ MC."],["p = MC but MC falls at this output",1,"False signal."],["p = MC on the rising MC but p < AVC",2,"Firm shuts down."],["p > MC",0,"Expand output."]]},
  defs: [["Profit-maximising output","Where p = MC with MC rising."],["Shut-down rule","Produce only if p ≥ AVC in short run."]],
  tf: [["P = MC alone guarantees profit maximisation.",false,"MC must also be rising."],["In the short run the firm continues only if p ≥ AVC.",true,"Condition 3."],["In the long run the firm needs p ≥ AC.",true,"Otherwise it exits."]],
  cloze: ["Profit is maximised where MR = [[MC]].","MC must be [[non-decreasing]] at the optimum."],
  mn: "**P = MC isn't enough — MC must ALSO be rising.**",
  traps: ["A diagram with two P = MC points: pick the one where MC slopes up.","Short run uses AVC; long run uses AC."]
},

"short-run-supply-shutdown": {
  hook: "The firm's **short-run supply curve** = the **rising part of SMC from min AVC upward**, and **zero** below that price. **Shut-down point** = min AVC.",
  cuet: "'Supply curve = rising SMC above min AVC': every year",
  tiles: [["Supply","Rising SMC ≥ min AVC"],["p < min AVC","Produce zero"],["Shut-down point","SMC meets AVC at its minimum"],["LR shut-down","Min LRAC"]],
  learn: [
    {i:"✂️",h:"Supply is a slice of SMC",p:"For p ≥ minimum AVC the firm produces where **p = SMC** (rising segment). For any p below min AVC the supply is simply **zero**."},
    {i:"🚫",h:"Why not a small positive output?",p:"At every positive output AVC exceeds the price, so TR can't even cover TVC → the loss exceeds the fixed cost. Producing zero loses only **TFC**."}
  ],
  graphs: [{
    title:"The supply curve is the rising SMC above min AVC", x:"Output", y:"Price (₹)", xmax:8, ymax:40, gridx:[0,1,2,3,4,5,6,7,8], gridy:[0,10,20,30,40],
    hint:"*Illustrative costs* (min AVC = ₹5 at q = 3). Drag the price: below ₹5 the firm supplies **nothing**.",
    params:[{k:"p",label:"Market price",min:1,max:35,step:1,val:12,unit:" ₹"}],
    curves:[{n:"SMC", f:function(x){ return 3*x*x-12*x+14; }, dom:function(){ return [0,8]; }, c:3, dash:true},{n:"AVC", f:function(x){ return x*x-6*x+14; }, dom:function(){ return [0.2,8]; }, c:1},{n:"SUPPLY", f:function(x){ return 3*x*x-12*x+14; }, dom:function(){ return [3,8]; }, c:0, w:5}],
    pts:[{n:"Shut-down point", at:function(){ return [3,5]; }, c:2},{n:"Supply", at:function(P){ if(P.p<5) return null; return [2+Math.sqrt((P.p-2)/3),P.p]; }, c:0}],
    reads:[function(P){ return P.p<5?"!p < ₹5 (min AVC) → quantity supplied = 0":"p ≥ min AVC → supply q = "+inxNum(2+Math.sqrt((P.p-2)/3)); }]
  }],
  cmp: {a:"p ≥ min AVC", b:"p < min AVC", rows:[["Firm's output","Where p = SMC (rising part)","**Zero** — shuts down"],["Loss","Minimises loss / earns profit","Loses only TFC"]]},
  try: {title:"Try this first", q:"Price falls below the minimum AVC. What does the firm produce, and why not a smaller positive amount?", steps:["At every positive output AVC > price.","TR can't cover even TVC at any positive output.","Loss would exceed fixed cost.","Producing **zero** loses only TFC."], a:"Zero output."},
  defs: [["Short-run supply curve","Rising part of SMC from min AVC upward + zero below min AVC."],["Shut-down point","Min AVC, where SMC cuts AVC."],["Long-run shut-down point","Minimum of LRAC."]],
  tf: [["The firm supplies a positive quantity at prices below min AVC.",false,"It supplies **zero**."],["The shut-down point is where SMC cuts AVC at its minimum.",true,"Short run."],["The short-run supply curve is the entire SMC curve.",false,"Only the rising part from min AVC up."]],
  cloze: ["Supply curve = rising part of SMC from [[minimum AVC]] upward.","Below that price, supply is [[zero]]."],
  mn: "**Supply = SMC (above min AVC). Below that: nothing.**",
  traps: ["Shut-down uses AVC; break-even uses AC/SAC — don't mix them.","Supply isn't a separate curve — it's literally part of SMC."]
},

"long-run-supply-breakeven": {
  hook: "**Shut-down = produce nothing. Break-even = produce, earning only normal profit.** Short run: AVC vs SAC. Long run: both at LRAC's minimum.",
  cuet: "Break-even vs shut-down: a classic confusion pair",
  tiles: [["Normal profit","Minimum to stay in business"],["Super-normal","Above normal profit"],["Break-even","Min SAC / min LRAC"],["Unit tax","Shifts supply left by t"]],
  learn: [
    {i:"🧮",h:"Normal vs super-normal",p:"**Normal profit** is the minimum profit needed to keep the firm in business and is treated as part of cost. **Super-normal profit** is profit over and above it."},
    {i:"🔻",h:"Shut-down point",p:"Firm produces zero. Short run: min **AVC**. Long run: min **LRAC**."},
    {i:"⚖️",h:"Break-even point",p:"Firm earns exactly normal profit (zero super-normal). Short run: min **SAC**. Long run: min **LRAC**."},
    {i:"💰",h:"Unit tax",p:"A tax of ₹t raises both LRAC and LRMC by exactly ₹t at every output → **long-run supply shifts left (up)**."}
  ],
  graphs: [{
    title:"Where does the firm stand? — slide the price", x:"Output", y:"Price (₹)", xmax:8, ymax:40, gridx:[0,1,2,3,4,5,6,7,8], gridy:[0,10,20,30,40],
    hint:"*Illustrative costs:* min AVC ≈ ₹5, min SAC ≈ ₹10.9. Slide the price through the three zones.",
    params:[{k:"p",label:"Market price",min:2,max:30,step:1,val:11,unit:" ₹"}],
    curves:[{n:"SMC", f:function(x){ return 3*x*x-12*x+14; }, dom:function(){ return [0,8]; }, c:3},{n:"AVC", f:function(x){ return x*x-6*x+14; }, dom:function(){ return [0.2,8]; }, c:1},{n:"SAC", f:function(x){ return x*x-6*x+14+20/x; }, dom:function(){ return [0.9,8]; }, c:0}],
    lines:[{h:function(P){ return P.p; }, n:"price", c:2}],
    pts:[{n:"Shut-down", at:function(){ return [3,5]; }, c:1, guide:false},{n:"Break-even", at:function(){ return [3.72,10.9]; }, c:0, guide:false}],
    reads:[function(P){ return P.p<5?"!Below min AVC → SHUT DOWN (zero output)":P.p<10.9?"!Between min AVC and min SAC → produces, but at a LOSS (below normal profit)":P.p<11.9?"At ≈ break-even → only NORMAL profit":"Above min SAC → SUPER-NORMAL profit"; }]
  }],
  calcs: [{title:"Unit tax: LR supply shifts left", hint:"A tax raises LRAC and LRMC by t, so at a given price the firm needs a higher price to supply the same output.", inputs:[{k:"mc",label:"LRMC at some output (₹)",min:2,max:30,step:1,val:12},{k:"t",label:"Unit tax t (₹)",min:0,max:10,step:1,val:3}], outs:[{label:"Price needed to supply before tax", f:function(P){ return P.mc; }},{label:"Price needed after tax", f:function(P){ return P.mc+P.t; }}]}],
  cmp: {a:"Shut-down point", b:"Break-even point", rows:[["Output","Zero","Positive"],["Profit","Loses fixed cost only (SR)","Exactly normal profit"],["Located at","Min AVC (SR) / min LRAC (LR)","Min SAC (SR) / min LRAC (LR)"]]},
  try: {title:"Try this first", q:"A firm earns exactly normal profit. Shut-down point or break-even point?", steps:["Normal profit = minimum needed to stay.","Shut-down means zero output — not this.","Exactly normal profit at min average cost = **break-even**."], a:"**Break-even point**."},
  defs: [["Normal profit","Minimum profit needed to keep the firm in business."],["Super-normal profit","Profit above normal profit."],["Break-even point","Where the firm earns only normal profit."],["Long-run supply curve","Rising part of LRMC from min LRAC, zero below."]],
  sort: {title:"Shut-down, break-even or super-normal?", cats:["Shut-down","Break-even","Super-normal profit"], items:[["Produces zero output",0,"Price below the minimum average (variable) cost."],["Price = minimum SAC",1,"Only normal profit."],["Price well above min SAC",2,"Extra profit."],["Price = minimum AVC (SR)",0,"The shut-down point."]]},
  tf: [["At the break-even point the firm earns super-normal profit.",false,"Only **normal** profit."],["A unit tax shifts the long-run supply curve to the left.",true,"Raises LRAC and LRMC by t."],["In the long run a firm earning below normal profit exits.",true,"No fixed costs to wait out."]],
  cloze: ["Break-even: exactly [[normal]] profit; shut-down: output = [[zero]]."],
  mn: "**Shut-down = produce nothing. Break-even = produce, profit only 'normal'.**",
  traps: ["Both are minimum-average-cost points, but shut-down uses AVC (SR), break-even uses AC.","Short run can run at a loss if p ≥ AVC; long run cannot."]
},

"determinants-market-supply": {
  hook: "Supply is a slice of MC — so anything that shifts MC shifts supply. **Better technology → right. Costlier inputs / unit tax → left.** Market supply = horizontal sum.",
  cuet: "Unit-tax scenario; horizontal summation",
  tiles: [["Technology ↑","Supply shifts right"],["Input price ↑","Supply shifts left"],["Unit tax","Supply shifts left"],["Σ horizontal","Market supply = add quantities"]],
  learn: [
    {i:"💡",h:"Technological progress",p:"Lowers MC at every output → firm's supply shifts **right** (more at every price)."},
    {i:"💰",h:"Input prices",p:"Rise in a wage rate etc. raises MC → supply shifts **left**. Fall → shifts **right**."},
    {i:"🧾",h:"Unit tax",p:"Raises both AC and MC by the tax → supply shifts **left**."},
    {i:"➕",h:"Market supply",p:"At price p, the sum of all firms' supplies — added **horizontally** (quantities, not prices). If firm 2 won't produce below p₂, for prices between p₁ and p₂ market supply = firm 1's alone."}
  ],
  graphs: [{
    title:"Market supply = horizontal sum of two firms", x:"Quantity", y:"Price (₹)", xmax:26, ymax:8, gridx:[0,5,10,15,20,25], gridy:[0,2,4,6,8],
    hint:"*Illustration:* firm 1 supplies from ₹1; firm 2 only from ₹2. The market curve bends where firm 2 enters.",
    params:[{k:"p",label:"Price",min:0.5,max:7,step:0.5,val:4,unit:" ₹"}],
    curves:[{n:"S₁", f:function(x){ return 1+x/2; }, dom:function(){ return [0,26]; }, c:0},{n:"S₂", f:function(x){ return 2+x/3; }, dom:function(){ return [0,26]; }, c:2},{n:"Market S", pts:function(){ return [[0,1],[2,2],[22,6],[27,7]]; }, c:1, w:4}],
    pts:[{n:"Market supply", at:function(P){ var q=Math.max(0,2*(P.p-1))+Math.max(0,3*(P.p-2)); return [q,P.p]; }, c:1}],
    reads:[function(P){ var a=Math.max(0,2*(P.p-1)), b=Math.max(0,3*(P.p-2)); return "S₁ = "+inxNum(a)+", S₂ = "+inxNum(b)+" → market = "+inxNum(a+b); }]
  },{
    title:"What shifts a firm's supply curve?", x:"Quantity", y:"Price (₹)", xmax:100, ymax:60, gridx:[0,20,40,60,80], gridy:[0,10,20,30,40,50],
    hint:"Technology and input prices shift the curve; the firm's own price just moves it along.",
    params:[{k:"t",label:"Technology gets better (+) / input costs rise (−)",min:-20,max:20,step:5,val:0}],
    curves:[{n:"S₀", f:function(x){ return 10+x*0.4; }, dom:function(){ return [0,100]; }, c:7, dash:true},{n:"S now", f:function(x,P){ return 10+(x-P.t*2)*0.4; }, dom:function(){ return [0,100]; }, c:3}],
    reads:[function(P){ return P.t>0?"Supply shifts RIGHT (better technology / cheaper inputs)":P.t<0?"!Supply shifts LEFT (costlier inputs / unit tax)":"No shift"; }]
  }],
  table: {title:"Determinants of firm supply", head:["Determinant","Change","Effect on supply"], rows:[["Technology","Improves","Right"],["Input prices (wage)","Rise","Left"],["Input prices","Fall","Right"],["Unit tax","Imposed","Left"]]},
  try: {title:"Try this first", q:"A firm adopts an innovation: same output with fewer inputs. What happens to MC and supply?", steps:["Cost of any output falls.","MC curve shifts down/right.","Supply = rising part of MC → **shifts right**.","More supplied at every price."], a:"Supply shifts right."},
  sort: {title:"Shift direction", cats:["Right","Left"], items:[["Better technology",0,"Lowers MC."],["Rise in wage rate",1,"Raises MC."],["Unit tax imposed",1,"Raises AC and MC."],["Fall in input prices",0,"Lowers MC."]]},
  tf: [["Market supply is obtained by horizontal summation of firms' supplies.",true,"Add quantities at each price."],["A unit tax shifts supply right.",false,"Left."],["Technological progress shifts supply right.",true,"Lower MC."]],
  cloze: ["Better technology → supply shifts [[right]]; unit tax → shifts [[left]]."],
  mn: "**Cheaper to produce → RIGHT. Costlier → LEFT.** Market supply = quantities added horizontally.",
  traps: ["Unit tax raises *both* AC and MC by exactly the tax.","Don't add prices — add quantities."]
},

"price-elasticity-supply": {
  hook: "eS = %ΔQ supplied ÷ %ΔP. **Any straight-line supply curve through the origin is unit-elastic at every point.**",
  cuet: "Numerical eS + geometric intercept method",
  tiles: [["eS","%ΔQˢ ÷ %ΔP"],["Through origin","eS = 1 everywhere"],["Cuts price axis","eS > 1"],["Cuts quantity axis","eS < 1"]],
  learn: [
    {i:"📏",h:"Formula",p:"eS = (ΔQ/Q) ÷ (ΔP/P). Normally **positive**; a vertical supply curve has eS = 0."},
    {i:"🧭",h:"Geometric method",p:"Extend the straight-line supply curve backwards: through the **origin** → eS = 1 at every point; meeting the **price axis** (i.e. M in the negative range) → eS > 1; meeting the **quantity axis** (positive M) → eS < 1."}
  ],
  formula: {title:"Elasticity of supply", eq:"eS = (%ΔQ supplied) ÷ (%ΔP) = (ΔQ/Q) ÷ (ΔP/P)"},
  calcs: [{title:"Elasticity of supply", hint:"Defaults: NCERT's cricket-ball example (200 balls at ₹10; 1,000 at ₹30).", inputs:[{k:"p1",label:"Old price (₹)",min:1,max:100,step:1,val:10},{k:"q1",label:"Old quantity",min:1,max:2000,step:50,val:200},{k:"p2",label:"New price (₹)",min:1,max:100,step:1,val:30},{k:"q2",label:"New quantity",min:1,max:2000,step:50,val:1000}], outs:[{label:"%ΔQ", f:function(P){ return (P.q2-P.q1)/P.q1*100; }, unit:" %"},{label:"%ΔP", f:function(P){ return (P.p2-P.p1)/P.p1*100; }, unit:" %"},{label:"eS", f:function(P){ return ((P.q2-P.q1)/P.q1)/((P.p2-P.p1)/P.p1); }},{label:"Verdict", f:function(P){ var e=((P.q2-P.q1)/P.q1)/((P.p2-P.p1)/P.p1); return !isFinite(e)?"—":e>1.0001?"Elastic":e<0.9999?"Inelastic":"Unitary"; }}]}],
  graphs: [{
    title:"Where the supply line meets the axes decides elasticity", x:"Quantity supplied", y:"Price (₹)", xmax:110, ymax:55, gridx:[0,20,40,60,80,100], gridy:[0,10,20,30,40,50],
    hint:"Slide **a**: a < 0 → the line cuts the price axis (elastic); a = 0 → through the origin (unitary); a > 0 → cuts the quantity axis (inelastic). Supply: q = a + 2p.",
    params:[{k:"a",label:"a (quantity at zero price)",min:-30,max:30,step:10,val:0},{k:"p",label:"Price point",min:15,max:45,step:5,val:30,unit:" ₹"}],
    curves:[{n:"S: q = a + 2p", f:function(x,P){ return (x-P.a)/2; }, dom:function(P){ return [Math.max(0,P.a),100]; }, c:0, w:3.5}],
    pts:[{n:"Point", at:function(P){ return [P.a+2*P.p, P.p]; }, c:1}],
    reads:[function(P){ var q=P.a+2*P.p; var e=2*P.p/q; return "eS = bp/q = "+inxNum(e); },function(P){ return P.a<0?"Cuts the price axis → ELASTIC (eS > 1)":P.a>0?"!Cuts the quantity axis → INELASTIC (eS < 1)":"Through origin → UNIT elastic (eS = 1)"; }]
  }],
  try: {title:"Try this first", q:"₹10 → 200 balls supplied; ₹30 → 1,000 balls. Find eS.", steps:["%ΔQ = (1000−200)/200 = 400%.","%ΔP = (30−10)/10 = 200%.","eS = 400 ÷ 200 = **2**.","eS > 1 → elastic."], a:"eS = 2 (elastic)."},
  defs: [["Price elasticity of supply","% change in quantity supplied ÷ % change in price."],["Perfectly inelastic supply","Vertical supply curve; eS = 0."],["Origin rule","Straight-line supply through the origin is unit-elastic everywhere."]],
  sort: {title:"Elasticity of a straight-line supply curve", cats:["eS > 1","eS = 1","eS < 1"], items:[["Line cuts the price axis",0,"Elastic."],["Line passes through the origin",1,"Unit elastic everywhere."],["Line cuts the quantity axis",2,"Inelastic."]]},
  tf: [["A straight-line supply curve through the origin has eS = 1 at every point.",true,"No calculation needed."],["A vertical supply curve has eS = ∞.",false,"eS = **0**."],["Supply elasticity is normally positive.",true,"Supply rises with price."]],
  cloze: ["eS = [[%ΔQ]] ÷ [[%ΔP]].","Through the origin ⇒ eS = [[1]]."],
  mn: "**Through the origin = always 1.** Price-axis intercept → elastic; quantity-axis intercept → inelastic.",
  traps: ["Demand elasticity is quoted as an absolute value; supply elasticity is naturally positive.","The geometric rule is for straight lines only."]
}
});

(function(){
  /* shared illustrative market: qD = 100 − 2p, qS = 4p − 20  →  p* = 20, q* = 60 */
  var D = function(x){ return 50 - x/2; }, S = function(x){ return 5 + x/4; };
  var qd = function(p){ return Math.max(0, 100 - 2*p); }, qs = function(p){ return Math.max(0, 4*p - 20); };
  var base = {x:"Quantity", y:"Price (₹)", xmax:110, ymax:55, gridx:[0,20,40,60,80,100], gridy:[0,10,20,30,40,50]};
  function mk(o){ var g = {}; for(var k in base) g[k] = base[k]; for(var k2 in o) g[k2] = o[k2]; return g; }

Object.assign(INX_DATA, {
"equilibrium-excess-demand-supply": {
  hook: "Equilibrium = **plans match, market clears**: qᴰ(p*) = qˢ(p*). At any other price there is **excess demand** (price ↑) or **excess supply** (price ↓).",
  cuet: "'Zero excess demand – zero excess supply': every year",
  tiles: [["qᴰ = qˢ","Equilibrium condition"],["qᴰ > qˢ","Excess demand → price rises"],["qˢ > qᴰ","Excess supply → price falls"],["Invisible Hand","Adam Smith's price adjustment"]],
  learn: [
    {i:"⚖️",h:"Equilibrium",p:"Situation where the **plans of all consumers and firms match** and the market clears. Equivalent: **zero excess demand – zero excess supply**."},
    {i:"🔼",h:"Excess demand",p:"Market demand > market supply at that price. Some buyers can't get the good → they offer more → **price rises**."},
    {i:"🔽",h:"Excess supply",p:"Market supply > market demand → unsold stock → sellers cut → **price falls**."},
    {i:"🖐️",h:"The Invisible Hand",p:"In a competitive market the price changes whenever there is an imbalance — up under excess demand, down under excess supply — until equilibrium."}
  ],
  formula: {title:"Equilibrium", eq:"qᴰ(p*) = qˢ(p*)", note:"p* = equilibrium price, q* = equilibrium quantity."},
  graphs: [mk({
    title:"Try different prices — what does the market do?", hint:"*Illustration:* qᴰ = 100 − 2p, qˢ = 4p − 20 → p* = ₹20, q* = 60. Slide the price.",
    params:[{k:"p",label:"Price",min:6,max:45,step:1,val:30,unit:" ₹"}],
    curves:[{n:"D", f:D, dom:function(){ return [0,100]; }, c:0},{n:"S", f:S, dom:function(){ return [0,100]; }, c:3},{n:"gap", pts:function(P){ return [[qs(P.p),P.p],[qd(P.p),P.p]]; }, c:2, w:6}],
    pts:[{n:"Equilibrium", at:function(){ return [60,20]; }, c:1, guide:false}],
    lines:[{h:function(P){ return P.p; }, c:7}],
    reads:[function(P){ return "Demand = "+qd(P.p)+" · Supply = "+qs(P.p); },function(P){ var e=qd(P.p)-qs(P.p); return e>0?"!Excess DEMAND of "+e+" → price tends to RISE":e<0?"!Excess SUPPLY of "+(-e)+" → price tends to FALL":"Equilibrium ✔ no tendency to change"; }]
  })],
  steps: {title:"What happens when demand (100) exceeds supply (70) at the current price", items:[["Excess demand = 30","Market demand 100 − supply 70."],["Buyers compete","Unserved consumers will pay more."],["Invisible hand","Price rises."],["Adjustment","Quantity demanded falls and quantity supplied rises until they match."]]},
  try: {title:"Try this first", q:"At the prevailing price consumers want 100 units but firms offer 70. Name the situation; which way does price move?", steps:["Demand 100 > supply 70 → **excess demand = 30**.","Buyers who can't get the good offer more.","The Invisible Hand raises price.","As price rises, qᴰ falls and qˢ rises → markets clears."], a:"Excess demand; price rises."},
  sort: {title:"Excess demand, excess supply or equilibrium?", cats:["Excess demand","Excess supply","Equilibrium"], items:[["qᴰ = 150, qˢ = 100",0,"Demand > supply."],["qᴰ = 80, qˢ = 120",1,"Supply > demand."],["qᴰ = qˢ = 60",2,"Market clears."],["Unsold stocks piling up",1,"Excess supply."]]},
  defs: [["Equilibrium","Plans of all consumers and firms match; market clears."],["Excess demand","qᴰ > qˢ at a given price."],["Excess supply","qˢ > qᴰ at a given price."],["Market clearing","No unsold goods and no unsatisfied buyers."]],
  tf: [["Excess supply makes price tend to rise.",false,"Falls."],["At equilibrium price, qᴰ = qˢ.",true,"Zero excess demand/supply."],["The 'Invisible Hand' idea comes from Adam Smith.",true,"As NCERT notes."]],
  cloze: ["Equilibrium: [[qᴰ]] = [[qˢ]].","Excess demand → price [[rises]]; excess supply → price [[falls]]."],
  mn: "**Demand > Supply → price rises. Supply > Demand → price falls.** Equilibrium = no pressure either way.",
  traps: ["'Excess' is measured *at a given price*.","Equilibrium doesn't mean everyone is happy — only that plans match."]
},

"equilibrium-fixed-firms": {
  hook: "With a fixed number of firms, equilibrium is the **point where the DD and SS curves cross**. Above it → excess supply. Below it → excess demand.",
  cuet: "Label excess demand/supply on a diagram",
  tiles: [["Intersection","= equilibrium point"],["Above p*","Excess supply"],["Below p*","Excess demand"],["Fixed firms","Market supply curve doesn't shift"]],
  learn: [
    {i:"✖️",h:"Graphical equilibrium",p:"The point where the **market supply curve intersects the market demand curve**. At any other point there is either excess supply or excess demand."},
    {i:"🔢",h:"Fixed number of firms",p:"The supply curve is the horizontal sum of a **fixed set** of firms' supply curves (Ch. 4). The next topic relaxes this assumption."}
  ],
  graphs: [mk({
    title:"Find the equilibrium on the diagram", hint:"Drag the price line: it crosses where demand = supply. The thick bar is the **gap** (excess).",
    params:[{k:"p",label:"Price",min:6,max:45,step:1,val:12,unit:" ₹"}],
    curves:[{n:"DD", f:D, dom:function(){ return [0,100]; }, c:0},{n:"SS", f:S, dom:function(){ return [0,100]; }, c:3},{n:"excess", pts:function(P){ return [[qs(P.p),P.p],[qd(P.p),P.p]]; }, c:2, w:7}],
    pts:[{n:"E (p*, q*)", at:function(){ return [60,20]; }, c:1}],
    lines:[{h:function(P){ return P.p; }, c:7}],
    reads:[function(P){ return P.p>20?"!Price above p* → EXCESS SUPPLY ("+(qs(P.p)-qd(P.p))+") → price falls":P.p<20?"!Price below p* → EXCESS DEMAND ("+(qd(P.p)-qs(P.p))+") → price rises":"At p* — equilibrium"; }]
  })],
  table: {title:"Reading the diagram", head:["Price relative to p*","Situation","Price tends to"], rows:[["Above p*","Excess supply","Fall toward p*"],["Below p*","Excess demand","Rise toward p*"],["Exactly p*","Equilibrium","No change"]]},
  try: {title:"Try this first", q:"At p₁ < p*, is there excess demand or excess supply?", steps:["Below p*, buyers want more than at p*.","Sellers want to supply less.","Demand > supply → **excess demand**.","Price rises to p*."], a:"Excess demand."},
  sort: {title:"Region on the diagram", cats:["Excess demand","Excess supply","Equilibrium"], items:[["Price line below the intersection",0,"Demand curve is to the right of supply."],["Price line above the intersection",1,"Supply curve is to the right of demand."],["Price line through the intersection",2,"DD meets SS."]]},
  defs: [["Market demand/supply curves","Horizontal sums of individual curves."],["Intersection point","Where qᴰ = qˢ — the equilibrium."]],
  tf: [["Above equilibrium price there is excess supply.",true,"Price falls."],["At equilibrium both curves are parallel.",false,"They **intersect**."],["With a fixed number of firms the supply curve is the sum of a fixed set of firms' curves.",true,"Chapter 4."]],
  cloze: ["Equilibrium = intersection of the [[demand]] and [[supply]] curves."],
  mn: "**Above equilibrium → excess supply → price falls. Below → excess demand → price rises.**",
  traps: ["Read 'excess' horizontally between the curves at the given price.","Rising price is not an equilibrium event — it's the adjustment."]
},

"demand-supply-shifts-equilibrium": {
  hook: "One curve shifts: predictable. **Both shift**: only half is certain. **Same direction → quantity certain, price ambiguous. Opposite → price certain, quantity ambiguous.**",
  cuet: "NCERT Table 5.1 reused directly",
  tiles: [["D → right","p ↑, q ↑"],["S → right","p ↓, q ↑"],["Same-direction shifts","Quantity certain"],["Opposite shifts","Price certain"]],
  learn: [
    {i:"👆",h:"Single shifts",l:["Demand right: price ↑, quantity ↑","Demand left: price ↓, quantity ↓","Supply right: price ↓, quantity ↑","Supply left: price ↑, quantity ↓"]},
    {i:"🔀",h:"Simultaneous shifts",p:"Whichever variable **both shifts agree on** is certain; the other depends on the **relative size** of the shifts."},
    {i:"🏷️",h:"What shifts what?",p:"**Demand**: number of consumers, income, tastes, related goods' prices. **Supply**: input prices, number of firms, technology. More consumers shifts *only* demand; higher input prices shift *only* supply."}
  ],
  graphs: [mk({
    title:"Shift both curves — see the new equilibrium", hint:"Move the two sliders. *Illustration* on qᴰ = 100 − 2p and qˢ = 4p − 20.",
    params:[{k:"d",label:"Demand shift (+ right / − left)",min:-30,max:30,step:10,val:0},{k:"s",label:"Supply shift (+ right / − left)",min:-30,max:30,step:10,val:0}],
    curves:[{n:"D₀", f:D, dom:function(){ return [0,100]; }, c:7, dash:true},{n:"S₀", f:S, dom:function(){ return [0,100]; }, c:7, dash:true},{n:"D₁", f:function(x,P){ return 50-(x-P.d)/2; }, dom:function(){ return [0,120]; }, c:0},{n:"S₁", f:function(x,P){ return 5+(x-P.s)/4; }, dom:function(){ return [0,120]; }, c:3}],
    pts:[{n:"New E", at:function(P){ var p=(120+P.d-P.s)/6; return [100-2*p+P.d,p]; }, c:1}],
    reads:[function(P){ var p=(120+P.d-P.s)/6, q=100-2*p+P.d; return "New p = ₹"+inxNum(p)+", q = "+inxNum(q)+"  (old: ₹20, 60)"; },function(P){ var p=(120+P.d-P.s)/6, q=100-2*p+P.d; if(P.d===0&&P.s===0) return ""; return (p>20.01?"Price ↑":p<19.99?"Price ↓":"Price same")+" · "+(q>60.01?"Quantity ↑":q<59.99?"Quantity ↓":"Quantity same"); }]
  })],
  table: {title:"NCERT Table 5.1 — simultaneous shifts", head:["Demand","Supply","Quantity","Price"], rows:[["Left","Left","Decreases (certain)","Ambiguous"],["Right","Right","Increases (certain)","Ambiguous"],["Left","Right","Ambiguous","Decreases (certain)"],["Right","Left","Ambiguous","Increases (certain)"]]},
  try: {title:"Try this first", q:"Demand AND supply both shift right. What is certain about the new q and p?", steps:["Demand right alone: q ↑, p ↑.","Supply right alone: q ↑, p ↓.","Both push **q up** → quantity ↑ certainly.","They push p in opposite directions → price **ambiguous**."], a:"Quantity rises; price is ambiguous."},
  sort: {title:"What happens to price and quantity?", cats:["p ↑, q ↑","p ↓, q ↓","p ↓, q ↑","p ↑, q ↓"], items:[["Demand shifts right (supply fixed)",0,"Both up."],["Demand shifts left (supply fixed)",1,"Both down."],["Supply shifts right (demand fixed)",2,"Price down, quantity up."],["Supply shifts left (demand fixed)",3,"Price up, quantity down."],["Higher wages for workers (supply)",3,"Supply shifts left."],["More consumers in the market",0,"Demand shifts right."]]},
  tf: [["If both curves shift right, the price definitely rises.",false,"Price is **ambiguous**."],["An increase in the number of consumers shifts only demand.",true,"Never supply."],["Opposite shifts (D right, S left) → price certainly rises.",true,"Both push price up."]],
  cloze: ["Both shift right → [[quantity]] certain, price [[ambiguous]].","D right, S left → [[price]] rises for certain."],
  mn: "**Same direction → quantity is certain. Opposite direction → price is certain.**",
  traps: ["Input price changes shift supply; income changes shift demand — don't cross them.","'Ambiguous' means it depends on the relative size of the shifts."]
},

"free-entry-exit-equilibrium": {
  hook: "With free entry and exit, **price is glued to minimum AC (p = min AC)**. Demand shifts only change **quantity** and the **number of firms** — never the long-run price.",
  cuet: "NCERT Example 5.2: numerical n₀ = q₀ ÷ q₀f",
  tiles: [["p₀ = min AC","Long-run equilibrium price"],["n₀","= q₀ ÷ q₀f firms"],["Normal profit","Each firm earns only that"],["Demand ↑","Quantity ↑, firms ↑, price same"]],
  learn: [
    {i:"🎯",h:"Central result",p:"With free entry and exit each firm earns **normal profit** at the prevailing price, so **p = min AC**."},
    {i:"🔁",h:"Why price locks at min AC",p:"**p > min AC** → super-normal profit → new firms enter → supply ↑ → price falls back. **p < min AC** → losses → firms exit → supply ↓ → price rises back."},
    {i:"📊",h:"Demand shifts",p:"Demand right → temporary price rise → entry → supply expands until price returns to p₀, now with **higher quantity and more firms**. Demand left → exit; again price returns to p₀."}
  ],
  formula: [{title:"Free entry & exit equilibrium", eq:"p₀ = min AC   ·   q₀ = qᴰ(p₀)   ·   n₀ = q₀ / q₀f"}],
  calcs: [{title:"Number of firms (NCERT Example 5.2)", hint:"Market demand qᴰ = 200 − p (+ shift); each firm supplies qf = 10 + p for p ≥ 20. Equilibrium price = min AC = ₹20.", inputs:[{k:"mc",label:"Min AC = equilibrium price (₹)",min:10,max:60,step:5,val:20},{k:"s",label:"Demand shift (units)",min:-60,max:60,step:20,val:0}], outs:[{label:"Market quantity q₀", f:function(P){ return 200-P.mc+P.s; }},{label:"Each firm's output", f:function(P){ return 10+P.mc; }},{label:"Number of firms n₀", f:function(P){ return (200-P.mc+P.s)/(10+P.mc); }},{label:"Price", f:function(P){ return P.mc; }, unit:" ₹"}], note:"Slide the demand shift: quantity and number of firms change, **price does not**."}],
  graphs: [mk({
    title:"Long-run supply is flat at min AC", hint:"A demand shift moves the equilibrium **along the flat line** — price stays at min AC.",
    params:[{k:"s",label:"Demand shift",min:-30,max:30,step:10,val:0}],
    curves:[{n:"D₀", f:function(x){ return 50-x/2; }, dom:function(){ return [0,100]; }, c:7, dash:true},{n:"D₁", f:function(x,P){ return 50-(x-P.s)/2; }, dom:function(){ return [0,130]; }, c:0},{n:"LR supply (p = min AC)", f:function(){ return 20; }, dom:function(){ return [0,120]; }, c:3, w:3.5}],
    pts:[{n:"New E", at:function(P){ return [60+P.s,20]; }, c:1}],
    reads:[function(P){ return "Price stays ₹20; quantity = "+(60+P.s); }]
  })],
  try: {title:"Try this first", q:"qᴰ = 200 − p; one firm: qf = 10 + p for p ≥ 20, else 0. Free entry and exit. Find p, q and number of firms.", steps:["p₀ = min AC = **20**.","q₀ = 200 − 20 = **180**.","Each firm: q₀f = 10 + 20 = **30**.","n₀ = 180 ÷ 30 = **6 firms**."], a:"p₀ = 20, q₀ = 180, n₀ = 6."},
  flow: {title:"Why p cannot stay above min AC", items:[["p > min AC","Super-normal profit"],["Entry","New firms attracted"],["Supply ↑","Curve shifts right"],["p ↓","Back to min AC"]]},
  defs: [["Free entry and exit","Firms can join or leave the market freely."],["Normal profit","Minimum profit to stay — what each firm earns at p = min AC."],["Equilibrium number of firms","n₀ = q₀ / q₀f."]],
  tf: [["With free entry and exit, price always equals minimum AC.",true,"NCERT's central result."],["A demand increase raises the long-run price.",false,"It raises **quantity and number of firms** only."],["n₀ = q₀ ÷ q₀f.",true,"Total ÷ one firm's output."]],
  cloze: ["Free entry/exit ⇒ p = [[min AC]].","n₀ = total quantity ÷ [[each firm's output]]."],
  mn: "**Free entry/exit = price glued to min AC. Demand shifts only change quantity and firm count.**",
  traps: ["Use the firm's supply at p₀ (not market supply) to count firms.","Short-run demand shifts DO move price; long-run with free entry they don't."]
},

"price-ceiling": {
  hook: "A **ceiling** is a **cap set below equilibrium** — it always creates **excess demand (shortage)**, rationing, long queues and black markets.",
  cuet: "Ceiling → shortage: guaranteed direction-of-effect question",
  tiles: [["Below p*","Where a ceiling is set"],["Shortage","Excess demand"],["Rationing","Ration coupons, fair price shops"],["Black market","Side-effect"]],
  learn: [
    {i:"🔒",h:"Definition",p:"A government-imposed **upper limit** on the price of a good. Usually on necessities — wheat, rice, kerosene, sugar — fixed **below** the market price so that people can afford them."},
    {i:"📉",h:"What goes wrong",p:"At the low ceiling price, **quantity demanded rises** and **quantity supplied falls** → excess demand."},
    {i:"🎫",h:"Side-effects",p:"Rationing (ration coupons / fair price shops) → long queues; buyers willing to pay more fuel a **black market**."}
  ],
  graphs: [mk({
    title:"Slide the ceiling — is it binding?", hint:"A ceiling matters only if it is **below** ₹20. Move it down and watch the shortage grow.",
    params:[{k:"c",label:"Price ceiling",min:6,max:40,step:1,val:12,unit:" ₹"}],
    curves:[{n:"D", f:D, dom:function(){ return [0,100]; }, c:0},{n:"S", f:S, dom:function(){ return [0,100]; }, c:3},{n:"shortage", pts:function(P){ return P.c<20?[[qs(P.c),P.c],[qd(P.c),P.c]]:[[60,20],[60,20]]; }, c:2, w:7}],
    lines:[{h:function(P){ return P.c; }, n:"ceiling", c:2}],
    pts:[{n:"E", at:function(){ return [60,20]; }, c:1, guide:false}],
    reads:[function(P){ return P.c>=20?"Ceiling ≥ equilibrium price → NOT binding (no effect)":"!Binding: demand "+qd(P.c)+" vs supply "+qs(P.c)+" → SHORTAGE of "+(qd(P.c)-qs(P.c)); }]
  })],
  table: {title:"Price ceiling at a glance", head:["Aspect","Detail"], rows:[["Set relative to p*","Below"],["Creates","Excess demand (shortage)"],["NCERT examples","Wheat, rice, kerosene, sugar"],["Distribution","Rationing via ration coupons / fair price shops"],["Side-effects","Long queues; black market"]]},
  try: {title:"Try this first", q:"Government fixes a ceiling on wheat below the equilibrium price. What happens?", steps:["At the low price qᴰ ↑ and qˢ ↓.","Gap = **excess demand** (shortage).","Quantity is rationed.","Queues and a black market can result."], a:"A shortage (excess demand)."},
  defs: [["Price ceiling","Government-imposed upper limit on price."],["Rationing","Distributing limited quantity by coupons, not by price."],["Black market","Illegal sales at prices above the ceiling."]],
  tf: [["A price ceiling is set below the equilibrium price.",true,"Otherwise it has no effect."],["A price ceiling creates a surplus.",false,"It creates **excess demand**."],["Ration coupons and fair price shops are linked to price ceilings.",true,"NCERT's example."]],
  cloze: ["Ceiling set [[below]] p* → [[excess demand]]."],
  mn: "**Ceiling = CAP below equilibrium = SHORTAGE.** Ration coupons and black markets follow.",
  traps: ["A ceiling set *above* equilibrium is non-binding.","Ceiling protects consumers on paper — but quantity actually available falls."]
},

"price-floor": {
  hook: "A **floor** is a **minimum set above equilibrium** — it always creates **excess supply (surplus)**. Mirror image of the ceiling.",
  cuet: "Ceiling vs floor compare-and-contrast: cleanest repeat pair",
  tiles: [["Above p*","Where a floor is set"],["Surplus","Excess supply"],["Agricultural support","NCERT example 1"],["Minimum wage","NCERT example 2"]],
  learn: [
    {i:"🔓",h:"Definition",p:"A government-imposed **lower limit** on the price. Examples: agricultural price support programmes and minimum wage legislation."},
    {i:"📈",h:"What happens",p:"At the high floor, **quantity supplied rises** and **quantity demanded falls** → **excess supply**. In the labour market this is **unemployment**."},
    {i:"🌾",h:"Farm case",p:"The government must **buy up the surplus** at the floor price to stop the price collapsing back to equilibrium."}
  ],
  graphs: [mk({
    title:"Slide the floor — is it binding?", hint:"A floor matters only if it is **above** ₹20. Raise it and watch the surplus grow.",
    params:[{k:"f",label:"Price floor",min:6,max:42,step:1,val:30,unit:" ₹"}],
    curves:[{n:"D", f:D, dom:function(){ return [0,100]; }, c:0},{n:"S", f:S, dom:function(){ return [0,100]; }, c:3},{n:"surplus", pts:function(P){ return P.f>20?[[qd(P.f),P.f],[qs(P.f),P.f]]:[[60,20],[60,20]]; }, c:2, w:7}],
    lines:[{h:function(P){ return P.f; }, n:"floor", c:2}],
    pts:[{n:"E", at:function(){ return [60,20]; }, c:1, guide:false}],
    reads:[function(P){ return P.f<=20?"Floor ≤ equilibrium price → NOT binding":"!Binding: supply "+qs(P.f)+" vs demand "+qd(P.f)+" → SURPLUS of "+(qs(P.f)-qd(P.f)); }]
  })],
  cmp: {a:"Price ceiling", b:"Price floor", rows:[["Set relative to p*","Below","Above"],["Creates","Excess demand","Excess supply"],["Protects","Buyers / consumers","Sellers / producers"],["NCERT examples","Wheat, rice, kerosene, sugar","Agricultural support; minimum wage"]]},
  try: {title:"Try this first", q:"A minimum wage is set above the equilibrium wage. What happens in the labour market?", steps:["Supply of labour rises above equilibrium.","Demand for labour falls (labour costlier).","Gap = **excess supply** = unemployment.","Like the farm floor: govt must buy up surplus there."], a:"Excess supply of labour — unemployment."},
  sort: {title:"Ceiling or floor?", cats:["Price ceiling","Price floor"], items:[["Minimum wage legislation",1,"A floor."],["Cap on kerosene price",0,"A ceiling."],["Agricultural price support",1,"A floor."],["Creates a shortage",0,"Excess demand."],["Govt must buy the surplus",1,"Floor."]]},
  defs: [["Price floor","Government-imposed lower limit on price."],["Minimum wage","A floor in the labour market."],["Procurement","Govt buys the surplus to hold the floor."]],
  tf: [["A price floor is set above the equilibrium price.",true,"Otherwise non-binding."],["A price floor creates a shortage.",false,"It creates a **surplus**."],["Agricultural price support is an example of a price floor.",true,"As is minimum wage."]],
  cloze: ["Floor set [[above]] p* → [[excess supply]].","Ceiling ↔ shortage; floor ↔ [[surplus]]."],
  mn: "**Floor = MINIMUM above equilibrium = SURPLUS.** Ceiling ↔ shortage; floor ↔ surplus.",
  traps: ["Floor above p* → surplus; ceiling below p* → shortage — exact mirror.","Minimum wage → unemployment is the *surplus* of labour."]
}
});
})();

Object.assign(INX_DATA, {
"micro-vs-macro": {
  hook: "**Micro = one player, Macro = the whole stadium.** Macro studies the economy by imagining one **representative good** standing in for every commodity.",
  cuet: "First distinction tested in the macro book",
  tiles: [["Micro","Individual agents & markets"],["Macro","Whole economy — aggregates"],["Economic agents","Consumers, producers, govt, banks"],["Adam Smith","Self-interest & markets"]],
  learn: [
    {i:"👤",h:"Economic agents",p:"Individuals or institutions that **take economic decisions** — consumers, producers, and entities like the government, corporations and banks."},
    {i:"🧩",h:"The representative good",p:"If output, prices and employment across many goods tend to **move together**, we can study **one imaginary representative good** whose output, price and employment stand in for the whole economy."},
    {i:"🏛️",h:"Why macro exists",p:"Adam Smith thought self-interested markets make the 'whole' look after itself. But markets sometimes don't exist, fail to reach equilibrium, and society pursues goals (employment, defence, education, health) that need the **aggregate effects of individual decisions modified**."}
  ],
  cmp: {a:"Microeconomics", b:"Macroeconomics", rows:[["Scale","Individual ('micro' = small)","Economy as a whole ('macro' = large)"],["Decision-makers","Consumers, producers, firms","State, RBI, SEBI — public goals"],["Typical question","How does one consumer choose?","Is the price level rising? Is unemployment worsening?"],["Overlap","General equilibrium — all markets","Aggregate effects of those same forces"]]},
  try: {title:"Try this first", q:"One company cuts its workers' wages to raise profit. Micro or macro?", steps:["The company acts for its shareholders — a **micro** decision-maker.","Micro: individual agents maximising own profit or satisfaction.","Macro enters when we ask how it affects **total** employment/demand."], a:"The wage cut itself is microeconomic."},
  sort: {title:"Micro or macro variable?", cats:["Micro","Macro"], items:[["A firm's profit",0,"One firm."],["Inflation rate of the country",1,"Aggregate price level."],["GDP",1,"Aggregate output."],["One consumer's demand for tea",0,"Individual agent."],["Unemployment rate",1,"Aggregate employment."]]},
  tf: [["Macroeconomics studies the economy using a representative good.",true,"NCERT's simplification."],["The RBI and SEBI are macro decision-makers pursuing public goals.",true,"As per NCERT."],["A large company's decision is macroeconomic because the company is large.",false,"It is still a micro agent."]],
  cloze: ["'Micro' means [[small]]; 'macro' means [[large]].","Adam Smith suggested self-interest in markets looks after [[the whole]]."],
  mn: "**Micro = one player. Macro = the whole stadium.**",
  traps: ["Size of the firm doesn't make it macro — the *scale of the question* does.","GDP, inflation and unemployment are macro variables; one firm's profit is not."]
},

"emergence-macro": {
  hook: "**1929 crash → 1936 book → new subject.** The Great Depression broke classical belief in full employment; **Keynes' General Theory (1936)** created macroeconomics.",
  cuet: "Keynes, 1936, Great Depression numbers — near-guaranteed one-liner",
  tiles: [["1929","Great Depression begins"],["3% → 25%","US unemployment, 1929–33"],["−33%","Fall in US aggregate output"],["1936","Keynes' General Theory"]],
  learn: [
    {i:"📘",h:"Classical tradition",p:"Before Keynes, economists believed markets self-correct: **all workers willing to work find jobs; all factories run at full capacity**."},
    {i:"📉",h:"The Great Depression",p:"USA, 1929–1933: unemployment rose from **3% to 25%**; aggregate output fell by about **33%**. Demand was low, factories idle, jobs lost — effects spread beyond Europe and North America."},
    {i:"💡",h:"Keynes",p:"British economist **John Maynard Keynes** published *The General Theory of Employment, Interest and Money* in **1936**, examining the economy in its entirety. **Macroeconomics emerged as a separate branch.**"}
  ],
  charts: [
    {type:"col", title:"US unemployment rate", unit:" %", min:0, max:30, d:[["1929",3,"Before the Depression"],["1933",25,"Peak of the Great Depression"]], cc:["var(--teal)","var(--error)"]},
    {type:"donut", title:"What happened to US output, 1929–33", unit:" %", center:["−33%","aggregate output"], d:[["Fall in aggregate output",33,"About one-third of output lost"],["Output retained",67,"Worked out as 100 − 33"]], cc:["var(--error)","var(--line)"]}
  ],
  steps: {title:"Timeline", items:[["Before 1929","Classical view: markets clear; full employment is normal."],["1929","The Great Depression begins."],["1929–33","Unemployment 3% → 25% (USA); output falls ~33%."],["1936","Keynes publishes *The General Theory of Employment, Interest and Money*."],["After","Macroeconomics becomes a separate branch."]]},
  try: {title:"Try this first", q:"Before 1936 most economists thought every willing worker would find employment. Which event proved this wrong?", steps:["Classical economists assumed markets always clear.","The **Great Depression** (from 1929) saw unemployment rise 3% → 25%.","Unemployment could be long-lasting.","Keynes then published the General Theory (1936)."], a:"The Great Depression."},
  defs: [["Classical tradition","Belief that markets clear and full employment is normal."],["Great Depression","1929–33 slump: US unemployment 3% → 25%, output −33%."],["The General Theory","Keynes' 1936 book that founded macroeconomics."]],
  tf: [["Keynes published The General Theory in 1936.",true,"Macroeconomics emerged after it."],["US unemployment rose from 25% to 3% during the Great Depression.",false,"From **3% to 25%**."],["Classical economists believed unemployment was normal and permanent.",false,"They believed in full employment."]],
  cloze: ["Keynes published [[The General Theory of Employment, Interest and Money]] in [[1936]].","US output fell about [[33%]] between 1929 and 1933."],
  mn: "**1929 crash → 1936 book → new subject.**",
  traps: ["Keep 3% → 25% in the right order.","Exact title includes 'Employment, Interest and Money'."]
},

"capitalist-economy": {
  hook: "A **capitalist economy** needs three things: **private ownership of production, output sold in the market, labour hired for a wage.** Miss any one and it's not capitalist.",
  cuet: "3-criteria definition: favourite fact-recall",
  tiles: [["3","Defining characteristics"],["Rent","Reward of land"],["Interest","Reward of capital"],["Wages · Profit","Labour · entrepreneur"]],
  learn: [
    {i:"🔑",h:"The three criteria",l:["**Private ownership** of means of production","**Production for sale** in the market","**Sale and purchase of labour services at a price** — the wage rate"]},
    {i:"🏭",h:"The firm and its factors",p:"An entrepreneur hires **wage labour, capital and land**, produces and sells output. Revenue pays **rent, interest, wages** — the rest is **profit**."},
    {i:"🏗️",h:"Investment expenditure",p:"Profits used to buy **new machinery or build factories** — expenses that raise productive capacity."}
  ],
  table: {title:"Factors of production and their payments", head:["Factor","Earns"], rows:[["Land (natural resources)","Rent"],["Capital","Interest"],["Labour","Wages"],["Entrepreneurship (residual)","Profit"]]},
  try: {title:"Try this first", q:"A family farms tribe-owned land, consuming most of what it grows, without hired labour. Capitalist unit?", steps:["No private ownership (tribal ownership).","Not mainly produced for sale.","Little wage labour.","All three criteria fail → **not capitalist**."], a:"No."},
  sort: {title:"Does it meet the capitalist criterion?", cats:["Capitalist feature","Not a capitalist feature"], items:[["Private ownership of factories",0,"Criterion (a)."],["Output sold in markets",0,"Criterion (b)."],["Workers paid a wage rate",0,"Criterion (c)."],["Land owned collectively by a tribe",1,"No private ownership."],["Output mostly consumed by the producer's family",1,"Not for sale."]]},
  defs: [["Capitalist economy","Private ownership + production for market sale + wage labour."],["Wage rate","Price of labour services."],["Investment expenditure","Spending on machines/factories to raise capacity."]],
  tf: [["A capitalist economy requires production for sale in the market.",true,"Criterion (b)."],["Capital earns wages.",false,"Capital earns **interest**; labour earns wages."],["This book's analysis applies to all non-capitalist units.",false,"NCERT says it does **not**."]],
  cloze: ["Land earns [[rent]], capital earns [[interest]], labour earns [[wages]]; the residual is [[profit]]."],
  mn: "**Private ownership + Market sale + Wage labour.**",
  traps: ["Profit is the *entrepreneur's residual* — not a factor payment like rent/wage/interest.","Many developing countries have a capitalist sector alongside others."]
},

"four-sectors": {
  hook: "Every macro model tracks money and goods among four players: **Households, Firms, Government, External sector (H-F-G-E).**",
  cuet: "'Name the four sectors' / 'which sector does X belong to'",
  tiles: [["H","Households"],["F","Firms"],["G","Government"],["E","External sector"]],
  learn: [
    {i:"🏠",h:"Households",p:"Consume, save, pay taxes, and **supply factors of production** (labour, land, capital) to firms."},
    {i:"🏭",h:"Firms",p:"Hire factors, produce output, sell it to earn profit."},
    {i:"🏛️",h:"Government",p:"Frames and enforces laws, delivers justice, **produces** some output, imposes **taxes**, spends on infrastructure, schools and health."},
    {i:"🌐",h:"External sector",p:"The rest of the world — linked via **exports, imports and capital flows**. It turns a closed economy into an **open** one."}
  ],
  flow: {title:"Money and goods move between sectors", loop:true, items:[["Households","Supply labour, land, capital; earn wages, rent, interest, profit"],["Firms","Produce and sell goods and services"],["Government","Taxes in, public services out"],["External sector","Exports, imports, capital flows"]]},
  sort: {title:"Which sector?", cats:["Households","Firms","Government","External sector"], items:[["Supplies labour and earns wages",0,"Households."],["Hires factors of production to produce output",1,"Firms."],["Imposes taxes and builds schools",2,"Government."],["Exports and imports of goods",3,"External sector."],["Capital flowing in from abroad",3,"External sector."]]},
  try: {title:"Try this first", q:"A worker earns a salary from a private firm and pays income tax. Which sectors does she connect?", steps:["As a worker: **household** sector.","Her employer: a **firm**.","The tax goes to the **government**.","The external sector isn't involved here."], a:"Households — Firms — Government."},
  defs: [["Households","Consume, save, supply factors."],["Firms","Produce and sell goods and services."],["Government","Makes laws, taxes, provides services."],["External sector","Rest of the world: exports, imports, capital flows."]],
  tf: [["The external sector converts a closed economy into an open one.",true,"Exports, imports, capital flows."],["Households only consume and never supply anything.",false,"They supply labour, land and capital."],["The government sector can also produce output.",true,"As per NCERT."]],
  cloze: ["The four sectors: [[Households]], [[Firms]], [[Government]], [[External sector]]."],
  mn: "**H-F-G-E.** The first three = domestic economy; E turns it into an open economy.",
  traps: ["Households earn rent, interest, wages *and* profit.","Capital inflows/outflows belong to the external sector."]
}
});

Object.assign(INX_DATA, {
"goods": {
  hook: "**Final** goods leave the economic flow for good; **intermediate** goods are used up in making something else. The label depends on **economic use, not the object** — the same tea leaves can be either.",
  cuet: "Highest-frequency classification question",
  tiles: [["Final","Meant for final use — counted in GDP"],["Intermediate","Raw material / input — NOT counted"],["Capital good","Firm-bought durable that isn't transformed"],["Consumer durable","Household-bought durable (TV, car)"]],
  learn: [
    {i:"🧵",h:"The cotton chain",p:"Cotton → yarn → cloth → shirt → consumer. Every sale up to the last is an **intermediate good**; only the sale to the **final consumer** is a **final good**."},
    {i:"🍵",h:"Same object, different fate",p:"Tea leaves bought by a **household** (to brew at home) = final good. Tea leaves bought by a **restaurant** that brews and sells = intermediate good. 'Cooking at home is not an economic activity.'"},
    {i:"➕",h:"Why it matters",p:"Intermediate goods' value is already inside the final good's price. Counting both = **double counting**, which inflates output."},
    {i:"🏷️",h:"Types of final goods",l:["**Consumption goods** — food, clothing, recreation services (used up when bought)","**Capital goods** — tools, machines; durable, bought by firms; not transformed in production","**Consumer durables** — TVs, cars, home computers; durable, bought by households"]}
  ],
  flow: {title:"The cotton chain — where does 'final' begin?", items:[["Cotton","Grown by the farmer → intermediate"],["Yarn","Spinning mill → intermediate"],["Cloth","Textile mill → intermediate"],["Clothing","Tailoring unit → intermediate until sold"],["Consumer","Final use → FINAL GOOD"]]},
  sort: {title:"Final good or intermediate good?", cats:["Final good","Intermediate good"], items:[["Tea leaves bought by a household to brew at home",0,"Bought for direct use."],["Tea leaves bought by a restaurant to brew and sell",1,"Transformed and resold."],["Raw cotton bought by a spinning mill",1,"Becomes yarn."],["A finished shirt bought by a customer",0,"Personal use."],["Steel sheets bought by a car manufacturer",1,"Raw material."],["A new car bought by a household",0,"Final (a consumer durable)."],["Sugar bought by a bakery to bake cakes",1,"Input for cakes."],["A packet of biscuits bought by a household",0,"Final consumption."]]},
  cmp: {a:"Capital good", b:"Consumer durable", rows:[["Buyer","Business / producing enterprise","Household"],["Purpose","Enables further production","Satisfies wants over a long life"],["Examples","Tools, implements, machines","TV sets, automobiles, home computers"],["Durable?","Yes","Yes"]]},
  try: {title:"Try this first", q:"A farmer's cotton becomes yarn → cloth → shirt sold to a customer. At which point does it become a final good?", steps:["Every sale feeding another producer is intermediate.","Only the last sale — to the customer who won't transform it — is final.","'Final' depends on use, not on the object.","Proof: tea leaves are final for a household but intermediate for a restaurant."], a:"At the sale to the final consumer."},
  defs: [["Final good","Meant for final use; passes through no more production stages."],["Intermediate good","Used as input to produce another good; excluded from GDP."],["Capital goods","Durable goods used in production, not themselves transformed."],["Consumer durables","Durable goods bought by households for ultimate consumption."],["Double counting","Counting the same value more than once."]],
  tf: [["A good's classification as final/intermediate depends on its physical nature.",false,"It depends on its **economic use**."],["Intermediate goods are excluded from GDP to avoid double counting.",true,"Their value is in the final good."],["A computer bought by a household is a capital good.",false,"A **consumer durable**; the buyer decides."]],
  cloze: ["Only [[final]] goods are counted in GDP; intermediate goods are excluded to avoid [[double counting]]."],
  mn: "**Ask WHO buys it.** Firm + durable + not transformed → capital good. Household + durable → consumer durable. Same object, different buyer, different label.",
  traps: ["Same item (laptop, vehicle) can be capital good or consumer durable — buyer decides.","'Cooking at home' isn't an economic activity, so household tea leaves stay final."]
},

"stocks-flows": {
  hook: "**Stock = photograph** (at a point in time). **Flow = video** (over a period). If the number needs a time period to make sense, it's a **flow**.",
  cuet: "Assertion / true-false pair",
  tiles: [["Stock","At a point in time"],["Flow","Over a period of time"],["Wealth · capital","Stocks"],["Income · output","Flows"]],
  learn: [
    {i:"🚰",h:"Tap and tank",p:"Water **flowing in per minute** = flow. Water **in the tank right now** = stock."},
    {i:"🔗",h:"A stock can change",p:"The **change** in a stock over a period is itself a **flow** — e.g. change in inventories, or net investment."},
    {i:"🛠️",h:"A machine's double life",p:"A machine can be part of the **capital stock** for many years, but part of the **flow of new machines** only in the single year it's installed."}
  ],
  cmp: {a:"Stock", b:"Flow", rows:[["Defined","At a particular point in time","Over a period of time"],["Examples","Capital, wealth, inventory, water in the tank","Income, output, profit, investment, water entering per minute"],["Time needed?","No — 'as on 31 March'","Yes — 'during the year'"]]},
  sort: {title:"Stock or flow?", cats:["Stock","Flow"], items:[["Wealth of a household",0,"At a point in time."],["Income earned in a year",1,"Over a period."],["Capital of a firm on 31 March",0,"Point in time."],["New machines added this year",1,"Net investment — flow."],["Inventories on 31 March",0,"Stock."],["Profit during the quarter",1,"Flow."]]},
  try: {title:"Try this first", q:"Water enters a tank at 10 litres per minute; the tank holds 500 litres now. Which is the stock, which is the flow?", steps:["10 litres **per minute** needs a time period → flow.","500 litres 'right now' → stock.","Change in the stock over time = a flow."], a:"Stock = 500 litres; flow = 10 litres per minute."},
  defs: [["Stock","A variable defined at a particular point in time."],["Flow","A variable defined over a period of time."],["Net investment","A flow — the change in the capital stock."]],
  tf: [["Income is a stock variable.",false,"Income is a **flow**."],["Wealth is a stock variable.",true,"Measured at a point in time."],["A change in inventories is a flow.",true,"The change in a stock."]],
  cloze: ["[[Stock]] is defined at a point in time; [[flow]] is defined over a period."],
  mn: "**STOCK = a photograph. FLOW = a video.** If it needs a time period, it's a flow.",
  traps: ["Inventory is a stock; *change in inventory* is a flow.","'Per year' / 'per month' in the number → flow."]
},

"investment-depreciation": {
  hook: "**Net Investment = Gross Investment − Depreciation.** Gross investment = fixed business + residential + inventory. And depreciation is **only planned wear-and-tear**.",
  cuet: "'Which is NOT depreciation?' and NI = GI − D",
  tiles: [["NI = GI − D","Net Investment identity"],["3 types","Fixed business · Residential · Inventory"],["D = cost ÷ life","Depreciation"],["Earthquake","NOT depreciation"]],
  learn: [
    {i:"🏗️",h:"Gross investment",p:"That part of final output that comprises **capital goods**. Three types: **fixed business investment** (machinery, plant, tools), **residential investment** (new housing), **inventory investment** (change in stock of unsold goods; can be negative)."},
    {i:"👟",h:"Depreciation",p:"Regular **wear and tear** of capital, deducted from gross investment. An **accounting concept** assuming a fixed life (e.g. 20 years) and spreading cost evenly. **Sudden, unplanned** destruction (accident, earthquake) is a **capital loss**, not depreciation."},
    {i:"🚫",h:"Investment ≠ everyday investment",p:"For economists, investment = **capital formation** — a gross or net addition to capital stock — not buying shares or financial assets."},
    {i:"⏳",h:"Consumption–investment trade-off",p:"More capital goods now → fewer consumer goods now, but higher future productivity and consumption."}
  ],
  formula: [{title:"Net investment", eq:"Net Investment = Gross Investment − Depreciation"},{title:"Depreciation", eq:"Depreciation = Cost of the good ÷ Years of useful life"}],
  calcs: [{title:"Net investment & depreciation", inputs:[{k:"gi",label:"Gross investment (₹ crore)",min:0,max:500,step:10,val:200},{k:"cost",label:"Cost of a machine (₹ crore)",min:0,max:200,step:10,val:100},{k:"life",label:"Useful life (years)",min:1,max:40,step:1,val:20}], outs:[{label:"Depreciation per year", f:function(P){ return P.cost/P.life; }},{label:"Net investment (if this is all the depreciation)", f:function(P){ return P.gi-P.cost/P.life; }}]}],
  try: {title:"Try this first", q:"Shoes wear out gradually over two years. A factory burns down in an earthquake. Both depreciation?", steps:["Shoes: planned, expected wear and tear → **depreciation**.","Earthquake: sudden, unplanned → a **capital loss**.","Depreciation = cost ÷ useful life.","NI = GI − Depreciation."], a:"Only the shoes' wear-and-tear is depreciation."},
  sort: {title:"Which type of gross investment?", cats:["Fixed business","Residential","Inventory"], items:[["A firm buys new machinery",0,"Fixed business."],["A family builds a new house",1,"Residential."],["Unsold finished goods pile up",2,"Inventory."],["A firm installs new tools in its plant",0,"Fixed business."],["A real-estate firm builds flats",1,"Residential."]]},
  tf: [["Net investment = gross investment − depreciation.",true,"Core identity."],["A factory destroyed in an earthquake counts as depreciation.",false,"Unplanned loss — not depreciation."],["Buying shares is 'investment' in the national-income sense.",false,"Investment = **capital formation**."]],
  cloze: ["Net Investment = [[Gross Investment]] − [[Depreciation]].","Depreciation = cost ÷ [[years of useful life]]."],
  mn: "**Depreciation = planned wear & tear only.** Sudden destruction = capital loss.",
  traps: ["Inventory investment can be negative (decumulation).","Depreciation is an accounting concept, not necessarily actual spending each year."]
},

"circular-flow": {
  hook: "In a simple two-sector economy income goes **round and round**: the **same rupee** can be measured at **A (expenditure), B (product) or C (income)** — all give the same number.",
  cuet: "A / B / C point identification",
  tiles: [["A","Expenditure method — spending firms receive"],["B","Product method — value of goods produced"],["C","Income method — factor payments"],["A = B = C","All give the same GDP"]],
  learn: [
    {i:"🔄",h:"Two sectors",p:"Households supply **labour, capital, entrepreneurship, land**; firms pay **wage, interest, profit, rent**. Households spend their **entire income** on domestic firms' output."},
    {i:"📍",h:"Three measuring points",l:["**A**: aggregate spending that firms receive (Expenditure)","**B**: aggregate value of final goods produced (Product)","**C**: sum total of factor payments (Income)"]},
    {i:"🔁",h:"A neat result",p:"If households spend more than their income (by borrowing), firms produce and pay out more, so income rises **exactly by the extra spending**. A rise at one point eventually raises every point."}
  ],
  flow: {title:"Circular flow in a simple economy", loop:true, items:[["Households","Own factors; spend their income"],["A: Expenditure","Spending flows to firms"],["Firms","Produce goods and services"],["B: Product","Goods flow back to households"],["C: Income","Wages, interest, profit, rent paid to households"]]},
  table: {title:"Factor and its reward", head:["Factor of production","Reward"], rows:[["Labour","Wage"],["Capital","Interest"],["Entrepreneurship","Profit"],["Land","Rent"]]},
  try: {title:"Try this first", q:"In a simple two-sector economy, can you measure the economy's income by spending, or must you use factor payments?", steps:["Point A: spending to firms = **Expenditure Method**.","Point B: goods produced = **Product Method**.","Point C: factor payments = **Income Method**.","The same rupee circulates, so A = B = C."], a:"Any of them — all three give the same number."},
  sort: {title:"Which point / method?", cats:["A — Expenditure","B — Product","C — Income"], items:[["Aggregate spending firms receive",0,"A."],["Aggregate value of final goods produced",1,"B."],["Sum of wages, interest, profit and rent",2,"C."],["C + I + G + X − M",0,"Expenditure."]]},
  defs: [["Circular flow","Income moving in a circle between households and firms."],["Point A","Where aggregate expenditure is measured."],["Point B","Where value of output is measured."],["Point C","Where factor payments are measured."]],
  tf: [["In the simple economy all three methods give the same result.",true,"Same rupee in a circle."],["Households save part of their income in the simplest circular flow.",false,"They spend **all** of it."],["Wage, interest, profit, rent are measured at point C.",true,"The income method."]],
  cloze: ["A = [[Expenditure]], B = [[Product]], C = [[Income]]."],
  mn: "**A-B-C = Amount spent → goods Back → Cash to factors.** Same rupee, measured three times.",
  traps: ["The circular flow holds because every payment is someone's income.","Don't forget — more complex economies add G, savings, foreign trade."]
},

"product-method": {
  hook: "**Count what every firm ADDS, not what it produces.** Value added = output − intermediate goods. GDP = Σ GVA. Don't count the wheat twice!",
  cuet: "Farmer–baker numerical: almost every year",
  tiles: [["VA","Output − intermediate goods"],["₹250","Farmer ₹100 + baker ₹150"],["NVA","GVA − depreciation"],["ΔInventory","Production − sales"]],
  learn: [
    {i:"🌾",h:"Double counting",p:"Farmers produce ₹100 of wheat; sell ₹50 to bakers who make ₹200 of bread. Adding 100 + 200 = ₹300 counts the ₹50 wheat **twice**."},
    {i:"➖",h:"Value added",p:"Net contribution of a firm = **value of production − value of intermediate goods used**. Farmer: 100 − 0 = 100. Baker: 200 − 50 = 150. **GDP = ₹250.**"},
    {i:"📦",h:"Inventory",p:"Stock of unsold goods carried from one year to the next. **Change in inventories = production − sales** — a form of investment, planned or unplanned."},
    {i:"👕",h:"Shirt factory (NCERT)",l:["Sales fall short (600 vs 1000): **unplanned accumulation**","Sales exceed plan (1,050): **unplanned decumulation**","Firm raises stock 100→200 deliberately: **planned accumulation**","Firm cuts stock 100→25 deliberately: **planned decumulation**"]}
  ],
  formula: [{title:"GDP from value added", eq:"GDP ≡ Σ GVAᵢ     ·     GVAᵢ ≡ Salesᵢ + ΔInventoriesᵢ − Intermediate goods usedᵢ"},{title:"Net value added", eq:"NVA = GVA − Depreciation"},{title:"Inventory change", eq:"ΔInventories ≡ Production − Sales"}],
  calcs: [{title:"Value-added calculator (farmer → baker)", hint:"Defaults: NCERT's example.", inputs:[{k:"a",label:"Farmer's output (₹)",min:0,max:300,step:10,val:100},{k:"m",label:"Wheat sold to the baker (₹)",min:0,max:300,step:10,val:50},{k:"b",label:"Baker's output (₹)",min:0,max:500,step:10,val:200}], outs:[{label:"Farmer's value added", f:function(P){ return P.a; }},{label:"Baker's value added", f:function(P){ return P.b-P.m; }},{label:"GDP (value added)", f:function(P){ return P.a+P.b-P.m; }},{label:"Wrong answer (double counting)", f:function(P){ return P.a+P.b; }}]},{title:"GVA and NVA of one firm", hint:"NCERT-style: output ₹100, intermediate goods ₹20, depreciation ₹10.", inputs:[{k:"o",label:"Output (₹)",min:0,max:300,step:10,val:100},{k:"i",label:"Intermediate goods (₹)",min:0,max:300,step:10,val:20},{k:"d",label:"Depreciation (₹)",min:0,max:100,step:5,val:10}], outs:[{label:"GVA", f:function(P){ return P.o-P.i; }},{label:"NVA", f:function(P){ return P.o-P.i-P.d; }}]},{title:"Change in inventories", inputs:[{k:"p",label:"Production (units)",min:0,max:2000,step:50,val:1000},{k:"s",label:"Sales (units)",min:0,max:2000,step:50,val:600}], outs:[{label:"Change in inventories", f:function(P){ return P.p-P.s; }},{label:"Meaning", f:function(P){ var c=P.p-P.s; return c>0?"Accumulation":c<0?"Decumulation":"No change"; }}], note:"Production 1,000, sales 600 → 400 shirts pile up (NCERT's unplanned accumulation)."}],
  charts: [{type:"donut", title:"GDP = ₹250: who adds the value?", unit:" ₹", center:["₹250","GDP"], d:[["Farmer's value added",100],["Baker's value added",150,"₹200 output − ₹50 wheat input"]], cc:["var(--teal)","var(--coral)"]}],
  try: {title:"Try this first", q:"Farmers make ₹100 of wheat (no inputs), sell ₹50 to bakers who make ₹200 of bread. Is total output ₹300?", steps:["100 + 200 counts the ₹50 wheat twice.","Farmer VA = 100 − 0 = 100; baker VA = 200 − 50 = 150.","GDP = 100 + 150 = **₹250**."], a:"No — ₹250."},
  sort: {title:"Inventory movement (shirt factory)", cats:["Unplanned accumulation","Unplanned decumulation","Planned accumulation","Planned decumulation"], items:[["Expected to sell 1,000, sold only 600",0,"400 shirts pile up."],["Expected to sell 1,000, sold 1,050",1,"Stock drained faster."],["Firm produces 1,100 on purpose to raise stock 100 → 200",2,"Deliberate."],["Firm produces 925 on purpose to cut stock 100 → 25",3,"Deliberate."]]},
  defs: [["Value added","Value of production − value of intermediate goods used."],["GVA","Gross value added (before depreciation)."],["NVA","GVA − depreciation."],["Inventory","Stock of unsold goods carried over; a stock variable."]],
  tf: [["GDP is the sum of gross value added of all firms.",true,"The product method."],["Value added = sales − intermediate goods, ignoring inventory change.",false,"GVA = sales + ΔInventory − intermediate goods."],["Inventory is a flow variable.",false,"Inventory is a **stock**; its change is a flow."]],
  cloze: ["Value added = value of [[production]] − value of [[intermediate goods]].","Change in inventories = production − [[sales]]."],
  mn: "**Product = what firms MAKE.** PEI: Product = Expenditure = Income.",
  traps: ["Subtract intermediate goods once — not twice.","Planned vs unplanned depends on whether the firm *chose* the stock change."]
},

"expenditure-method": {
  hook: "**GDP = C + I + G + X − M.** The classic trap: forgetting **−M**. Count only final spending on **domestic** goods.",
  cuet: "Don't forget the −M: a classic one-mark trap",
  tiles: [["C","Consumption"],["I","Investment — most unstable"],["G","Government (consumption + investment)"],["X − M","Net exports"]],
  learn: [
    {i:"🛒",h:"The components",l:["**C** — final consumption expenditure","**I** — final investment expenditure on capital goods","**G** — government spending (consumption + investment)","**X** — export revenues earned abroad","**M** — imports, **deducted** (not spent on domestic firms)"]},
    {i:"⚠️",h:"Why −M?",p:"C+I+G+X counts spending on foreign goods too. Imports are spending that leaked abroad — subtract to count only **domestically produced** output."},
    {i:"🚫",h:"Final spending only",p:"Spending between firms on intermediate goods is already inside the final price — don't count it again."}
  ],
  formula: [{title:"Expenditure method", eq:"GDP ≡ C + I + G + X − M"}],
  calcs: [{title:"GDP from expenditure", inputs:[{k:"c",label:"C — Consumption (₹ crore)",min:0,max:1000,step:10,val:600},{k:"i",label:"I — Investment",min:0,max:500,step:10,val:200},{k:"g",label:"G — Government",min:0,max:500,step:10,val:150},{k:"x",label:"X — Exports",min:0,max:400,step:10,val:100},{k:"m",label:"M — Imports",min:0,max:400,step:10,val:80}], outs:[{label:"GDP", f:function(P){ return P.c+P.i+P.g+P.x-P.m; }},{label:"Net exports (X − M)", f:function(P){ return P.x-P.m; }},{label:"If −M forgotten (wrong)", f:function(P){ return P.c+P.i+P.g+P.x; }}], note:"Slide imports up and see how the wrong formula drifts away from true GDP."}],
  try: {title:"Try this first", q:"A student writes GDP = C + I + G + X. What is wrong?", steps:["C+I+G+X counts spending on domestic **and foreign** goods.","GDP counts only goods produced **within the domestic economy**.","Imports leaked abroad → must be subtracted."], a:"The −M is missing."},
  sort: {title:"Which component?", cats:["C","I","G","X","M (deduct)"], items:[["A household buys food",0,"Consumption."],["A firm buys a new machine",1,"Investment."],["The government builds a school",2,"Government."],["India sells software abroad",3,"Exports."],["Households buy a foreign-made phone",4,"Imports — deducted."]]},
  defs: [["C","Final consumption expenditure of households."],["I","Final investment expenditure on capital goods."],["G","Government expenditure (consumption + investment)."],["X − M","Net exports."]],
  tf: [["Investment (I) is the most unstable component of expenditure.",true,"NCERT flags it."],["GDP = C + I + G + X.",false,"Must subtract **M**."],["Spending between firms on intermediate goods is included in the expenditure method.",false,"Only **final** spending."]],
  cloze: ["GDP ≡ [[C]] + [[I]] + [[G]] + [[X]] − [[M]]."],
  mn: "**Don't forget the −M!** Imports left the domestic economy.",
  traps: ["Government spending includes both consumption and investment.","Intermediate sales between firms are never counted."]
},

"income-method": {
  hook: "**GDP = W + P + In + R** — add up every rupee paid out to the four factors of production. Product = Expenditure = Income.",
  cuet: "Factor-income calculation; match method to what it sums",
  tiles: [["W","Wages & salaries"],["P","Profits"],["In","Interest"],["R","Rent"]],
  learn: [
    {i:"💼",h:"Factor payments",p:"Households own factors and get **wages (labour), interest (capital), profit (entrepreneurship), rent (land)**. Summing them measures GDP at **Point C**."},
    {i:"🔺",h:"Three vantage points",p:"Product (B), Expenditure (A) and Income (C) all give the **same GDP** — the PEI wheel."}
  ],
  formula: [{title:"Income method", eq:"GDP ≡ W + P + In + R"},{title:"The master identity", eq:"GDP ≡ ΣGVAᵢ ≡ C + I + G + X − M ≡ W + P + In + R"}],
  calcs: [{title:"GDP from factor incomes", hint:"Defaults: NCERT's Firms A & B (A: wages 20, profit 30; B: wages 60, profit 90).", inputs:[{k:"w",label:"Wages (₹)",min:0,max:300,step:10,val:80},{k:"p",label:"Profits (₹)",min:0,max:300,step:10,val:120},{k:"i",label:"Interest (₹)",min:0,max:100,step:5,val:0},{k:"r",label:"Rent (₹)",min:0,max:100,step:5,val:0}], outs:[{label:"GDP", f:function(P){ return P.w+P.p+P.i+P.r; }}]}],
  table: {title:"The three methods compared", head:["Method","What is summed","Point","Formula"], rows:[["Product","Gross value added of every firm","B","ΣGVA"],["Expenditure","Final spending received by firms","A","C+I+G+X−M"],["Income","Factor payments to households","C","W+P+In+R"]], hl:[2]},
  try: {title:"Try this first", q:"Firm A: wages ₹20, profit ₹30. Firm B: wages ₹60, profit ₹90. Does factor income also equal ₹200?", steps:["Firm A: 20 + 30 = 50.","Firm B: 60 + 90 = 150.","Total = **₹200** — same as product and expenditure methods."], a:"Yes — ₹200."},
  sort: {title:"Which method sums this?", cats:["Product","Expenditure","Income"], items:[["Gross value added of every firm",0,"Product method."],["Wages + profits + interest + rent",2,"Income method."],["C + I + G + X − M",1,"Expenditure method."],["Final spending received by firms",1,"Expenditure."]]},
  tf: [["GDP measured by the income method equals GDP by the product method.",true,"Same circular flow."],["Rent is not part of the income method.",false,"It is one of W, P, In, R."],["The income method sums factor payments to households.",true,"Point C."]],
  cloze: ["GDP ≡ [[W]] + [[P]] + [[In]] + [[R]]."],
  mn: "**PEI wheel: Product = Expenditure = Income** — three questions on the same rupee.",
  traps: ["Don't match 'Income' to expenditure on final goods.","Profit is the residual — still a factor income."]
},

"factor-cost-prices": {
  hook: "**Factor cost → Basic price → Market price.** Each step only **adds a tax**: FC + net production taxes = BP; BP + net product taxes = MP.",
  cuet: "Order FC < BP < MP; which taxes belong where",
  tiles: [["FC","What producer actually receives"],["BP","FC + net production taxes"],["MP","BP + net product taxes"],["Since 2015","CSO reports GVA at basic prices, GDP at market prices"]],
  learn: [
    {i:"🌱",h:"Factor cost",p:"Includes only **payments to factors**, no tax."},
    {i:"🏭",h:"Basic prices",p:"Factor cost + **production taxes** (less production subsidies) — e.g. land revenue, stamp and registration fee."},
    {i:"🏪",h:"Market prices",p:"Basic prices + **product taxes** (less product subsidies) — e.g. excise, service tax, export/import duties. This is what the consumer pays."}
  ],
  formula: [{title:"Building up", eq:"GVA(FC) + Net production taxes = GVA(BP)     ·     GVA(BP) + Net product taxes = GVA(MP)"}],
  calcs: [{title:"From factor cost to market price", hint:"Defaults: ₹1,000 + ₹100 production taxes + ₹150 product taxes (illustrative).", inputs:[{k:"fc",label:"Factor cost (₹)",min:0,max:2000,step:50,val:1000},{k:"pt",label:"Net production taxes (₹)",min:-200,max:500,step:10,val:100},{k:"qt",label:"Net product taxes (₹)",min:-200,max:500,step:10,val:150}], outs:[{label:"Basic price", f:function(P){ return P.fc+P.pt; }},{label:"Market price", f:function(P){ return P.fc+P.pt+P.qt; }}]}],
  charts: [{type:"col", title:"Same output, three price tags", unit:" ₹", min:0, max:1400, d:[["Factor cost",1000],["Basic price",1100,"+ ₹100 net production taxes"],["Market price",1250,"+ ₹150 net product taxes"]], cc:["var(--teal)","var(--warning)","var(--coral)"], note:"Numbers are illustrative."}],
  try: {title:"Try this first", q:"Producer receives ₹1,000; govt adds ₹100 production taxes and ₹150 product taxes. What does the consumer pay?", steps:["Factor cost = 1,000.","Basic price = 1,000 + 100 = 1,100.","Market price = 1,100 + 150 = **1,250**."], a:"₹1,250."},
  sort: {title:"Which price concept?", cats:["Factor cost","Basic price","Market price"], items:[["Includes only payments to factors",0,"No tax."],["Includes production taxes but not product taxes",1,"In between."],["Includes excise and service tax",2,"Product taxes."],["What the final consumer pays",2,"Market price."],["Land revenue and stamp duty are the taxes added",1,"Production taxes → basic price."]]},
  tf: [["Market price ≥ basic price ≥ factor cost (with positive net taxes).",true,"Price only grows as taxes are added."],["Basic price includes product taxes.",false,"Only **production** taxes."],["Since 2015 India reports GDP at factor cost as the headline measure.",false,"GVA at basic prices and GDP at market prices."]],
  cloze: ["FC + net production taxes = [[basic price]]; basic price + net product taxes = [[market price]]."],
  mn: "**FC → BP → MP** — the price grows as taxes are added, like GST on a restaurant bill.",
  traps: ["Production taxes (land revenue, stamp duty) vs product taxes (excise, service tax, duties).","Subsidies are subtracted at each stage."]
},

"aggregate-ladder": {
  hook: "**GDP → GNP → NNP → National Income → Personal Income → Personal Disposable Income.** Only the first step **adds** (NFIA); the rest subtract — plus one sneaky add-back (transfers).",
  cuet: "The single most-tested numeric chain",
  tiles: [["GNP","GDP + NFIA"],["NNP","GNP − Depreciation"],["NI","NNP(MP) − Net indirect taxes"],["PDI","PI − personal taxes − non-tax payments"]],
  learn: [
    {i:"🌍",h:"GDP → GNP",p:"**Add Net Factor Income from Abroad (NFIA)**: incomes earned abroad by residents minus incomes earned here by foreigners."},
    {i:"🔧",h:"GNP → NNP",p:"**Subtract depreciation** — wear and tear isn't anyone's income."},
    {i:"🏦",h:"NNP(MP) → NI",p:"**Subtract net indirect taxes** (indirect taxes − subsidies) to get NNP at factor cost = **National Income**."},
    {i:"🏠",h:"NI → PI",p:"Subtract undistributed profits, net interest paid by households and corporate tax; **add transfer payments** (pensions, scholarships) from government and firms."},
    {i:"💳",h:"PI → PDI",p:"Subtract personal tax payments and non-tax payments → money truly **disposable**.",wide:true}
  ],
  formula: [{title:"The ladder", eq:"GNP = GDP + NFIA  ·  NNP = GNP − D  ·  NI = NNP(MP) − NIT  ·  PI = NI − UP − NIH − CT + TrH  ·  PDI = PI − PTP − NP"}],
  flow: {title:"NCERT Fig. 2.3 — the ladder, step by step", items:[["GDP(MP)","Start"],["+ NFIA → GNP","Add net factor income from abroad"],["− D → NNP(MP)","Subtract depreciation"],["− NIT → NI","Subtract net indirect taxes (= NNP at factor cost)"],["− UP − NIH − CT + TrH → PI","Remove retained/diverted incomes; add transfers"],["− PTP − NP → PDI","Personal taxes & non-tax payments"]]},
  calcs: [{title:"GDP → National Income", hint:"Defaults: GDP ₹2,000 cr, NFIA −40, depreciation 150, net indirect taxes 210.", inputs:[{k:"g",label:"GDP at market price (₹ cr)",min:500,max:5000,step:50,val:2000},{k:"n",label:"NFIA",min:-200,max:200,step:10,val:-40},{k:"d",label:"Depreciation",min:0,max:500,step:10,val:150},{k:"t",label:"Net indirect taxes",min:0,max:500,step:10,val:210}], outs:[{label:"GNP(MP)", f:function(P){ return P.g+P.n; }},{label:"NNP(MP)", f:function(P){ return P.g+P.n-P.d; }},{label:"National Income (NNP at FC)", f:function(P){ return P.g+P.n-P.d-P.t; }}]},{title:"National Income → Personal Disposable Income", inputs:[{k:"ni",label:"National Income",min:500,max:5000,step:50,val:1600},{k:"up",label:"Undistributed profits",min:0,max:300,step:10,val:50},{k:"nih",label:"Net interest paid by households",min:0,max:200,step:10,val:20},{k:"ct",label:"Corporate tax",min:0,max:300,step:10,val:60},{k:"tr",label:"Transfer payments to households",min:0,max:300,step:10,val:80},{k:"ptp",label:"Personal tax payments",min:0,max:300,step:10,val:90},{k:"np",label:"Non-tax payments",min:0,max:100,step:5,val:10}], outs:[{label:"Personal Income", f:function(P){ return P.ni-P.up-P.nih-P.ct+P.tr; }},{label:"Personal Disposable Income", f:function(P){ return P.ni-P.up-P.nih-P.ct+P.tr-P.ptp-P.np; }}]}],
  try: {title:"Try this first", q:"GDPmp = ₹2,000 cr, NFIA = −₹40 cr, Depreciation = ₹150 cr, Net indirect taxes = ₹210 cr. Find National Income.", steps:["GNPmp = 2,000 + (−40) = 1,960.","NNPmp = 1,960 − 150 = 1,810.","NI = 1,810 − 210 = **₹1,600 cr**.","Only the first step adds; the rest subtract."], a:"₹1,600 crore."},
  sort: {title:"Add or subtract on the ladder?", cats:["Add","Subtract"], items:[["Net factor income from abroad (GDP → GNP)",0,"Added (can be negative)."],["Depreciation",1,"Subtracted."],["Net indirect taxes",1,"Subtracted to reach factor cost."],["Transfer payments to households (NI → PI)",0,"Added back."],["Personal tax payments",1,"Subtracted to reach PDI."],["Undistributed profits",1,"Retained by firms."]]},
  defs: [["GNP","GDP + net factor income from abroad."],["NNP","GNP − depreciation."],["National Income","NNP at factor cost = NNP(MP) − net indirect taxes."],["Personal Income","NI − undistributed profits − net interest paid by households − corporate tax + transfers."],["PDI","PI − personal tax payments − non-tax payments."]],
  tf: [["National Income = NNP at factor cost.",true,"NNP(MP) − net indirect taxes."],["Transfer payments are subtracted when moving from NI to PI.",false,"They are **added**."],["GNP is always larger than GDP.",false,"NFIA can be negative."]],
  cloze: ["GNP = GDP + [[NFIA]].","NNP at factor cost ≡ [[National Income]]."],
  mn: "**One add (NFIA), then a run of subtracts — with one sneaky add-back (transfers).**",
  traps: ["NFIA may be negative — GNP can be below GDP.","'Net indirect taxes' = indirect taxes − subsidies."]
},

"ndi-private": {
  hook: "**NDI = NNP(MP) + other current transfers from abroad** = the maximum the **whole country** can spend and save. **PDI** is the household-level cousin.",
  cuet: "Lower-yield: know the formula shapes",
  tiles: [["NDI","NNP(MP) + transfers from abroad"],["Country","NDI = whole-country spend + save"],["Household","PDI = one household's"],["Private Income","Factor income + debt interest + NFIA + transfers"]],
  learn: [
    {i:"🌐",h:"National Disposable Income",p:"NNP at market price + **other current transfers from the rest of the world** (foreign aid, remittances-as-gifts). Tells the **maximum** the country's households, firms and government can spend on final consumption and savings."},
    {i:"👥",h:"Private Income",p:"Factor income from NDP accruing to the private sector + national debt interest + NFIA + current transfers from government + other net transfers from abroad."}
  ],
  formula: [{title:"National Disposable Income", eq:"NDI = NNP at MP + Other current transfers from the rest of the world"},{title:"Private Income", eq:"Private Income = Factor income from NDP accruing to private sector + National debt interest + NFIA + Current transfers from govt + Other net transfers from abroad"}],
  calcs: [{title:"NDI", inputs:[{k:"nnp",label:"NNP at market price (₹ cr)",min:500,max:5000,step:50,val:1810},{k:"tr",label:"Other current transfers from abroad",min:-100,max:200,step:10,val:30}], outs:[{label:"National Disposable Income", f:function(P){ return P.nnp+P.tr; }}]}],
  try: {title:"Try this first", q:"Does NNP(MP) tell us the maximum a country can spend and save?", steps:["Not quite — transfers from abroad add to spendable income.","NDI = NNP(MP) + other current transfers from the rest of the world."], a:"No — add transfers from abroad (NDI)."},
  sort: {title:"Country-level or household-level?", cats:["Country-level (NDI)","Household-level (PDI)"], items:[["Maximum the country can spend and save",0,"NDI."],["Maximum one household can spend and save",1,"PDI."],["NNP(MP) + transfers from the rest of the world",0,"NDI."],["Personal Income − personal taxes − non-tax payments",1,"PDI."]]},
  tf: [["NDI = NNP at MP + other current transfers from the rest of the world.",true,"Formula."],["NDI and PDI refer to the same scale.",false,"Country vs household."]],
  cloze: ["NDI = NNP at [[market price]] + other current [[transfers]] from the rest of the world."],
  mn: "**NDI = what the whole COUNTRY can spend + save. PDI = what ONE HOUSEHOLD can.**",
  traps: ["Don't swap NDI and PDI.","Low-yield — learn the shape of the formula, don't over-invest."]
},

"nominal-real": {
  hook: "**Nominal GDP** = today's prices. **Real GDP** = base-year prices. **GDP deflator = (Nominal ÷ Real) × 100.** CPI uses a **fixed basket**; the deflator's 'basket' changes.",
  cuet: "Deflator numericals: almost guaranteed",
  tiles: [["Nominal","Current prices"],["Real","Constant (base-year) prices"],["Deflator","(Nominal ÷ Real) × 100"],["CPI vs Deflator","Fixed basket vs changing output mix"]],
  learn: [
    {i:"🏷️",h:"Nominal vs Real",p:"**Real GDP** evaluates goods at a constant set of prices; **Nominal GDP** at current prices. If only prices rise, nominal rises but real stays put."},
    {i:"📊",h:"CPI",p:"Index of prices of a **fixed basket** bought by the **representative consumer**. Includes imported goods."},
    {i:"🏬",h:"WPI",p:"Index of **wholesale** prices (in the USA: Producer Price Index, PPI)."},
    {i:"🧺",h:"CPI vs deflator",p:"CPI: only goods consumers buy; weights fixed; imports included. Deflator: all domestically produced goods/services; weights vary; imports excluded."}
  ],
  formula: [{title:"GDP deflator", eq:"GDP deflator = (Nominal GDP ÷ Real GDP) × 100"},{title:"CPI", eq:"CPI = (Cost of basket in current year ÷ Cost in base year) × 100"}],
  calcs: [{title:"Nominal, real & deflator", hint:"Defaults: NCERT's bread economy (2000: 100 @ ₹10; 2001: 110 @ ₹15).", inputs:[{k:"p0",label:"Base-year price (₹)",min:1,max:50,step:1,val:10},{k:"p1",label:"Current price (₹)",min:1,max:80,step:1,val:15},{k:"q1",label:"Current output (units)",min:1,max:300,step:5,val:110}], outs:[{label:"Nominal GDP", f:function(P){ return P.p1*P.q1; }},{label:"Real GDP", f:function(P){ return P.p0*P.q1; }},{label:"GDP deflator", f:function(P){ return P.p1/P.p0*100; }, unit:" %"},{label:"Price effect (nominal − real)", f:function(P){ return (P.p1-P.p0)*P.q1; }}]},{title:"CPI (rice & cloth basket)", hint:"Defaults: 90 kg rice + 5 pieces cloth; base 2000: ₹10/kg and ₹100/piece; 2005: ₹15/kg and ₹120/piece.", inputs:[{k:"r0",label:"Rice price base (₹/kg)",min:1,max:50,step:1,val:10},{k:"c0",label:"Cloth price base (₹/piece)",min:20,max:300,step:10,val:100},{k:"r1",label:"Rice price now (₹/kg)",min:1,max:50,step:1,val:15},{k:"c1",label:"Cloth price now (₹/piece)",min:20,max:300,step:10,val:120}], outs:[{label:"Basket cost, base year", f:function(P){ return 90*P.r0+5*P.c0; }},{label:"Basket cost, now", f:function(P){ return 90*P.r1+5*P.c1; }},{label:"CPI", f:function(P){ return (90*P.r1+5*P.c1)/(90*P.r0+5*P.c0)*100; }}]}],
  charts: [{type:"col", title:"NCERT's bread economy, 2001", unit:" ₹", min:0, max:2000, d:[["2000 nominal",1000,"100 units @ ₹10 (base year)"],["2001 nominal",1650,"110 units @ ₹15"],["2001 real",1100,"110 units @ ₹10 (base-year price)"]], cc:["var(--line)","var(--coral)","var(--teal)"], note:"The gap 1,650 − 1,100 = ₹550 is a pure price effect."}],
  try: {title:"Try this first", q:"2000: 100 bread @ ₹10. 2001: 110 bread @ ₹15. Did output rise, or just prices?", steps:["Nominal 2001 = 110 × 15 = ₹1,650.","Real 2001 = 110 × 10 = ₹1,100.","Deflator = 1,650 ÷ 1,100 × 100 = **150%**.","Same physical output in both → the ₹550 gap is pure price."], a:"Real output rose ~10%; the rest is prices."},
  cmp: {a:"CPI", b:"GDP deflator", rows:[["Coverage","Goods bought by the representative consumer","All goods and services produced domestically"],["Imported goods","Included","Excluded"],["Weights","Fixed — same basket","Vary with each year's production"]]},
  defs: [["Nominal GDP","GDP at current prices."],["Real GDP","GDP at constant (base-year) prices."],["GDP deflator","Nominal ÷ Real × 100."],["CPI","Price index of a fixed basket bought by the representative consumer."],["WPI","Index of wholesale prices (PPI in the USA)."]],
  tf: [["If prices double and output is unchanged, real GDP is unchanged.",true,"Real GDP uses constant prices."],["CPI includes imported goods.",true,"Deflator excludes them."],["The GDP deflator uses a fixed basket.",false,"CPI does; the deflator's basket changes."]],
  cloze: ["GDP deflator = [[Nominal]] GDP ÷ [[Real]] GDP × 100.","CPI packs the [[same basket]] every year."],
  mn: "**Nominal = today's price tag. Real = yesterday's price tag on today's basket.** CPI = fixed suitcase.",
  traps: ["Deflator = nominal ÷ real, not real ÷ nominal.","Base year: nominal = real, deflator = 100."]
},

"gdp-welfare": {
  hook: "Higher GDP ≠ higher welfare. Three reasons — **D-N-E**: **D**istribution, **N**on-monetary exchanges, **E**xternalities.",
  cuet: "Case-based scenario MCQs",
  tiles: [["D","Distribution — who gains?"],["N","Non-monetary exchanges — unpaid / barter"],["E","Externalities — uncounted harm/benefit"],["GDP ↑","But 90% worse off in NCERT's example"]],
  learn: [
    {i:"⚖️",h:"Distribution",p:"GDP says nothing about **who** gets the income. 100 people × ₹10 (GDP 1,000) → 90 people × ₹9 + 10 people × ₹20 (GDP 1,010): GDP rose but 90% are **worse off**."},
    {i:"🧶",h:"Non-monetary exchanges",p:"Unpaid **domestic work** and **barter** never enter GDP (no money changes hands) → GDP **underestimates** welfare."},
    {i:"🏭",h:"Externalities",p:"Benefits or harms caused to others **for which one is not paid or penalised**. A polluting refinery harms fishermen → GDP **overestimates** welfare. Positive externalities → GDP underestimates."}
  ],
  charts: [
    {type:"col", title:"GDP before and after (NCERT's distribution example)", unit:" ₹", min:900, max:1050, d:[["GDP before",1000,"100 people × ₹10"],["GDP after",1010,"90×₹9 + 10×₹20"]], cc:["var(--line)","var(--teal)"]},
    {type:"col", title:"Income of 90% of the people", unit:" ₹", min:0, max:12, d:[["Before",10],["After",9,"Fell by ₹1 each"]], cc:["var(--line)","var(--error)"], hint:"GDP went up — but most people are poorer."}
  ],
  table: {title:"Effect on 'GDP vs true welfare'", head:["Reason","Effect"], rows:[["Unequal distribution","Misleading — GDP can rise while most are worse off"],["Non-monetary / barter exchanges","GDP underestimates welfare"],["Negative externalities","GDP overestimates welfare"],["Positive externalities","GDP underestimates welfare"]]},
  try: {title:"Try this first", q:"100 people earn ₹10 each (GDP ₹1,000). Next year 90 earn ₹9 and 10 earn ₹20 (GDP ₹1,010). Did welfare rise?", steps:["GDP rose by ₹10.","But 90% got **poorer** (10 → 9).","GDP hides **distribution**.","Two more reasons: non-monetary exchanges and externalities."], a:"Not necessarily — GDP is silent on distribution."},
  sort: {title:"Which D-N-E reason?", cats:["Distribution","Non-monetary exchange","Externality"], items:[["Unpaid housework not counted",1,"No money changes hands."],["A refinery pollutes a river and harms fishermen",2,"Negative externality."],["Income rises but most people are poorer",0,"Distribution."],["Barter of grain for cloth in a village",1,"Not in GDP."],["A neighbour's garden improves your view",2,"Positive externality."]]},
  defs: [["Externality","Benefit or harm one causes to another for which they are not paid or penalised."],["Non-monetary exchange","Unpaid work or barter — invisible to GDP."],["Distribution","How income is shared among people."]],
  tf: [["Negative externalities make GDP overestimate welfare.",true,"Harm is not subtracted."],["Barter exchanges are included in GDP.",false,"No money → not counted."],["A rising GDP always means everyone is better off.",false,"Distribution matters."]],
  cloze: ["The three reasons: [[Distribution]], [[Non-monetary exchange]], [[Externalities]]."],
  mn: "**D-N-E: Distribution, Non-monetary exchange, Externalities.**",
  traps: ["Negative externality → GDP *over*estimates; positive → *under*estimates.","Non-monetary activity makes GDP *under*estimate welfare."]
}
});

Object.assign(INX_DATA, {
"barter-functions": {
  hook: "Barter needs a **double coincidence of wants**. Money removes it. Three jobs — **Medium of exchange, Unit of account, Store of value (MUS)**.",
  cuet: "Entry-point definition MCQ / assertion–reason",
  tiles: [["MUS","Medium · Unit · Store"],["Double coincidence","The barter problem"],["10 ÷ 2 = 5","Pen vs pencil relative price"],["Purchasing power ↓","If all prices rise"]],
  learn: [
    {i:"🤝",h:"The barter problem",p:"Exchange without money presumes the improbable **double coincidence of wants** — the tailor must want rice *and* the farmer must want clothes. The more people, the costlier it is to find."},
    {i:"💱",h:"Medium of exchange",p:"Money splits the trade: sell rice for money to *anyone*, then buy clothing with that money from *anyone else*. The **principal, 'first and foremost'** role."},
    {i:"📏",h:"Unit of account",p:"A common yardstick to express the value of every good and compare them. Pencil ₹2, pen ₹10 → a pen = 5 pencils."},
    {i:"🏦",h:"Store of value",p:"Wealth can be held in money without perishing or costing much to store (unlike bulky, perishable rice)."}
  ],
  calcs: [{title:"Unit of account — relative price", hint:"Defaults: pencil ₹2, pen ₹10 (NCERT).", inputs:[{k:"a",label:"Price of good A — pencil (₹)",min:1,max:50,step:1,val:2},{k:"b",label:"Price of good B — pen (₹)",min:1,max:100,step:1,val:10}], outs:[{label:"B in terms of A", f:function(P){ return P.b/P.a; }, unit:" × A"},{label:"₹1 in terms of A", f:function(P){ return 1/P.a; }},{label:"₹1 in terms of B", f:function(P){ return 1/P.b; }}], note:"If all prices rise, the value of money in terms of any good falls — purchasing power deteriorates."}],
  sort: {title:"Which function of money?", cats:["Medium of exchange","Unit of account","Store of value"], items:[["Paying cash to a shopkeeper",0,"Facilitating a transaction."],["Saying a watch is 'worth ₹500'",1,"Expressing value."],["Keeping savings in a bank for five years",2,"Carrying wealth forward."],["Using a debit card for a train ticket",0,"Settling a transaction."],["Comparing prices of two smartphones",1,"Common yardstick."],["Holding cash instead of perishable rice as an asset",2,"Store of value."]]},
  try: {title:"Try this first", q:"A farmer with surplus rice wants clothing. Why can't she trade with any tailor?", steps:["The tailor must want rice **and** have spare clothing.","That's the **double coincidence of wants** — rare.","Money breaks the trade into sell-then-buy.","That is money's core job: medium of exchange."], a:"No double coincidence of wants."},
  defs: [["Barter","Exchange without money."],["Double coincidence of wants","Each party has what the other wants."],["Medium of exchange","Money accepted in exchange for goods."],["Unit of account","Common measure of value."],["Store of value","Holding wealth in money for future use."]],
  tf: [["Barter requires a double coincidence of wants.",true,"The improbable condition."],["Medium of exchange is money's 'first and foremost' function.",true,"NCERT."],["If all prices rise, money's purchasing power rises.",false,"It **falls**."]],
  cloze: ["Three functions: [[medium of exchange]], [[unit of account]], [[store of value]]."],
  mn: "**MUS — Medium, Unit, Store.** All grow from solving barter's double coincidence.",
  traps: ["Don't confuse a debit card payment (medium) with comparing prices (unit).","Store of value ≠ investment return."]
},

"demand-transaction": {
  hook: "People hold money to bridge the gap between **income arriving** and **spending**. **Mᵈᵀ = k·T = kPY**; velocity v = 1/k. It depends on **PY, not on the interest rate**.",
  cuet: "Average cash balance & velocity numericals",
  tiles: [["Mᵈᵀ = kT","Transaction demand"],["v = 1/k","Velocity of circulation"],["PY ↑","Mᵈᵀ ↑"],["No r","Not linked to interest rate"]],
  learn: [
    {i:"🧾",h:"Why hold money?",p:"The **principal motive** is to carry out transactions. Demand for money balance is also called **liquidity preference**."},
    {i:"⚙️",h:"The symbols",l:["**Mᵈᵀ** — transaction demand (a stock)","**T** — total nominal value of transactions in the period (a flow)","**k** — fraction of T held as money","**v = 1/k** — velocity: times a unit of money changes hands"]},
    {i:"👷",h:"Worker–firm example",p:"₹100 salary paid at start of month, spent evenly. Average holding = (100+0)/2 = ₹50 for each side → **k = ½, v = 2**."},
    {i:"🎯",h:"What drives it",l:["Higher **income** → higher Mᵈᵀ","Higher **price level** → higher Mᵈᵀ","**Independent of the interest rate**"]}
  ],
  formula: [{title:"Transaction demand", eq:"Mᵈᵀ = k·T      v·Mᵈᵀ = T  (v = 1/k)      Mᵈᵀ = k·P·Y"}],
  calcs: [{title:"Transaction demand calculator", inputs:[{k:"k",label:"k (fraction of transactions held as money)",min:0.1,max:1,step:0.05,val:0.5},{k:"T",label:"T — value of transactions (₹)",min:100,max:1000,step:50,val:200}], outs:[{label:"Mᵈᵀ = kT", f:function(P){ return P.k*P.T; }},{label:"Velocity v = 1/k", f:function(P){ return 1/P.k; }}], note:"Defaults reproduce the worker–firm example: ₹200 of transactions, k = ½, average money ₹100, v = 2."},{title:"Average balance from monthly income", inputs:[{k:"inc",label:"Monthly income (₹)",min:100,max:100000,step:100,val:100}], outs:[{label:"Average cash balance (even spending)", f:function(P){ return P.inc/2; }}]}],
  graphs: [{
    title:"Mᵈᵀ = kPY rises with income", x:"Real income (Y)", y:"Mᵈᵀ", xmax:110, ymax:110, gridx:[0,20,40,60,80,100], gridy:[0,20,40,60,80,100],
    hint:"Change k and the price level P: the line pivots. It never involves the interest rate.",
    params:[{k:"k",label:"k",min:0.2,max:1,step:0.1,val:0.5},{k:"P",label:"Price level P",min:1,max:2,step:0.25,val:1,unit:""}],
    curves:[{n:"Mᵈᵀ", f:function(x,P){ return P.k*P.P*x; }, dom:function(){ return [0,110]; }, c:0, w:3.5}],
    reads:[function(P){ return "Slope = kP = "+inxNum(P.k*P.P)+" → at Y = 100, Mᵈᵀ = "+inxNum(P.k*P.P*100); }]
  }],
  try: {title:"Try this first", q:"A firm pays ₹100 at the start of each month; the worker spends it evenly. How much money must be held on average?", steps:["Start: worker ₹100, firm ₹0. End: worker ₹0, firm ₹100.","Each side's average = (100+0)/2 = ₹50.","Total average = ₹100, though ₹200 of transactions happened.","k = ½, so v = 2."], a:"₹100 on average."},
  defs: [["Liquidity preference","Demand for money balances."],["Velocity of circulation","How many times a unit of money changes hands (v = 1/k)."],["Transaction motive","Holding money to carry out transactions."]],
  tf: [["Transaction demand for money depends on the interest rate.",false,"It depends on **PY**; interest rate is for the speculative motive."],["Higher price level raises transaction demand.",true,"Same basket costs more money."],["Velocity v = 1/k.",true,"Number of times money changes hands."]],
  cloze: ["Mᵈᵀ = [[k]]·P·Y; velocity v = [[1/k]]."],
  mn: "**Transaction demand tracks PY, not r.**",
  traps: ["If a question links money demand to the *interest rate*, it's the speculative motive.","T is a flow; Mᵈᵀ is a stock."]
},

"demand-speculative": {
  hook: "**Bond prices and interest rates move in opposite directions.** Low r → people expect it to rise → sell bonds, hold money → speculative demand ↑ (infinite at r_min: the **liquidity trap**).",
  cuet: "Bond-price numericals and inverse r–Mᵈˢ relation",
  tiles: [["Bond price ↔ r","Move opposite"],["r high","Speculative demand = 0"],["r = r_min","Liquidity trap — infinite"],["Mᵈˢ = (r_max − r)/(r − r_min)","NCERT's formula"]],
  learn: [
    {i:"📈",h:"Bond price vs r",p:"A bond's price is its **present value** — so as r rises, the PV falls; as r falls, price rises."},
    {i:"🔺",h:"High r (near r_max)",p:"Everyone expects r to fall → bond prices to **rise** → buy bonds now → speculative demand for money is **zero**."},
    {i:"🔻",h:"Low r (near r_min)",p:"Everyone expects r to rise → bond prices to **fall** (capital loss) → sell bonds, hold money → speculative demand is **infinite**."},
    {i:"🪤",h:"Liquidity trap",p:"At r = r_min, any extra money injected is absorbed into idle balances. Monetary policy loses its grip on the interest rate."}
  ],
  formula: [{title:"Speculative demand", eq:"Mᵈˢ = (r_max − r) ÷ (r − r_min)"},{title:"Total demand for money", eq:"Mᵈ = Mᵈᵀ + Mᵈˢ = kPY + (r_max − r) ÷ (r − r_min)"}],
  graphs: [{
    title:"Speculative demand curve — and the liquidity trap", x:"Speculative demand for money", y:"Interest rate r (%)", xmax:20, ymax:12, gridx:[0,5,10,15], gridy:[0,2,4,6,8,10],
    hint:"*Illustration* with r_max = 10%, r_min = 2%. As r falls toward r_min, demand soars and the curve flattens — the **liquidity trap**.",
    params:[{k:"r",label:"Interest rate r",min:2.5,max:9.5,step:0.5,val:5,unit:" %"}],
    curves:[{n:"Mᵈˢ", f:function(x){ return (10+x*2)/(x+1); }, dom:function(){ return [0,20]; }, c:0, w:3.5}],
    lines:[{h:function(){ return 2; }, n:"r_min (trap)", c:3},{h:function(){ return 10; }, n:"r_max", c:7}],
    pts:[{n:"You are here", at:function(P){ return [(10-P.r)/(P.r-2),P.r]; }, c:1}],
    reads:[function(P){ return "Mᵈˢ = (10 − "+P.r+") ÷ ("+P.r+" − 2) = "+inxNum((10-P.r)/(P.r-2)); },function(P){ return P.r>=8.5?"High r → expect r to fall → buy bonds → little speculative demand":P.r<=3?"!Very low r → expect r to rise → hold money (near the trap)":"Moderate r"; }]
  }],
  calcs: [{title:"Value of the 2-year bond (₹10 in year 1, ₹110 in year 2)", hint:"NCERT: ₹100 loan; at 5% the bond is worth ≈ ₹109.29; at 6% ≈ ₹107.33.", inputs:[{k:"r",label:"Market interest rate (%)",min:1,max:15,step:0.5,val:5}], outs:[{label:"Bond's present value (₹)", f:function(P){ var r=P.r/100; return 10/(1+r)+110/((1+r)*(1+r)); }},{label:"Price vs ₹100", f:function(P){ var r=P.r/100; var v=10/(1+r)+110/((1+r)*(1+r)); return v>100?"Above par":v<100?"Below par":"At par"; }}], note:"Raise the rate and watch the bond's value fall."}],
  try: {title:"Try this first", q:"A 2-year bond pays ₹10 (yr 1) and ₹110 (yr 2) for a ₹100 loan. At market rate 5%, worth ₹100, more or less?", steps:["The bond pays more than a 5% deposit would.","PV ≈ **₹109.29**.","At 6%, PV falls to ≈ ₹107.33.","Bond price and interest rate move **oppositely**."], a:"More — about ₹109.29."},
  sort: {title:"What do people do?", cats:["Buy bonds now","Sell bonds, hold money"], items:[["Interest rate very high (expected to fall)",0,"Bond prices expected to rise."],["Interest rate very low (expected to rise)",1,"Bond prices expected to fall."],["r near r_max",0,"Speculative money demand ≈ 0."],["r = r_min",1,"Liquidity trap."]]},
  defs: [["Speculative demand","Demand for money as an asset, depending on the interest rate."],["Liquidity trap","At r_min speculative demand is infinitely elastic; extra money is just held idle."],["Capital loss","Fall in a bond's price."]],
  tf: [["Bond price and interest rate move in opposite directions.",true,"PV falls as r rises."],["Speculative demand for money rises with the interest rate.",false,"It **falls** — inverse relationship."],["At r_min, monetary policy can freely lower rates further.",false,"It loses its grip (liquidity trap)."]],
  cloze: ["Mᵈˢ = (r_max − r) ÷ ([[r − r_min]]).","At r = r_min speculative demand is [[infinite]]."],
  mn: "**High r → buy bonds (low money demand). Low r → hold money (high money demand).**",
  traps: ["Transaction demand → income; speculative demand → interest rate (opposite).","Liquidity trap = horizontal part of the demand curve."]
},

"central-bank": {
  hook: "One institution — the **RBI (1935)** — issues all currency. Six functions: **I-C-B-C-B-L**.",
  cuet: "'Which is NOT a function of RBI?'",
  tiles: [["1935","RBI established"],["6","Functions"],["High-powered money","Currency issued by central bank"],["Lender of last resort","When no one else will lend"]],
  learn: [
    {i:"🖨️",h:"Issuer of currency",p:"Only institution that can issue currency notes in India."},
    {i:"🎚️",h:"Controller of money supply",p:"Via bank rate, open market operations and reserve ratios."},
    {i:"🏛️",h:"Banker to the government",p:"Manages the government's banking transactions."},
    {i:"💎",h:"Custodian of forex reserves",p:"Holds and manages the country's foreign exchange reserves."},
    {i:"🏦",h:"Bank to the banking system",p:"Commercial banks keep their reserves with the RBI."},
    {i:"🆘",h:"Lender of last resort",p:"Always ready to lend to commercial banks when they need funds."},
    {i:"⚡",h:"High-powered money",p:"Currency issued by the central bank, held by the public or by commercial banks, is called **high-powered money / reserve money / monetary base** — the basis for all credit creation.",wide:true}
  ],
  flow: {title:"The six functions", items:[["Issuer","Currency notes"],["Controller","Money supply"],["Banker to govt","Govt's banking"],["Custodian","Forex reserves"],["Bank to banks","Holds their reserves"],["Lender of last resort","Emergency lending"]]},
  sort: {title:"RBI function or not?", cats:["RBI function","Not an RBI function"], items:[["Issuing currency notes",0,"Sole issuer."],["Lending to a farmer directly for a tractor",1,"That's a commercial bank."],["Managing forex reserves",0,"Custodian."],["Accepting savings deposits from the public",1,"Commercial banks do."],["Lender of last resort to banks",0,"Yes."]]},
  try: {title:"Try this first", q:"The RBI alone can issue currency. What other jobs follow naturally?", steps:["You print notes → you control money supply.","You manage the nation's money → banker to government.","Someone holds forex → custodian of forex reserves.","Banks need somewhere safe → bank to banks; and a lender of last resort."], a:"Controller, banker to govt, custodian of forex, banker to banks, lender of last resort."},
  defs: [["RBI","India's central bank, established 1935."],["High-powered money","Currency issued by the central bank (monetary base)."],["Lender of last resort","Central bank lends when no one else will."]],
  tf: [["India's central bank was established in 1935.",true,"Reserve Bank of India."],["Commercial banks can issue currency notes.",false,"Only the RBI."],["High-powered money is the basis of credit creation.",true,"NCERT."]],
  cloze: ["Six functions: Issuer, [[Controller]], [[Banker to govt]], Custodian, [[Bank to banks]], [[Lender of last resort]]."],
  mn: "**I-C-B-C-B-L** — Issuer · Controller · Banker (govt) · Custodian · Bank to banks · Lender of last resort.",
  traps: ["The RBI doesn't lend to the public — it lends to banks.","High-powered money = monetary base = reserve money."]
},

"commercial-banks": {
  hook: "Banks **don't print money — they multiply deposits into loans**. Balance sheet: **Assets = Reserves + Loans; Liabilities = Deposits; Net worth = A − L.**",
  cuet: "Balance-sheet construction question",
  tiles: [["Assets","Reserves + Loans"],["Liabilities","Deposits"],["Net worth","Assets − Liabilities"],["M1","Currency + Deposits"]],
  learn: [
    {i:"🥇",h:"The goldsmith story",p:"Lala holds 100 kg gold backed by receipts. He lends 25 kg to Ramu; Ramu pays Ali, who deposits it back. Receipts in circulation = **125 kg** on only 100 kg of gold — Lala **created money** by betting not everyone withdraws on the same day."},
    {i:"📒",h:"Bank balance sheet",p:"**Assets** = Reserves + Loans. **Liabilities** = Deposits. **Net worth** = Assets − Liabilities. Reserves are deposits banks keep with the RBI (cash + RBI bonds/T-bills)."},
    {i:"🧑‍💼",h:"Ms Fernandes' ₹100",p:"She deposits ₹100; the bank keeps all ₹100 as reserves. Assets 100 = Liabilities 100; net worth 0. Money supply M1 = 0 + 100 = **100**."}
  ],
  calcs: [{title:"Bank balance sheet", hint:"Defaults: Ms Fernandes deposits ₹100; nothing lent yet.", inputs:[{k:"dep",label:"Deposits (₹)",min:0,max:1000,step:10,val:100},{k:"res",label:"Reserves kept with RBI (₹)",min:0,max:1000,step:10,val:100}], outs:[{label:"Loans possible (Assets − Reserves)", f:function(P){ return Math.max(0,P.dep-P.res); }},{label:"Total assets", f:function(P){ return P.res+Math.max(0,P.dep-P.res); }},{label:"Net worth", f:function(P){ return P.res+Math.max(0,P.dep-P.res)-P.dep; }}], note:"Assets = Reserves + Loans; liabilities = deposits."}],
  steps: {title:"The goldsmith creates money", items:[["Lala's position","100 kg gold, fully backed by receipts."],["Ramu borrows 25 kg","Lala reasons villagers won't all withdraw on one day."],["Ramu pays Ali","Ali doesn't want raw gold; he deposits it back with Lala."],["New receipt","Receipts in circulation: 125 kg vs 100 kg of actual gold."],["Lesson","25 kg of new money created — exactly what banks do with deposits."]]},
  try: {title:"Try this first", q:"Lala has 100 kg gold backed by receipts; lends 25 kg to Ramu who passes it to Ali who re-deposits. Total receipts?", steps:["Lala lends 25 kg.","Ali re-deposits it → a new receipt.","Receipts now = **125 kg** on 100 kg of gold."], a:"125 kg."},
  defs: [["Reserves","Deposits banks keep with the RBI."],["Assets (bank)","Reserves + loans."],["Liabilities (bank)","Deposits."],["Net worth","Assets − liabilities."],["M1","Currency + deposits."]],
  tf: [["For a bank, deposits are a liability.",true,"The bank owes them."],["Banks create money by lending a part of deposits.",true,"The goldsmith logic."],["Reserves are a liability of the bank.",false,"They are **assets**."]],
  cloze: ["Bank assets = [[Reserves]] + [[Loans]]; liabilities = [[Deposits]]."],
  mn: "**Banks don't print money — they multiply deposits into loans and loans back into deposits.**",
  traps: ["Deposit = liability; loan = asset.","The chain depends on the bet that not everyone withdraws at once."]
},

"money-multiplier": {
  hook: "**Money multiplier = 1 ÷ CRR.** With CRR = 20%, ₹100 of reserves supports **₹500** of deposits. Higher CRR → smaller multiplier.",
  cuet: "The single most-tested numerical in the chapter",
  tiles: [["1 ÷ CRR","Money multiplier"],["20% → 5","CRR 0.2, multiplier 5"],["₹100 → ₹500","Deposits supported"],["25% → 4","If CRR rises to 25%"]],
  learn: [
    {i:"🔒",h:"CRR and SLR",p:"**CRR**: % of deposits banks must hold as cash reserves with the RBI. **SLR**: additional % to be kept in liquid (short-term) form."},
    {i:"🔁",h:"The process",p:"₹100 deposit, CRR 20%: Round 1 reserve ₹20, loan ₹80. The ₹80 is re-deposited → Round 2 reserve ₹16, loan ₹64 … a shrinking geometric series ending at deposits **₹500**, reserves ₹100, loans ₹400."},
    {i:"🧮",h:"Why it stops",p:"The process repeats until required reserves reach the **original ₹100** — i.e. when deposits hit ₹100 ÷ 0.2 = ₹500."}
  ],
  formula: [{title:"Money multiplier", eq:"Money multiplier = 1 ÷ CRR      Total deposits = Initial reserves × (1 ÷ CRR)"}],
  calcs: [{title:"Money multiplier calculator", inputs:[{k:"d",label:"Initial deposit / reserves (₹)",min:10,max:1000,step:10,val:100},{k:"c",label:"CRR (%)",min:2,max:50,step:1,val:20}], outs:[{label:"Money multiplier", f:function(P){ return 100/P.c; }},{label:"Total deposits", f:function(P){ return P.d*100/P.c; }},{label:"Total loans", f:function(P){ return P.d*100/P.c-P.d; }}], note:"Move CRR: higher CRR → smaller multiplier → less money supply."}],
  graphs: [{
    title:"How deposits build up round by round", x:"Round of lending", y:"Cumulative deposits (₹)", xmax:10.5, ymax:550, gridx:[0,2,4,6,8,10], gridy:[0,100,200,300,400,500],
    hint:"Start with ₹100. Each round's lending is re-deposited; total deposits creep toward ₹100 ÷ CRR.",
    params:[{k:"c",label:"CRR (%)",min:10,max:50,step:5,val:20}],
    curves:[{n:"Deposits", pts:function(P){ var c=P.c/100, a=[], s=0, d=100; for(var n=0;n<=10;n++){ a.push([n, n===0?100:100*(1-Math.pow(1-c,n+1))/c]); } return a; }, c:0, w:3.5, smooth:true}],
    lines:[{h:function(P){ return 10000/P.c; }, n:"limit = 100 ÷ CRR", c:1}],
    reads:[function(P){ return "Limit: ₹"+inxNum(10000/P.c)+" (multiplier "+inxNum(100/P.c)+")"; }]
  }],
  tables: [{title:"The multiplier process (CRR = 20%)", head:["Round","Deposit in bank (₹)","Required reserve (₹)","Loan made (₹)"], rows:[["1","100","20","80"],["2","180","36","64"],["…","…","…","…"],["Last","500","100","400"]], num:[0,1,2,3]}],
  try: {title:"Try this first", q:"CRR is 20%; someone deposits ₹100. If all banks lend the rest and it's re-deposited, total deposits?", steps:["Round 1: reserve 20, loan 80.","Round 2: deposit of 80 → reserve 16, loan 64.","Rounds shrink geometrically.","Total = 100 × (1 ÷ 0.2) = **₹500**."], a:"₹500."},
  defs: [["CRR","Cash reserve ratio — % of deposits banks keep with the RBI."],["SLR","Statutory liquidity ratio — additional liquid assets banks must hold."],["Money multiplier","1 ÷ CRR."]],
  tf: [["A higher CRR gives a smaller money multiplier.",true,"Reciprocal relation."],["With CRR = 20%, the money multiplier is 20.",false,"1 ÷ 0.2 = **5**."],["Without a reserve requirement banks could lend without bound.",true,"The CRR is the limit."]],
  cloze: ["Money multiplier = 1 ÷ [[CRR]].","CRR 25% → multiplier [[4]]."],
  mn: "**Multiplier = 1 ÷ CRR — always the reciprocal.**",
  traps: ["CRR as a % must be converted: 20% = 0.2.","'Given multiplier, find CRR' is the reverse question: CRR = 1 ÷ multiplier."]
},

"policy-tools": {
  hook: "RBI's toolkit: **Quantitative** (CRR, Bank Rate, OMO, repo/reverse repo) and **Qualitative** (moral suasion, margin requirement). **Repo = RBI injects. Reverse repo = RBI absorbs.**",
  cuet: "Repo vs reverse repo — the most commonly flipped pair",
  tiles: [["CRR ↑","Multiplier ↓ → money ↓"],["Bank rate ↑","Costlier loans → money ↓"],["Repo","RBI buys securities, injects money (temporarily)"],["Reverse repo","RBI sells, absorbs money (temporarily)"]],
  learn: [
    {i:"🔢",h:"Quantitative tools",l:["**CRR** — higher CRR → smaller multiplier → less money","**Bank rate** — rate at which RBI lends to banks; higher → costlier loans","**OMO** — RBI buys/sells government bonds in the open market"]},
    {i:"🗣️",h:"Qualitative tools",p:"**Moral suasion** and **margin requirement** — persuasion to encourage or discourage lending, not a numeric lever."},
    {i:"🔄",h:"Outright OMO vs repo",p:"**Outright**: permanent — no promise to reverse. **Repo/reverse repo**: temporary, with an agreed date and price to reverse. Now the RBI's **main tool**."}
  ],
  cmp: {a:"Outright OMO", b:"Repo / Reverse repo", rows:[["Nature","Permanent — no reversal","Temporary — agreed reversal date & price"],["RBI buys securities","Injects money permanently","Repo: injects money temporarily"],["RBI sells securities","Withdraws money permanently","Reverse repo: withdraws temporarily"]]},
  sort: {title:"Quantitative or qualitative?", cats:["Quantitative","Qualitative"], items:[["Raising CRR from 4% to 4.5%",0,"A numeric lever."],["RBI selling government bonds in the market",0,"OMO."],["RBI persuading banks to discourage speculative lending",1,"Moral suasion."],["Raising the bank rate by 0.5 points",0,"Numeric."],["Margin requirement",1,"Qualitative tool."]]},
  steps: {title:"To fight inflation, the RBI can…", items:[["Raise CRR","Banks hold more → multiplier ↓ → money supply ↓."],["Raise the bank rate / repo rate","Loans costlier → less borrowing → less money."],["Sell bonds (OMO) / reverse repo","Absorbs money from the system."],["Moral suasion","Ask banks to restrain lending."]]},
  try: {title:"Try this first", q:"RBI raises CRR from 4% to 4.5%. Quantitative or qualitative — and what happens to money supply?", steps:["A precise numeric change → **quantitative**.","Banks must hold back a bigger slice of deposits.","Multiplier = 1 ÷ CRR falls.","Money supply falls."], a:"Quantitative; money supply falls."},
  defs: [["Bank rate","Rate at which RBI lends to commercial banks."],["OMO","RBI buying/selling government bonds in the open market."],["Repo","RBI buys securities with an agreement to reverse — injects money."],["Reverse repo","RBI sells securities with an agreement to reverse — absorbs money."],["Moral suasion","Persuasion by RBI to influence bank lending."]],
  tf: [["Repo injects money into the system temporarily.",true,"RBI receives securities."],["Moral suasion is a quantitative tool.",false,"Qualitative."],["Selling bonds in the open market increases money supply.",false,"It **withdraws** money."]],
  cloze: ["Repo = RBI [[injects]] money; reverse repo = RBI [[absorbs]] money."],
  mn: "**Repo = Receive securities (injects). Reverse repo = Reduces money in the system.**",
  traps: ["Always check which direction the money moves.","A higher CRR *reduces* money supply."]
},

"money-supply-measures": {
  hook: "**M1 = CU + DD**. M2, M3, M4 add progressively **less liquid** items. **M3 is 'broad money'**. Notes and coins are **legal tender**; cheques are **not**.",
  cuet: "M1–M4 formulas: near-guaranteed",
  tiles: [["M1","CU + DD (narrow)"],["M2","M1 + Post Office savings deposits"],["M3","M1 + net time deposits of banks (broad)"],["M4","M3 + total PO deposits (excl. NSCs)"]],
  learn: [
    {i:"🪙",h:"Fiat money & legal tender",p:"Currency notes and coins are **fiat money** — no intrinsic value, issued by government order, **cannot be refused** (legal tender)."},
    {i:"📝",h:"Demand deposits",p:"Cheques drawn on savings/current accounts **can be refused** — so demand deposits are **not legal tender**, though they function as money."},
    {i:"⏳",h:"Time deposits",p:"Fixed deposits etc. — have a fixed maturity period."},
    {i:"📈",h:"As M rises, liquidity falls",p:"M1 → M2 → M3 → M4 adds less-liquid items each time. M3 is the most commonly used measure (aggregate monetary resources)."}
  ],
  formula: [{title:"The four measures", eq:"M1 = CU + DD   ·   M2 = M1 + Post Office savings deposits   ·   M3 = M1 + Net time deposits   ·   M4 = M3 + Total PO deposits"}],
  calcs: [{title:"Money supply calculator", inputs:[{k:"cu",label:"CU — currency with the public",min:0,max:500,step:10,val:150},{k:"dd",label:"DD — net demand deposits",min:0,max:500,step:10,val:250},{k:"po",label:"Post Office savings deposits",min:0,max:200,step:5,val:40},{k:"td",label:"Net time deposits of banks",min:0,max:800,step:10,val:300},{k:"pot",label:"Total PO deposits (excl. NSCs)",min:0,max:200,step:5,val:60}], outs:[{label:"M1", f:function(P){ return P.cu+P.dd; }},{label:"M2", f:function(P){ return P.cu+P.dd+P.po; }},{label:"M3", f:function(P){ return P.cu+P.dd+P.td; }},{label:"M4", f:function(P){ return P.cu+P.dd+P.td+P.pot; }}], note:"Illustrative figures. Notice M1 ≤ M2, M3 ≤ M4 for liquidity ordering."}],
  sort: {title:"Legal tender or not?", cats:["Legal tender","Not legal tender"], items:[["A ₹500 currency note",0,"Cannot be refused."],["A cheque on a savings account",1,"Can be refused."],["A ₹5 coin issued by the Government",0,"Same guarantee as notes."],["A demand deposit balance in a current account",1,"Accessed by cheques/transfers that can be declined."]]},
  try: {title:"Try this first", q:"You hold a ₹500 note and a ₹500 cheque. Can a shopkeeper refuse each?", steps:["The note is fiat money — **legal tender**, cannot be refused.","The cheque draws on a demand deposit — **can be refused**.","So demand deposits aren't legal tender yet still count in M1."], a:"Cheque can be refused; the note cannot."},
  defs: [["Fiat money","Notes and coins with no intrinsic value, issued by order of the government."],["Legal tender","Cannot be refused as payment."],["M1 (narrow money)","CU + DD."],["M3 (broad money)","M1 + net time deposits."]],
  tf: [["M1 = currency with the public + net demand deposits.",true,"Narrow money."],["Cheques are legal tender.",false,"They can be refused."],["M4 is the most liquid measure.",false,"M1 is the most liquid; M4 the least."]],
  cloze: ["M1 = [[CU]] + [[DD]].","M3 = M1 + net [[time deposits]] of commercial banks."],
  mn: "**'M grows as liquidity shrinks.'** M1 most liquid → M4 least.",
  traps: ["M2 adds *Post Office savings*; M3 adds *bank time deposits* — don't swap.","Demand deposits count in M1 though not legal tender."]
},

"demonetisation": {
  hook: "**November 2016**: old ₹500 and ₹1,000 notes lost legal tender; new ₹500 and ₹2,000 notes launched. **Goals:** corruption, black money, terrorism financing, fake currency.",
  cuet: "Case-study passage questions on dates and amounts",
  tiles: [["Nov 2016","When"],["₹500 · ₹1,000","Notes withdrawn"],["₹500 · ₹2,000","New notes"],["₹4,000","Daily exchange limit per person"]],
  learn: [
    {i:"🎯",h:"Four goals",p:"Tackle **corruption, black money, terrorism** and circulation of **fake currency**."},
    {i:"🗓️",h:"Deadlines",p:"Deposit old notes by **31 December 2016**; with a declaration at the RBI by **31 March 2017**."},
    {i:"⚖️",h:"Impact both ways",l:["Short run: long queues at banks and ATMs; currency shortage disrupted activity","Longer run: better tax compliance; savings into the formal system; banks lend at lower rates; shift to electronic payments"]}
  ],
  tables: [{title:"Demonetisation fact sheet", head:["Aspect","Detail"], rows:[["When","November 2016"],["Notes withdrawn","₹500 and ₹1,000 (old series)"],["Notes introduced","₹500 (new) and ₹2,000"],["Deposit deadline (no declaration)","31 December 2016"],["Deposit deadline (with declaration, at RBI)","31 March 2017"],["Daily exchange limit","₹4,000 of old notes per person"]]}],
  cmp: {a:"Negative / short run", b:"Positive / longer run", rows:[["Banking","Long queues outside banks and ATMs","Savings channelised into formal system"],["Economy","Currency shortage disrupted activity","Banks lend at lower interest rates"],["Tax & payments","—","Better compliance; push to electronic payments"]]},
  try: {title:"Try this first", q:"In Nov 2016 your old ₹500/₹1,000 notes became invalid. What were your options?", steps:["Deposit them in a bank by **31 Dec 2016**.","Or with a declaration at the RBI by **31 Mar 2017**.","Goals: corruption, black money, terror financing, fake notes."], a:"Deposit/exchange within the deadlines."},
  sort: {title:"Positive or negative effect?", cats:["Short-run negative","Longer-run positive"], items:[["Long queues outside banks",0,"Short-run pain."],["Better tax compliance",1,"Gain."],["Cash shortage disrupted activity",0,"Short-run pain."],["Push to electronic payments",1,"Gain."],["Savings channelised into the formal system",1,"Gain."]]},
  defs: [["Demonetisation","Declaring old currency notes no longer legal tender."],["Legal tender","Money that cannot be refused as payment."]],
  tf: [["New ₹500 and ₹2,000 notes were launched.",true,"After demonetisation."],["The deposit deadline without declaration was 31 March 2017.",false,"**31 December 2016**."],["One aim was to curb fake currency.",true,"One of four goals."]],
  cloze: ["Demonetisation was in [[November 2016]]; old notes: ₹[[500]] and ₹[[1,000]]."],
  mn: "**Four goals: corruption, black money, terrorism financing, fake currency.**",
  traps: ["Two deadlines: 31 Dec 2016 vs 31 Mar 2017 (with declaration).","The new notes were ₹500 and ₹2,000 — not ₹1,000."]
}
});

(function(){
  var X = {x:"Income / Output (Y)", y:"Aggregate demand (AD)", xmax:480, ymax:480, gridx:[0,100,200,300,400], gridy:[0,100,200,300,400]};
  function mk(o){ var g = {}; for(var k in X) g[k] = X[k]; for(var k2 in o) g[k2] = o[k2]; return g; }
  var line45 = {n:"45° line (AS)", f:function(x){ return x; }, dom:function(){ return [0,480]; }, c:7, dash:true};

Object.assign(INX_DATA, {
"ex-ante-post": {
  hook: "**Ex ante = planned. Ex post = actual.** They match only in **equilibrium** — any gap shows up as **unintended change in inventories**.",
  cuet: "The foundational distinction of the chapter",
  tiles: [["Ex ante","Planned / intended"],["Ex post","Actual / realised"],["₹100 → ₹70","Planned vs actual inventory investment"],["Equal only at","Equilibrium"]],
  learn: [
    {i:"📝",h:"Ex ante",p:"The **planned** values of consumption, investment or output — decided before the year plays out."},
    {i:"📊",h:"Ex post",p:"What **actually happened** — the realised, recorded outcome."},
    {i:"📦",h:"Example",p:"A producer plans to add ₹100 to inventory (ex ante). A demand surge forces her to sell ₹30 from stock → inventory rises ₹70 (ex post). The ₹30 gap is an **unintended** inventory change."}
  ],
  calcs: [{title:"Planned vs actual investment", inputs:[{k:"plan",label:"Planned inventory addition (₹)",min:0,max:200,step:10,val:100},{k:"u",label:"Unplanned sale from stock (₹)",min:-100,max:100,step:10,val:30}], outs:[{label:"Actual (ex post) inventory change", f:function(P){ return P.plan-P.u; }},{label:"Unintended change", f:function(P){ return -P.u; }}], note:"Negative u means unexpected extra stock piling up."}],
  sort: {title:"Ex ante or ex post?", cats:["Ex ante","Ex post"], items:[["A firm budgets ₹50 lakh for a machine next year",0,"Planned."],["Final report: GDP grew 6.5% last year",1,"Actual."],["A household intends to save ₹2,000 this month",0,"Intention."],["Unsold stock actually piled up by year-end",1,"Recorded fact."]]},
  try: {title:"Try this first", q:"A producer plans to add ₹100 to inventory; an unexpected surge forces her to sell ₹30 from stock. Her actual investment?", steps:["₹100 was the plan → ex ante.","The ₹30 sale wasn't planned.","Actual = 100 − 30 = **₹70** (ex post)."], a:"₹70."},
  defs: [["Ex ante","Planned value of a variable."],["Ex post","Actual realised value."],["Unintended inventory change","The gap between planned and actual."]],
  tf: [["Ex ante and ex post values are always equal.",false,"Only in **equilibrium**."],["An unintended change in inventories signals planned ≠ actual.",true,"The gap shows up in inventories."]],
  cloze: ["[[Ex ante]] = planned; [[ex post]] = actual."],
  mn: "**'Ante' = before (plan). 'Post' = after (record).**",
  traps: ["Don't confuse the Chapter 2 accounting identity (ex post, always true) with the equilibrium condition (ex ante).","Unintended inventory change = the sign of disequilibrium."]
},

"consumption-function": {
  hook: "**C = C̄ + cY.** C̄ is consumption at zero income; **c = MPC** is the extra spent per extra rupee. **MPC + MPS = 1.**",
  cuet: "MPC/MPS/APC/APS numerical every year",
  tiles: [["C = C̄ + cY","Consumption function"],["MPC + MPS = 1","Always"],["APC = C/Y","Average"],["Y = C → S = 0","Break-even income"]],
  learn: [
    {i:"🧱",h:"Autonomous consumption C̄",p:"Part of consumption **independent of income** — consumed even at zero income by running down savings or borrowing."},
    {i:"📈",h:"Induced consumption cY",p:"The part that **depends on and rises with income**. c = **MPC**, the fraction of each extra rupee that's spent."},
    {i:"🔗",h:"Imagenia",p:"C = 100 + 0.8Y: even at zero income ₹100 is consumed; of each extra ₹100, ₹80 is spent and ₹20 saved."}
  ],
  formula: [{title:"Consumption & propensities", eq:"C = C̄ + cY     MPC = ΔC/ΔY     MPS = ΔS/ΔY = 1 − c     APC = C/Y     APS = S/Y"},{title:"Identity", eq:"MPC + MPS = 1  (since S = Y − C)"}],
  calcs: [{title:"Consumption calculator", hint:"Defaults: Imagenia C = 100 + 0.8Y at Y = 500.", inputs:[{k:"cb",label:"C̄ — autonomous consumption",min:0,max:200,step:10,val:100},{k:"c",label:"c — MPC",min:0.1,max:1,step:0.05,val:0.8},{k:"Y",label:"Income Y",min:0,max:1500,step:50,val:500}], outs:[{label:"C", f:function(P){ return P.cb+P.c*P.Y; }},{label:"S = Y − C", f:function(P){ return P.Y-(P.cb+P.c*P.Y); }},{label:"MPS", f:function(P){ return 1-P.c; }},{label:"APC", f:function(P){ return P.Y===0?NaN:(P.cb+P.c*P.Y)/P.Y; }},{label:"Break-even Y (C = Y)", f:function(P){ return P.cb/(1-P.c); }}]}],
  graphs: [mk({
    title:"The consumption line and the 45° line", y:"Consumption (C)", hint:"Where C meets the 45° line, savings are zero. Left of it she dis-saves; right of it she saves.",
    params:[{k:"cb",label:"C̄",min:0,max:150,step:10,val:100},{k:"c",label:"MPC",min:0.3,max:0.95,step:0.05,val:0.8},{k:"Y",label:"Income Y",min:0,max:480,step:20,val:200}],
    curves:[line45,{n:"C = C̄ + cY", f:function(x,P){ return P.cb+P.c*x; }, dom:function(){ return [0,480]; }, c:0, w:3.5}],
    pts:[{n:"C", at:function(P){ return [P.Y,P.cb+P.c*P.Y]; }, c:1},{n:"C = Y", at:function(P){ return [P.cb/(1-P.c),P.cb/(1-P.c)]; }, c:2, guide:false}],
    reads:[function(P){ var C=P.cb+P.c*P.Y; return "At Y = "+P.Y+": C = "+inxNum(C)+", S = "+inxNum(P.Y-C); },function(P){ var C=P.cb+P.c*P.Y; return C>P.Y?"!C > Y → negative saving (dissaving)":C<P.Y?"C < Y → positive saving":"C = Y → zero saving"; }]
  })],
  tables: [{title:"Imagenia's schedule (C = 100 + 0.8Y)", head:["Y","C","S = Y − C"], rows:[["0","100","−100"],["200","260","−60"],["500","500","0"],["1,000","900","100"]], num:[0,1,2], hl:[2]}],
  try: {title:"Try this first", q:"C = 100 + 0.8Y. If Y = ₹500, find C, S, MPS.", steps:["C = 100 + 0.8(500) = **500**.","S = Y − C = **0**.","MPS = 1 − 0.8 = **0.2**."], a:"C = 500, S = 0, MPS = 0.2."},
  defs: [["Autonomous consumption (C̄)","Consumption at zero income."],["MPC (c)","Fraction of extra income spent: ΔC/ΔY."],["MPS","1 − MPC."],["APC","C ÷ Y."],["APS","S ÷ Y."]],
  tf: [["MPC + MPS = 1.",true,"Since S = Y − C."],["MPC can exceed 1.",false,"It lies between 0 and 1."],["At the break-even income, saving is zero.",true,"C = Y."]],
  cloze: ["C = [[C̄]] + [[cY]].","MPS = 1 − [[MPC]]."],
  mn: "**MPC + MPS = 1 — subtract from 1 for the other.**",
  traps: ["APC is not the same as MPC (APC = C/Y).","C̄ is the vertical intercept; c is the slope."]
},

"investment-function": {
  hook: "In this chapter investment is **autonomous**: **I = Ī**, the same at every level of income. Graphically, a **flat horizontal line**.",
  cuet: "Short but often-tested definition",
  tiles: [["I = Ī","Autonomous investment"],["Flat line","Doesn't depend on Y"],["Capital goods","Final goods — not intermediate"],["Real life","Depends on interest rate & credit"]],
  learn: [
    {i:"🏗️",h:"What is investment?",p:"Addition to the stock of **physical capital** (machines) and **changes in inventory**. Machines yield services over years, so they are **final goods**, not intermediate goods."},
    {i:"🔒",h:"The simplification",p:"I = Ī, a **positive constant** — the same whatever Y is. NCERT says in reality investment depends on the **market rate of interest** and **availability of credit**; the model holds those constant."}
  ],
  graphs: [mk({
    title:"The investment line is flat", y:"Investment (I)", ymax:30, gridy:[0,10,20,30], hint:"Change Ī: the whole line moves up or down. Change Y: nothing happens — it's autonomous.",
    params:[{k:"I",label:"Ī — autonomous investment",min:0,max:25,step:5,val:10},{k:"Y",label:"Income Y",min:0,max:480,step:40,val:200}],
    curves:[{n:"I = Ī", f:function(x,P){ return P.I; }, dom:function(){ return [0,480]; }, c:3, w:3.5}],
    pts:[{n:"I at this Y", at:function(P){ return [P.Y,P.I]; }, c:1}],
    reads:[function(P){ return "At Y = "+P.Y+", I = "+P.I+" (same as at any other Y)"; }]
  })],
  try: {title:"Try this first", q:"I = Ī = 10. If Y rises from 200 to 500, does planned investment change?", steps:["No — I stays 10.","Ī is a fixed constant, not a function of Y.","Graph: a horizontal line."], a:"No."},
  defs: [["Autonomous investment (Ī)","Investment independent of income."],["Investment","Addition to physical capital stock and change in inventories."]],
  tf: [["In this model investment rises with income.",false,"It is autonomous (I = Ī)."],["Machines bought by firms are intermediate goods.",false,"Final goods."],["Real investment depends on the interest rate and credit.",true,"NCERT's note."]],
  cloze: ["I = [[Ī]], independent of [[income]]."],
  mn: "**Machines aren't 'used up' — they yield services over years, so they're final goods.**",
  traps: ["'Autonomous' ≠ 'unimportant' — it just doesn't depend on income in this model.","Graph: flat horizontal line."]
},

"ad-equilibrium": {
  hook: "**AD = C̄ + Ī + cY.** Equilibrium: **Y = AD → Y = Ā + cY → Y* = Ā ÷ (1 − c).** If AD < Y goods pile up; if AD > Y stock runs down.",
  cuet: "Write the equilibrium condition; accumulation vs decumulation",
  tiles: [["AD","C + I = C̄ + Ī + cY"],["Y = Ā + cY","Equilibrium condition"],["Y* = Ā/(1 − c)","Solved"],["AD < Y","Unintended accumulation"]],
  learn: [
    {i:"⚖️",h:"Equilibrium",p:"Output (Y) equals planned demand (AD) — nothing is unexpectedly piling up or running down."},
    {i:"📦",h:"If plans don't match",l:["Ex ante AD < Y → unsold goods pile up → **unintended accumulation**","Ex ante AD > Y → stock run down → **unintended decumulation**","Ex ante AD = Y → equilibrium"]},
    {i:"⚠️",h:"Don't confuse",p:"Y = Ā + cY holds **only at equilibrium** (ex ante). The Chapter 2 identity (output ≡ C + I) always holds ex post."},
    {i:"🏛️",h:"Adding government",p:"With autonomous T and G: Y = C̄ + Ī + G + c(Y − T). Then G − cT simply joins the autonomous term."}
  ],
  formula: [{title:"Equilibrium", eq:"Y = C̄ + Ī + cY = Ā + cY   →   Y* = Ā ÷ (1 − c)"}],
  graphs: [mk({
    title:"Test an output level — is the economy at rest?", hint:"With C = 40 + 0.8Y and I = 10: Y* = 250. Slide Y and see what firms experience.",
    params:[{k:"Y",label:"Output Y",min:100,max:400,step:25,val:300}],
    curves:[line45,{n:"AD = 50 + 0.8Y", f:function(x){ return 50+0.8*x; }, dom:function(){ return [0,480]; }, c:0, w:3.5}],
    pts:[{n:"E", at:function(){ return [250,250]; }, c:1, guide:false},{n:"AD at Y", at:function(P){ return [P.Y,50+0.8*P.Y]; }, c:3, guide:false}],
    reads:[function(P){ var ad=50+0.8*P.Y; return "Y = "+P.Y+", AD = "+inxNum(ad); },function(P){ var ad=50+0.8*P.Y; return ad<P.Y-0.01?"!AD < Y → unintended ACCUMULATION → firms cut output":ad>P.Y+0.01?"!AD > Y → unintended DECUMULATION → firms raise output":"AD = Y → EQUILIBRIUM ✔"; }]
  })],
  calcs: [{title:"Equilibrium income", hint:"Defaults: C = 40 + 0.8Y, I = 10.", inputs:[{k:"cb",label:"C̄",min:0,max:150,step:5,val:40},{k:"I",label:"Ī",min:0,max:100,step:5,val:10},{k:"c",label:"c (MPC)",min:0.3,max:0.95,step:0.05,val:0.8}], outs:[{label:"Ā = C̄ + Ī", f:function(P){ return P.cb+P.I; }},{label:"Y*", f:function(P){ return (P.cb+P.I)/(1-P.c); }}]}],
  table: {title:"When plans don't match", head:["Situation","What happens"], rows:[["Ex ante AD < Y","Goods pile up — unintended accumulation"],["Ex ante AD > Y","Stock runs down — unintended decumulation"],["Ex ante AD = Y","Equilibrium — no unintended change"]]},
  try: {title:"Try this first", q:"With C = C̄ + cY and I = Ī, what must hold for equilibrium?", steps:["AD = C̄ + Ī + cY.","Equilibrium: Y = AD.","Y = Ā + cY, with Ā = C̄ + Ī."], a:"Y = Ā + cY → Y* = Ā ÷ (1 − c)."},
  sort: {title:"Accumulation or decumulation?", cats:["Unintended accumulation","Unintended decumulation","Equilibrium"], items:[["AD below output",0,"Goods pile up."],["AD above output",1,"Stock is run down."],["AD equals output",2,"No change."],["Warehouses full of unsold goods",0,"Accumulation."]]},
  defs: [["Aggregate demand","C + I (two-sector)."],["Autonomous expenditure Ā","C̄ + Ī."],["Equilibrium","Ex ante AD = output."]],
  tf: [["At equilibrium, ex ante AD equals output.",true,"Nothing piles up."],["If AD > output, inventories pile up.",false,"They are run down."],["Y = Ā + cY is an accounting identity true in every year.",false,"It's an **equilibrium condition** for ex ante values."]],
  cloze: ["Y* = [[Ā]] ÷ (1 − [[c]])."],
  mn: "**'Output = autonomous spending + induced spending.'** Solve: Y(1 − c) = Ā.",
  traps: ["Equilibrium condition ≠ Ch. 2 accounting identity.","Government enters via G − cT, adding to Ā."]
},

"graphical-equilibrium": {
  hook: "**The 45° line diagram.** AD = C + I is **parallel** to C, lifted by Ī. Equilibrium = where AD crosses the 45° AS line. With C = 40 + 0.8Y, I = 10 → **Y* = 250**.",
  cuet: "Identify equilibrium on a diagram — a CUET staple",
  tiles: [["C line","Intercept C̄, slope c"],["I line","Flat at Ī"],["AD","C + I (parallel to C)"],["45° line","AS — equal height and base"]],
  learn: [
    {i:"1️⃣",h:"Consumption alone",p:"Upward line starting at C̄, slope = MPC."},
    {i:"2️⃣",h:"Investment alone",p:"Flat horizontal line at Ī (autonomous)."},
    {i:"3️⃣",h:"AD = C + I",p:"**Vertical summation** → parallel to the C line, exactly Ī above it."},
    {i:"4️⃣",h:"AS = 45° line",p:"With price fixed and spare resources, whatever is produced is supplied → 45° line from the origin."},
    {i:"🎯",h:"Equilibrium",p:"The single point where ex ante AD meets ex ante AS; dropping straight down gives Y*."}
  ],
  graphs: [mk({
    title:"Build the Keynesian cross — C, I, AD, 45°", hint:"Change the three parameters: the equilibrium E moves where AD cuts the 45° line.",
    params:[{k:"cb",label:"C̄",min:0,max:100,step:10,val:40},{k:"I",label:"Ī",min:0,max:60,step:5,val:10},{k:"c",label:"MPC",min:0.4,max:0.9,step:0.05,val:0.8}],
    curves:[line45,{n:"C", f:function(x,P){ return P.cb+P.c*x; }, dom:function(){ return [0,480]; }, c:1},{n:"I", f:function(x,P){ return P.I; }, dom:function(){ return [0,480]; }, c:3},{n:"AD = C + I", f:function(x,P){ return P.cb+P.I+P.c*x; }, dom:function(){ return [0,480]; }, c:0, w:3.5}],
    pts:[{n:"E", at:function(P){ var y=(P.cb+P.I)/(1-P.c); return [y,y]; }, c:2}],
    reads:[function(P){ return "Y* = (C̄ + Ī) ÷ (1 − c) = "+inxNum((P.cb+P.I)/(1-P.c)); }]
  })],
  table: {title:"AD = 50 + 0.8Y — spot the equilibrium", head:["Y","200","225","250","275","300"], rows:[["AD","210","230","250","270","290"]], hl:[0], note:"Only at Y = 250 does AD = Y. Below it AD > Y (decumulation); above it AD < Y (accumulation)."},
  try: {title:"Try this first", q:"C = 40 + 0.8Y, I = 10. Find equilibrium Y.", steps:["Ā = 40 + 10 = 50.","Y* = 50 ÷ (1 − 0.8) = **250**.","On the diagram, AD cuts the 45° line at Y = 250."], a:"Y* = 250."},
  sort: {title:"Name the curve", cats:["Consumption line","Investment line","AD line","45° line"], items:[["Flat horizontal at Ī",1,"Autonomous."],["Starts at C̄ with slope = MPC",0,"Consumption."],["Parallel to C, Ī above it",2,"AD = C + I."],["Every point has equal height and base",3,"Aggregate supply."]]},
  tf: [["The AD line is parallel to the consumption line.",true,"Shifted up by Ī."],["The 45° line shows aggregate demand.",false,"It shows aggregate **supply**."],["Equilibrium is any point on the AD line.",false,"Only where AD meets the 45° line."]],
  cloze: ["Equilibrium: AD meets the [[45° line]].","AD is parallel to C, shifted up by [[Ī]]."],
  mn: "**The 45° line is just a ruler for aggregate supply.** The action is where AD crosses it.",
  traps: ["Slope of AD = c (same as C).","Intercept of AD = C̄ + Ī."]
},

"autonomous-change": {
  hook: "A small bump in autonomous spending lifts income by **much more**. ΔĪ = 10 → Y* from 250 to 300 (ΔY = 50). The AD line **shifts parallel**.",
  cuet: "'Find the new equilibrium income' numerical — almost yearly",
  tiles: [["ΔĪ = 10","Investment rises 10 → 20"],["ΔY = 50","Income rises 250 → 300"],["Parallel shift","Same slope, new intercept"],["×5","Amplification (multiplier)"]],
  learn: [
    {i:"⬆️",h:"What changes",p:"A rise in **C̄ or Ī** raises Ā and **shifts the AD line up in parallel** (slope c unchanged)."},
    {i:"🧮",h:"New equilibrium",p:"Y* = (C̄ + Ī) ÷ (1 − c). From (40+10) ÷ 0.2 = 250 to (40+20) ÷ 0.2 = **300**."},
    {i:"🔍",h:"Why more?",p:"The ₹10 becomes someone's income, part of which is spent again — the **multiplier** (next topic)."}
  ],
  graphs: [mk({
    title:"Shift autonomous spending — watch E move", hint:"C = 40 + 0.8Y. Raise Ī: AD shifts up in parallel and income rises by **5 ×** the shift.",
    params:[{k:"d",label:"Change in autonomous investment ΔĪ",min:-10,max:20,step:5,val:10}],
    curves:[line45,{n:"AD₁", f:function(x){ return 50+0.8*x; }, dom:function(){ return [0,480]; }, c:7},{n:"AD₂", f:function(x,P){ return 50+P.d+0.8*x; }, dom:function(){ return [0,480]; }, c:0, w:3.5}],
    pts:[{n:"E₁", at:function(){ return [250,250]; }, c:3},{n:"E₂", at:function(P){ var y=(50+P.d)/0.2; return [y,y]; }, c:1}],
    reads:[function(P){ var y=(50+P.d)/0.2; return "New Y* = "+inxNum(y)+" → ΔY = "+inxNum(y-250)+" from ΔĪ = "+P.d; }]
  })],
  calcs: [{title:"New equilibrium", inputs:[{k:"cb",label:"C̄",min:0,max:100,step:5,val:40},{k:"I1",label:"Old Ī",min:0,max:50,step:5,val:10},{k:"I2",label:"New Ī",min:0,max:60,step:5,val:20},{k:"c",label:"MPC",min:0.5,max:0.95,step:0.05,val:0.8}], outs:[{label:"Old Y*", f:function(P){ return (P.cb+P.I1)/(1-P.c); }},{label:"New Y*", f:function(P){ return (P.cb+P.I2)/(1-P.c); }},{label:"ΔY", f:function(P){ return (P.I2-P.I1)/(1-P.c); }}]}],
  try: {title:"Try this first", q:"C = 40 + 0.8Y; I rises from 10 to 20. By how much does Y* rise?", steps:["New Ā = 60; Y* = 60 ÷ 0.2 = 300.","Old Y* = 250.","ΔY = **50** from only ΔI = 10."], a:"Income rises by 50."},
  tf: [["A change in autonomous spending shifts AD in parallel.",true,"Same slope."],["A rise of ₹10 in Ī raises Y* by exactly ₹10.",false,"By the multiplier (×5 here)."],["A change in MPC shifts the AD line in parallel.",false,"It *swings* the line."]],
  cloze: ["Y* = (C̄ + Ī) ÷ [[(1 − c)]]."],
  mn: "**Autonomous change = parallel SHIFT. (MPC change = SWING.)**",
  traps: ["Contrast: change in c swings AD (Paradox of Thrift).","Read the *change* in Y*, not the new level, if the question asks ΔY."]
},

"multiplier": {
  hook: "A ₹10 cr injection → ₹8 cr → ₹6.4 cr → … an infinite series summing to **10 ÷ (1 − 0.8) = ₹50 cr**. **k = 1 ÷ (1 − c) = 1 ÷ MPS.**",
  cuet: "Single most-tested numerical: k and ΔY",
  tiles: [["k = 1/(1−c)","Investment multiplier = 1/MPS"],["MPC 0.8 → k 5","10 → 50"],["MPC ↑","k ↑"],["Any Ā change","Same multiplier"]],
  learn: [
    {i:"🔁",h:"Round by round",l:["Round 1: ₹10 cr extra spending → ₹10 cr extra income","Round 2: spends 80% = ₹8 cr → income ₹18 cr so far","Round 3: spends 80% of 8 = ₹6.4 cr → ₹24.4 cr …","Total = 10 + 8 + 6.4 + … = 10 ÷ (1 − 0.8) = **₹50 cr**"]},
    {i:"🧮",h:"Multiplier",p:"k = ΔY ÷ ΔĀ = 1 ÷ (1 − c) = 1 ÷ MPS. Higher MPC → smaller leakage into saving → bigger multiplier."},
    {i:"🔗",h:"Same pattern as the money multiplier",p:"Both are infinite geometric series ÷ (1 − r)."}
  ],
  formula: [{title:"Multiplier", eq:"k = ΔY ÷ ΔĀ = 1 ÷ (1 − c) = 1 ÷ MPS     ΔY = k × ΔĀ"}],
  calcs: [{title:"Multiplier calculator", hint:"Defaults: MPC 0.8, ΔĀ = 10 crore.", inputs:[{k:"c",label:"MPC",min:0.1,max:0.95,step:0.05,val:0.8},{k:"dA",label:"Change in autonomous spending (₹ cr)",min:-50,max:100,step:5,val:10}], outs:[{label:"MPS", f:function(P){ return 1-P.c; }},{label:"Multiplier k", f:function(P){ return 1/(1-P.c); }},{label:"ΔY (₹ cr)", f:function(P){ return P.dA/(1-P.c); }}]}],
  charts: [{type:"col", title:"Additions to income, round by round (MPC 0.8)", unit:" cr", min:0, max:12, d:[["Round 1",10],["Round 2",8],["Round 3",6.4],["Round 4",5.12],["Round 5",4.1]], cc:["var(--coral)","var(--teal)","var(--teal)","var(--teal)","var(--teal)"], note:"Each round is 0.8× the last; the total of all rounds is ₹50 cr."}],
  graphs: [{
    title:"Cumulative rise in income", x:"Round", y:"Cumulative ΔY (₹ cr)", xmax:12, ymax:60, gridx:[0,2,4,6,8,10,12], gridy:[0,10,20,30,40,50],
    hint:"A higher MPC makes the sum climb to a higher ceiling (10 × k).",
    params:[{k:"c",label:"MPC",min:0.3,max:0.9,step:0.1,val:0.8}],
    curves:[{n:"ΔY", pts:function(P){ var a=[]; for(var n=1;n<=12;n++) a.push([n,10*(1-Math.pow(P.c,n))/(1-P.c)]); return a; }, c:0, w:3.5, smooth:true}],
    lines:[{h:function(P){ return 10/(1-P.c); }, n:"limit", c:1}],
    reads:[function(P){ return "Limit = 10 × k = "+inxNum(10/(1-P.c)); }]
  }],
  try: {title:"Try this first", q:"ΔĪ = ₹10 cr, MPC = 0.8. Why does Y rise by ₹50 cr?", steps:["Each round re-spends 80%: 10, 8, 6.4, …","Sum = 10 ÷ (1 − 0.8) = 50.","k = 1 ÷ 0.2 = 5; ΔY = 10 × 5."], a:"Multiplier 5."},
  sort: {title:"Compute k", cats:["k = 2","k = 2.5","k = 4","k = 5"], items:[["MPC = 0.5",0,"1 ÷ 0.5."],["MPC = 0.6",1,"1 ÷ 0.4."],["MPC = 0.75",2,"1 ÷ 0.25."],["MPC = 0.8",3,"1 ÷ 0.2."]]},
  defs: [["Multiplier","Ratio of change in income to change in autonomous spending."],["MPS","1 − MPC; the leakage each round."],["Leakage","Part of income saved, not re-spent."]],
  tf: [["The multiplier k = 1 ÷ MPS.",true,"= 1 ÷ (1 − c)."],["A higher MPC reduces the multiplier.",false,"It **raises** it."],["The multiplier applies only to investment changes.",false,"To any autonomous change (C̄ too)."]],
  cloze: ["k = 1 ÷ [[(1 − c)]]; with MPC 0.6 and ΔI = 30, ΔY = [[75]]."],
  mn: "**k = 1 ÷ MPS — the smaller the leakage, the bigger the multiplier.**",
  traps: ["MPC 0.6, ΔI 30: k = 2.5 → ΔY = 75.","Don't use 1/MPC by mistake."]
},

"paradox-thrift": {
  hook: "If **everyone** saves more, **total saving doesn't rise** — income falls and saving stays the same (or falls). A swing in **MPC**, not a shift in Ā: **Shift vs Swing.**",
  cuet: "'Explain why' conceptual / assertion–reason",
  tiles: [["MPC 0.8 → 0.5","Y* 250 → 100"],["S* = ₹10","In both cases"],["Swing","MPC change rotates AD"],["Fallacy of composition","True for one ≠ true for all"]],
  learn: [
    {i:"🏠",h:"For one household",p:"Saving more raises your wealth — your income depends on **others'** spending, not your own."},
    {i:"🌍",h:"For the whole economy",p:"Your spending is someone else's income. If **everyone** saves more, everyone's income falls — and lower income drags total saving back down. A classic **fallacy of composition**."},
    {i:"🔄",h:"Shift vs swing",p:"Ā changes → AD **shifts parallel** (multiplier story). **c** changes → AD **swings** around its intercept (thrift story)."}
  ],
  graphs: [mk({
    title:"People grow thriftier — the AD line swings", hint:"Ā = 50 stays fixed. Lower the MPC: equilibrium income falls — but check the savings readout.",
    params:[{k:"c",label:"MPC",min:0.3,max:0.9,step:0.05,val:0.8}],
    curves:[line45,{n:"AD₁ (c = 0.8)", f:function(x){ return 50+0.8*x; }, dom:function(){ return [0,480]; }, c:7, dash:true},{n:"AD₂", f:function(x,P){ return 50+P.c*x; }, dom:function(){ return [0,480]; }, c:0, w:3.5}],
    pts:[{n:"E₂", at:function(P){ var y=50/(1-P.c); return [y,y]; }, c:1}],
    reads:[function(P){ var y=50/(1-P.c); var C=40+P.c*y; return "Y* = "+inxNum(y)+" · C = "+inxNum(C)+" · S = Y − C = "+inxNum(y-C); },function(P){ return "S* always = Ī = 10 — total saving does not rise"; }]
  })],
  calcs: [{title:"The paradox with fresh numbers (NCERT-style)", hint:"Ā = 60 (C̄ 30, Ī 30). MPC falls from 0.75 to 0.5.", inputs:[{k:"cb",label:"C̄",min:10,max:60,step:5,val:30},{k:"I",label:"Ī",min:10,max:60,step:5,val:30},{k:"c1",label:"Old MPC",min:0.3,max:0.9,step:0.05,val:0.75},{k:"c2",label:"New MPC",min:0.3,max:0.9,step:0.05,val:0.5}], outs:[{label:"Old Y*", f:function(P){ return (P.cb+P.I)/(1-P.c1); }},{label:"New Y*", f:function(P){ return (P.cb+P.I)/(1-P.c2); }},{label:"Old saving S", f:function(P){ var y=(P.cb+P.I)/(1-P.c1); return y-(P.cb+P.c1*y); }},{label:"New saving S", f:function(P){ var y=(P.cb+P.I)/(1-P.c2); return y-(P.cb+P.c2*y); }}]}],
  cmp: {a:"Change in autonomous spending (Ā)", b:"Change in MPC (c)", rows:[["AD line","Parallel shift","Swings around the intercept"],["Slope","Unchanged","Changes"],["Used in","The multiplier effect","The paradox of thrift"]]},
  try: {title:"Try this first", q:"Ā = 50; MPC falls 0.8 → 0.5. Does total saving rise?", steps:["Old Y* = 50 ÷ 0.2 = 250; new Y* = 50 ÷ 0.5 = 100.","S = Y − C = 10 in both cases.","Everyone saves a bigger share of a smaller income."], a:"No — saving stays at ₹10."},
  tf: [["If all households save a larger share, total saving in the economy definitely rises.",false,"It stays the same or falls."],["A fall in MPC swings the AD line.",true,"Not a parallel shift."],["The paradox of thrift is an example of the fallacy of composition.",true,"What's true of one isn't true of all."]],
  cloze: ["A change in MPC [[swings]] AD; a change in Ā [[shifts]] it."],
  mn: "**Shift vs Swing.** The paradox of thrift is a *swing* story.",
  traps: ["Savings stay unchanged (= Ī) — not 'rise' and not 'fall by a lot' in NCERT's example.","Individual thrift is still sound for one household."]
},

"full-employment": {
  hook: "**Equilibrium ≠ full employment.** If equilibrium output < full-employment output → **deficient demand** (prices tend to fall). If > → **excess demand** (prices tend to rise).",
  cuet: "Scenario: deficient vs excess demand",
  tiles: [["Deficient","Equilibrium Y < full-employment Y"],["Excess","Equilibrium Y > full-employment Y"],["Effective demand","Output set by AD (price fixed)"],["Gap","Equilibrium vs full-employment output"]],
  learn: [
    {i:"👷",h:"Full employment",p:"The level of income at which **all factors of production are fully employed**."},
    {i:"🛑",h:"Equilibrium just means rest",p:"Y = AD says the economy won't change on its own — it can rest with unemployment."},
    {i:"↘️",h:"Deficient demand",p:"AD too low → equilibrium output below full-employment output → prices **fall**."},
    {i:"↗️",h:"Excess demand",p:"AD too high → equilibrium output above full-employment output → prices **rise**."},
    {i:"🔑",h:"Effective demand principle",p:"With price and interest rate fixed and aggregate supply perfectly elastic, **output is determined solely by AD**; autonomous changes act through the multiplier."}
  ],
  graphs: [mk({
    title:"Equilibrium vs full-employment output", hint:"Full-employment output Yf = 300 (illustrative). Change autonomous spending Ā; with c = 0.8, Y* = Ā ÷ 0.2.",
    params:[{k:"A",label:"Autonomous spending Ā",min:30,max:80,step:5,val:50}],
    curves:[line45,{n:"AD", f:function(x,P){ return P.A+0.8*x; }, dom:function(){ return [0,480]; }, c:0, w:3.5}],
    lines:[{v:function(){ return 300; }, n:"Yf", c:3}],
    pts:[{n:"E", at:function(P){ var y=P.A/0.2; return [y,y]; }, c:1}],
    reads:[function(P){ var y=P.A/0.2; return "Y* = "+inxNum(y)+" vs Yf = 300"; },function(P){ var y=P.A/0.2; return y<299.9?"!Y* < Yf → DEFICIENT demand (prices tend to fall)":y>300.1?"!Y* > Yf → EXCESS demand (prices tend to rise)":"Y* = Yf → full employment"; }]
  })],
  sort: {title:"Deficient or excess demand?", cats:["Deficient demand","Excess demand"], items:[["Equilibrium output is below full-employment output",0,"AD too low."],["Prices are rising because AD is too high",1,"Excess demand."],["Unemployment persists at equilibrium",0,"Deficient."],["Equilibrium output exceeds full-employment output",1,"Excess."]]},
  try: {title:"Try this first", q:"Economy reaches equilibrium. Does everyone who wants a job have one?", steps:["Equilibrium (Y = AD) only means the economy stops changing.","If Y* < full-employment output → deficient demand.","If Y* > full-employment output → excess demand.","The gap is between equilibrium and full-employment output."], a:"Not necessarily."},
  defs: [["Full employment","All factors of production are employed."],["Deficient demand","AD too low relative to full-employment output."],["Excess demand","AD too high relative to full-employment output."],["Effective demand principle","With fixed price, output is determined by AD."]],
  tf: [["Equilibrium output always equals full-employment output.",false,"Not necessarily."],["Deficient demand tends to lower prices.",true,"AD below Yf."],["The gap in deficient/excess demand is between demand and supply.",false,"Between **equilibrium and full-employment output**."]],
  cloze: ["Deficient demand: equilibrium output [[<]] full-employment output → prices [[fall]]."],
  mn: "**Deficient = too little demand = prices fall. Excess = too much = prices rise.**",
  traps: ["At equilibrium, demand and supply are always equal by definition — the *gap* is vs full employment.","Deficient ≠ 'demand deficit' vs supply."]
}
});
})();

(function(){
  var X = {x:"Income / Output (Y)", y:"Aggregate demand (AD)", xmax:480, ymax:480, gridx:[0,100,200,300,400], gridy:[0,100,200,300,400]};
  function mk(o){ var g = {}; for(var k in X) g[k] = X[k]; for(var k2 in o) g[k2] = o[k2]; return g; }
  var line45 = {n:"45° line", f:function(x){ return x; }, dom:function(){ return [0,480]; }, c:7, dash:true};
Object.assign(INX_DATA, {
"budget-meaning": {
  hook: "Article **112** requires the government to place an **Annual Financial Statement** before Parliament for the year **1 April – 31 March**. The budget has a **Revenue Account** (routine, this year) and a **Capital Account** (assets & liabilities).",
  cuet: "Article 112 and the financial year: one-liner MCQ",
  tiles: [["Article 112","Constitutional requirement"],["1 Apr – 31 Mar","Financial year"],["Revenue account","Routine, current year"],["Capital account","Assets & liabilities"]],
  learn: [
    {i:"📜",h:"The Budget",p:"A constitutional **Annual Financial Statement** of estimated receipts and expenditures of the government for every financial year (1 April – 31 March), presented to Parliament."},
    {i:"🔀",h:"Why two accounts?",p:"The budget's impact lasts beyond one year, so it splits into the **Revenue Account** (current year's routine costs) and the **Capital Account** (items affecting the government's assets and liabilities over time)."},
    {i:"🧪",h:"The test",p:"If it affects an **asset or a liability** → capital. Otherwise → revenue."}
  ],
  cmp: {a:"Revenue account", b:"Capital account", rows:[["Covers","Items relating to the current financial year only","Items concerning the government's assets and liabilities"],["Nature","Recurring, routine","Long-term; affects future years"],["Example","Salaries","A highway funded by a loan"]]},
  flow: {title:"Components of the budget (NCERT Chart 1)", items:[["Revenue receipts","Tax + non-tax"],["Revenue expenditure","Plan + non-plan"],["Capital receipts","Debt-creating / non-debt-creating"],["Capital expenditure","Plan + non-plan"]]},
  try: {title:"Try this first", q:"The government builds a highway funded by a loan, and pays employees' salaries. Same account?", steps:["Salaries: routine, current year → **Revenue Account**.","Highway: creates an asset and a liability (loan) → **Capital Account**.","So the two kinds of items belong to different accounts."], a:"No — salaries: revenue; highway: capital."},
  sort: {title:"Revenue or capital account?", cats:["Revenue account","Capital account"], items:[["Salaries of government employees",0,"Routine."],["Building a new hospital",1,"Creates an asset."],["Borrowing from the World Bank",1,"Creates a liability."],["Income tax collected",0,"Routine receipt."]]},
  tf: [["The budget is presented under Article 112.",true,"The Annual Financial Statement."],["The financial year runs from 1 January to 31 December.",false,"**1 April to 31 March**."],["Items that change the government's assets or liabilities are capital items.",true,"The test."]],
  cloze: ["Article [[112]] requires the budget for the year [[1 April]] to [[31 March]]."],
  mn: "**Revenue = routine, this year only. Capital = changes what the government owns/owes.**",
  traps: ["The financial year is not the calendar year.","A loan received is a capital receipt even though it brings in cash."]
},

"budget-objectives": {
  hook: "Three jobs at once — **A-R-S: Allocate, Redistribute, Stabilise.** Public goods are **non-rivalrous** and **non-excludable**; free-riders are the market's problem.",
  cuet: "Public vs private good via the rivalry/excludability test",
  tiles: [["Allocation","Provide public goods"],["Redistribution","Taxes and transfers"],["Stabilisation","Manage aggregate demand"],["Free-rider","Non-payer enjoying a public good"]],
  learn: [
    {i:"🏞️",h:"Allocation function",p:"Public goods — national defence, roads, a public park — benefits available to all (**non-rivalrous**) and no feasible way to exclude anyone (**non-excludable**). A private firm can't charge for them, so government **provides** them."},
    {i:"💱",h:"Redistribution function",p:"National income splits into private and public income. Taxes and transfers change households' **personal disposable income** and make it fairer."},
    {i:"🎚️",h:"Stabilisation function",p:"When AD is too low (deficient demand) the government raises it; when AD is too high (excess demand) it reduces it."},
    {i:"🔑",h:"Provision ≠ production",p:"**Public provision** = financed through the budget, free to use. **Public production** = government itself produces. A public good can be publicly provided but privately produced.",wide:true}
  ],
  cmp: {a:"Private good", b:"Public good", rows:[["Rivalrous?","Yes","No"],["Excludable?","Yes — non-payers excluded","No"],["Examples (NCERT)","Clothes, cars, a movie ticket","National defence, roads, a public park"]]},
  sort: {title:"Public good or private good?", cats:["Private good","Public good"], items:[["A chocolate bar bought at a shop",0,"Rivalrous and excludable."],["National defence",1,"Non-rivalrous, non-excludable."],["A street light on a public road",1,"Anyone benefits; no one excluded."],["A movie ticket at a cinema hall",0,"No ticket, no entry."]]},
  try: {title:"Try this first", q:"A free public park vs a ticketed cinema. Which can the market provide on its own?", steps:["Cinema: excludable and rivalrous → a firm can sell tickets.","Park: non-excludable and non-rivalrous → nobody can be charged.","So the government must provide the park."], a:"The cinema; the park needs the government."},
  steps: {title:"The three functions", items:[["Allocation","Provide public goods the market won't."],["Redistribution","Reshape incomes via taxes and transfers."],["Stabilisation","Raise or lower demand to keep the economy on an even keel."]]},
  tf: [["Public goods are rivalrous.",false,"They are **non-rivalrous**."],["Free-riders are people who enjoy a public good without paying.",true,"NCERT's term."],["A publicly provided good must be produced by the government.",false,"It can be privately produced."]],
  cloze: ["Public goods are non-[[rivalrous]] and non-[[excludable]]."],
  mn: "**A-R-S: Allocate (public goods), Redistribute (taxes & transfers), Stabilise (demand).**",
  traps: ["Public *provision* ≠ public *production*.","A good can be useful to many and still be private if people can be excluded."]
},

"classification-receipts": {
  hook: "One test sorts receipts: does it create a **claim on the government**? **Yes → capital. No → revenue.**",
  cuet: "Revenue vs capital receipt — every year",
  tiles: [["Revenue","No claim — non-redeemable"],["Capital","Creates liability / reduces assets"],["Direct tax","Income tax, corporation tax"],["Indirect tax","Excise, customs, GST"]],
  learn: [
    {i:"💰",h:"Revenue receipts",p:"Do **not** lead to a claim on the government (non-redeemable). **Tax revenue** (direct, indirect) and **non-tax revenue** (interest, dividends & profits, fees, grants-in-aid)."},
    {i:"🏦",h:"Capital receipts",p:"Create a **liability** or **reduce financial assets**. **Debt-creating**: loans/market borrowings. **Non-debt-creating**: disinvestment, loan recovery."},
    {i:"📊",h:"Direct vs indirect tax",p:"Direct: personal income tax, corporation tax — progressive (higher income, higher rate). Indirect: excise, customs, GST — necessities exempt/low; luxuries & tobacco heavily taxed."}
  ],
  cmp: {a:"Revenue receipts", b:"Capital receipts", rows:[["Claim on govt?","No — non-redeemable","Yes — liability or asset reduction"],["Sub-types","Tax, non-tax","Debt-creating; non-debt-creating"],["Examples","Income tax, GST, PSU dividends, fees","Market borrowings; sale of PSU shares"]]},
  sort: {title:"Revenue or capital receipt?", cats:["Revenue receipt","Capital receipt"], items:[["Corporation tax collected",0,"A tax — no future claim."],["A loan from the World Bank",1,"Debt-creating."],["Disinvestment — sale of PSU shares",1,"Reduces financial assets."],["Dividend received from a PSU",0,"Non-tax revenue."],["Fees for services",0,"Non-tax revenue."]]},
  try: {title:"Try this first", q:"Income tax collected vs a World Bank loan. Same kind of receipt?", steps:["Income tax creates no future claim → revenue.","The loan must be repaid → liability → capital.","Test: does it create a claim on the govt?"], a:"No — revenue vs capital (debt-creating)."},
  defs: [["Revenue receipts","Receipts that create no claim on the government."],["Capital receipts","Receipts that create liability or reduce assets."],["Disinvestment","Sale of government shares in PSUs — a non-debt capital receipt."]],
  tf: [["Disinvestment is a revenue receipt.",false,"Capital receipt (non-debt-creating)."],["Dividends from PSUs are non-tax revenue.",true,"No claim created."],["Indirect taxes are progressive.",false,"Direct taxes are progressive."]],
  cloze: ["Loans are [[capital]] receipts; taxes and fees are [[revenue]] receipts."],
  mn: "**'Does this create a future claim on the government?' Yes → capital. No → revenue.**",
  traps: ["Disinvestment and loan recovery are capital but *non-debt* creating.","Interest *received* by the government is non-tax revenue."]
},

"classification-expenditure": {
  hook: "Mirror of receipts: does the spending **build/buy an asset or cancel a liability**? **Yes → capital. No → revenue.** Interest, defence and subsidies are the big non-plan revenue items.",
  cuet: "Pairs with receipts: revenue vs capital expenditure",
  tiles: [["Revenue Exp.","No asset created"],["Capital Exp.","Creates asset / reduces liability"],["Largest","Interest payments"],["Committed","Defence"]],
  learn: [
    {i:"🧾",h:"Revenue expenditure",p:"Spending for purposes **other than creating physical or financial assets** — salaries, pensions, interest payments, subsidies, grants."},
    {i:"🏗️",h:"Capital expenditure",p:"Creates assets or reduces liabilities — land, buildings, machinery, investment in shares, **loans given** to states/PSUs."},
    {i:"🧱",h:"Non-plan revenue expenditure",p:"**Interest payments** (largest), **defence services** (committed — little scope for reduction), **subsidies** (explicit welfare instrument on food, fertilisers, exports, interest on loans)."}
  ],
  cmp: {a:"Revenue expenditure", b:"Capital expenditure", rows:[["Effect on assets","No asset created","Creates assets / reduces liabilities"],["Examples","Salaries, pensions, interest, subsidies, grants","Land, buildings, machinery, shares, loans to states/PSUs"],["Sub-types","Plan / non-plan","Plan / non-plan"]]},
  sort: {title:"Revenue or capital expenditure?", cats:["Revenue expenditure","Capital expenditure"], items:[["Salaries paid to government employees",0,"Running cost."],["Construction of a new government hospital",1,"Physical asset."],["Interest paid on past borrowings",0,"No asset created."],["A loan given by the Centre to a state",1,"Financial asset."],["Subsidies",0,"Revenue."]]},
  try: {title:"Try this first", q:"Government pays interest on old loans and builds a hospital. Same kind of expenditure?", steps:["Interest: no asset → **revenue expenditure**.","Hospital: new physical asset → **capital expenditure**."], a:"No."},
  defs: [["Revenue expenditure","Spending that creates no asset."],["Capital expenditure","Spending that creates an asset or reduces a liability."],["Committed expenditure","Expenditure with little scope for reduction (e.g. defence)."]],
  tf: [["Loans given by the Centre to states are capital expenditure.",true,"Create a financial asset."],["Subsidies are capital expenditure.",false,"Revenue."],["Interest payments are the largest item of non-plan revenue expenditure.",true,"NCERT."]],
  cloze: ["Biggest non-plan revenue items: [[interest payments]], [[defence]], [[subsidies]]."],
  mn: "**Build/buy an asset or cancel a liability? Yes → capital. No → revenue.**",
  traps: ["Giving a loan is capital expenditure; *repaying* a loan reduces a liability (also capital).","Grants are revenue expenditure."]
},

"deficit-measures": {
  hook: "**Revenue deficit = RE − RR. Fiscal deficit = Total Exp − (RR + non-debt capital receipts). Primary deficit = FD − interest.** Fiscal deficit = total borrowing requirement.",
  cuet: "The single most-tested numerical in the chapter",
  tiles: [["RD","RE − RR"],["FD","TE − (RR + non-debt CR)"],["PD","FD − interest"],["FD","= total borrowing"]],
  learn: [
    {i:"⚖️",h:"Types of budget",l:["**Balanced**: expenditure = revenue","**Surplus**: tax collection > required expenditure","**Deficit**: expenditure > revenue — the most common"]},
    {i:"📉",h:"Revenue deficit",p:"RE − RR. Means the government is **dissaving** — borrowing to fund its own consumption, not only investment."},
    {i:"🏦",h:"Fiscal deficit",p:"Total borrowing requirement from all sources. Also = Revenue deficit + Capital expenditure − Non-debt capital receipts."},
    {i:"✂️",h:"Primary deficit",p:"Fiscal deficit − **interest payments** — separates current imbalance from the burden of past borrowing."}
  ],
  formula: [{title:"The three deficits", eq:"Revenue deficit = RE − RR     Fiscal deficit = TE − (RR + Non-debt CR)     Primary deficit = FD − Interest"}],
  calcs: [{title:"Deficit calculator", hint:"Defaults: the NCERT-style numerical (₹ crore).", inputs:[{k:"rr",label:"Revenue receipts",min:0,max:2000,step:50,val:800},{k:"re",label:"Revenue expenditure",min:0,max:2000,step:50,val:950},{k:"ce",label:"Capital expenditure",min:0,max:1000,step:50,val:300},{k:"ndc",label:"Non-debt capital receipts",min:0,max:500,step:50,val:100},{k:"int",label:"Interest payments",min:0,max:500,step:10,val:120}], outs:[{label:"Revenue deficit", f:function(P){ return P.re-P.rr; }},{label:"Fiscal deficit", f:function(P){ return P.re+P.ce-(P.rr+P.ndc); }},{label:"Primary deficit", f:function(P){ return P.re+P.ce-(P.rr+P.ndc)-P.int; }}]}],
  charts: [{type:"bar", title:"NCERT Table 5.1 — % of GDP", unit:" %", max:14, d:[["Total expenditure",13.5],["Revenue expenditure",11.7],["Non-debt receipts",10.0],["Revenue receipts",9.0],["Fiscal deficit",3.5,"13.5 − 10.0"],["Interest payments",3.1],["Revenue deficit",2.7,"11.7 − 9.0"],["Primary deficit",0.4,"3.5 − 3.1"]], cc:["var(--coral)","var(--coral)","var(--teal)","var(--teal)","var(--error)","var(--warning)","var(--error)","var(--error)"]}],
  try: {title:"Try this first", q:"RR = ₹800 cr, RE = ₹950 cr. Revenue deficit — and what does it say?", steps:["RD = 950 − 800 = **₹150 cr**.","The government is dissaving — borrowing to fund consumption.","FD adds capital spending; PD strips out interest."], a:"₹150 crore."},
  sort: {title:"Which deficit?", cats:["Revenue deficit","Fiscal deficit","Primary deficit"], items:[["Revenue expenditure − revenue receipts",0,"RD."],["Total borrowing requirement",1,"FD."],["Fiscal deficit minus interest payments",2,"PD."],["Total expenditure − (revenue receipts + non-debt capital receipts)",1,"FD."]]},
  defs: [["Revenue deficit","Revenue expenditure − revenue receipts."],["Fiscal deficit","Total expenditure − (revenue receipts + non-debt capital receipts)."],["Primary deficit","Fiscal deficit − net interest liabilities."]],
  tf: [["Fiscal deficit equals total borrowing requirement.",true,"From all sources."],["Primary deficit = fiscal deficit + interest.",false,"Fiscal deficit **minus** interest."],["A revenue deficit means the government is dissaving.",true,"Borrowing for consumption."]],
  cloze: ["PD = [[FD]] − [[interest payments]].","Fiscal deficit = RD + [[capital expenditure]] − non-debt capital receipts."],
  mn: "**Each deficit strips one more layer: RD → FD → PD.**",
  traps: ["Total expenditure = revenue + capital expenditure.","Primary deficit removes interest — not principal."]
},

"fiscal-policy-ad": {
  hook: "Government joins the AD model. **ΔG multiplier = 1 ÷ (1 − c). Tax multiplier = −c ÷ (1 − c).** Balanced-budget multiplier = **1**.",
  cuet: "Find both multipliers; show balanced-budget multiplier = 1",
  tiles: [["Gov spending","1 ÷ (1 − c)"],["Tax","−c ÷ (1 − c)"],["Transfers","c ÷ (1 − c)"],["Balanced budget","= 1"]],
  learn: [
    {i:"🧾",h:"Two channels",p:"**G** directly adds to AD. **T and TR** act through **disposable income** Y_D = Y − T + TR, then reach consumption via c."},
    {i:"🧮",h:"Equilibrium",p:"AD = C̄ + c(Y − T + TR̄) + I + G → Y* = [1 ÷ (1 − c)] × (C̄ − cT + cTR̄ + I + G)."},
    {i:"⚖️",h:"Balanced budget multiplier",p:"G and T both up by 100: income rises by exactly **100** — G's direct effect outweighs T's indirect one: 1/(1−c) − c/(1−c) = 1."}
  ],
  formula: [{title:"Multipliers", eq:"G multiplier = 1 ÷ (1 − c)     Tax multiplier = −c ÷ (1 − c)     Transfer multiplier = c ÷ (1 − c)     BBM = 1"}],
  calcs: [{title:"Fiscal multipliers", hint:"Defaults: NCERT Example 5.1 (c = 0.8, ΔG = 100).", inputs:[{k:"c",label:"MPC (c)",min:0.5,max:0.95,step:0.05,val:0.8},{k:"dG",label:"ΔG (₹ cr)",min:-200,max:300,step:20,val:100},{k:"dT",label:"ΔT (₹ cr; negative = tax cut)",min:-200,max:200,step:20,val:-100}], outs:[{label:"G multiplier", f:function(P){ return 1/(1-P.c); }},{label:"Tax multiplier", f:function(P){ return -P.c/(1-P.c); }},{label:"ΔY from ΔG", f:function(P){ return P.dG/(1-P.c); }},{label:"ΔY from ΔT", f:function(P){ return -P.c*P.dT/(1-P.c); }}]}],
  graphs: [mk({
    title:"Fiscal policy shifts AD in parallel", hint:"Raise G (or cut T): AD shifts up and Y* rises. *Illustration:* C̄ + I = 50, c = 0.8, T = 0.",
    params:[{k:"G",label:"Government spending G",min:0,max:60,step:10,val:0},{k:"T",label:"Lump-sum tax T",min:0,max:60,step:10,val:0}],
    curves:[line45,{n:"AD₀", f:function(x){ return 50+0.8*x; }, dom:function(){ return [0,480]; }, c:7},{n:"AD", f:function(x,P){ return 50+0.8*(x-P.T)+P.G; }, dom:function(){ return [0,480]; }, c:0, w:3.5}],
    pts:[{n:"E", at:function(P){ var y=(50-0.8*P.T+P.G)/0.2; return [y,y]; }, c:1}],
    reads:[function(P){ var y=(50-0.8*P.T+P.G)/0.2; return "Y* = "+inxNum(y)+"  (Y*₀ = 250)"; }]
  })],
  try: {title:"Try this first", q:"MPC = 0.8; government raises G by ₹100 cr. By how much does Y rise?", steps:["G multiplier = 1 ÷ 0.2 = 5.","ΔY = 100 × 5 = **₹500 cr**.","A tax cut of 100 gives only 4 × 100 = 400."], a:"₹500 crore."},
  sort: {title:"Which multiplier (c = 0.75)?", cats:["4","−3","3","1"], items:[["Government spending multiplier",0,"1 ÷ 0.25."],["Tax multiplier",1,"−0.75 ÷ 0.25."],["Transfer multiplier",2,"0.75 ÷ 0.25."],["Balanced-budget multiplier",3,"Always 1."]]},
  defs: [["Disposable income","Y_D = Y − T + TR."],["Tax multiplier","−c ÷ (1 − c): negative."],["Balanced budget multiplier","ΔG = ΔT → ΔY = ΔG (multiplier 1)."]],
  tf: [["The tax multiplier is smaller in absolute size than the spending multiplier.",true,"By exactly 1."],["A tax cut raises income by more than an equal rise in G.",false,"By less."],["The balanced budget multiplier is zero.",false,"It is **1**."]],
  cloze: ["Tax multiplier = [[−c]] ÷ (1 − c); balanced budget multiplier = [[1]]."],
  mn: "**The tax multiplier is 1 less (in size) than the spending multiplier — hence BBM = 1.**",
  traps: ["Tax cut = ΔT negative → ΔY positive.","Transfers have a smaller multiplier than G — part of the transfer is saved."]
},

"proportional-tax-stabilisers": {
  hook: "A **proportional tax T = tY** lowers the **effective MPC to c(1 − t)** and **flattens AD**. Multiplier **1 ÷ [1 − c(1 − t)]**. Built-in **automatic stabiliser**.",
  cuet: "Multiplier with proportional tax; automatic vs discretionary",
  tiles: [["c(1 − t)","Effective MPC"],["2.5","Multiplier at c 0.8, t 0.25"],["Automatic","Built-in stabiliser"],["Discretionary","Deliberate policy"]],
  learn: [
    {i:"📉",h:"Flatter AD",p:"With T = tY, AD = Ā + c(1 − t)Y: part of each extra rupee is taxed away before being spent."},
    {i:"🛡️",h:"Automatic stabiliser",p:"In a boom more income is siphoned off automatically; in a slump less is — **dampening swings without anyone deciding anything**. It doesn't eliminate fluctuations — the rest needs deliberate policy."},
    {i:"🎯",h:"Discretionary policy",p:"A **deliberate** decision such as raising G to offset a fall in investment."},
    {i:"💸",h:"Transfers",p:"Transfer-payments multiplier = c ÷ (1 − c) — smaller than the G multiplier, since part is saved."}
  ],
  formula: [{title:"With a proportional tax", eq:"Y* = Ā ÷ [1 − c(1 − t)]     multiplier = 1 ÷ [1 − c(1 − t)]"}],
  calcs: [{title:"Multiplier with proportional tax", hint:"Defaults: NCERT Example 5.2 (c = 0.8, t = 0.25, ΔG = 100).", inputs:[{k:"c",label:"MPC (c)",min:0.5,max:0.95,step:0.05,val:0.8},{k:"t",label:"Tax rate t",min:0,max:0.5,step:0.05,val:0.25},{k:"dG",label:"ΔG (₹ cr)",min:0,max:300,step:20,val:100}], outs:[{label:"Effective MPC c(1−t)", f:function(P){ return P.c*(1-P.t); }},{label:"Multiplier", f:function(P){ return 1/(1-P.c*(1-P.t)); }},{label:"ΔY", f:function(P){ return P.dG/(1-P.c*(1-P.t)); }}]}],
  graphs: [mk({
    title:"A proportional tax flattens the AD line", hint:"Raise the tax rate t: AD gets flatter, so equilibrium income and the multiplier shrink. (Ā = 50, c = 0.8)",
    params:[{k:"t",label:"Tax rate t",min:0,max:0.5,step:0.05,val:0.25}],
    curves:[line45,{n:"AD (t = 0)", f:function(x){ return 50+0.8*x; }, dom:function(){ return [0,480]; }, c:7, dash:true},{n:"AD with tax", f:function(x,P){ return 50+0.8*(1-P.t)*x; }, dom:function(){ return [0,480]; }, c:0, w:3.5}],
    pts:[{n:"E", at:function(P){ var y=50/(1-0.8*(1-P.t)); return [y,y]; }, c:1}],
    reads:[function(P){ return "Y* = "+inxNum(50/(1-0.8*(1-P.t)))+" · multiplier = "+inxNum(1/(1-0.8*(1-P.t))); }]
  })],
  cmp: {a:"Automatic stabiliser", b:"Discretionary fiscal policy", rows:[["Who acts","Nobody — built into the tax structure","The government, deliberately"],["Example","Proportional taxes; welfare transfers","Raising G to offset a fall in investment"],["Effect","Dampens swings automatically","Targeted offset of a shock"]]},
  try: {title:"Try this first", q:"c = 0.8, t = 0.25. Effective MPC and multiplier?", steps:["c(1 − t) = 0.8 × 0.75 = **0.6**.","Multiplier = 1 ÷ (1 − 0.6) = **2.5**.","Smaller than the lump-sum-tax multiplier of 5."], a:"0.6 and 2.5."},
  tf: [["A proportional tax lowers the multiplier.",true,"Effective MPC falls."],["Automatic stabilisers eliminate fluctuations completely.",false,"They only dampen them."],["Raising G to offset an investment fall is an automatic stabiliser.",false,"It's **discretionary**."]],
  cloze: ["Effective MPC = [[c(1 − t)]]; multiplier = 1 ÷ [[1 − c(1 − t)]]."],
  mn: "**Proportional tax = automatic shock absorber.**",
  traps: ["Don't use 1 ÷ (1 − c) when a proportional tax exists.","Transfer multiplier c ÷ (1 − c) = 3 vs G multiplier 4 at c = 0.75."]
},

"debt-deficit-debate": {
  hook: "Deficits are a **flow**; debt is the **stock**. **Ricardian equivalence**: forward-looking households save the tax cut, so borrowing ≡ taxing. Debt to **foreigners** is a real burden.",
  cuet: "'Explain why': Ricardian equivalence, crowding out",
  tiles: [["Flow vs stock","Deficit adds to debt"],["Ricardian","Taxes ≡ borrowing"],["Domestic debt","A transfer, not a loss"],["Foreign debt","A real burden"]],
  learn: [
    {i:"💧",h:"Deficit vs debt",p:"Every year's deficit adds to the **stock of debt**; bigger debt → bigger interest payments → bigger future deficits."},
    {i:"👀",h:"Two views",p:"**Traditional**: short-sighted households spend a tax cut → national savings fall. **Ricardian equivalence** (David Ricardo): forward-looking households save the tax cut to pay future taxes → national savings unchanged."},
    {i:"🌍",h:"'We owe it to ourselves'",p:"Debt owed to fellow citizens is an internal transfer; debt owed to **foreigners** needs real goods to flow abroad."},
    {i:"❓",h:"Other issues",l:["Deficits aren't always inflationary — with unemployed resources they raise output","'Crowding out' — government borrowing competes with private borrowers; but if the deficit raises income, savings rise too","Reducing deficits: raise taxes / cut expenditure (efficiency, disinvestment, targeted cash transfers)"]}
  ],
  cmp: {a:"Traditional view", b:"Ricardian equivalence", rows:[["Households","Short-sighted — spend a tax cut","Forward-looking — anticipate future taxes, save"],["National saving","Falls","Unchanged"],["Named after","—","David Ricardo"]]},
  try: {title:"Try this first", q:"The government cuts taxes today and borrows to cover the gap. Will households necessarily spend the extra take-home income?", steps:["Traditional view: yes, they spend it.","Ricardian equivalence: they anticipate future taxes and **save** it.","So borrowing and taxing are equivalent."], a:"Not necessarily — Ricardian equivalence says they save."},
  sort: {title:"Which view?", cats:["Traditional","Ricardian equivalence"], items:[["Households ignore future taxes and spend the windfall",0,"Short-sighted."],["Private saving rises to exactly offset government dissaving",1,"Forward-looking."],["National saving falls; future generations bear a burden",0,"Traditional."],["Taxation and borrowing are equivalent",1,"The 'equivalence'."]]},
  tf: [["Debt owed to foreigners is a genuine burden.",true,"Real goods must flow abroad."],["Fiscal deficits are always inflationary.",false,"Not with unemployed resources."],["A larger deficit always means more expansionary policy.",false,"In a recession tax revenue falls, inflating the deficit."]],
  cloze: ["Debt owed to [[fellow citizens]] is a transfer; debt owed to [[foreigners]] is a real burden."],
  mn: "**Debt to ourselves = transfer. Debt to foreigners = burden.** Deficits can rise purely from a recession.",
  traps: ["Ricardian = saving rises, so national saving doesn't fall.","A deficit change isn't always a policy choice."]
},

"frbma": {
  hook: "**FRBMA, August 2003**: keep fiscal deficit at **≤ 3% of GDP**, **eliminate the revenue deficit**, and bar the Centre from borrowing **directly from the RBI**.",
  cuet: "Year, 3% target, RBI restriction",
  tiles: [["Aug 2003","Enactment"],["3% of GDP","Fiscal-deficit ceiling"],["0","Revenue deficit target"],["RBI","Barred from direct financing"]],
  learn: [
    {i:"⚖️",h:"Why a law?",p:"Left to political discretion, deficits can spiral. FRBMA **binds the government through an institutional framework** to prudent fiscal policy; rules took effect from **July 2004**."},
    {i:"🎯",h:"Targets",l:["Fiscal deficit ≤ **3% of GDP**; eliminate revenue deficit, then build a surplus","Annual reductions: fiscal deficit by 0.3% of GDP, revenue deficit by 0.5%","Deviation only for national security, natural calamity or other exceptional grounds"]},
    {i:"🔒",h:"RBI restriction",p:"Centre cannot borrow from the RBI (except temporary cash advances); from 2006-07 the RBI mustn't subscribe to primary issues of central government securities."}
  ],
  table: {title:"Main features of FRBMA", head:["#","Feature"], rows:[["1","Fiscal deficit ≤ 3% of GDP; eliminate revenue deficit, then revenue surplus"],["2","Annual cuts: FD by 0.3%, RD by 0.5% of GDP"],["3","Deviation only for national security / natural calamity / exceptional reasons"],["4","No Centre borrowing from RBI (except temporary advances)"],["5","RBI not to subscribe to primary issues from 2006-07"],["6","Greater transparency in fiscal operations"],["7","Three statements to Parliament: Medium-term Fiscal Policy, Fiscal Policy Strategy, Macroeconomic Framework"],["8","Quarterly review of receipts/expenditure"]]},
  try: {title:"Try this first", q:"Why would a government pass a law restricting its own deficits?", steps:["Left to discretion, deficits can spiral.","FRBMA (Aug 2003) sets 3% FD target, zero RD target.","It locks the Centre out of RBI borrowing."], a:"To bind itself to prudent fiscal policy."},
  tf: [["FRBMA was enacted in August 2003.",true,"Rules from July 2004."],["Under FRBMA the fiscal-deficit target is 5% of GDP.",false,"**3%**."],["The Centre can freely borrow from the RBI under FRBMA.",false,"Only temporary advances."]],
  cloze: ["FRBMA: fiscal deficit ≤ [[3%]] of GDP; revenue deficit to be [[eliminated]]; no direct borrowing from the [[RBI]]."],
  mn: "**FRBMA = a legal leash on the deficit: 3% FD ceiling, zero RD, RBI locked out.**",
  traps: ["Annual cuts: FD 0.3%, RD 0.5% — don't swap.","Exceptions exist for national security or calamity."]
},

"gst": {
  hook: "**GST — One Nation, One Tax, One Market.** Destination-based, value-added taxation with **Input Tax Credit** that removes the **cascading ('tax on tax')** effect. Rolled out **1 July 2017**.",
  cuet: "Rollout date, 101st Amendment, why cascading ends",
  tiles: [["1 Jul 2017","Rollout"],["101st","Constitution Amendment (Art. 246A)"],["0·3·5·12·18·28%","Standard rates"],["ITC","Input Tax Credit"]],
  learn: [
    {i:"🔁",h:"The problem",p:"Pre-GST, tax was charged on the **full value** at each stage including tax already paid — a **cascading effect**."},
    {i:"✅",h:"GST's fix",p:"Tax only the **value added** at each stage, with **credit for tax already paid** (Input Tax Credit)."},
    {i:"📍",h:"Destination-based",p:"Collected where a good is **consumed**, not where it is produced."},
    {i:"🧾",h:"Facts",l:["Replaced Excise, Service Tax, VAT, Entry Tax, Octroi…","Single common online portal","Outside GST for now: five petroleum products and alcohol (state VAT)","Tobacco: GST **and** Central Excise Duty"]}
  ],
  calcs: [{title:"Cascading tax vs GST (illustrative)", hint:"A good sold at three stages: ₹100 → ₹150 → ₹200 at a 10% rate. Old-style: tax on each full sale value. GST: tax only on value added (with credit).", inputs:[{k:"a",label:"Stage 1 sale value (₹)",min:50,max:300,step:10,val:100},{k:"b",label:"Stage 2 sale value (₹)",min:50,max:400,step:10,val:150},{k:"c",label:"Stage 3 (final) sale value (₹)",min:50,max:600,step:10,val:200},{k:"r",label:"Tax rate (%)",min:5,max:28,step:1,val:10}], outs:[{label:"Cascading: total tax on every sale", f:function(P){ return (P.a+P.b+P.c)*P.r/100; }},{label:"GST: tax on value added (= tax on final value)", f:function(P){ return P.c*P.r/100; }},{label:"Cascading over-charge", f:function(P){ return (P.a+P.b)*P.r/100; }}], note:"Illustration of the idea; real rates and slabs follow NCERT's list."}],
  cmp: {a:"Pre-GST", b:"GST", rows:[["Structure","Multiple central & state taxes (Excise, Service Tax, VAT, Octroi…)","One comprehensive tax, one rate per good/service nationwide"],["Intermediate goods","Cascading — tax on tax","Input Tax Credit removes cascading"],["Compliance","Fragmented across states","Single common online portal"]]},
  try: {title:"Try this first", q:"Pre-GST, tax was charged on the full value at each stage. What was the problem?", steps:["Tax charged partly on tax already paid → 'tax on tax'.","This is the **cascading effect**.","GST taxes only value added, with Input Tax Credit."], a:"Cascading effect."},
  tf: [["GST was rolled out on 1 July 2017.",true,"Midnight session of Parliament."],["GST is an origin-based tax.",false,"It is **destination-based**."],["Input Tax Credit removes the cascading effect.",true,"Credit for tax already paid."]],
  cloze: ["GST: [[One Nation, One Tax, One Market]]; introduced via the [[101st]] Amendment."],
  mn: "**GST = destination-based, value-added at every stage, ITC kills cascading.**",
  traps: ["Five petroleum products and alcohol remain outside GST.","Tobacco attracts GST *and* Central Excise Duty."]
}
});
})();

(function(){
  var FX = {x:"Quantity of foreign exchange ($)", y:"Exchange rate (₹ per $)", xmax:105, ymax:100, gridx:[0,20,40,60,80,100], gridy:[0,20,40,60,80]};
  function mk(b, o){ var g = {}; for(var k in b) g[k] = b[k]; for(var k2 in o) g[k2] = o[k2]; return g; }
  /* illustrative forex market:  D: e = 80 − 0.6 q  ,  S: e = 20 + 0.6 q  → e* = 50, q* = 50 */
  var Dfx = function(x,P){ return 80-0.6*(x-(P&&P.d||0)); }, Sfx = function(x,P){ return 20+0.6*(x-(P&&P.s||0)); };
  var eq = function(P){ var d=(P&&P.d)||0, s=(P&&P.s)||0; var q=(60+0.6*d+0.6*s)/1.2; return [q, 80-0.6*(q-d)]; };
  var X = {x:"Income / Output (Y)", y:"Aggregate demand (AD)", xmax:480, ymax:480, gridx:[0,100,200,300,400], gridy:[0,100,200,300,400]};

Object.assign(INX_DATA, {
"bop-current-account": {
  hook: "**BoP** records a country's transactions with the rest of the world in a year. **Current account = BOT (goods) + net invisibles (services, income, transfers).** Trade deficit ≠ current account deficit.",
  cuet: "BOT vs current account: classic mix-up",
  tiles: [["BOT","Exports − imports of GOODS"],["Net invisibles","Services + income + transfers"],["CAB","BOT + net invisibles"],["Surplus","Nation is a lender"]],
  learn: [
    {i:"📒",h:"Balance of payments",p:"A record of transactions in **goods, services and assets** between residents and the rest of the world over a period (typically a year)."},
    {i:"🛒",h:"Current account",p:"Trade in **goods and services** and **transfer payments** (gifts, remittances, grants received for nothing in return)."},
    {i:"⚖️",h:"Status",p:"Receipts > payments → **surplus** (net lender). Receipts < payments → **deficit** (net borrower)."}
  ],
  formula: [{title:"Current account", eq:"BOT = Exports − Imports (goods)     CAB = BOT + Net invisibles"}],
  calcs: [{title:"BOT and current-account balance", hint:"Defaults: exports ₹150 cr, imports ₹240 cr (NCERT-style).", inputs:[{k:"x",label:"Exports of goods (₹ cr)",min:0,max:500,step:10,val:150},{k:"m",label:"Imports of goods (₹ cr)",min:0,max:500,step:10,val:240},{k:"ni",label:"Net invisibles (₹ cr)",min:-200,max:300,step:10,val:50}], outs:[{label:"Balance of Trade", f:function(P){ return P.x-P.m; }},{label:"Current account balance", f:function(P){ return P.x-P.m+P.ni; }},{label:"Status", f:function(P){ var c=P.x-P.m+P.ni; return c>0?"Surplus":c<0?"Deficit":"Balanced"; }}], note:"A trade deficit can be partly (or fully) offset by positive net invisibles."}],
  cmp: {a:"Balance of Trade", b:"Current Account", rows:[["Covers","Goods only","Goods + services + transfers"],["Formula","X − M (goods)","BOT + net invisibles"],["Relation","One ingredient of the CA","The complete account"]]},
  try: {title:"Try this first", q:"India exports ₹150 cr and imports ₹240 cr of goods. BOT?", steps:["BOT = 150 − 240 = **−₹90 cr**.","Imports > exports → trade deficit.","But CA also includes net invisibles."], a:"Trade deficit of ₹90 crore."},
  sort: {title:"BOT or net invisibles?", cats:["Balance of trade (goods)","Net invisibles"], items:[["Exports of software services",1,"Services."],["Export of cars",0,"Goods."],["Remittances received as gifts",1,"Transfers."],["Import of crude oil",0,"Goods."],["Tourism receipts",1,"Services."]]},
  defs: [["Balance of Payments","Record of a country's transactions with the rest of the world."],["Current account","Trade in goods and services plus transfer payments."],["Net invisibles","Net exports of services, transfers and income flows."]],
  tf: [["Balance of Trade includes services.",false,"Goods only."],["Current account balance = BOT + net invisibles.",true,"Formula."],["A current account surplus makes the nation a borrower.",false,"A **lender**."]],
  cloze: ["CAB = [[BOT]] + [[net invisibles]]."],
  mn: "**BOT = goods only. Current account = goods + services + transfers.**",
  traps: ["'Trade deficit' ≠ 'current account deficit'.","Transfers are payments received for nothing in return."]
},

"bop-capital-equilibrium": {
  hook: "**Current account + Capital account ≡ 0.** A current-account deficit needs a capital-account surplus (borrowing or asset sales). **Autonomous** (above the line) vs **accommodating** (below the line / reserves).",
  cuet: "Autonomous vs accommodating; CAD implies capital inflow",
  tiles: [["CA + KA ≡ 0","BoP identity"],["FDI · FII","Capital inflow items"],["Autonomous","Above the line — for profit"],["Accommodating","Below the line — bridges the gap"]],
  learn: [
    {i:"🏦",h:"Capital account",p:"Records international transactions in **assets**. Purchase of assets = debit; sale of assets = credit. Includes **FDI, FII, external borrowings and assistance**."},
    {i:"➕",h:"The identity",p:"If a current account deficit is financed entirely by international lending, **CA + KA ≡ 0**. Like a person spending more than income: borrow or sell assets."},
    {i:"🧊",h:"Autonomous vs accommodating",p:"**Autonomous** ('above the line') transactions occur for reasons unrelated to the BoP gap (e.g. profit). **Accommodating** ('below the line') exist to bridge the gap — **official reserve transactions** are the classic case."},
    {i:"❓",h:"Errors & omissions",p:"A third element, since recording every transaction accurately is difficult."}
  ],
  calcs: [{title:"Is the BoP in balance?", inputs:[{k:"ca",label:"Current account balance (₹ cr)",min:-300,max:300,step:10,val:-100},{k:"ka",label:"Capital account balance (₹ cr)",min:-300,max:300,step:10,val:100}], outs:[{label:"CA + KA", f:function(P){ return P.ca+P.ka; }},{label:"Reserve action needed", f:function(P){ var s=P.ca+P.ka; return s<0?"RBI sells forex (reserves ↓)":s>0?"RBI buys forex (reserves ↑)":"None — equilibrium"; }}]}],
  flow: {title:"Financing a current-account deficit", items:[["CA deficit","Spend abroad > earn abroad"],["Capital inflow","FDI, FII, external borrowing"],["CA + KA = 0","BoP in equilibrium"],["Else: reserves","Official reserve transaction bridges the gap"]]},
  sort: {title:"Autonomous or accommodating?", cats:["Autonomous (above the line)","Accommodating (below the line)"], items:[["FDI by a firm seeking profit",0,"Unrelated to the BoP gap."],["RBI sells forex reserves to fill a gap",1,"Official reserve transaction."],["A foreign investor buys Indian shares",0,"For profit."],["RBI buys dollars to absorb a surplus",1,"Accommodating."]]},
  try: {title:"Try this first", q:"India runs a current account deficit. What must hold for BoP equilibrium?", steps:["Like a person overspending, it must borrow or sell assets.","Capital account must show a **surplus (inflow)**.","CA + KA ≡ 0; else the central bank uses reserves."], a:"A capital-account surplus."},
  defs: [["FDI","Foreign Direct Investment — capital account item."],["FII","Foreign Institutional Investment."],["Autonomous transactions","Occur independently of the BoP position."],["Accommodating transactions","Official reserve transactions bridging the gap."]],
  tf: [["Purchase of assets abroad is a debit item on the capital account.",true,"Sale = credit."],["Accommodating transactions are undertaken for profit.",false,"They bridge the gap."],["A current account deficit requires a capital account surplus for equilibrium.",true,"CA + KA ≡ 0."]],
  cloze: ["CA + KA ≡ [[0]]; official reserve transactions are [[accommodating]] items."],
  mn: "**A deficit in one account needs a surplus in the other.** Reserves are the shock absorber.",
  traps: ["Errors and omissions exist because perfect recording is hard.","Reserve transactions are *below* the line."]
},

"forex-market": {
  hook: "**Buying from abroad = demand for forex. Selling abroad = supply of forex.** The exchange rate is the **price of one currency in terms of another** (e.g. ₹50 per $).",
  cuet: "Scenario: demand for or supply of foreign exchange?",
  tiles: [["Demand for $","Imports, gifts abroad, foreign assets"],["Supply of $","Exports, gifts received, foreign investment in India"],["Rate","₹ per $ — price of a dollar"],["Traders","Banks, brokers, dealers, monetary authority"]],
  learn: [
    {i:"💱",h:"Foreign exchange rate",p:"The **price of one currency in terms of another**; links currencies and lets us compare costs and prices across countries."},
    {i:"🧾",h:"Demand for forex",p:"To buy foreign goods/services, send gifts abroad, buy foreign financial assets. A **higher** rate makes imports costlier → demand for forex **falls**."},
    {i:"📥",h:"Supply of forex",p:"From exports, gifts received, foreign purchases of domestic assets. A higher rate makes domestic goods cheaper → exports rise → supply of forex **rises**."}
  ],
  graphs: [mk(FX, {
    title:"The forex market — demand, supply, equilibrium rate", hint:"*Illustration:* e* = ₹50/$. Slide the shifts: more demand for $ raises the rate.",
    params:[{k:"d",label:"Shift in demand for $ (travel abroad ↑ → right)",min:-20,max:20,step:10,val:0},{k:"s",label:"Shift in supply of $ (exports ↑ → right)",min:-20,max:20,step:10,val:0}],
    curves:[{n:"Demand for $", f:Dfx, dom:function(){ return [0,105]; }, c:3},{n:"Supply of $", f:Sfx, dom:function(){ return [0,105]; }, c:1}],
    pts:[{n:"E", at:function(P){ return eq(P); }, c:0}],
    reads:[function(P){ var e=eq(P); return "Equilibrium rate = ₹"+inxNum(e[1])+" per $, quantity = "+inxNum(e[0]); }]
  })],
  sort: {title:"Demand for or supply of foreign exchange?", cats:["Demand for forex","Supply of forex"], items:[["An Indian resident visits London",0,"Needs pounds."],["A foreign firm buys Indian software",1,"Brings in forex."],["India imports crude oil",0,"Pays in dollars."],["Foreigners buy Indian shares",1,"Foreign money flows in."],["An Indian sends a gift abroad",0,"Needs foreign currency."]]},
  try: {title:"Try this first", q:"An Indian resident visits London. Demand or supply of pounds?", steps:["She needs pounds to pay → she buys foreign currency.","Buying foreign currency = **demand** for forex.","Foreigners buying Indian exports = supply."], a:"Demand for pounds."},
  defs: [["Foreign exchange rate","Price of one currency in terms of another."],["Demand for forex","Arises from imports, gifts abroad and foreign assets."],["Supply of forex","Arises from exports, gifts received and foreign investment in India."]],
  tf: [["Tourists going abroad create demand for foreign exchange.",true,"They buy foreign currency."],["A higher exchange rate increases imports.",false,"Imports become costlier."],["Exports create supply of foreign exchange.",true,"Foreign buyers pay in forex."]],
  cloze: ["Buying from abroad = [[demand]] for forex; selling abroad = [[supply]] of forex."],
  mn: "**Whichever direction the payment flows, foreign exchange flows the opposite way.**",
  traps: ["Dollar price in rupees rising makes imports dearer, so demand for forex falls.","Banks, brokers and authorised dealers are the traders."]
},

"flexible-exchange-rate": {
  hook: "**Rate UP = currency DOWN (depreciation). Rate DOWN = currency UP (appreciation).** In a flexible (floating) system the market decides; the central bank doesn't intervene.",
  cuet: "Depreciation vs appreciation — #1 confusion pair",
  tiles: [["₹50 → ₹70/$","Rupee depreciates"],["₹ per $ ↓","Rupee appreciates"],["Floating","Set by demand & supply"],["Speculation · interest · income","Other drivers"]],
  learn: [
    {i:"📉",h:"Depreciation",p:"Exchange rate (₹ per $) **rises** → the rupee is worth **less** in dollar terms."},
    {i:"📈",h:"Appreciation",p:"Exchange rate **falls** → the rupee is worth **more**."},
    {i:"🧭",h:"Other forces",l:["**Speculation** — expecting appreciation can be self-fulfilling","**Interest-rate differentials** — higher home rates attract investors → appreciation","**Income** — higher domestic income raises import demand → depreciation"]}
  ],
  graphs: [mk(FX, {
    title:"More Indians travel abroad — what happens to the rupee?", hint:"Shift demand for dollars to the right: the rate rises from ₹50 → the rupee **depreciates**.",
    params:[{k:"d",label:"Demand for $ shifts right (+) / left (−)",min:-20,max:30,step:10,val:20},{k:"s",label:"Supply of $ shifts right (+) / left (−)",min:-20,max:20,step:10,val:0}],
    curves:[{n:"D₀", f:function(x){ return Dfx(x,{d:0,s:0}); }, dom:function(){ return [0,105]; }, c:7, dash:true},{n:"Demand", f:Dfx, dom:function(){ return [0,105]; }, c:3},{n:"Supply", f:Sfx, dom:function(){ return [0,105]; }, c:1}],
    pts:[{n:"New E", at:function(P){ return eq(P); }, c:0}],
    reads:[function(P){ var e=eq(P)[1]; return "Rate: ₹50 → ₹"+inxNum(e)+" per $"; },function(P){ var e=eq(P)[1]; return e>50.01?"!Exchange rate ↑ → rupee DEPRECIATES":e<49.99?"Exchange rate ↓ → rupee APPRECIATES":"No change"; }]
  })],
  cmp: {a:"Depreciation", b:"Appreciation", rows:[["Exchange rate (₹/$)","Rises","Falls"],["Rupee's value","Falls","Rises"],["Example","₹50 → ₹70 per $","₹70 → ₹50 per $"]]},
  sort: {title:"Depreciation or appreciation of the rupee?", cats:["Depreciation","Appreciation"], items:[["₹50/$ → ₹70/$",0,"Rate rose."],["₹70/$ → ₹60/$",1,"Rate fell."],["Higher domestic income raises imports",0,"Demand for forex ↑ → rate ↑."],["Higher home interest rates attract foreign investors",1,"Supply of forex ↑ → rate ↓."]]},
  try: {title:"Try this first", q:"Rate rises from ₹50/$ to ₹70/$. Rupee appreciated or depreciated?", steps:["You now need more rupees per dollar.","The rupee's value in dollars has fallen.","That is **depreciation**."], a:"Depreciated."},
  tf: [["A rise in the ₹/$ rate is a depreciation of the rupee.",true,"Rate up = currency down."],["In a pure flexible system the central bank sets the rate.",false,"Market forces do."],["Higher domestic interest rates tend to appreciate the currency.",true,"Attract foreign investors."]],
  cloze: ["Exchange rate rises ⇒ domestic currency [[depreciates]]; falls ⇒ [[appreciates]]."],
  mn: "**Rate UP = currency DOWN. Rate DOWN = currency UP.**",
  traps: ["The exchange rate and the currency's value move in opposite directions.","'Depreciation' is a market outcome; devaluation is a government decision."]
},

"fixed-exchange-managed-floating": {
  hook: "**Depreciation/appreciation = the market did it. Devaluation/revaluation = the government did it.** Fixed rate → central bank must defend it. **Managed floating** (dirty floating) = mostly market, with occasional intervention.",
  cuet: "Match terms to the system",
  tiles: [["Devaluation","Govt raises the fixed rate (cheaper ₹)"],["Revaluation","Govt lowers the fixed rate"],["Managed floating","Also 'dirty floating'"],["Reserves","Needed to defend a fixed rate"]],
  learn: [
    {i:"📌",h:"Fixed exchange rate",p:"Government fixes the rate. A rise in the fixed rate (cheaper domestic currency) = **devaluation**; a fall = **revaluation**."},
    {i:"🛡️",h:"Defending a rate",p:"Fix the rupee at ₹70/$ when the market wants ₹50: supply of dollars exceeds demand → the RBI must **buy the excess dollars** with rupees, accumulating reserves."},
    {i:"⚖️",h:"Merits & demerits",l:["Fixed: needs credibility; inadequate reserves can trigger a **speculative attack** and forced devaluation","Flexible: more freedom, no need for large reserves, automatically absorbs BoP surplus/deficit, allows independent monetary policy"]},
    {i:"🌫️",h:"Managed floating",p:"A mix: mostly floats, but the central bank **intervenes at times**; official reserve transactions are **not zero**."}
  ],
  graphs: [mk(FX, {
    title:"Fix the rate above the market rate — what must the RBI do?", hint:"Market rate = ₹50/$. Set a fixed rate and see the gap between demand and supply of dollars.",
    params:[{k:"f",label:"Fixed exchange rate (₹ per $)",min:30,max:70,step:5,val:70}],
    curves:[{n:"Demand for $", f:function(x){ return Dfx(x,{d:0,s:0}); }, dom:function(){ return [0,105]; }, c:3},{n:"Supply of $", f:function(x){ return Sfx(x,{d:0,s:0}); }, dom:function(){ return [0,105]; }, c:1},{n:"gap", pts:function(P){ var qd=(80-P.f)/0.6, qs=(P.f-20)/0.6; return [[qd,P.f],[qs,P.f]]; }, c:2, w:7}],
    lines:[{h:function(P){ return P.f; }, n:"fixed rate", c:0}],
    reads:[function(P){ var qd=(80-P.f)/0.6, qs=(P.f-20)/0.6; return "Demand for $ = "+inxNum(qd)+" · supply of $ = "+inxNum(qs); },function(P){ return P.f>50?"!Excess SUPPLY of $ → RBI BUYS dollars (reserves ↑) — a DEVALUATION":P.f<50?"!Excess DEMAND for $ → RBI SELLS dollars (reserves ↓) — a REVALUATION":"At the market rate — no intervention"; }]
  })],
  cmp: {a:"Depreciation / appreciation", b:"Devaluation / revaluation", rows:[["System","Flexible exchange rate","Fixed exchange rate"],["Who changes it","Market forces","Government's deliberate action"],["Direction","Rate up = depreciation; down = appreciation","Rate raised = devaluation; lowered = revaluation"]]},
  sort: {title:"Which term?", cats:["Depreciation","Appreciation","Devaluation","Revaluation"], items:[["Market pushes ₹/$ from 50 to 70",0,"Floating — market-driven."],["Market pushes ₹/$ from 70 to 50",1,"Market-driven."],["Government raises the fixed rate from 50 to 70",2,"Deliberate, fixed system."],["Government lowers the fixed rate from 70 to 50",3,"Deliberate, fixed system."]]},
  try: {title:"Try this first", q:"Govt fixes ₹70/$ vs market ₹50/$. What must the RBI do?", steps:["At ₹70/$ supply of dollars > demand.","RBI buys the excess dollars with rupees.","Deliberate raising of the fixed rate = devaluation."], a:"Buy dollars (reserves rise)."},
  defs: [["Devaluation","Government raises the fixed rate — domestic currency cheaper."],["Revaluation","Government lowers the fixed rate."],["Managed floating","Float with occasional central-bank intervention (dirty floating)."]],
  tf: [["Devaluation is a market-driven change.",false,"It is a **government** decision."],["Under managed floating, official reserve transactions are zero.",false,"Not zero."],["Defending a fixed rate requires adequate reserves.",true,"Else speculative attack."]],
  cloze: ["Flexible → [[depreciation]]/appreciation; fixed → [[devaluation]]/revaluation."],
  mn: "**Same direction of change, different system, different word.**",
  traps: ["Don't call a government action 'depreciation'.","A fixed rate needs reserves; a flexible rate doesn't."]
},

"nominal-real-exchange-ppp": {
  hook: "**Real exchange rate R = e × (P_foreign ÷ P_domestic).** **PPP**: in the long run the same good costs the same in any currency — so $8 shirt = ₹400 ⇒ rate ₹50/$.",
  cuet: "NCERT's yen/rupee numerical",
  tiles: [["R = e·P*/P","Real exchange rate"],["PPP","Same goods, same price"],["₹400 ÷ $8","= ₹50 per $"],["R ↑","Imports tend to fall"]],
  learn: [
    {i:"🔢",h:"Nominal exchange rate",p:"Units of domestic currency needed to buy one unit of foreign currency — the quoted rate."},
    {i:"🏷️",h:"Real exchange rate",p:"The **relative price of foreign goods in terms of domestic goods** — what matters for choosing domestic vs imported goods. R = e × (P_f ÷ P_d)."},
    {i:"🔁",h:"PPP",p:"With no trade barriers, exchange rates adjust so identical goods cost the same in any currency. If domestic prices rise faster than foreign prices, the domestic currency must **depreciate**."}
  ],
  formula: [{title:"Real exchange rate", eq:"R = e × (P_foreign ÷ P_domestic)"},{title:"PPP rate", eq:"e = Domestic price of a good ÷ Foreign price of the same good"}],
  calcs: [{title:"Real exchange rate", hint:"Defaults: NCERT — 1.25 yen per rupee; Japan's prices 3, India's 1.2.", inputs:[{k:"e",label:"Nominal rate e (yen per rupee)",min:0.1,max:5,step:0.05,val:1.25},{k:"pf",label:"Foreign (Japan) price level",min:0.5,max:6,step:0.1,val:3},{k:"pd",label:"Domestic (India) price level",min:0.5,max:6,step:0.1,val:1.2}], outs:[{label:"Real exchange rate R", f:function(P){ return P.e*P.pf/P.pd; }}], note:"One representative Japanese good costs about 3.1 units of the Indian good."},{title:"PPP exchange rate", hint:"Defaults: $8 shirt in the US, ₹400 in India.", inputs:[{k:"pd",label:"Price in India (₹)",min:50,max:2000,step:50,val:400},{k:"pf",label:"Price in the US ($)",min:1,max:50,step:1,val:8}], outs:[{label:"PPP rate (₹ per $)", f:function(P){ return P.pd/P.pf; }}]}],
  try: {title:"Try this first", q:"A shirt costs $8 in the US and ₹400 in India. At what ₹/$ rate are prices equal?", steps:["Need $8 = ₹400.","Rate = 400 ÷ 8 = **₹50 per $**.","At ₹60, the US shirt costs ₹480 — buyers shift to India, pulling the rate back."], a:"₹50 per dollar."},
  cmp: {a:"Nominal exchange rate", b:"Real exchange rate", rows:[["Meaning","Units of domestic currency per unit of foreign currency","Relative price of foreign goods in terms of domestic goods"],["Depends on","Currency market","Nominal rate and both price levels"]]},
  defs: [["Nominal exchange rate","The quoted rate."],["Real exchange rate","Relative price of foreign goods in terms of domestic goods."],["PPP","Long-run theory that identical goods cost the same across countries."]],
  tf: [["If R rises, foreign goods become relatively costlier.",true,"Imports tend to fall."],["PPP says the nominal rate never changes.",false,"It adjusts to keep prices comparable."],["Real exchange rate = e × (P_f ÷ P_d).",true,"Formula."]],
  cloze: ["R = [[e]] × (P_foreign ÷ P_[[domestic]])."],
  mn: "**Nominal = the number on the board. Real = what it actually buys.**",
  traps: ["Check which price level goes on top.","PPP assumes no trade barriers; transport costs aside."]
},

"open-economy-income": {
  hook: "Opening the economy adds a leak: **multiplier = 1 ÷ (1 − c + m)** — always **smaller** than the closed-economy 1 ÷ (1 − c). c = 0.8, m = 0.3 → **2 vs 5**.",
  cuet: "Open-economy multiplier numerical & explain-why",
  tiles: [["Y = C+I+G+X−M","Open-economy identity"],["M = M̄ + mY","Import function"],["1/(1−c+m)","Open multiplier"],["2 vs 5","c 0.8, m 0.3"]],
  learn: [
    {i:"🧮",h:"Identity",p:"Y = C + I + G + X − M = C + I + G + NX. NX > 0: trade surplus; NX < 0: trade deficit."},
    {i:"📥",h:"Import function",p:"M = M̄ + mY; **m** = marginal propensity to import (0 < m < 1) — the share of extra income spent on imports."},
    {i:"🪣",h:"Extra leak",p:"Part of each round's income leaks **abroad** as imports, on top of savings → bigger total leakage → **smaller multiplier**."},
    {i:"↕️",h:"Exports vs imports",p:"A rise in **X** raises equilibrium income (like G or I). A rise in autonomous imports **M̄** lowers it."}
  ],
  formula: [{title:"Multipliers", eq:"Closed: 1 ÷ (1 − c)     Open: 1 ÷ (1 − c + m)"}],
  calcs: [{title:"Open vs closed multiplier", hint:"Defaults: NCERT Example 6.2 (c = 0.8, m = 0.3, ΔA = 100).", inputs:[{k:"c",label:"MPC (c)",min:0.5,max:0.95,step:0.05,val:0.8},{k:"m",label:"Marginal propensity to import (m)",min:0,max:0.5,step:0.05,val:0.3},{k:"dA",label:"ΔAutonomous demand (₹)",min:0,max:300,step:20,val:100}], outs:[{label:"Closed multiplier", f:function(P){ return 1/(1-P.c); }},{label:"Open multiplier", f:function(P){ return 1/(1-P.c+P.m); }},{label:"ΔY closed", f:function(P){ return P.dA/(1-P.c); }},{label:"ΔY open", f:function(P){ return P.dA/(1-P.c+P.m); }}]}],
  graphs: [{
    title:"Imports flatten the AD line", x:"Income / Output (Y)", y:"Aggregate demand", xmax:480, ymax:480, gridx:[0,100,200,300,400], gridy:[0,100,200,300,400],
    hint:"*Illustration* with Ā = 50, c = 0.8. Raise the propensity to import m: AD gets flatter and equilibrium income falls.",
    params:[{k:"m",label:"Marginal propensity to import (m)",min:0,max:0.5,step:0.05,val:0.3}],
    curves:[{n:"45°", f:function(x){ return x; }, dom:function(){ return [0,480]; }, c:7, dash:true},{n:"AD closed", f:function(x){ return 50+0.8*x; }, dom:function(){ return [0,480]; }, c:7},{n:"AD open", f:function(x,P){ return 50+(0.8-P.m)*x; }, dom:function(){ return [0,480]; }, c:0, w:3.5}],
    pts:[{n:"E (open)", at:function(P){ var y=50/(0.2+P.m); return [y,y]; }, c:1}],
    reads:[function(P){ return "Y* closed = 250 · Y* open = "+inxNum(50/(0.2+P.m)); }]
  }],
  try: {title:"Try this first", q:"c = 0.8, m = 0.3. Is the open-economy multiplier bigger or smaller than 5?", steps:["Open = 1 ÷ (1 − 0.8 + 0.3) = 1 ÷ 0.5 = **2**.","Smaller than 5.","Imports are an extra leakage."], a:"Smaller — 2."},
  sort: {title:"Effect on equilibrium income", cats:["Raises Y*","Lowers Y*"], items:[["A rise in exports",0,"More demand for domestic output."],["A rise in autonomous imports (M̄)",1,"A leakage."],["A rise in government spending",0,"Autonomous demand ↑."],["A rise in the marginal propensity to import",1,"Smaller multiplier."]]},
  defs: [["Net exports (NX)","X − M."],["Marginal propensity to import","Fraction of extra income spent on imports."],["Open economy multiplier","1 ÷ (1 − c + m)."]],
  tf: [["The open economy multiplier is always smaller than the closed economy multiplier.",true,"m > 0."],["A rise in autonomous imports raises equilibrium income.",false,"It lowers it."],["The open multiplier is 1 ÷ (1 − c − m).",false,"It is 1 ÷ (1 − c **+** m)."]],
  cloze: ["Open economy multiplier = 1 ÷ (1 − c [[+]] [[m]])."],
  mn: "**Openness = an extra leak in the bucket.** 'Add +m' in the denominator.",
  traps: ["Sign: +m, not −m.","m is the *marginal* propensity — don't confuse with the average import share."]
}
});
})();
