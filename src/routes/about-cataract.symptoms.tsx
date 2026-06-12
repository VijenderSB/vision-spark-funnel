import { createFileRoute } from "@tanstack/react-router";
import { CataractGuidePage } from "@/components/CataractGuidePage";

export const Route = createFileRoute("/about-cataract/symptoms")({
  head: () => ({
    meta: [
      { title: "Cataract Signs and Symptoms" },
      { name: "description", content: "Learn common cataract symptoms including cloudy vision, glare, halos, faded colours and frequent prescription changes." },
      { property: "og:title", content: "Cataract Signs and Symptoms" },
      { property: "og:description", content: "Recognise the common visual changes caused by cataracts and know when to seek care." },
    ],
  }),
  component: CataractSymptomsPage,
});

function CataractSymptomsPage() {
  return (
    <CataractGuidePage
      eyebrow="Recognising visual changes"
      title="Signs and symptoms of cataract"
      introduction="Cataract symptoms are often painless and gradual. Because the brain adapts to slow changes, people may not realise how much clarity they have lost until reading, night driving or recognising faces becomes difficult."
      sections={[
        { title: "Common symptoms", description: "Symptoms vary with the type and location of the cataract, but the following changes are frequently reported.", points: ["Cloudy, blurred or dim vision", "Glare from headlights or bright sunlight", "Halos around lights, especially at night", "Colours appearing faded or yellowed", "Needing brighter light to read", "Frequent changes in spectacle power", "Double vision in one eye", "Reduced contrast in low light"] },
        { title: "How daily life may be affected", description: "Cataracts can make it harder to judge steps, read medicine labels, work on a screen or drive safely after dark. Some people stop hobbies or avoid going out because vision feels less dependable." },
        { title: "Symptoms that need urgent attention", description: "Sudden vision loss, severe eye pain, flashes, a new shower of floaters, a dark curtain in the visual field, marked redness or injury are not typical gradual cataract symptoms and require prompt eye care." },
      ]}
      noteTitle="A symptom check cannot confirm a cataract"
      note="Similar changes can occur with dry eye, glaucoma, retinal disease or an incorrect spectacle prescription. A dilated eye examination is the reliable way to identify the cause."
    />
  );
}