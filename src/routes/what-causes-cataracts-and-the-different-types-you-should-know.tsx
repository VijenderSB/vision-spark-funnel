import { createFileRoute } from "@tanstack/react-router";
import { CataractGuidePage } from "@/components/CataractGuidePage";
import { pageMeta } from "@/lib/seo";
import bannerImage from "@/assets/banner-cataract-overview.jpg";

export const Route = createFileRoute("/what-causes-cataracts-and-the-different-types-you-should-know")({
  head: () => pageMeta(
    "What Causes Cataracts? The Different Types You Should Know",
    "Learn what causes cataracts — age, diabetes, steroids, injury and more — and the main types: nuclear, cortical, posterior subcapsular and congenital.",
    "/what-causes-cataracts-and-the-different-types-you-should-know",
  ),
  component: CataractCausesTypesPage,
});

function CataractCausesTypesPage() {
  return (
    <CataractGuidePage
      bannerImage={bannerImage}
      bannerAlt="Illustration showing how different cataract types cloud the natural lens"
      eyebrow="Patient education guide"
      title="What causes cataracts, and the different types"
      introduction="Cataracts form when the normally clear proteins of the eye's natural lens change and clump together. Different causes tend to produce different patterns of clouding, and doctors often name a cataract by where in the lens it forms."
      sections={[
        {
          title: "Causes and risk factors",
          description: "Ageing is by far the most common cause. Other factors can bring cataracts earlier or make them progress faster, including diabetes, long-term corticosteroid use, eye injury or previous eye surgery, prolonged ultraviolet exposure, smoking, and a family history of early cataract. Some babies are born with cataract (congenital) or develop it in childhood.",
          points: ["Ageing — the most common cause", "Diabetes and long-term steroid medicines", "Eye injury, inflammation or previous eye surgery", "Smoking and prolonged UV exposure", "Family history or congenital cataract"],
        },
        {
          title: "Nuclear cataract",
          description: "This forms in the centre (nucleus) of the lens and is the typical age-related pattern. Distance vision is usually affected first, and some people notice their reading vision temporarily improves before worsening. The lens may gradually yellow or brown, dulling colour perception.",
        },
        {
          title: "Cortical cataract",
          description: "This forms in the outer layer (cortex) of the lens as white, spoke-like wedges pointing inward. It often causes glare and problems with bright light, and is more common in people with diabetes.",
        },
        {
          title: "Posterior subcapsular cataract",
          description: "This develops at the back surface of the lens. It can affect reading and bright-light vision early, causes noticeable glare and halos, and tends to progress faster than other types. It is more frequent with steroid use and diabetes.",
        },
        {
          title: "Congenital and secondary cataract",
          description: "Congenital cataracts are present at birth or develop in childhood and may need early treatment to protect visual development. Secondary cataracts follow another eye condition, surgery, or a medicine such as steroids.",
        },
      ]}
      noteTitle="The type affects symptoms, not just the name"
      note="Different cataract types cause different day-to-day problems — glare, reading difficulty or general blur. An eye examination identifies the type and how much it explains your symptoms, which guides the discussion about if and when surgery would help."
    />
  );
}
