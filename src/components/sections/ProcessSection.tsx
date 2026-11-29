"use client";

import { useState } from "react";

const phases = [
  {
    number: "01",
    title: "Define the problem",
    description: "Understand what the data can actually answer and where the real signal is.",
  },
  {
    number: "02",
    title: "Build and test",
    description: "Start narrow. Get something working, evaluate it honestly, and iterate fast.",
  },
  {
    number: "03",
    title: "Ship to production",
    description: "Data pipelines, models, APIs, cloud infrastructure. Built to run, not just to demo.",
  },
  {
    number: "04",
    title: "Keep it working",
    description: "Monitoring, drift detection, and retraining. A system that degrades quietly is not a system.",
  },
];

const tracks = [
  {
    label: "MLOps",
    color: "text-blue-400",
    border: "border-blue-400/20",
    bg: "bg-blue-400/5",
    dot: "bg-blue-400",
    tools: ["SageMaker Pipelines", "MLflow", "Feature Store", "Model Registry", "Drift Detection", "A/B Testing", "Auto Retraining", "Data Versioning"],
  },
  {
    label: "LLMOps",
    color: "text-[#7c6fcd]",
    border: "border-[#7c6fcd]/20",
    bg: "bg-[#7c6fcd]/5",
    dot: "bg-[#7c6fcd]",
    tools: ["AWS Bedrock", "Strands Agents", "A2A", "MCP", "RAG Pipelines", "LoRA Fine Tuning", "Guardrails", "Eval Frameworks"],
  },
  {
    label: "DevOps",
    color: "text-emerald-400",
    border: "border-emerald-400/20",
    bg: "bg-emerald-400/5",
    dot: "bg-emerald-400",
    tools: ["GitHub Actions", "Terraform", "Docker / ECS", "AWS Lambda", "CloudWatch", "CDK", "S3 / RDS", "IAM / Secrets"],
  },
];

const stack = [
  { category: "Cloud", items: ["AWS Bedrock", "SageMaker", "ECS", "Lambda", "S3", "CloudWatch"] },
  { category: "Agents", items: ["A2A", "MCP", "Strands Agents", "Agentic Memory", "HITL", "Tool Routing"] },
  { category: "LLM", items: ["LoRA", "PEFT", "RLHF", "DPO", "Instruction Tuning", "Eval Frameworks"] },
  { category: "Data", items: ["Snowflake Cortex", "dbt", "Airflow", "Spark", "Pandas", "Feature Store"] },
  { category: "Infra", items: ["Terraform", "Docker", "GitHub Actions", "CDK", "FastAPI", "PostgreSQL"] },
  { category: "Vision", items: ["OpenCV", "YOLO", "Kinesis Video", "Pose Estimation", "DICOM", "PIL"] },
  { category: "Models", items: ["Claude", "Llama 3", "Mistral", "CNN", "XGBoost", "Transformers"] },
  { category: "Math", items: ["Numerical Optimisation", "Signal Processing", "Physics Informed ML", "Probabilistic Modelling", "Time Series", "Geospatial ML"] },
];

export default function ProcessSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="px-6 py-24 border-t border-[#1e1e2e] bg-[#0d0d14]">
      <div className="max-w-5xl mx-auto space-y-16">

        {/* Phase pipeline */}
        <div>
          <div className="text-center mb-12">
            <p className="text-[#7c6fcd] text-xs font-semibold tracking-widest uppercase mb-3">
              My Approach
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How I build things
            </h2>
            <p className="text-[#8888aa] max-w-lg mx-auto leading-relaxed">
              The same process across every project: understand the problem properly, build something real, ship it, and make sure it keeps working.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {phases.map((step, i) => (
              <div key={step.number} className="relative bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl p-6">
                {i < phases.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-2 w-4 h-px bg-[#2a2a3a] z-10" />
                )}
                <div className="text-3xl font-black text-[#1e1e30] mb-4 select-none">{step.number}</div>
                <h3 className="text-white font-semibold text-sm mb-3">{step.title}</h3>
                <p className="text-[#8484a0] text-xs leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical details toggle */}
        <div>
          <button
            onClick={() => setOpen(!open)}
            className="w-full flex items-center justify-between px-5 py-4 bg-[#0a0a0f] border border-[#1e1e2e] hover:border-[#7c6fcd44] rounded-xl transition-colors group"
          >
            <div className="text-left">
              <p className="text-white text-sm font-semibold">For the technical folks</p>
              <p className="text-[#8a8aa8] text-xs mt-0.5">Engineering tracks, tooling, and full stack breakdown</p>
            </div>
            <span className={`text-[#7c6fcd] transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 6l5 5 5-5" />
              </svg>
            </span>
          </button>

          {open && (
            <div className="mt-4 space-y-8">
              {/* Engineering tracks */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tracks.map((track) => (
                  <div key={track.label} className={`rounded-xl border ${track.border} ${track.bg} p-6`}>
                    <div className="flex items-center gap-2 mb-5">
                      <span className={`w-2 h-2 rounded-full ${track.dot}`} />
                      <span className={`text-sm font-bold tracking-wide ${track.color}`}>{track.label}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {track.tools.map((tool) => (
                        <span key={tool} className="bg-[#0a0a0f] border border-[#1e1e2e] text-[#9090b0] text-xs px-2.5 py-1 rounded-md">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Tech stack */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {stack.map((group) => (
                  <div key={group.category} className="bg-[#0a0a0f] border border-[#1e1e2e] rounded-xl p-5">
                    <p className="text-[#7c6fcd] text-xs font-semibold tracking-widest uppercase mb-4">
                      {group.category}
                    </p>
                    <div className="space-y-2">
                      {group.items.map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#2a2a3a] flex-shrink-0" />
                          <span className="text-[#8888aa] text-xs">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
