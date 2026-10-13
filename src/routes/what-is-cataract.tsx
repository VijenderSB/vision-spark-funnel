import { createFileRoute } from "@tanstack/react-router";
import { CataractGuidePage } from "@/components/CataractGuidePage";
import { pageMeta } from "@/lib/seo";
import bannerImage from "@/assets/banner-cataract-overview.jpg";

export const Route = createFileRoute("/what-is-cataract")({
  head: () => pageMeta(
    "What Is a Cataract? Causes, Symptoms & Treatment Options",
    "A plain-language explanation of what a cataract is, why it develops, how it affects vision and the treatment options an ophthalmologist may discuss.",
    "/what-is-cataract",
  ),
  component: WhatIsCataractPage,
});

function WhatIsCataractPage() {
  return (
    <CataractGuidePage
      bannerImage={bannerImage}
      bannerAlt="Illustration of a cloudy cataract lens compared with clear vision"
      eyebrow="Patient education guide"
      title="What is a cataract?"
      introduction="A cataract is a clouding of the eye's natural lens. The lens sits behind the coloured part of the eye and normally focuses light sharply onto the retina. When it becomes cloudy, light is scattered and vision turns hazy, dim or less colourful. Cataracts are very common with increasing age and are treatable."
      sections={[
        {
          title: "Why cataracts develop",
          description: "Most cataracts are age-related: proteins in the lens gradually change and clump together. Cataracts can also develop after an eye injury, with long-term steroid use, with conditions such as diabetes, or occasionally from birth. They are not a film growing over the eye and cannot spread from one eye to the other, though both eyes are often affected at different rates.",
          points: ["Age-related change is the most common cause", "Diabetes and steroid medicines can accelerate clouding", "Eye injury or inflammation can trigger earlier cataract", "Cataracts are not caused by reading or screen use"],
        },
        {
          title: "Common symptoms",
          description: "Cataracts usually develop slowly and painlessly. Typical changes include blurred or misty vision, glare and halos around lights, difficulty with night driving, colours looking faded or yellowed, and frequent changes in spectacle prescription.",
          points: ["Cloudy or blurred vision", "Glare from headlights and sunlight", "Faded or yellowed colours", "Frequent spectacle power changes"],
        },
        {
          title: "Treatment options",
          description: "Early on, updated spectacles and brighter lighting may be enough. When the cataract interferes with daily activities, surgery is the only effective treatment: the cloudy lens is removed and replaced with a clear artificial lens (an intraocular lens, or IOL). The timing of surgery depends on how much the cataract affects your life, not on the cataract reaching a particular stage.",
          points: ["Glasses can help in early stages only", "Surgery replaces the cloudy lens with an IOL", "Modern surgery is usually a day-care procedure", "Your ophthalmologist confirms whether cataract is the main cause of your symptoms"],
        },
      ]}
      noteTitle="When should you get your eyes checked?"
      note="If you notice persistent blur, glare or faded colours, a comprehensive eye examination can confirm whether a cataract is responsible and whether surgery would help. Only an examining ophthalmologist can advise on timing and lens choice for your eyes."
    />
  );
}
