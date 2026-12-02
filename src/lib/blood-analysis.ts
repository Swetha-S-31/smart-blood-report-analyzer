import { z } from "zod";

export const parameterDefinitions = [
  {
    key: "hemoglobin",
    label: "Hemoglobin (Hb)",
    shortLabel: "Hb",
    unit: "g/dL",
    low: 12,
    high: 17.5,
    inputMax: 40,
    example: "13.8",
    helper: "Oxygen-carrying protein in red blood cells.",
  },
  {
    key: "rbcCount",
    label: "RBC count",
    shortLabel: "RBC",
    unit: "million/µL",
    low: 4,
    high: 5.8,
    inputMax: 20,
    example: "4.7",
    helper: "Number of red blood cells in a sample.",
  },
  {
    key: "wbcCount",
    label: "WBC count",
    shortLabel: "WBC",
    unit: "×10³/µL",
    low: 4,
    high: 11,
    inputMax: 500,
    example: "6.8",
    helper: "Number of white blood cells in a sample.",
  },
  {
    key: "plateletCount",
    label: "Platelet count",
    shortLabel: "Platelets",
    unit: "×10³/µL",
    low: 150,
    high: 450,
    inputMax: 5000,
    example: "260",
    helper: "Cell fragments involved in blood clotting.",
  },
  {
    key: "totalCholesterol",
    label: "Total cholesterol",
    shortLabel: "Cholesterol",
    unit: "mg/dL",
    low: null,
    high: 200,
    inputMax: 3000,
    example: "184",
    helper: "A blood lipid measurement; interpretation uses clinical context.",
  },
  {
    key: "bloodGlucose",
    label: "Blood glucose",
    shortLabel: "Glucose",
    unit: "mg/dL",
    low: 70,
    high: 99,
    inputMax: 3000,
    example: "92",
    helper: "Demo interval assumes a fasting sample.",
  },
  {
    key: "hematocrit",
    label: "Hematocrit",
    shortLabel: "Hct",
    unit: "%",
    low: 36,
    high: 52,
    inputMax: 100,
    example: "41",
    helper: "Share of blood volume made up by red blood cells.",
  },
  {
    key: "mcv",
    label: "MCV",
    shortLabel: "MCV",
    unit: "fL",
    low: 80,
    high: 100,
    inputMax: 250,
    example: "88",
    helper: "Average size of red blood cells.",
  },
] as const;

export type ParameterKey = (typeof parameterDefinitions)[number]["key"];
export type ReportDraft = Record<ParameterKey, string>;

function numericValue(maximum: number) {
  return z
    .string()
    .trim()
    .min(1, "Enter a value.")
    .regex(/^\d+(?:\.\d{1,2})?$/, "Use a number with up to 2 decimal places.")
    .transform(Number)
    .pipe(
      z
        .number()
        .finite()
        .min(0, "Value must be zero or higher.")
        .max(maximum, `For this demonstration, enter a value at or below ${maximum}.`),
    );
}

export const bloodReportSchema = z.object({
  hemoglobin: numericValue(40),
  rbcCount: numericValue(20),
  wbcCount: numericValue(500),
  plateletCount: numericValue(5000),
  totalCholesterol: numericValue(3000),
  bloodGlucose: numericValue(3000),
  hematocrit: numericValue(100),
  mcv: numericValue(250),
});

export type ReportValues = z.infer<typeof bloodReportSchema>;

export const EMPTY_REPORT: ReportDraft = {
  hemoglobin: "",
  rbcCount: "",
  wbcCount: "",
  plateletCount: "",
  totalCholesterol: "",
  bloodGlucose: "",
  hematocrit: "",
  mcv: "",
};

export const DEMO_SAMPLE: ReportDraft = {
  hemoglobin: "11.8",
  rbcCount: "4.7",
  wbcCount: "6.8",
  plateletCount: "260",
  totalCholesterol: "218",
  bloodGlucose: "92",
  hematocrit: "41",
  mcv: "88",
};

export type ParameterStatus = "normal" | "below" | "above";

export type AnalyzedParameter = (typeof parameterDefinitions)[number] & {
  value: number;
  status: ParameterStatus;
  statusLabel: string;
};

export interface AnalysisResult {
  parameters: AnalyzedParameter[];
  normalCount: number;
  status: "normal" | "attention" | "high-risk";
  statusLabel: string;
  patternExplanation: string;
  classificationExplanation: string;
}

export function formatReferenceRange(parameter: {
  low: number | null;
  high: number | null;
  unit: string;
}): string {
  if (parameter.low === null && parameter.high !== null) {
    return `≤ ${parameter.high} ${parameter.unit}`;
  }
  if (parameter.high === null && parameter.low !== null) {
    return `≥ ${parameter.low} ${parameter.unit}`;
  }
  if (parameter.low !== null && parameter.high !== null) {
    return `${parameter.low}–${parameter.high} ${parameter.unit}`;
  }
  return `No configured interval (${parameter.unit})`;
}

export function analyzeBloodReport(values: ReportValues): AnalysisResult {
  const parameters = parameterDefinitions.map((parameter): AnalyzedParameter => {
    const value = values[parameter.key];
    const status: ParameterStatus = parameter.low !== null && value < parameter.low
      ? "below"
      : parameter.high !== null && value > parameter.high
        ? "above"
        : "normal";

    return {
      ...parameter,
      value,
      status,
      statusLabel: status === "normal" ? "Within demo range" : status === "below" ? "Below demo range" : "Above demo range",
    };
  });

  const outside = parameters.filter((parameter) => parameter.status !== "normal");
  const belowCount = parameters.filter((parameter) => parameter.status === "below").length;
  const aboveCount = parameters.filter((parameter) => parameter.status === "above").length;
  const status: AnalysisResult["status"] = outside.length === 0
    ? "normal"
    : outside.length < 3
      ? "attention"
      : "high-risk";
  const statusLabel = status === "normal"
    ? "Within demo ranges"
    : status === "attention"
      ? "Attention required"
      : "High risk pattern";
  const patternExplanation = outside.length === 0
    ? "All entered values fall within the simplified ranges configured for this educational demonstration."
    : `${outside.length} of 8 entered values fall outside a demonstration range (${belowCount} below and ${aboveCount} above). This is a potential pattern for educational review, not a diagnosis or clinical risk estimate.`;
  const classificationExplanation = outside.length === 0
    ? "The rule-based demonstration found zero values outside its configured ranges, so the result maps to ‘Within demo ranges’."
    : `${outside.length} out-of-range value${outside.length === 1 ? "" : "s"} contributed one point each. This transparent demo maps 1–2 points to ‘Attention required’ and 3 or more to ‘High risk pattern’. The thresholds are illustrative and are not clinically validated.`;

  return {
    parameters,
    normalCount: parameters.length - outside.length,
    status,
    statusLabel,
    patternExplanation,
    classificationExplanation,
  };
}