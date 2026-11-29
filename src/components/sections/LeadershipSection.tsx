const clusters = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
      </svg>
    ),
    title: "End to End Delivery",
    color: "text-[#7c6fcd]",
    border: "border-[#7c6fcd22]",
    items: [
      "12+ years delivering enterprise AI and data platforms end to end",
      "Full project lifecycle ownership: discovery through production and ongoing ops",
      "Roadmap definition, sprint planning and milestone management",
      "Budget ownership and resource allocation across engineering teams",
      "Risk identification, escalation and mitigation in live production environments",
      "Coordinating parallel workstreams across data, ML, infrastructure and product",
    ],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
    title: "Client and Stakeholder",
    color: "text-emerald-400",
    border: "border-emerald-400/20",
    items: [
      "Executive and C suite presentations translating AI complexity into business outcomes",
      "Requirements gathering across engineering, legal, compliance and operations",
      "Managing external vendors, platform partners and cloud provider relationships",
      "Facilitating workshops with cross functional teams to align on AI adoption",
      "Building business cases for AI investment with measurable success criteria",
      "Communicating progress, risks and trade offs to senior leadership and board level stakeholders",
    ],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "Team Leadership",
    color: "text-blue-400",
    border: "border-blue-400/20",
    items: [
      "Led and mentored ML and data engineering teams in enterprise settings",
      "Driving architecture decisions and technical standards across teams",
      "Onboarding and upskilling engineers new to AI and cloud platforms",
      "Cross-functional collaboration with product, security, legal and operations",
      "DeepLearning.AI community mentor supporting engineers in applied ML",
      "Defining hiring criteria and contributing to technical interview processes",
    ],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Strategic Advisory",
    color: "text-amber-400",
    border: "border-amber-400/20",
    items: [
      "AI adoption strategy: identifying where AI moves the needle vs where it adds noise",
      "Build vs buy analysis for AI tooling, platforms and infrastructure",
      "Enterprise AI maturity assessment and capability gap analysis",
      "Shaping technical direction from proof of concept through to scaled production",
      "Presenting AI roadmap options to general managers and technology leads",
      "Navigating compliance, data governance and responsible AI requirements",
    ],
  },
];

export default function LeadershipSection() {
  return (
    <section className="px-6 py-24 border-t border-[#1e1e2e]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-[#7c6fcd] text-xs font-semibold tracking-widest uppercase mb-3">
            Beyond the Code
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Delivery, leadership and client impact
          </h2>
          <p className="text-[#8888aa] max-w-xl mx-auto leading-relaxed">
            12+ years of enterprise experience means technical depth paired with the
            communication, leadership and delivery skills to get complex AI initiatives across the line.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {clusters.map((cluster) => (
            <div
              key={cluster.title}
              className={`bg-[#0d0d16] border ${cluster.border} rounded-xl p-6`}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className={cluster.color}>{cluster.icon}</span>
                <h3 className={`text-sm font-bold tracking-wide ${cluster.color}`}>
                  {cluster.title}
                </h3>
              </div>
              <div className="space-y-2.5">
                {cluster.items.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <span className={`${cluster.color} mt-0.5 shrink-0 text-xs`}>›</span>
                    <span className="text-[#8888aa] text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
