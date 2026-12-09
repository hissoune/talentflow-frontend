import {
  Bot,
  Search,
  ClipboardCheck,
  ShieldCheck,
  CheckCircle2,
  Users,
} from "lucide-react";

export const landingFeatures = [
  {
    number: "01",
    icon: Bot,
    title: "Intelligent job intake",
    description:
      "Turn an initial job description into structured requirements through an AI-guided conversation.",
  },
  {
    number: "02",
    icon: Search,
    title: "Candidate sourcing",
    description:
      "Discover potential candidates and organize their information around the role's requirements.",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Evidence-based screening",
    description:
      "Evaluate candidate profiles against defined criteria and surface relevant evidence.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Independent evaluation",
    description:
      "Get a separate assessment with structured findings to support recruiter decisions.",
  },
];

export const landingSteps = [
  {
    number: "01",
    title: "Define the role",
    description: "Create a job and let AI help clarify the requirements.",
  },
  {
    number: "02",
    title: "Discover candidates",
    description: "Source and organize candidates relevant to the position.",
  },
  {
    number: "03",
    title: "Evaluate with evidence",
    description: "Screen profiles and review structured evaluation findings.",
  },
  {
    number: "04",
    title: "Make the decision",
    description: "Keep recruiters in control of the final hiring decision.",
  },
];

export const previewStats = [
  { label: "Active jobs", value: "12" },
  { label: "Candidates", value: "248" },
  { label: "In review", value: "36" },
];

export const previewWorkflow = [
  {
    icon: CheckCircle2,
    title: "Job requirements",
    status: "Approved",
    done: true,
  },
  {
    icon: Users,
    title: "Candidate sourcing",
    status: "Completed",
    done: true,
  },
  {
    icon: Search,
    title: "Candidate screening",
    status: "In progress",
    done: false,
  },
  {
    icon: ShieldCheck,
    title: "Independent evaluation",
    status: "Pending",
    done: false,
  },
];