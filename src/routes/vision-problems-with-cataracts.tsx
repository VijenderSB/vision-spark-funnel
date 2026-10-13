import { createFileRoute } from "@tanstack/react-router";
import { CataractGuidePage } from "@/components/CataractGuidePage";
import { pageMeta } from "@/lib/seo";
import bannerImage from "@/assets/banner-cataract-overview.jpg";

export const Route = createFileRoute("/vision-problems-with-cataracts")({
  head: () => pageMeta(
    "Vision Problems Caused by Cataracts: Symptoms & Daily Impact",
    "How cataracts affect vision — blur, glare, halos, faded colours, night-driving difficulty and double vision — and what these changes mean for daily life.",
    "/vision-problems-with-cataracts",
  ),
  component: VisionProblemsPage,
});

function VisionProblemsPage() {
  return (
    <CataractGuidePage
      bannerImage={bannerImage}
      bannerAlt="Illustration of how cataracts change everyday vision"
      eyebrow="Patient education guide"
      title="Vision problems caused by cataracts"
      introduction="Because the cloudy lens scatters light instead of focusing it, cataracts produce a characteristic set of vision problems. They usually develop slowly and painlessly, so many people adapt at first and notice the change only when it starts to interfere with daily activities."
      sections={[
        {
          title: "Blurry or misty vision",
          description: "The most common complaint is a gradual haze, as if looking through a foggy window. Spectacles may stop helping because the problem is inside the eye, not the focusing power of the lens.",
          points: ["Vision stays blurry even with new glasses", "Reading small print becomes harder", "Faces and details look less sharp"],
        },
        {
          title: "Glare, halos and night-driving difficulty",
          description: "Light scattering inside the cloudy lens causes glare from sunlight and oncoming headlights, and halos or starbursts around lights. Many people find night driving uncomfortable or unsafe before they notice much daytime change.",
          points: ["Headlight glare and halos at night", "Discomfort in bright sunlight", "Reduced confidence driving after dark"],
        },
        {
          title: "Faded colours and reduced contrast",
          description: "As the lens yellows, colours can look dull or brownish and contrast between objects and their background drops. This can make steps, kerbs and faces harder to distinguish.",
        },
        {
          title: "Other possible changes",
          description: "Some people notice double vision in one eye, frequent spectacle power changes, or a temporary improvement in near vision (called 'second sight') before vision worsens. Any sudden change, pain or redness is not typical of cataract and needs prompt examination.",
          points: ["Double vision in the affected eye", "Frequent changes in spectacle prescription", "Sudden vision loss, pain or redness are NOT typical cataract symptoms — seek urgent care"],
        },
      ]}
      noteTitle="These symptoms can have other causes too"
      note="Blur, glare and faded colours can also come from the retina, the optic nerve or the surface of the eye. A comprehensive eye examination is the only way to confirm whether a cataract is responsible and whether treating it would restore the vision you have lost."
    />
  );
}
