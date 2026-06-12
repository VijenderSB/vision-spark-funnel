import { createFileRoute } from "@tanstack/react-router";
import { CataractGuidePage } from "@/components/CataractGuidePage";

export const Route = createFileRoute("/about-cataract/causes-risk-factors")({
  head: () => ({
    meta: [
      { title: "Cataract Causes and Risk Factors" },
      { name: "description", content: "Understand ageing, diabetes, steroids, eye injury and other factors that can increase cataract risk." },
      { property: "og:title", content: "Cataract Causes and Risk Factors" },
      { property: "og:description", content: "Learn why cataracts form and which health and lifestyle factors may increase risk." },
    ],
  }),
  component: CataractCausesPage,
});

function CataractCausesPage() {
  return (
    <CataractGuidePage
      eyebrow="Understanding cataract risk"
      title="Causes and risk factors"
      introduction="Most cataracts are related to natural ageing. Changes in lens proteins and water balance gradually reduce transparency, although medical conditions, medicines, injury and environmental exposure can influence when cataracts appear."
      sections={[
        { title: "Age-related changes", description: "Age is the strongest risk factor. Cataracts become increasingly common after 60, but the timing and rate of progression differ widely between individuals." },
        { title: "Health and medicine factors", description: "Your complete medical and medicine history helps the ophthalmologist assess risk and plan safe treatment.", points: ["Diabetes, particularly when blood sugar is poorly controlled", "Long-term or high-dose corticosteroid use", "Previous inflammation or surgery inside the eye", "High myopia and some inherited conditions"] },
        { title: "Lifestyle and environmental factors", description: "Smoking, prolonged ultraviolet exposure and significant eye trauma are associated with greater cataract risk. Protective eyewear, smoking cessation and good general health support long-term eye health, although they cannot reverse an existing cataract.", points: ["Smoking and tobacco exposure", "Long-term sunlight and ultraviolet exposure", "Eye injury or occupational trauma", "Family history of earlier cataracts"] },
        { title: "Cataracts in younger people", description: "Cataracts can be present from birth or develop earlier because of genetics, diabetes, injury, inflammation or medication. Any unexplained visual change in a child or younger adult deserves a comprehensive examination." },
      ]}
      noteTitle="Do not stop prescribed medicines without advice"
      note="If you use steroid tablets, inhalers, creams or eye drops, speak with the prescribing clinician. They can balance cataract risk against the condition being treated and arrange monitoring when appropriate."
    />
  );
}