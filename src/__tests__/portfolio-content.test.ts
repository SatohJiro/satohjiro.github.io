import { describe, it, expect } from "vitest";
import * as content from "../data/portfolio-content";
import { ui } from "../data/ui-content";
import { siteConfig } from "../config/site";
import { generatePersonJsonLd } from "../config/seo";
import { careerSpan, monthsInclusive } from "../lib/career";

const { caseStudies, experience, stackMatrix, matrixProjects, otherProjects, awards, contact, resumeSkills } = content;

function walk(node: unknown, path: string, visit: (path: string, node: Record<string, unknown>) => void) {
  if (!node || typeof node !== "object") return;
  visit(path, node as Record<string, unknown>);
  for (const [key, value] of Object.entries(node)) walk(value, `${path}.${key}`, visit);
}

const everything = { content, ui, siteConfig, seo: [generatePersonJsonLd("en"), generatePersonJsonLd("vi")] };
const allCopy = JSON.stringify(everything);

describe("bilingual parity", () => {
  it("every localized value is filled in both languages", () => {
    let count = 0;
    walk(everything, "", (path, node) => {
      if (!("en" in node) && !("vi" in node)) return;
      count++;
      for (const lang of ["en", "vi"]) {
        const value = node[lang];
        expect(typeof value === "string" ? value.trim() : value, `${path}.${lang}`).toBeTruthy();
      }
    });
    expect(count).toBeGreaterThan(50);
  });
});

describe("content honesty", () => {
  it("does not present the finished Hero Solutions role as current", () => {
    expect(experience[0].company).toBe("Hero Solutions");
    expect(experience[0].end).toBe("2026-11");
    expect(allCopy).not.toMatch(/Present\b|Hiện tại|Currently (building|developing)/);
  });

  it("makes no unverified metric claims", () => {
    expect(allCopy).not.toMatch(/30\s?%|zero[- ]regression|không phát sinh lỗi/i);
  });

  it("does not claim technologies without evidence", () => {
    expect(allCopy).not.toMatch(
      /\b(Angular|GraphQL|Kubernetes|Redis|Kafka|Cypress|Playwright|Vitest|Jest|Golang|Banking|Flutter|TOEIC)\b/i
    );
  });

  it("does not imply employment at Salesforce or NTT Docomo", () => {
    expect(allCopy).not.toMatch(/(at|tại) (Salesforce|NTT)/);
    expect(experience.map((e) => e.company)).toEqual(["Hero Solutions", "Nexus Zone", "TMA Solutions"]);
  });

  it("never links a project to the bare GitHub profile", () => {
    for (const project of otherProjects) expect(project.href).not.toBe(contact.github);
  });
});

describe("structure", () => {
  it("measures career length from the role dates", () => {
    expect(monthsInclusive("2023-01", "2023-12")).toBe(12);
    expect(monthsInclusive("2024-09", "2026-11")).toBe(27);
    const span = careerSpan(experience);
    expect(span.start).toBe("2023-01");
    expect(span.totalMonths).toBe(47);
    expect(span.segments.map((s) => s.months)).toEqual([12, 8, 27]);
  });

  it("every matrix row points at known projects, with no duplicates", () => {
    const ids = matrixProjects.map((p) => p.id);
    for (const group of stackMatrix) {
      for (const row of group.rows) {
        expect(row.projects.length, row.name).toBeGreaterThan(0);
        expect(new Set(row.projects).size, row.name).toBe(row.projects.length);
        for (const id of row.projects) expect(ids, row.name).toContain(id);
      }
    }
  });

  it("every case study belongs to a listed employer and marks the parts worked on", () => {
    const employers = experience.map((e) => e.company);
    for (const study of caseStudies) {
      expect(employers).toContain(study.company);
      expect(study.layers.some((l) => l.nodes.some((n) => n.mine)), study.id).toBe(true);
    }
  });

  it("every case study link in the experience list resolves", () => {
    const ids = caseStudies.map((s) => s.id);
    const linked = experience.flatMap((e) => e.projects.flatMap((p) => p.caseStudy ?? []));
    expect([...linked].sort()).toEqual([...ids].sort());
  });

  it("keeps the hero description to 20 words", () => {
    for (const text of Object.values(ui.hero.description)) {
      expect(text.split(/\s+/).length).toBeLessThanOrEqual(text === ui.hero.description.vi ? 28 : 20);
    }
  });

  it("lists contact details, awards and resume skills", () => {
    expect(contact.email).toBe("anhnguyen01.dev@gmail.com");
    expect(siteConfig.links.email).toBe(`mailto:${contact.email}`);
    expect(awards).toHaveLength(3);
    expect(resumeSkills.length).toBeGreaterThan(2);
  });
});
