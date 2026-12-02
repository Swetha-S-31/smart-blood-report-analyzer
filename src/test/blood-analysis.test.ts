import { describe, expect, it } from "vitest";

import {
  analyzeBloodReport,
  bloodReportSchema,
  DEMO_SAMPLE,
  formatReferenceRange,
} from "@/lib/blood-analysis";

const validReport = {
  hemoglobin: "13.8",
  rbcCount: "4.7",
  wbcCount: "6.8",
  plateletCount: "260",
  totalCholesterol: "184",
  bloodGlucose: "92",
  hematocrit: "41",
  mcv: "88",
};

describe("educational blood report analysis", () => {
  it("accepts eight numeric values and converts them for analysis", () => {
    const parsed = bloodReportSchema.safeParse(DEMO_SAMPLE);

    expect(parsed.success).toBe(true);
    if (parsed.success) {
      expect(parsed.data.hemoglobin).toBe(11.8);
      expect(parsed.data.totalCholesterol).toBe(218);
    }
  });

  it("rejects missing values and values outside the input safety bounds", () => {
    expect(bloodReportSchema.safeParse({ ...validReport, hemoglobin: "" }).success).toBe(false);
    expect(bloodReportSchema.safeParse({ ...validReport, rbcCount: "-1" }).success).toBe(false);
    expect(bloodReportSchema.safeParse({ ...validReport, plateletCount: "5001" }).success).toBe(false);
  });

  it("keeps values on the configured boundaries within the demonstration range", () => {
    const parsed = bloodReportSchema.parse({ ...validReport, hemoglobin: "12", totalCholesterol: "200" });
    const result = analyzeBloodReport(parsed);

    expect(result.status).toBe("normal");
    expect(result.normalCount).toBe(8);
  });

  it("classifies one or two out-of-range parameters as attention required", () => {
    const parsed = bloodReportSchema.parse({ ...validReport, hemoglobin: "11.8", totalCholesterol: "218" });
    const result = analyzeBloodReport(parsed);

    expect(result.status).toBe("attention");
    expect(result.statusLabel).toBe("Attention required");
    expect(result.parameters.filter((parameter) => parameter.status !== "normal")).toHaveLength(2);
  });

  it("classifies three or more out-of-range parameters as a high risk pattern", () => {
    const parsed = bloodReportSchema.parse({
      ...validReport,
      hemoglobin: "11.8",
      totalCholesterol: "218",
      bloodGlucose: "108",
    });
    const result = analyzeBloodReport(parsed);

    expect(result.status).toBe("high-risk");
    expect(result.statusLabel).toBe("High risk pattern");
    expect(result.classificationExplanation).toContain("3 out-of-range values");
  });

  it("formats cholesterol's one-sided upper boundary explicitly", () => {
    const result = analyzeBloodReport(bloodReportSchema.parse(validReport));
    const cholesterol = result.parameters.find((parameter) => parameter.key === "totalCholesterol");

    expect(cholesterol).toBeDefined();
    if (cholesterol) {
      expect(formatReferenceRange(cholesterol)).toBe("≤ 200 mg/dL");
    }
  });
});