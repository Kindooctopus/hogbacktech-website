export type ConsultingService = {
  id: string;
  title: string;
  summary: string;
  includes: string[];
  delivers: string[];
};

export const consultingPractice = {
  eyebrow: "Consulting",
  title: "Planning grounded in the work",
  lead:
    "Data-driven planning, risk assessment, and strategic consulting for fire departments, fire districts, emergency service agencies, and local governments. Recommendations are written so they can be implemented in the field, presented to a governing board, and used for grants, accreditation, and the next planning cycle.",
  leadership:
    "Engagements are led by an active fire service executive with experience managing emergency services organizations, carrying strategic initiatives, and presenting findings to elected officials and governing boards.",
  tie:
    "The same operational judgment goes into the software Hogback builds. A risk assessment, standards of cover, or wildfire plan can continue in the maps, documents, satellite context, and custom tools the agency keeps using.",
};

/** The three practices that lead the homepage. */
export const featuredConsulting: ConsultingService[] = [
  {
    id: "community-risk",
    title: "Community risk assessments and risk reduction",
    summary:
      "A clear picture of community hazards, who is most exposed, where service demand falls, and what the agency can do about it.",
    includes: [
      "Population, demographic, and vulnerable-population analysis",
      "Incident and call-demand analysis",
      "GIS spatial analysis and critical infrastructure",
      "Fire, EMS, rescue, hazardous materials, and natural-hazard risk",
      "Risk ranking and a community risk reduction program, including the five E's",
      "Performance measures and a multi-year implementation plan",
    ],
    delivers: [
      "Community risk assessment report and executive summary",
      "GIS maps and exhibits",
      "Presentation to the governing board and stakeholders",
    ],
  },
  {
    id: "standards-of-cover",
    title: "Standards of cover and deployment analysis",
    summary:
      "How the system actually performs: response, travel, staffing, and where units and stations should sit as the community grows.",
    includes: [
      "Response time, travel time, and unit-hour utilization",
      "Critical task, deployment, staffing, and resource analysis",
      "Service levels benchmarked to NFPA and industry practice, consistent with CPSE methods",
      "GIS coverage, station location, and apparatus deployment modeling",
      "Coverage gaps and future station planning",
    ],
    delivers: [
      "Standards of cover report",
      "Deployment recommendations and performance metrics",
      "Growth and future-station considerations",
    ],
  },
  {
    id: "strategy-wildfire",
    title: "Strategic planning and wildfire resilience",
    summary:
      "Facilitated strategy for the organization, and wildfire planning for the communities, districts, and counties that need it.",
    includes: [
      "Workshops, stakeholder engagement, and board or executive retreats",
      "Mission, vision, values, SWOT, goals, and an implementation roadmap",
      "Community wildfire protection plans and wildfire risk assessments",
      "Vulnerable populations, critical infrastructure, and mitigation strategy",
      "GIS mapping and grant-ready preparedness",
    ],
    delivers: [
      "Strategic plan and implementation roadmap",
      "Community wildfire protection plan or resilience strategy",
      "Maps, exhibits, and a presentation the board can adopt",
    ],
  },
];

export const additionalConsulting: ConsultingService[] = [
  {
    id: "master-planning",
    title: "Emergency services master planning",
    summary:
      "Long-range planning for a community and a service system that are both changing.",
    includes: [
      "Future growth and service-demand forecasting",
      "Capital improvement, apparatus, and facilities planning",
      "Staffing and organizational development",
      "Financial and operational considerations",
    ],
    delivers: ["Master plan", "Capital and staffing recommendations"],
  },
  {
    id: "capability",
    title: "Operational capability and gap assessments",
    summary:
      "An independent look at service delivery, capacity, and what the organization will need next.",
    includes: [
      "Organizational and service-capacity assessment",
      "Resource capability and stakeholder interviews",
      "Benchmarking and gap identification",
    ],
    delivers: ["Findings report", "Operational improvement recommendations"],
  },
  {
    id: "accreditation",
    title: "Accreditation readiness",
    summary:
      "Preparation for agencies that want the assessment, the evidence, and the strategy to line up.",
    includes: [
      "Readiness review and self-assessment support",
      "Risk assessment integrated with performance benchmarking",
      "Evidence documentation and strategic alignment",
    ],
    delivers: ["Readiness findings", "A practical evidence and performance path"],
  },
  {
    id: "grants",
    title: "Grant-supported planning",
    summary:
      "Studies and plans scoped so they can be funded, not only adopted.",
    includes: [
      "FEMA Fire Prevention and Safety, and SAFER",
      "Community Wildfire Defense Grants",
      "State resilience grants and hazard mitigation funding",
      "Regional, state, and local public safety initiatives",
    ],
    delivers: ["A scope that matches the funding program", "Products the grant can stand on"],
  },
];

export const consultingReasons = [
  "Active fire service leadership",
  "Recommendations a crew and a board can both use",
  "GIS, incident data, and the software behind the maps",
  "Reports suitable for grants, accreditation, and adoption",
  "Rural, suburban, and combination departments",
];
