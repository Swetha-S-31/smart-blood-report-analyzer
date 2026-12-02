# Bloodwork Insight Compass

Build a professional, modern, fully responsive healthcare AI web application titled:

# SMART BLOOD REPORT ANALYZER USING AI
### AI for Integrated Bioinformatics and Health Data

**Project purpose:**
Create an AI-powered educational healthcare application that analyses blood-test parameters, identifies unusual values, classifies potential risk patterns, and generates an easy-to-understand report for medical review.

The project is for an undergraduate B.Tech Computer Science and Engineering (Cyber Security) student as part of the Introduction to Computational Biology – AI in Healthcare Ideathon.

## 1. DESIGN AND UI REQUIREMENTS

Create a premium healthcare dashboard with:
- Clean white background with navy blue, teal and light cyan accents.
- Modern medical and scientific illustrations.
- Professional typography and rounded cards.
- Smooth animations and subtle hover effects.
- Responsive layout for desktop, tablet and mobile.
- Easy navigation and visually appealing charts.
- Professional university-level project presentation quality.

Avoid an overly simple or generic template.

## 2. HOME PAGE

Display:
- Project name: Smart Blood Report Analyzer.
- Subtitle: AI-Powered Blood Test Analysis and Health Insights.
- A short introduction explaining the importance of analysing blood-test parameters.
- A prominent "Analyze Blood Report" button.
- A healthcare-themed hero illustration featuring blood cells, medical reports and AI technology.
- Three feature cards:
  1. Intelligent Blood Parameter Analysis.
  2. AI-Based Pattern Classification.
  3. Easy-to-Understand Health Insights.

## 3. BLOOD REPORT INPUT SECTION

Create a form where users can enter sample blood-test values.

Include the following parameters:
- Hemoglobin (Hb)
- RBC Count
- WBC Count
- Platelet Count
- Total Cholesterol
- Blood Glucose
- Hematocrit
- MCV

Provide:
- Input fields with appropriate units.
- Clear labels and brief descriptions.
- Sample data button.
- Reset button.
- Analyze Report button.
- Basic input validation.

Do not request unnecessary personal or identifying information.

## 4. AI ANALYSIS SECTION

Implement a working demonstration of an AI/ML-inspired classification system.

Use a Decision Tree or Random Forest classification approach.

The system should:
- Accept the entered blood-test parameters.
- Validate the input.
- Compare values with configurable reference ranges.
- Identify values outside the configured ranges.
- Display patterns and possible risk categories.
- Explain which parameters contributed to the classification.

## 5. ANALYSIS REPORT

After analysis, display a report including:
- Overall status: Normal / Attention Required / High Risk Pattern.
- A clear disclaimer that this is an educational demonstration and not medical advice or a diagnosis.
- A summary of values outside the reference range.
- Visual charts for selected parameters.
- A parameter-by-parameter breakdown with status indicators.
- An explanation of how the classification was reached.
- Suggested next step: Consult a qualified healthcare professional.
- Option to download or print the report.

Make sure all risk messaging is cautious and non-diagnostic.

## 6. EDUCATIONAL INFORMATION

Include an educational section explaining:
- What blood-test parameters measure.
- Why reference ranges may differ by laboratory, age, sex, and clinical context.
- How AI classification works at a high level.
- Limitations of the demo and why clinical review is essential.

## 7. TECHNICAL REQUIREMENTS

- Use React and TypeScript.
- Use reusable components and clean code.
- Use an interactive charting library if available.
- Make all buttons functional.
- Add sample data for demonstration.
- Ensure accessibility with readable contrast and labels.
- Include loading states and helpful validation messages.
- Do not store sensitive health information.
- Do not present the output as a medical diagnosis.

## 8. IMPORTANT SAFETY REQUIREMENTS

- Display a clear medical disclaimer in the interface.
- Avoid definitive disease diagnosis.
- Use terms such as "potential pattern", "outside reference range", and "requires professional review".
- Do not claim clinical accuracy or replace a doctor.
- Ensure sample data is explicitly labelled as sample/demo data.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/daaa690e-64f7-4638-a479-b79ebf946671).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
