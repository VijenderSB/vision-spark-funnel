import { createFileRoute } from "@tanstack/react-router";
import { CataractGuidePage } from "@/components/CataractGuidePage";

export const Route = createFileRoute("/about-cataract/")({
  head: () => ({
    meta: [
      { title: "What Is a Cataract? Complete Patient Guide" },
      { name: "description", content: "Understand cataracts, how vision changes, the stages of progression, and when to seek an eye examination." },
      { property: "og:title", content: "What Is a Cataract? Complete Patient Guide" },
      { property: "og:description", content: "A clear patient guide to cataracts, vision changes, progression and next steps." },
    ],
  }),
  component: CataractOverviewPage,
});

function CataractOverviewPage() {
  return (
    <CataractGuidePage
      eyebrow="Patient education guide"
      title="What is a cataract?"
      introduction="A cataract is a clouding of the eye's natural lens. It usually develops gradually, making vision hazy, colours less vivid and everyday activities such as reading or driving more difficult. Cataracts are common and can be treated effectively when they begin to affect daily life."
      sections={[
        {
          title: "How a healthy lens works",
          description: "The natural lens sits behind the coloured iris and focuses light onto the retina. A clear, flexible lens helps create a sharp image. As lens proteins change with age or other conditions, they can cluster together and scatter light instead of focusing it cleanly.",
          points: ["A clear lens focuses light precisely", "The retina converts light into signals for the brain", "Clouding reduces clarity, contrast and colour perception", "Cataracts may affect one or both eyes at different rates"],
        },
        {
          title: "How cataracts progress",
          description: "Early cataracts may cause only mild prescription changes or extra glare. Over time, the cloudy area can become denser and interfere with more of your vision. Progression varies: some cataracts change slowly over years, while others advance more quickly.",
          points: ["Early: glare or subtle blur", "Developing: frequent spectacle changes", "Mature: significant clouding and reduced daily function", "Treatment timing depends on your visual needs, not cataract size alone"],
        },
        {
          title: "Types of cataract",
          description: "The name often describes where the clouding forms. Nuclear cataracts develop in the lens centre, cortical cataracts form spoke-like changes around the edge, and posterior subcapsular cataracts develop near the back of the lens and can particularly affect reading and bright-light vision.",
        },
      ]}
      noteTitle="Cataracts do not need to become mature before treatment"
      note="An ophthalmologist considers how your vision affects driving, reading, work and independence. Surgery may be discussed when the cataract limits activities that matter to you and examination confirms it is the main cause."
    />
  );
}