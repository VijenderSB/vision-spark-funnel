import { createFileRoute } from "@tanstack/react-router";
import { CataractGuidePage } from "@/components/CataractGuidePage";

export const Route = createFileRoute("/about-cataract/diagnosis")({
  head: () => ({
    meta: [
      { title: "Cataract Diagnosis and Eye Tests" },
      { name: "description", content: "See how ophthalmologists diagnose cataracts and assess the cornea, retina, eye pressure and lens power before surgery." },
      { property: "og:title", content: "Cataract Diagnosis and Eye Tests" },
      { property: "og:description", content: "What to expect during cataract assessment and pre-surgery measurements." },
    ],
  }),
  component: CataractDiagnosisPage,
});

function CataractDiagnosisPage() {
  return (
    <CataractGuidePage
      eyebrow="Your clinical assessment"
      title="How cataracts are diagnosed"
      introduction="Diagnosis combines your symptoms with a complete eye examination. The goal is not only to confirm lens clouding, but also to check whether the cornea, retina, optic nerve or another condition contributes to reduced vision."
      sections={[
        { title: "Vision and refraction", description: "You read an eye chart at different distances and the examiner checks whether a new spectacle prescription improves clarity. Contrast and glare testing may be added when symptoms are most noticeable in bright or low-light settings." },
        { title: "Microscope and dilated examination", description: "A slit-lamp microscope reveals the cataract's type, position and density. Dilating drops widen the pupil so the ophthalmologist can examine the retina and optic nerve at the back of the eye.", points: ["Visual acuity and refraction", "Slit-lamp lens examination", "Eye-pressure measurement", "Dilated retina and optic-nerve assessment"] },
        { title: "Measurements before surgery", description: "If surgery is appropriate, optical biometry measures eye length and corneal curvature to calculate the intraocular lens power. Corneal topography, macular OCT and other scans may be recommended for premium or toric lens planning.", points: ["Optical biometry for IOL power", "Corneal mapping for astigmatism", "Macular OCT when retinal detail is needed", "Lifestyle discussion to define vision goals"] },
        { title: "Preparing for the appointment", description: "Bring your current glasses, medicine list, previous eye reports and insurance or panel information. Dilating drops can blur near vision and increase light sensitivity for several hours, so arrange transport if advised." },
      ]}
      noteTitle="The examination guides realistic expectations"
      note="Conditions such as glaucoma, corneal disease or macular degeneration can limit the final result even when cataract surgery is successful. Identifying them early supports safer planning and a clearer discussion of likely outcomes."
    />
  );
}