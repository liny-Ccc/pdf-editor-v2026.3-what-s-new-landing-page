export const benefits = [
  [
    "Accelerate Time to Value",
    "Manual validation and rigid templates can stall document pipelines and delay decisions. AI-powered extraction handles varied formats, while reusable Workflow Blueprints shorten setup and help your team see a return on automation sooner.",
  ],
  [
    "Scale Document Operations",
    "Growing document volumes demand more staff time and budget. Digital Workers automate repeatable tasks to lower per-document costs and expand processing capacity without proportional increases in headcount or infrastructure.",
  ],
  [
    "Reduce Organizational Risk",
    "Extraction errors can affect approvals, reporting, and customer decisions. Rules-based processing and human-in-the-loop validation help teams catch and correct errors before data moves into downstream business systems.",
  ],
];
export const steps = [
  [
    "Define Your Use Case",
    "Tell us which documents you process, what data you need, where results should go, and what success looks like. Together, we agree on the evaluation scope and document volume.",
  ],
  [
    "Configure Your Workflow",
    "Foxit helps create a customer-specific Workflow Blueprint with classification, extraction, validation rules, and exception-routing logic. Approved participants receive access to the configured evaluation.",
  ],
  [
    "Test with Your Documents",
    "Run an agreed set of documents through the workflow. Review field values, validation outcomes, and exceptions, and test additional approved samples within the evaluation scope.",
  ],
  [
    "Review Results and Next Steps",
    "Review data quality, validation outcomes, and workflow fit against your agreed success criteria. Discuss production volume, integrations, oversight, and rollout requirements to plan the next step toward a potential deployment.",
  ],
];
export const features = [
  [
    "Workflow Blueprints",
    "Configure processing steps around a defined use case. Reusable configurations and version tracking help teams refine and maintain their workflows.",
  ],
  [
    "Intelligent Classification & Extraction",
    "Classify and split documents, apply OCR, and extract and normalize fields into structured information.",
  ],
  [
    "Rules-Based Validation",
    "Check extracted information against business rules and use confidence signals to route results for further review.",
  ],
  [
    "Human Review & Exception Routing",
    "Bring your people into Foxit IDP, by design, to review, resolve exceptions, and make your business-critical decisions.",
  ],
  [
    "Digital Workers",
    "Coordinate document-processing tasks with Digital Workers and interchangeable engines configured around workflow requirements.",
  ],
  [
    "Field-Level Audit Trail",
    "Trace values to source references with field-level provenance and an audit trail of processing and review decisions.",
  ],
  [
    "Flexible Deployment & Access",
    "Deploy in the cloud, on-premises, or hybrid, with role-based access and tenant isolation based on your requirements.",
  ],
  [
    "Integration & Workflow Monitoring",
    "Explore output mapping and integration paths to business systems, with observability to inspect processing activity and exceptions.",
  ],
];
export const workloads = [
  [
    "Recurring Document Operations",
    "Evaluate incoming business documents that need consistent classification, data extraction, validation, and handoff to another system.",
  ],
  [
    "Backfile Conversion",
    "Assess a defined collection of scanned or historical records with project-specific rules, review thresholds, and structured outputs.",
  ],
  [
    "High-Stakes Processing",
    "Test workflows where a person must verify selected values before the organization takes an action, such as approving a claim or financial record.",
  ],
];
export const faqs = [
  [
    "What is included in a Foxit IDP Proof of Concept?",
    "A Foxit IDP Proof of Concept includes a guided assessment of one business document workflow, configuration of a customer-specific Workflow Blueprint, and testing against an agreed document sample set. You define the success criteria, and Foxit specialists process your sample, review extracted data and exceptions, and share results with you. Assuming success, we can expand scope or discuss technical requirements for possible commercial deployment.",
  ],
  [
    "Can we test Foxit IDP with our own documents?",
    "Yes, a Foxit IDP Proof of Concept can use representative documents from your organization after Foxit confirms the document types, evaluation scope, and approved transfer process. Foxit works with your team to establish access, data handling, and hosting requirements before testing. Available capabilities depend on the agreed configuration.",
  ],
  [
    "How many documents can we process during a Foxit IDP Proof of Concept?",
    "Foxit IDP Proof of Concept processing volumes are agreed individually for each customer. Foxit and the evaluation team define a sample-document volume, use case, and success criteria before testing. The greater the volume and variability of the documents you provide, the better we can assess how well the workflow meets your success criteria. Expected production volumes are discussed separately to plan for future needs. Requests to expand testing are reviewed with a Foxit specialist.",
  ],
  [
    "Is a Foxit IDP Proof of Concept free?",
    "Most Foxit IDP Proofs of Concept are provided at no cost. Existing Foxit customers also receive loyalty consideration. Foxit confirms the scope with your team before work begins, including any fees for larger evaluations.",
  ],

  [
    "Is Foxit IDP available to purchase?",
    "Yes, Foxit IDP is available to purchase. We recommend starting with a demo and a Proof of Concept so your team can review extraction quality, validation outcomes, and workflow fit before committing to deployment. Foxit specialists can discuss evaluation results, deployment requirements, and licensing options with your team.",
  ],
];
export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};
