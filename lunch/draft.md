# State of the art in machine learning and artificial intelligence for energy planning

2 December 2026 | Bonn, Germany

Energy Planning Week 2026, lunch session

Nadeem Goussous opened the lunch session by asking the room to look past the excitement that has surrounded artificial intelligence for two or three years and examine what is actually running in planning offices. The session, convened by the International Renewable Energy Agency within Energy Planning Week 2026 at the GIZ Campus Forum in Bonn, put seven speakers from agencies, software companies and research programmes through demonstrations of six minutes each.

[FIGURE: LS1.png | A view of the session as it opened]

Offering context, he noted that the agency's long-term energy scenarios network had tackled governance a year earlier, when practical use cases in scenario work were still thin and the debate concerned rules rather than tools. He identified one analyst who built a graphical interface for the PyPSA modelling framework while working with a single AI assistant, and said most of what the panel would show had appeared in the past year.

Yunshu Li, an energy system analyst in the Planning and Economic Studies Section of the International Atomic Energy Agency, highlighted three uses of AI across the modelling chain, from data collection to the analysis and communication of results. Her agency joined the network this year and has supported member states on planning strategy, on training in its tools and on building national capacity for decades.

[FIGURE: LS2.png | Yunshu Li, International Atomic Energy Agency]

Turning to the first example, she reported a nuclear construction cost database built in the past two months, holding 1,360 cost figures for 500 reactors and tracing each figure to one of 137 public sources. AI extracted tables from PDFs and scanned reports, located usable sources for manual checking, and wrote the code for the database, its import routines and the viewer.

She stressed that the database has two limits: cost data for some regions is simply not published, and currency conversion was left to the user rather than fixed by the tool. A second example automated a China model covering 31 provinces and cities, replacing an Excel workflow that demanded copy-pasting and manual charts with an interface that builds, solves and processes the model.

A dashboard built alongside it shows energy mix, dispatch and emissions into the future, and the workbench let colleagues in China run 40 sensitivities in two days. She added that a simple dispatch model of the Spanish electricity market, uncalibrated and unfit for policy, was useful for probing time resolution, nuclear operating constraints, ramp rates and whether batteries were included.

A question from James of Esim in Ireland asked whether the interface had accelerated collaboration across continents. Li explained that removing manual steps had made users more independent, and that training time on the older MESSAGE interface had largely fallen away. She admitted the previous version was old school, with training spent on which buttons to click and which files to open.

Alessandro Chiodi, operations manager and co-founder of E4SMA, used his slot to trace 50 years of the TIMES modelling community rather than to demonstrate a product. He outlined a community of 23 contracting parties and around 200 working groups, formed after the oil shock of the 1970s and facing what he called a comparable moment now.

The equations, he explained, had been open since the early 2020s, though running them still required proprietary GAMS software, often with a separate interface, and the community had spent years discussing a more open route. AI had translated the full set of TIMES equations into open source languages within months, a task the community had costed at about a year and a half of work.

Early tests at his company reproduced the results of the standard formulation closely, and clients are now being offered the open source route as an alternative. Asked what comes next, he countered that accessibility carries its own risk, since a tool splitting into many versions could end up less transparent than the proprietary path it replaces.

[FIGURE: LS3.png | Alessandro Chiodi, E4SMA]

Anna of the EDM community added that the question sits at the top of the agenda at her community's meeting in Paris that week, where 50 years of the network would also be marked. She urged that the process stay transparent and reliable in future, and Chiodi agreed the anniversary gathering would be spent on what comes next.

Charlie Heaps, a senior scientist at the Stockholm Environment Institute and developer of the Low Emissions Analysis Platform, said LEAP 2027 would arrive on 16 December as the first generation of the tool rebuilt around AI. The architecture separates the interface from the calculations, which now run in parallel, are five to ten times faster and can be moved to cloud compute.

He highlighted that the calculations themselves will be published under an Apache licence, and that a stochastic mode runs a scenario hundreds of times to produce probability distributions instead of single values, with fan charts showing median outcomes and the 5th, 25th and 95th percentile bands.

An embedded MCP server, the protocol that connects language models to software, lets Claude, ChatGPT or Gemini query and even build a LEAP model, with access levels set inside the tool. He noted that a rebuilt application programming interface exposes about 98 percent of functionality, against roughly 40 percent before. He pointed out that LEAP stays free to governments, non-governmental organisations and academics in low and middle income countries and small island developing states.

[FIGURE: LS4.png | Charlie Heaps, Stockholm Environment Institute]

Mark Howells, director of Climate Compatible Growth, outlined a programme funded mainly by the UK government to 2030 that supports some 20 modelling tools along what he calls the chain from data to deal. He argued that no government he has worked with uses a single tool, which is why the programme is building Mosaic, a set of interchangeable components rather than one ecosystem.

He explained that at the centre sits an AI layer that writes APIs for whichever tool a workflow needs, so solar data can pass into a generation expansion model, then a dispatch model, then a finance model. He reported that the team had rewritten the GNU MathProg language in Rust, producing an open source alternative to GAMS that runs faster than the commercial solver, linopy and JuMP.

Turkey's COP presidency used a national integrated assessment model from the programme, Clues Plus Plus, to prepare nationally determined contributions more ambitious than earlier ones and to move faster on financing. He urged the community to close a governance gap, since confident projections from general models leave no audit trail for public decisions. He called for shared assurance, so an analyst under pressure can tell where a tool is reliable and where it is not.

[FIGURE: LS5.png | Mark Howells, Climate Compatible Growth, Imperial College London]

Matt Gray, co-founder and chief executive of Transition Zero, outlined Scenario Builder, a free cloud platform that accepts models from PyPSA and OSeMOSYS and carries model-ready data for more than 160 countries. He reported that an agentic loop, benchmarked on thousands of internal models and the Open Energy Benchmark, produced a fork of the HiGHS solver 16 times faster than the standard version in five weeks.

The exercise consumed about USD 1,000 of tokens across five weeks of agent runs, against an estimated three and a half years for one senior optimisation expert. He emphasized that responsible use depends on the user, since a harnessed assistant inside Scenario Builder suits policymakers and time-pressed analysts, while the local Conductor application, out on 11 December, ships without a harness.

[FIGURE: LS6.png | Matt Gray, TransitionZero]

Nabin Raj Gaihre, co-founder and chief revenue officer of VIDA, showed a geospatial platform used by the government of Nigeria inside a World Bank financed electrification programme worth a billion dollars. He pointed out that the system maps 150,000 communities, extracting buildings, power lines, roads, health facilities and night lights, and generates a profile for each one covering building counts, distances to services and solar resource.

Asked about newer applications, he explained a Laos to Cambodia interconnection screening that assembled biodiversity, road, power and climate risk layers in half an hour and returned three routes, one cheap but crossing a sensitive zone and one all but impossible for lack of roads. Work that would have taken months of pre-feasibility study became an afternoon's task.

[FIGURE: LS7.png | Nabin Raj Gaihre, VIDA]

Dietram Oppelt, a member of the Technology Executive Committee of the UNFCCC Technology Mechanism, set out three elements of responsible use: closing the data gap through open source tools, government ownership of models, and limits on the energy and water footprint of data centres. He reported that the committee's next work plan centres on implementation rather than dashboards, and that it will work with finance organisations to move projects to the ground.

He observed that global temperatures had exceeded 2.2 degrees above pre-industrial levels in the previous ten days, and said that “the future is yesterday”, since models trained only on the past would miss the shift. He invited the room to join the committee's next programme of work.

[FIGURE: LS8.png | Dietram Oppelt, Technology Executive Committee, UNFCCC]

Goussous closed by thanking the speakers and handing the room to the session that followed, on how scenarios cater to climate risks and adaptation. It was led by Alessia de Vita, a long-term energy specialist at the agency.
