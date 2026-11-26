import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import profPhoto from '../assets/prof-sk-mohanty-research.jpg';

export default function Research() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [activeCategory, setActiveCategory] = useState(categoryParam || 'All');
  const [expandedYears, setExpandedYears] = useState({
    '2026': true,
    '2025': true,
    '2024': true,
  });
  const [selectedPublication, setSelectedPublication] = useState(null);

  const categories = [
    'All',
    'International Trade & Regional Integration',
    'WTO Issues & FTAs',
    'Global Value Chains & Industrial Policy',
    'Maritime & Blue Economy'
  ];

  const featuredBooks = [
    {
      id: 'f1',
      title: 'New Frontier of Trade Opening Through India–Oman Bilateral CEPA',
      authors: 'S. K. Mohanty & Pankhuri Gaur',
      publisher: 'Research and Information System for Developing Countries (RIS) • 2026',
      tags: ['WTO Issues & FTAs', 'International Trade & Regional Integration'],
      link: 'https://www.ris.org.in/index.php/en/books-reports/new-frontier-of-trade-opening-through-india-oman-bilateral-cepa',
      note: 'Monograph / Comprehensive Study',
      summary: 'Comprehensive analysis of bilateral economic integration, tariff scheduling, trade opening architectures, and strategic maritime trade corridors under the India–Oman CEPA framework.'
    },
    {
      id: 'f2',
      title: 'The Power of International Value Chains in the Global South',
      authors: 'S. K. Mohanty, Loe Franssen & Sabyasachi Saha',
      publisher: 'International Trade Centre • Geneva • 2019',
      tags: ['Global Value Chains & Industrial Policy', 'International Trade & Regional Integration'],
      link: 'https://www.intracen.org/resources/publications/the-power-of-international-value-chains-in-the-global-south',
      note: 'International Trade Centre (ITC) Geneva Study',
      summary: 'Empirical research examining how developing nations can effectively leverage international value chains (GVCs), structural industrial upgrading, and technological capabilities for sustainable economic growth.'
    },
    {
      id: 'f3',
      title: 'Blue Economy: Enhancing Growth and Sustainability',
      authors: 'S. K. Mohanty, Priyadarshi Dash & Aastha Gupta (eds.)',
      publisher: 'Research and Information System for Developing Countries (RIS) • 2017',
      tags: ['Maritime & Blue Economy'],
      link: '',
      note: 'Edited Volume',
      summary: 'Foundational multi-country volume outlining strategic governance models, coastal resource accounting, sustainable fisheries, and maritime industrial cooperation across the Indian Ocean Region.'
    }
  ];

  const publicationsData = [
    // 2026
    {
      id: 1,
      year: '2026',
      title: 'Trade and Investment Convergences in Global North and Global South: Implications for WTO MC14',
      authors: 'S. K. Mohanty, Sabyasachi Saha & Pankhuri Gaur',
      outlet: 'RIS Discussion Paper No. 323 • 2026',
      tags: ['WTO Issues & FTAs', 'International Trade & Regional Integration'],
      link: 'https://www.ris.org.in/en/discussion-papers/trade-and-investment-convergences-in-global-north-and-global-south',
      summary: 'Examines emerging convergences and friction points between Global North and South negotiating priorities ahead of the 14th WTO Ministerial Conference.'
    },
    {
      id: 2,
      year: '2026',
      title: 'Recalibrating Global South–Global North Engagement in WTO for Global Recovery',
      authors: 'S. K. Mohanty, Sabyasachi Saha & Pankhuri Gaur',
      outlet: 'RIS Policy Brief No. 142 • March 2026',
      tags: ['WTO Issues & FTAs', 'International Trade & Regional Integration'],
      link: 'https://www.ris.org.in/index.php/en/policy-briefs/recalibrating-global-south-global-north-engagement-in-wto-for-global-recovery',
      summary: 'Policy recommendations for restructuring multilateral trade dialogues to ensure equitable economic recovery and tariff stability.'
    },
    {
      id: 3,
      year: '2026',
      title: 'New Frontier of Trade Opening Through India–Oman Bilateral CEPA',
      authors: 'S. K. Mohanty & Pankhuri Gaur',
      outlet: 'Research and Information System for Developing Countries • 2026',
      tags: ['WTO Issues & FTAs', 'International Trade & Regional Integration'],
      link: 'https://www.ris.org.in/index.php/en/books-reports/new-frontier-of-trade-opening-through-india-oman-bilateral-cepa',
      summary: 'Detailed appraisal of trade liberalization opportunities and sectoral tariff schedules under the India-Oman Comprehensive Economic Partnership Agreement.'
    },
    {
      id: 4,
      year: '2026',
      title: 'The Changing Global Landscape of Trade and Investment',
      authors: 'S. K. Mohanty, Sabyasachi Saha & Pankhuri Gaur',
      outlet: 'In World Trade and Development Report 2026: Multilateralism under Pressure • RIS • 2026',
      tags: ['International Trade & Regional Integration', 'WTO Issues & FTAs'],
      link: '',
      summary: 'Chapter exploring structural shifts in global capital flows, friendshoring, and evolving plurilateral agreements.'
    },

    // 2025
    {
      id: 5,
      year: '2025',
      title: 'Trump’s Return: Trade Implications for India and the Global Economy',
      authors: 'S. K. Mohanty',
      outlet: 'India Foundation Journal • Vol. VI, No. 4 • July–August 2025',
      tags: ['International Trade & Regional Integration', 'WTO Issues & FTAs'],
      link: '',
      summary: 'Assessment of unilateral tariff pressures, supply-chain reorientation, and bilateral strategic maneuvers in US-India trade dynamics.'
    },
    {
      id: 6,
      year: '2025',
      title: 'Trump’s Trade Policies Peril Global Economic Stability',
      authors: 'S. K. Mohanty',
      outlet: 'Research and Information System for Developing Countries • March 2025',
      tags: ['International Trade & Regional Integration', 'WTO Issues & FTAs'],
      link: '',
      summary: 'Analytical study on how aggressive protectionist policies and universal baseline tariffs disrupt global macroeconomic stability.'
    },
    {
      id: 7,
      year: '2025',
      title: 'Impact of the Ukraine Crisis on the Indian Economy',
      authors: 'S. K. Mohanty & Pankhuri Gaur',
      outlet: 'Policy Brief • Ministry of External Affairs / RIS • 2025',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Investigation into supply disruptions, commodity price inflation, agricultural inputs, and alternative payment mechanisms.'
    },
    {
      id: 8,
      year: '2025',
      title: 'Dredging for Competitiveness to Steer India’s Port-led Industrialisation',
      authors: 'S. K. Mohanty',
      outlet: 'In India Maritime Report 2025–26: Uniting Oceans, One Maritime Vision: India’s Maritime Strides • 2025',
      tags: ['Maritime & Blue Economy', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Strategic analysis on maritime dredging infrastructure, deep-draft port capabilities, and coastal industrial corridors.'
    },

    // 2024
    {
      id: 9,
      year: '2024',
      title: 'Exploring Trade, GVCs, and Technology Goods in India’s FTAs',
      authors: 'S. K. Mohanty',
      outlet: 'Economic & Political Weekly • 59, 33–41 • 2024',
      tags: ['Global Value Chains & Industrial Policy', 'WTO Issues & FTAs'],
      link: 'https://www.epw.in/journal/2024/46/global-value-chains/exploring-trade-gvcs-and-technology-goods-indias.html',
      summary: 'Peer-reviewed empirical study dissecting technological intensity, intermediate input flows, and value-added gains across India’s Free Trade Agreements.'
    },
    {
      id: 10,
      year: '2024',
      title: 'Prospects of the Blue Economy in India: Emerging Policy Challenges and the Way Forward',
      authors: 'S. K. Mohanty',
      outlet: 'Current Science • 126(2) • 2024',
      tags: ['Maritime & Blue Economy'],
      link: '',
      summary: 'Scientific and economic evaluation of ocean resources, coastal zone governance, and national statistical frameworks for the Blue Economy.'
    },
    {
      id: 11,
      year: '2024',
      title: 'IORA Reforms: RIS Model for Strengthening Regional Cooperation',
      authors: 'S. K. Mohanty',
      outlet: 'Submitted to the IORA Secretariat, Mauritius / RIS • 2024',
      tags: ['International Trade & Regional Integration', 'Maritime & Blue Economy'],
      link: '',
      summary: 'Institutional reform blueprint designed for the Indian Ocean Rim Association to bolster regional economic and maritime synergy.'
    },

    // 2023
    {
      id: 12,
      year: '2023',
      title: 'How Prudent is India’s Decision to Join IPEF?',
      authors: 'Sachin Chaturvedi & S. K. Mohanty',
      outlet: 'RIS • Submitted to Korea Institute for International Economic Policy • 2023',
      tags: ['WTO Issues & FTAs', 'International Trade & Regional Integration'],
      link: '',
      summary: 'Policy examination of India’s participation in the Indo-Pacific Economic Framework across trade, supply chain, clean economy, and fair economy pillars.'
    },
    {
      id: 13,
      year: '2023',
      title: 'Prospects of Growth Dynamism in South Asia: Trade and Investment as Drivers of Regional Development',
      authors: 'S. K. Mohanty',
      outlet: 'In The Routledge Handbook of South Asia, pp. 176–197 • Routledge • 2023',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Comprehensive analysis on cross-border infrastructure, intra-regional trade potential, and economic integration across South Asia.'
    },
    {
      id: 14,
      year: '2023',
      title: 'Driver of Economic Prosperity and Sustainable Livelihood: Economic Prosperity in the North East Contributing towards India’s Five Trillion Economy',
      authors: 'S. K. Mohanty',
      outlet: 'In Rise of the North East: The Path of Prosperity, Inclusion and Sustainability • Oxford University Press • 2023',
      tags: ['Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Study exploring trade connectivity corridors between India’s Northeast region and ASEAN/BIMSTEC neighbors.'
    },
    {
      id: 15,
      year: '2023',
      title: 'Emerging Policy Landscape of Blue Economy: Contribution of RIS in the Estimation of Sectoral GDP',
      authors: 'S. K. Mohanty',
      outlet: 'In Four Decades of RIS: Conceptual and Methodological Contributions, Vol. II • RIS • 2023',
      tags: ['Maritime & Blue Economy'],
      link: '',
      summary: 'Methodological framework for satellite accounting of ocean-based economic activities in national GDP.'
    },

    // 2022
    {
      id: 16,
      year: '2022',
      title: 'Greening Global Trade: Enhanced Synergies between Climate and Trade Policies for Decarbonization',
      authors: 'S. K. Mohanty, Pankhuri Gaur et al.',
      outlet: 'T20 Policy Brief • Indonesia 2022',
      tags: ['International Trade & Regional Integration', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'T20 G20 policy brief exploring carbon border adjustments, green supply chains, and non-discriminatory climate-trade synergies.'
    },
    {
      id: 17,
      year: '2022',
      title: 'Developments in Agriculture Trade in the BIMSTEC Region',
      authors: 'S. K. Mohanty & Pankhuri Gaur',
      outlet: 'RIS / PRCI / Michigan State University / International Food Policy Research Institute • 2022',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Quantitative study on agricultural value chains, food security, and tariff barriers across the Bay of Bengal.'
    },
    {
      id: 18,
      year: '2022',
      title: 'Export Dynamism in the State of Madhya Pradesh: Exploring New Possibilities to Meet Emerging Challenges',
      authors: 'S. K. Mohanty',
      outlet: 'Government of Madhya Pradesh / RIS • 2022',
      tags: ['International Trade & Regional Integration', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Subnational export competitiveness study identifying sectoral growth engines and logistics bottlenecks.'
    },
    {
      id: 19,
      year: '2022',
      title: 'Surging Regional Economic Partnership: Triangular Cooperation in IBSA Trade',
      authors: 'S. K. Mohanty & Pankhuri Gaur',
      outlet: 'In Trinity of the South: Democracies for Development • 2022',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Study analyzing trade complementarities and joint development projects between India, Brazil, and South Africa.'
    },

    // 2021
    {
      id: 20,
      year: '2021',
      title: 'Fisheries Subsidy Issues before the MC12: Lessons from the May Text for the July Meeting',
      authors: 'S. K. Mohanty & Pankhuri Gaur',
      outlet: 'RIS Discussion Paper No. 264 • 2021',
      tags: ['WTO Issues & FTAs', 'Maritime & Blue Economy'],
      link: '',
      summary: 'Critical appraisal of draft WTO negotiating texts on fisheries subsidies, special and differential treatment, and artisanal fishing protections.'
    },
    {
      id: 21,
      year: '2021',
      title: 'AYUSH Sector in India: Prospects and Challenges',
      authors: 'Sachin Chaturvedi, S. K. Mohanty et al.',
      outlet: 'Forum on Indian Traditional Medicine / Ministry of AYUSH / RIS • 2021',
      tags: ['Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Sectoral study on global export potential, standardization, and quality certification for Indian traditional medicine.'
    },
    {
      id: 22,
      year: '2021',
      title: 'Regional Economic Dynamics of BIMSTEC during the Global Recession: China Factor in the Regional Caucus',
      authors: 'S. K. Mohanty',
      outlet: 'In New Futures for BIMSTEC, pp. 147–166 • Routledge • 2021',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Examines economic interdependencies and trade redirection in the Bay of Bengal during macro-downturns.'
    },
    {
      id: 23,
      year: '2021',
      title: 'Gains from Technology Intensive Trade',
      authors: 'S. K. Mohanty & Pankhuri Gaur',
      outlet: 'In World Trade and Development Report 2021: Trade, Technology and Institutions — WTO @25 • RIS',
      tags: ['Global Value Chains & Industrial Policy', 'International Trade & Regional Integration'],
      link: '',
      summary: 'Investigates knowledge-intensive goods and their positive externalities on domestic industrial capabilities.'
    },
    {
      id: 24,
      year: '2021',
      title: 'India–EU Partnership in Trade and Investment',
      authors: 'S. K. Mohanty & Pankhuri Gaur',
      outlet: 'India–EU Connectivity Partnership Report • RIS • 2021',
      tags: ['International Trade & Regional Integration', 'WTO Issues & FTAs'],
      link: '',
      summary: 'Explores bilateral investment treaties, sustainability standards, and trade facilitation between India and the European Union.'
    },

    // 2020
    {
      id: 25,
      year: '2020',
      title: 'India–China Report',
      authors: 'S. K. Mohanty, Priyadarshi Dash, Sabyasachi Saha, Pankhuri Gaur & P. Shaw',
      outlet: 'Prime Minister’s Office / Ministry of Commerce and Industry / RIS • 2020',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'High-level advisory report examining trade deficits, critical import dependencies, and strategic decoupling avenues.'
    },
    {
      id: 26,
      year: '2020',
      title: 'Economic Opportunities in the Blue Economy in Africa',
      authors: 'S. K. Mohanty & Priyadarshi Dash',
      outlet: 'In Asia-Africa Growth Corridor: Development and Cooperation in Indo-Pacific, pp. 89–110 • Springer • 2020',
      tags: ['Maritime & Blue Economy', 'International Trade & Regional Integration'],
      link: '',
      summary: 'Explores maritime infrastructure, port development, and sustainable aquaculture partnerships across African coastal states.'
    },

    // 2019
    {
      id: 27,
      year: '2019',
      title: 'The Power of International Value Chains in the Global South',
      authors: 'S. K. Mohanty, Loe Franssen & Sabyasachi Saha',
      outlet: 'International Trade Centre • Geneva • 2019',
      tags: ['Global Value Chains & Industrial Policy', 'International Trade & Regional Integration'],
      link: 'https://www.intracen.org/resources/publications/the-power-of-international-value-chains-in-the-global-south',
      summary: 'Flagship ITC Geneva publication quantifying intermediate value-added trade and SME integration across developing nations.'
    },
    {
      id: 28,
      year: '2019',
      title: 'India’s Economic Engagement with Latin America and the Caribbean: Strategy for Trade and Investment',
      authors: 'S. K. Mohanty, Pankhuri Gaur, Sanura Fernandez & U. Sikri',
      outlet: 'Ministry of Commerce and Industry / RIS • 2019',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Comprehensive trade and investment strategy paper mapping export diversification across Latin American markets.'
    },
    {
      id: 29,
      year: '2019',
      title: 'Economic Dimensions of Fisheries in IORA',
      authors: 'S. K. Mohanty, Priyadarshi Dash & Pankhuri Gaur',
      outlet: 'Study for the IORA Secretariat • 2019',
      tags: ['Maritime & Blue Economy', 'International Trade & Regional Integration'],
      link: '',
      summary: 'Analytical study assessing maritime exclusive economic zones, fisheries harvest data, and regional trade potential.'
    },
    {
      id: 30,
      year: '2019',
      title: 'Manufacturing Trade and Employment Linkages in India',
      authors: 'S. K. Mohanty & Sabyasachi Saha',
      outlet: 'In Manufacturing and Jobs in South Asia: Strategy for Sustainable Economic Growth • Springer • 2019',
      tags: ['Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Quantitative evaluation of employment elasticity in export-oriented manufacturing and industrial sectors.'
    },
    {
      id: 31,
      year: '2019',
      title: 'National Accounting Framework and Ocean Governance',
      authors: 'M. Rajeevan, S. K. Mohanty et al.',
      outlet: 'Blue Economy Report of the Economic Advisory Council to the Prime Minister • 2019',
      tags: ['Maritime & Blue Economy'],
      link: '',
      summary: 'National policy working group chapter setting standards for Blue Economy accounting and coastal governance.'
    },
    {
      id: 32,
      year: '2019',
      title: 'Manufacturing, Emerging Industries, Trade, Technologies, Services and Skill Development',
      authors: 'V. Trivedi, S. K. Mohanty et al.',
      outlet: 'Blue Economy Report of the Economic Advisory Council to the Prime Minister • 2019',
      tags: ['Global Value Chains & Industrial Policy', 'Maritime & Blue Economy'],
      link: '',
      summary: 'Working group blueprint for high-tech maritime industries, shipbuilding, and port-adjacent manufacturing hubs.'
    },

    // 2018
    {
      id: 33,
      year: '2018',
      title: 'Maritime Infrastructure',
      authors: 'S. K. Mohanty, Priyadarshi Dash, Pankhuri Gaur & Sanura Fernandez',
      outlet: 'National Maritime Policy / NITI Aayog • 2018',
      tags: ['Maritime & Blue Economy', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Policy inputs for NITI Aayog detailing port modernization, multimodal logistics links, and coastal shipping efficiency.'
    },
    {
      id: 34,
      year: '2018',
      title: 'Maritime Technology',
      authors: 'S. K. Mohanty, Priyadarshi Dash, Pankhuri Gaur & Sanura Fernandez',
      outlet: 'National Maritime Policy / NITI Aayog • 2018',
      tags: ['Maritime & Blue Economy', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Strategic evaluation of advanced marine robotics, vessel tracking, and eco-friendly port technologies.'
    },
    {
      id: 35,
      year: '2018',
      title: 'Maritime Commerce',
      authors: 'S. K. Mohanty, Priyadarshi Dash, Pankhuri Gaur & Sanura Fernandez',
      outlet: 'National Maritime Policy / NITI Aayog • 2018',
      tags: ['Maritime & Blue Economy', 'International Trade & Regional Integration'],
      link: '',
      summary: 'Analysis of maritime cabotage laws, coastal fleet capacity, and international sea-route connectivity.'
    },
    {
      id: 36,
      year: '2018',
      title: 'Towards Estimation of the Blue Economy',
      authors: 'S. K. Mohanty',
      outlet: 'In The Blue Economy Handbook of the Indian Ocean Region, pp. 64–84 • 2018',
      tags: ['Maritime & Blue Economy'],
      link: '',
      summary: 'Seminal handbook chapter providing econometric methodology for calculating ocean economy contributions.'
    },

    // 2017
    {
      id: 37,
      year: '2017',
      title: 'Blue Economy: Enhancing Growth and Sustainability',
      authors: 'S. K. Mohanty, Priyadarshi Dash & Aastha Gupta (eds.)',
      outlet: 'RIS • 2017',
      tags: ['Maritime & Blue Economy'],
      link: '',
      summary: 'Edited volume containing research from leading scholars across Indian Ocean littoral nations on ocean governance.'
    },
    {
      id: 38,
      year: '2017',
      title: 'Blue Economy, Ocean Development and SDG-14: Implications for the Marine Ecosystem',
      authors: 'S. K. Mohanty & Pankhuri Gaur',
      outlet: 'RIS Policy Brief No. 2 • 2017',
      tags: ['Maritime & Blue Economy'],
      link: '',
      summary: 'Policy brief aligning India’s national maritime policies with UN Sustainable Development Goal 14 (Life Below Water).'
    },
    {
      id: 39,
      year: '2017',
      title: 'Unleashing the Potential of Blue Economy',
      authors: 'S. K. Mohanty, Priyadarshi Dash & Aastha Gupta',
      outlet: 'RIS Policy Brief No. 1 • 2017',
      tags: ['Maritime & Blue Economy'],
      link: '',
      summary: 'Foundational policy brief advocating for a cohesive national Blue Economy strategy and dedicated maritime ministry initiatives.'
    },
    {
      id: 40,
      year: '2017',
      title: 'Fisheries Sector in IORA: Driving Force in Region’s Blue Economy',
      authors: 'S. K. Mohanty, Priyadarshi Dash & Aastha Gupta',
      outlet: 'RIS / IORA Secretariat • 2017',
      tags: ['Maritime & Blue Economy', 'International Trade & Regional Integration'],
      link: '',
      summary: 'Study analyzing fisheries trade barriers, post-harvest losses, and regional standard harmonization in the IORA caucus.'
    },
    {
      id: 41,
      year: '2017',
      title: 'Trade Facilitation in Asia Africa Growth Corridor: Potential for India–Japan Cooperation in Africa',
      authors: 'S. K. Mohanty, Priyadarshi Dash, V. Kaushik & B. Kashyap',
      outlet: 'RIS Discussion Paper No. 217 • 2017',
      tags: ['International Trade & Regional Integration', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Examines joint infrastructure financing, digital customs facilitation, and maritime corridors connecting Asia to Africa.'
    },
    {
      id: 42,
      year: '2017',
      title: 'Contours of Blue Economy Business Model for India',
      authors: 'S. K. Mohanty',
      outlet: 'FICCI Task Force Report on the Blue Economy of India • 2017',
      tags: ['Maritime & Blue Economy', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Industry task force report outlining private sector investment models in marine biotechnology, deep-sea mining, and eco-tourism.'
    },

    // 2016
    {
      id: 43,
      year: '2016',
      title: 'Resurging South: Stylised Facts',
      authors: 'S. K. Mohanty, Priyadarshi Dash, Sabyasachi Saha, S. Kumar & Aastha Gupta',
      outlet: 'RIS Policy Brief • 2016',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Empirical factbook illustrating structural changes, expanding South-South FDI, and rising middle-class consumer demand.'
    },
    {
      id: 44,
      year: '2016',
      title: 'Shaping Indian Development Cooperation: India’s Mission Approach in a Theoretical Framework',
      authors: 'S. K. Mohanty',
      outlet: 'In India’s Approach to Development Cooperation, pp. 1–13 • Routledge • 2016',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Theoretical formulation of India’s demand-driven, non-conditional development assistance model.'
    },
    {
      id: 45,
      year: '2016',
      title: 'Trade, Investment and Regional Value Chains in BIMSTEC: The Road Ahead',
      authors: 'S. K. Mohanty',
      outlet: 'BIMSTEC Secretariat / Ministry of External Affairs • 2016',
      tags: ['International Trade & Regional Integration', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Roadmap for implementing the BIMSTEC Free Trade Area and developing cross-border manufacturing value chains.'
    },

    // 2015
    {
      id: 46,
      year: '2015',
      title: 'Prospects of Blue Economy in the Indian Ocean',
      authors: 'S. K. Mohanty, Priyadarshi Dash, Aastha Gupta & Pankhuri Gaur',
      outlet: 'Ministry of External Affairs / RIS • 2015',
      tags: ['Maritime & Blue Economy', 'International Trade & Regional Integration'],
      link: '',
      summary: 'Seminal study commissioned by MEA examining economic potential of renewable marine energy, minerals, and shipping lanes.'
    },
    {
      id: 47,
      year: '2015',
      title: 'Why Development Cooperation Approaches Differ? A Perspective on India’s Mission Approach',
      authors: 'S. K. Mohanty',
      outlet: 'In Institutional Architecture & Development: Responses from Emerging Powers • 2015',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Comparative analysis contrasting traditional OECD-DAC donor paradigms with Southern developmental partnerships.'
    },
    {
      id: 48,
      year: '2015',
      title: 'Report on Biological Resources Trade Classification',
      authors: 'S. K. Mohanty',
      outlet: 'National Biodiversity Authority / Ministry of Environment, Forest and Climate Change • 2015',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'National trade classification system developed for bio-resources to monitor international trade compliance under the Nagoya Protocol.'
    },
    {
      id: 49,
      year: '2015',
      title: 'Global Economic Context, Macroeconomic Performance and Outlook',
      authors: 'S. K. Mohanty & Aastha Gupta',
      outlet: 'In South Asia Development and Cooperation Report 2015 • RIS',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Macroeconomic review of growth trajectories, fiscal deficits, and trade balances across South Asian economies.'
    },
    {
      id: 50,
      year: '2015',
      title: 'Mega Regionals — Which Way?',
      authors: 'S. K. Mohanty & Aastha Gupta',
      outlet: 'In World Trade and Development Report: Mega Regionals, WTO and New Issues • RIS • 2015',
      tags: ['WTO Issues & FTAs', 'International Trade & Regional Integration'],
      link: '',
      summary: 'Critical review of mega-regional trade pacts (TPP, TTIP, RCEP) and their systemic repercussions on multilateralism.'
    },

    // 2014
    {
      id: 51,
      year: '2014',
      title: 'India–China Bilateral Trade Relationship',
      authors: 'S. K. Mohanty',
      outlet: 'Reserve Bank of India • 2014',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Econometric analysis prepared for the RBI assessing asymmetric trade flows and market access barriers for Indian products in China.'
    },
    {
      id: 52,
      year: '2014',
      title: 'Deepening Economic Engagement in South Asia: Exploring Possibility for an Expanding Partnership',
      authors: 'S. K. Mohanty',
      outlet: 'Ministry of Finance / NIPFP • 2014',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Report investigating non-tariff measures, border transit procedures, and currency swap arrangements in South Asia.'
    },
    {
      id: 53,
      year: '2014',
      title: 'Boosting SAARC Trade: India’s Perspective on the Role of SAARC Development Fund',
      authors: 'S. K. Mohanty',
      outlet: 'Ministry of Finance / NIPFP • 2014',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Evaluation of the economic window of the SAARC Development Fund to finance cross-border physical infrastructure.'
    },
    {
      id: 54,
      year: '2014',
      title: 'India’s Policy Options to Join the TPP in the Context of its Membership in the RCEP',
      authors: 'S. K. Mohanty',
      outlet: 'NIPFP / RIS • 2014',
      tags: ['WTO Issues & FTAs', 'International Trade & Regional Integration'],
      link: '',
      summary: 'Comparative cost-benefit simulation between Trans-Pacific Partnership standards and Regional Comprehensive Economic Partnership provisions.'
    },
    {
      id: 55,
      year: '2014',
      title: 'Examining Diversification of India’s Exports to Developing Countries in a Situation of Partially Affected Global Economy by Recession',
      authors: 'S. K. Mohanty',
      outlet: 'Background Paper for the Economic Survey of India • Ministry of Finance • 2014',
      tags: ['International Trade & Regional Integration'],
      link: '',
      summary: 'Background study for the Economic Survey of India detailing geographic and product export diversification strategies.'
    },
    {
      id: 56,
      year: '2014',
      title: 'Environmentally Sensitive Goods in India’s Trade: Emerging Challenges and Prospects',
      authors: 'S. K. Mohanty',
      outlet: 'In Globalization and Standards: Issues and Challenges in Indian Business • Springer • 2014',
      tags: ['International Trade & Regional Integration', 'WTO Issues & FTAs'],
      link: '',
      summary: 'Analysis of international eco-labeling, technical barriers to trade (TBT), and sanitary and phytosanitary (SPS) measures.'
    },
    {
      id: 57,
      year: '2014',
      title: 'Trade Performance and Competitiveness',
      authors: 'S. K. Mohanty',
      outlet: 'South Asia Development and Cooperation Report • RIS • 2014',
      tags: ['International Trade & Regional Integration', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Revealed Comparative Advantage (RCA) and trade competitiveness indices for major export categories in South Asia.'
    },

    // 2013
    {
      id: 58,
      year: '2013',
      title: 'Regional Cooperation for Infrastructure Development: Towards an Institutional Framework for Investment in the IOR-ARC',
      authors: 'S. K. Mohanty & Priyadarshi Dash',
      outlet: 'IORA Secretariat / RIS • 2013',
      tags: ['International Trade & Regional Integration', 'Maritime & Blue Economy'],
      link: '',
      summary: 'Institutional framework proposal for an Indian Ocean Infrastructure Investment Bank and joint maritime development funds.'
    },
    {
      id: 59,
      year: '2013',
      title: 'Expanding Regional Production and Trade in South Asia with a Regional Production Network',
      authors: 'S. K. Mohanty (ed.)',
      outlet: 'Asian Development Bank • Manila • 2013',
      tags: ['International Trade & Regional Integration', 'Global Value Chains & Industrial Policy'],
      link: '',
      summary: 'Major Asian Development Bank study outlining fragmented production networks and industrial clusters across South Asia.'
    }
  ];

  const filteredBooks = useMemo(() => {
    if (activeCategory === 'All') return featuredBooks;
    return featuredBooks.filter(book => book.tags.includes(activeCategory));
  }, [activeCategory]);

  const filteredPublications = useMemo(() => {
    if (activeCategory === 'All') return publicationsData;
    return publicationsData.filter(pub => pub.tags.includes(activeCategory));
  }, [activeCategory]);

  // Group filtered publications by year
  const groupedByYear = useMemo(() => {
    const groups = {};
    filteredPublications.forEach(pub => {
      if (!groups[pub.year]) {
        groups[pub.year] = [];
      }
      groups[pub.year].push(pub);
    });
    return Object.entries(groups).sort((a, b) => Number(b[0]) - Number(a[0]));
  }, [filteredPublications]);

  useEffect(() => {
    if (categoryParam && categories.includes(categoryParam)) {
      setActiveCategory(categoryParam);
    } else if (!categoryParam) {
      setActiveCategory('All');
    }
  }, [categoryParam]);

  // When activeCategory changes, auto-expand matching years if filtered
  useEffect(() => {
    if (activeCategory !== 'All') {
      const all = {};
      groupedByYear.forEach(([year]) => {
        all[year] = true;
      });
      setExpandedYears(all);
    }
  }, [activeCategory, groupedByYear]);

  // Modal keyboard handling (Escape key) and body scroll lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPublication(null);
      }
    };
    if (selectedPublication) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedPublication]);

  const handleCategorySelect = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const toggleYear = (year) => {
    setExpandedYears(prev => ({
      ...prev,
      [year]: !prev[year]
    }));
  };

  const expandAllYears = () => {
    const all = {};
    groupedByYear.forEach(([year]) => {
      all[year] = true;
    });
    setExpandedYears(all);
  };

  const collapseAllYears = () => {
    setExpandedYears({});
  };

  return (
    <div className="flex-grow pt-24 pb-section-gap bg-white">
      {/* Page Header (Hero with Research Portrait) */}
      <header className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-12 pb-stack-lg border-b border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="col-span-1 md:col-span-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F4F8] border border-[#D9E2EC] text-xs font-label-sm text-[#102A43] font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-[#B28A4A] inline-block"></span>
              <span>ACADEMIC CORPUS &amp; POLICY STUDIES</span>
            </div>
            <h1 className="font-display-lg text-4xl md:text-display-lg text-[#102A43] mb-stack-md font-bold">
              Research &amp; Publications
            </h1>
            <div className="space-y-3 font-body-lg text-body-lg text-[#1F2933] max-w-3xl leading-relaxed">
              <p>
                Research spanning international trade, WTO and trade policy, regional economic integration, global value chains, industrial development, maritime economy and the Blue Economy, combining empirical economic analysis with policy-focused research.
              </p>
              <p>
                Professor S. K. Mohanty’s work examines how changes in international trade, production systems, regional cooperation and economic governance shape the development choices of emerging and developing economies. His wider research interests include trade and investment, regionalism, multilateralism, South-South cooperation, technology, manufacturing, agriculture, fisheries and maritime trade.
              </p>
            </div>
          </div>
          {/* Introductory Portrait */}
          <div className="col-span-1 md:col-span-5 lg:col-span-4 flex justify-center md:justify-end mt-6 md:mt-0">
            <div className="w-full max-w-xs sm:max-w-sm bg-white p-3 rounded-2xl border border-outline-variant shadow-warm-md">
              <div className="aspect-[481/317] rounded-xl overflow-hidden bg-surface-container relative">
                <img
                  src={profPhoto}
                  alt="Prof. S. K. Mohanty Scholarship Archive"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-2.5 text-center mt-1">
                <span className="font-headline-md text-sm font-bold text-[#102A43] block">Prof. S. K. Mohanty</span>
                <span className="font-label-sm text-[10px] text-[#B28A4A] block mt-0.5 uppercase tracking-wider font-semibold">Scholarship Archive</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        {/* Focus Areas Filter Bar */}
        <section className="mb-12">
          <div className="bg-white p-5 md:p-6 rounded-2xl border border-outline-variant shadow-warm-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-3 border-b border-outline-variant">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#B28A4A] text-xl">filter_alt</span>
                <span className="font-label-sm text-xs uppercase tracking-widest text-[#102A43] font-bold">
                  Focus Areas
                </span>
              </div>
              <span className="font-label-sm text-xs text-[#486581] font-medium">
                Showing {filteredPublications.length} publication outputs {activeCategory !== 'All' && `in ${activeCategory}`}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`py-2 px-4 rounded-lg transition-all duration-200 font-label-sm text-xs md:text-sm font-semibold border ${
                    activeCategory === cat
                      ? 'bg-[#102A43] text-white border-[#102A43] shadow-warm-xs'
                      : 'bg-[#F0F4F8] text-[#1F2933] border-[#D9E2EC] hover:border-[#102A43]/40 hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Books & Major Studies (3 Selected Publications) */}
        {filteredBooks.length > 0 && (
          <section className="mb-16">
            <div className="flex justify-between items-end mb-8 border-b border-outline-variant pb-4">
              <div>
                <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
                  Major Studies &amp; Volumes
                </span>
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
                  Featured Books &amp; Major Studies
                </h2>
              </div>
              <span className="font-label-sm text-xs text-[#102A43] font-bold bg-[#F0F4F8] border border-[#D9E2EC] px-3 py-1 rounded-full shrink-0">
                {filteredBooks.length} Selected Publications
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {filteredBooks.map((book) => (
                <div
                  key={book.id}
                  onClick={() => setSelectedPublication(book)}
                  className="cursor-pointer bg-white border border-outline-variant rounded-2xl p-6 hover:border-[#102A43]/50 transition-all duration-300 shadow-warm-xs hover:shadow-warm-md flex flex-col justify-between group"
                >
                  <div>
                    {/* Publication Tags as small pill badges */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {book.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-label-sm text-[10px] uppercase bg-[#F0F4F8] text-[#102A43] font-medium px-2 py-0.5 rounded-full border border-[#D9E2EC]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-headline-md text-xl text-[#102A43] font-bold mb-2 leading-snug group-hover:text-[#102A43] transition-colors">
                      {book.title}
                    </h3>
                    <p className="font-body-md text-sm text-[#102A43] font-semibold mb-1">
                      {book.authors}
                    </p>
                    <p className="font-body-md text-xs text-[#486581] leading-relaxed mb-3">
                      {book.publisher}
                    </p>
                    {book.note && (
                      <p className="font-body-md text-[11px] text-[#627D98] italic mb-4">
                        {book.note}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-outline-variant mt-2 flex items-center justify-between">
                    <span className="text-xs font-label-sm text-[#102A43] font-bold inline-flex items-center gap-1 group-hover:text-[#B28A4A] transition-colors">
                      <span>View Study Details</span> &rarr;
                    </span>
                    {book.link && (
                      <a
                        href={book.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[11px] font-label-sm text-[#102A43] underline hover:text-[#B28A4A] font-semibold"
                      >
                        Read Publication &rarr;
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Publications & Research Outputs (2013–2026 Archive) */}
        <section className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 border-b border-outline-variant pb-4 gap-4">
            <div>
              <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
                Archive 2013–2026
              </span>
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-[#102A43] font-bold">
                Publications &amp; Research Outputs
              </h2>
            </div>
            {/* Year Accordion Quick Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={expandAllYears}
                className="text-xs font-label-sm font-semibold text-white px-3.5 py-1.5 rounded-lg bg-[#102A43] hover:bg-[#0A1C2E] transition-colors"
              >
                Expand All Years
              </button>
              <button
                onClick={collapseAllYears}
                className="text-xs font-label-sm font-semibold text-[#1F2933] px-3.5 py-1.5 rounded-lg bg-[#F0F4F8] hover:bg-[#E4E7EB] border border-[#D9E2EC] transition-colors"
              >
                Collapse All
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {groupedByYear.map(([year, items]) => {
              const isExpanded = expandedYears[year];
              return (
                <div
                  key={year}
                  className="bg-white rounded-2xl border border-outline-variant shadow-warm-xs overflow-hidden transition-all"
                >
                  {/* Year Header Toggle Button */}
                  <button
                    onClick={() => toggleYear(year)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[#F8FAFC] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-headline-md text-2xl md:text-3xl text-[#102A43] font-bold">
                        {year}
                      </span>
                      <span className="font-label-sm text-xs text-[#486581] font-semibold bg-[#F0F4F8] border border-[#D9E2EC] px-2.5 py-0.5 rounded-full">
                        {items.length} {items.length === 1 ? 'publication' : 'publications'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[#102A43] font-label-sm text-xs font-bold">
                      <span>{isExpanded ? 'Hide' : 'Show'}</span>
                      <span className={`material-symbols-outlined text-lg transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                        expand_more
                      </span>
                    </div>
                  </button>

                  {/* Year Publications List */}
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 space-y-3.5 border-t border-outline-variant">
                      {items.map((pub) => (
                        <div
                          key={pub.id}
                          onClick={() => setSelectedPublication(pub)}
                          className="cursor-pointer p-4 md:p-5 rounded-xl border border-outline-variant hover:border-[#102A43]/50 bg-[#F8FAFC] hover:bg-white transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-warm-xs group"
                        >
                          <div className="space-y-1.5 max-w-3xl">
                            {/* Pill badges */}
                            <div className="flex flex-wrap gap-1.5 mb-1">
                              {pub.tags.map((tag, tIdx) => (
                                <span
                                  key={tIdx}
                                  className="font-label-sm text-[10px] uppercase bg-[#E4E7EB] text-[#102A43] font-medium px-2 py-0.5 rounded-full"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            <h3 className="font-headline-md text-base md:text-lg text-[#102A43] font-bold leading-snug group-hover:text-[#102A43] transition-colors">
                              {pub.title}
                            </h3>
                            <p className="font-body-md text-sm text-[#102A43] font-medium">
                              {pub.authors}
                            </p>
                            <p className="font-body-md text-xs text-[#486581] leading-relaxed">
                              {pub.outlet}
                            </p>
                          </div>

                          <div className="shrink-0 self-end md:self-center flex items-center gap-3">
                            <span className="text-xs font-label-sm text-[#102A43] font-bold group-hover:text-[#B28A4A] transition-colors">
                              Story &amp; Summary &rarr;
                            </span>
                            {pub.link ? (
                              <a
                                href={pub.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-xs font-label-sm bg-[#102A43] text-white px-3.5 py-1.5 rounded-lg hover:bg-[#0A1C2E] transition-all font-semibold shadow-warm-xs"
                              >
                                <span>Read Publication</span>
                                <span className="material-symbols-outlined text-xs">open_in_new</span>
                              </a>
                            ) : null}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Publication Story & Abstract Modal */}
        {selectedPublication && (
          <div
            className="fixed inset-0 bg-[#102A43]/80 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
            onClick={() => setSelectedPublication(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-2xl w-full p-5 sm:p-6 md:p-8 border border-outline-variant shadow-warm-xl max-h-[90vh] overflow-y-auto my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start gap-3 mb-4 pb-3 border-b border-outline-variant">
                <div className="flex flex-wrap gap-1.5">
                  {selectedPublication.tags?.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="font-label-sm text-[10px] uppercase bg-[#F0F4F8] text-[#102A43] border border-[#D9E2EC] font-bold px-2.5 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => setSelectedPublication(null)}
                  className="w-9 h-9 shrink-0 rounded-full bg-[#F0F4F8] flex items-center justify-center text-[#102A43] hover:bg-[#102A43] hover:text-white transition-colors"
                  aria-label="Close dialog"
                >
                  <span className="material-symbols-outlined text-lg select-none">close</span>
                </button>
              </div>

              <h3 className="font-headline-md text-xl sm:text-2xl text-[#102A43] font-bold mb-3 leading-snug">
                {selectedPublication.title}
              </h3>

              <div className="p-3.5 sm:p-4 bg-[#F8FAFC] rounded-xl border border-outline-variant mb-5 space-y-1">
                <p className="font-body-md text-sm text-[#102A43] font-bold">
                  {selectedPublication.authors}
                </p>
                <p className="font-body-md text-xs text-[#486581]">
                  {selectedPublication.outlet || selectedPublication.publisher}
                </p>
                {selectedPublication.note && (
                  <p className="font-body-md text-xs text-[#627D98] italic pt-1">
                    {selectedPublication.note}
                  </p>
                )}
              </div>

              <div className="mb-6">
                <h4 className="font-label-sm text-xs uppercase tracking-widest text-[#B28A4A] font-bold mb-2">
                  Research Context &amp; Key Findings
                </h4>
                <p className="font-body-lg text-sm sm:text-base text-[#1F2933] leading-relaxed">
                  {selectedPublication.summary ||
                    'This publication provides comprehensive empirical economic insights into regional trade integration, tariff rationalization, and structural industrial transformation in the Global South.'}
                </p>
              </div>

              <div className="pt-4 border-t border-outline-variant flex flex-col-reverse sm:flex-row sm:justify-between items-stretch sm:items-center gap-3">
                <button
                  onClick={() => setSelectedPublication(null)}
                  className="px-5 py-3 sm:py-2.5 rounded-lg border border-[#D9E2EC] text-[#1F2933] text-xs font-label-sm font-semibold hover:bg-[#F0F4F8] transition-colors text-center"
                >
                  Close
                </button>
                {selectedPublication.link && (
                  <a
                    href={selectedPublication.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#102A43] text-white px-6 py-3 sm:py-2.5 rounded-lg font-label-sm text-xs font-bold uppercase hover:bg-[#0A1C2E] transition-all shadow-warm-xs text-center"
                  >
                    <span>Read Official Publication</span>
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Explore More Research (Google Scholar & RIS Archive) */}
        <section className="bg-[#F8FAFC] rounded-2xl p-8 md:p-12 border border-outline-variant shadow-warm-xs">
          <div className="mb-8 border-b border-outline-variant pb-4">
            <span className="font-label-sm text-xs text-[#B28A4A] uppercase tracking-widest font-bold block mb-1">
              External Repositories
            </span>
            <h2 className="font-headline-lg text-2xl md:text-3xl text-[#102A43] font-bold">
              Explore More Research
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {/* Google Scholar Card */}
            <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant shadow-warm-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#F0F4F8] text-[#102A43] flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl">school</span>
                </div>
                <h3 className="font-headline-md text-xl text-[#102A43] font-bold mb-2">Google Scholar</h3>
                <p className="font-body-md text-sm text-[#1F2933] leading-relaxed mb-6">
                  For additional publications, citations and earlier research:
                </p>
              </div>
              <a
                href="https://scholar.google.com/scholar?q=%22S.K.+Mohanty%22+RIS+international+trade"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#102A43] text-white px-6 py-3.5 rounded-lg font-label-sm text-xs uppercase font-bold hover:bg-[#0A1C2E] transition-all shadow-warm-xs self-start"
              >
                <span>Search Publications on Google Scholar</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>

            {/* RIS Publication Archive Card */}
            <div className="bg-white p-6 md:p-8 rounded-xl border border-outline-variant shadow-warm-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-lg bg-[#F0F4F8] text-[#102A43] flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl">library_books</span>
                </div>
                <h3 className="font-headline-md text-xl text-[#102A43] font-bold mb-2">RIS Publication Archive</h3>
                <p className="font-body-md text-sm text-[#1F2933] leading-relaxed mb-6">
                  For Professor Mohanty’s institutional publication archive:
                </p>
              </div>
              <a
                href="https://www.ris.org.in/en/publications-dr-sk-mohanty"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#102A43] text-white px-6 py-3.5 rounded-lg font-label-sm text-xs uppercase font-bold hover:bg-[#0A1C2E] transition-all shadow-warm-xs self-start"
              >
                <span>View Publications at RIS</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
