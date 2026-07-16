import { BeautyQuiz } from "@/components/quiz/BeautyQuiz";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = buildMetadata({
  title: "Beauty Quiz",
  path: "/quiz",
  description:
    "Take the LUMIÈRE beauty quiz — a ten-step consultation that builds a personalized routine tailored entirely to you.",
});

export default function QuizPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Beauty Quiz", url: "/quiz" },
        ])}
      />
      <BeautyQuiz />
    </>
  );
}
