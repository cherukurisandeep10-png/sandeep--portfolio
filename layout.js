import "./globals.css";

export const metadata = {
  title: "Sandeep Chowdary — Sr. Data Engineer | Snowflake · AWS · Cortex AI",
  description:
    "Senior Data Engineer with 6+ years delivering enterprise data warehouse modernization, Snowflake migrations, ELT/CDC pipelines, and Snowflake Cortex AI analytics across healthcare and financial services.",
  keywords: [
    "Sandeep Chowdary",
    "Senior Data Engineer",
    "Snowflake",
    "Snowpark",
    "Cortex AI",
    "AWS",
    "ELT",
    "CDC",
    "Data Warehouse",
    "Healthcare Data",
  ],
  openGraph: {
    title: "Sandeep Chowdary — Sr. Data Engineer",
    description:
      "Snowflake migrations, Cortex AI analytics, and production-grade ELT pipelines for healthcare & financial services.",
    images: ["/images/sandeep-full.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
