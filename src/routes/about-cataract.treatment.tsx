import { createFileRoute } from "@tanstack/react-router";
import { CataractGuidePage } from "@/components/CataractGuidePage";

export const Route = createFileRoute("/about-cataract/treatment")({
  head: () => ({
    meta: [
      { title: "Cataract Treatment and Surgery Guide" },
      { name: "description", content: "Learn when cataract surgery is recommended, how the cloudy lens is replaced, and what recovery generally involves." },
      { property: "og:title", content: "Cataract Treatment and Surgery Guide" },
      { property: "og:description", content: "A patient-friendly guide to cataract treatment, lens replacement and recovery." },
    ],
  }),
  component: CataractTreatmentPage,
});

function CataractTreatmentPage() {
  return (
    <CataractGuidePage
      eyebrow="Planning clearer vision"
      title="Cataract treatment and surgery"
      introduction="A cataract cannot be removed with medicine, eye drops, exercises or spectacles. Early symptoms may be managed temporarily with an updated prescription and better lighting, but surgery is the definitive treatment when clouding interferes with useful vision."
      sections={[
        { title: "When surgery is considered", description: "There is no single vision-chart number that determines timing. Your ophthalmologist considers safety, independence, work, driving, reading and other priorities alongside examination findings.", points: ["Vision limits daily activities", "Glare makes driving or outdoor mobility unsafe", "The cataract prevents monitoring another eye condition", "Benefits are expected to outweigh individual risks"] },
        { title: "What happens during surgery", description: "Through a small incision, the surgeon removes the cloudy natural lens—usually using phacoemulsification—and places a clear intraocular lens (IOL) in the same capsule. Most procedures use numbing eye drops, take a short time and do not require an overnight stay." },
        { title: "Choosing an intraocular lens", description: "Monofocal lenses provide one main focus, while toric, multifocal, trifocal and extended-depth-of-focus designs address different visual goals. Eye health, astigmatism, night-driving needs, reading habits and budget all matter.", points: ["Monofocal for a chosen primary distance", "Toric to reduce corneal astigmatism", "Multifocal or trifocal for a broader range", "EDOF for distance-to-intermediate continuity"] },
        { title: "Recovery and follow-up", description: "Vision often begins improving within days, although healing and adaptation continue for several weeks. Use prescribed drops, avoid rubbing the eye, attend scheduled reviews and follow activity restrictions given by your surgeon.", points: ["Arrange transport on surgery day", "Use the protective shield as directed", "Keep water, dust and pressure away from the eye", "Report worsening pain, redness or vision promptly"] },
      ]}
      noteTitle="Every operation has benefits and risks"
      note="Your surgeon will explain common temporary effects and uncommon complications in the context of your eye health. The final technology and lens recommendation should follow examination and informed consent."
    />
  );
}