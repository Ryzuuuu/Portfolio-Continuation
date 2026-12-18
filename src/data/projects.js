// `color` picks the card's art treatment: "coral", "blue" or "yellow".
// `repo` and `demo` are optional; a card links to its repo, else its demo, else nothing.
export const projects = [
  {
    id: "cashloop",
    type: "ERP ANALYTICS · ORDER-TO-CASH",
    title: "CashLoop",
    description:
      "Order-to-Cash process intelligence. Reads ERP orders, deliveries, invoices and payments, flags where they disagree, mines how orders really flow, and routes each break through AI triage with human approval.",
    impact: "9 O2C controls · DSO and AR aging KPIs · 76 tests · live on Vercel",
    color: "blue",
    tags: ["FastAPI", "Next.js", "LangGraph"],
    mark: "C$",
    repo: "https://github.com/Ryzuuuu/cashloop",
  },
  {
    id: "midas-core",
    type: "BACKEND · PAYMENTS",
    title: "Midas Core",
    description:
      "Kafka payments service in Java 17 and Spring Boot, built on JPMorgan Chase Forage starter code. Row locks taken in ascending id order so opposite transfers can't deadlock; redelivered messages are no-ops.",
    impact: "200-transfer race test · 23 tests in GitHub Actions CI · BigDecimal money",
    color: "yellow",
    tags: ["Java 17", "Spring Boot", "Kafka"],
    mark: "M",
    repo: "https://github.com/Ryzuuuu/forage-midas",
  },
  {
    id: "nirmaan",
    type: "AI · CLOUD BACKEND",
    title: "Nirmaan",
    description:
      "AI verification for home loan instalment releases. Gemini on Vertex AI, with a rules engine that decides release, hold or engineer review; FastAPI on Cloud Run with Pub/Sub workers, Firestore and BigQuery.",
    impact: "Top 15 of 137 teams · Google Startup Buildathon 2026 · 34 tests",
    color: "coral",
    tags: ["Vertex AI", "FastAPI", "Cloud Run"],
    mark: "N.",
    demo: "https://youtu.be/YvKJ22P5ze4",
  },
  {
    id: "shortlist",
    type: "B2B SAAS · TYPESCRIPT",
    title: "Shortlist",
    description:
      "Multi-tenant SaaS for AI-assisted CV screening. One policy check on every route plus tenant-scoped SQL; AI claims stay hidden unless the quote appears in the CV.",
    impact: "324 tests · PostgreSQL on Neon · Drizzle",
    color: "blue",
    tags: ["TypeScript", "Next.js", "PostgreSQL"],
    mark: "SL",
    repo: "https://github.com/Ryzuuuu/Shortlist",
  },
  {
    id: "storesight",
    type: "COMPUTER VISION · BACKEND",
    title: "StoreSight",
    description:
      "Turns CCTV footage into store analytics: conversion funnels, heatmaps, and anomaly alerts.",
    impact: "YOLOv8 + ByteTrack · idempotent events · 80%+ pytest coverage",
    color: "coral",
    tags: ["YOLOv8", "ByteTrack", "FastAPI"],
    mark: "S",
    repo: "https://github.com/Ryzuuuu/StoreSight",
  },
  {
    id: "parabridge",
    type: "OPEN SOURCE · BIM / CAD",
    title: "ParaBridge",
    description: "Parametric bridge substructures and IFC4 BIM export for IIT Bombay's Osdag.",
    impact: "5 CAD builders · IFC4 elements validated · OpenCASCADE fixes",
    color: "blue",
    tags: ["PythonOCC", "IfcOpenShell", "Python"],
    mark: "P.",
    repo: "https://github.com/Ryzuuuu/ParaBridge",
  },
];
