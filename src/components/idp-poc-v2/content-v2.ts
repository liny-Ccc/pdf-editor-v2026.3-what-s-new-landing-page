// v2-only copy (cverhey PDF review, v3). v1 keeps its own content.ts.
export const benefitsV2 = [
  [
    "Scale Processing Capacity",
    "Automate processing tasks with fleets of digital workers. Process more documents and reduce per-document costs without proportional increases in headcount or infrastructure.",
  ],
  [
    "Reduce Organizational Risk",
    "Fix extraction errors before data moves into downstream business systems with rules-based processing and human-in-the-loop validation. Trace every extracted value with a field-level audit trail.",
  ],
  [
    "Accelerate Time to Value",
    "Reuse workflows across departments, regions, and environments. Reach production faster by starting new rollouts from a workflow you’ve already tested.",
  ],
] as const;
// Card art follows its card when the order changes.
export const benefitKindsV2 = ["workers", "rule", "blueprint"] as const;

export const demoSteps = [
  [
    "See the Full Workflow Live",
    "Walk through Foxit Intelligent Document Processing step by step, from classification and extraction to validation and human review, and see how each stage is configured to fit your process.",
  ],
  [
    "Get Answers Specific to Your Operation",
    "Tell us which documents you process, what data you need, where results should go, and what success looks like for your business.",
  ],
  [
    "Test a Blueprint with Your Documents",
    "Foxit engineers will build a proof of concept to meet your unique requirements. Run it on your documents, review results together and discuss if deployment is right for your business.",
  ],
] as const;

export const featuresV2 = [
  [
    "Workflow Blueprints",
    "Define how your document processes run, including intake, classification, extraction, validation, review, and output mapping. Test workflows with sample documents and reuse them across environments.",
  ],
  [
    "Classification & Extraction",
    "Classify, split, and OCR incoming documents. Extract and normalize fields into structured information.",
  ],
  [
    "Digital Workers",
    "Assign each processing step to a digital worker powered by an LLM, an SLM or a deterministic parser. Swap the engine behind a step without rebuilding the workflow.",
  ],
  [
    "Rules-Based Validation",
    "Check extracted information against business rules and confidence thresholds. Documents with the same extracted values always follow the same path within a workflow version.",
  ],
  [
    "Human Review & Exception Routing",
    "Route flagged values to human reviewers who edit, approve, reject, or escalate. Each decision joins the audit trail.",
  ],
  [
    "Field-Level Audit Trail",
    "Trace each extracted value to its source page, confidence score, and correction history. See which workflow produced each result, and export a document’s full record for compliance review.",
  ],
  [
    "Output Mapping",
    "Map each validated field to the matching field in your ERP, CRM, or content management system. Foxit IDP delivers the data by API or webhook once a document passes validation or review.",
  ],
  [
    "Workflow Monitoring",
    "Check the status of each digital worker and see which workflows depend on it. Review every exception alongside the rule or threshold it failed.",
  ],
  [
    "Flexible Deployment",
    "Deploy Foxit IDP in the cloud, on-premises, or in a hybrid environment. Role-based access controls and tenant isolation separate each client’s documents, workflows, and storage.",
  ],
] as const;

export const workloadsV2 = [
  [
    "Recurring Document Operations",
    "Classify incoming business documents, extract and validate key fields, and pass the data to downstream systems.",
  ],
  [
    "Backfile Conversion",
    "Convert a defined collection of scanned or historical records into structured data using project-specific rules and review thresholds.",
  ],
  [
    "High-Stakes Processing",
    "Require a person to verify selected values before your organization acts, such as approving a claim or financial record.",
  ],
] as const;
