export const forumEducationReviewedAt = "18 October 2026";

export const patientExperiences = [
  {
    id: "jackie-carroll",
    person: "Jackie Carroll",
    sourceName: "Sightsavers Ireland",
    source: "https://www.sightsavers.ie/stories/2017/03/meet-fundraisers-jackie-carroll/",
    category: "Daily life & waiting for surgery",
    title: "When changing vision affects work and confidence",
    summary: "In her published account, Jackie describes deteriorating vision in one eye while waiting for cataract surgery. She was concerned about managing her bookkeeping work, the financial implications and whether her other eye would deteriorate too. The account describes operations on both eyes.",
    context: "An adult cataract account published by a sight-loss charity. Her waiting experience and treatment circumstances are not evidence of current waiting times or costs in India.",
    questions: ["How is my cataract affecting the tasks I need to do each day?", "What changes should prompt me to contact the clinic while waiting?", "How should I plan work and help at home around each operation?"],
  },
  {
    id: "myles-turner",
    person: "Myles Turner",
    sourceName: "Moorfields Eye Charity",
    source: "https://moorfieldseyecharity.org.uk/impact-stories/myles-turners-story-cataracts",
    category: "Childhood cataract & family support",
    title: "A child's care can continue well beyond surgery",
    summary: "Myles's childhood cataract account describes a demanding eye-patching routine after treatment, which was difficult at a very young age. The charity also describes monitoring a small cataract in his other eye and postponing surgery on that eye.",
    context: "Paediatric cataract care is different from routine adult cataract care. Patching and treatment timing are individual specialist decisions, not instructions for other patients.",
    questions: ["Does my child need a paediatric ophthalmologist?", "What follow-up, glasses or patching might be needed after treatment?", "What support will help our family follow the care plan?"],
  },
  {
    id: "patient-info-lens-discussion",
    person: "An anonymous Patient.info contributor",
    sourceName: "Patient.info community",
    source: "https://community.patient.info/t/cataract-surgery-experience/788343",
    category: "Lens choices & expectations",
    title: "Asking about halos and the possible need for glasses",
    summary: "A community contributor who reports having cataracts in both eyes at age 36 describes weighing lens options. Their account says the clinician discussed halos and the possibility of still needing reading glasses for fine print with a multifocal lens.",
    context: "A self-reported public community account; the contributor's identity and medical history have not been independently verified. It illustrates decision-making questions, not a lens recommendation or verified clinical result.",
    questions: ["How could different lens designs affect night driving or glare?", "For which tasks might I still need glasses?", "Do my eye health and visual priorities limit the options suitable for me?"],
  },
] as const;

const nhs = { name: "NHS: cataract surgery", url: "https://www.nhs.uk/tests-and-treatments/cataract-surgery/" };
const nei = { name: "National Eye Institute: cataract surgery", url: "https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/cataracts/cataract-surgery" };
const recovery = { name: "Guy's and St Thomas': after cataract surgery", url: "https://www.guysandstthomas.nhs.uk/health-information/cataract-surgery/after-cataract-surgery" };
const aao = { name: "American Academy of Ophthalmology: IOL choices", url: "https://www.aao.org/eye-health/tips-prevention/best-artificial-lens-implant-iol-cataract-surgery" };
const policy = { name: "IRDAI-hosted example policy wording (not universal coverage)", url: "https://irdai.gov.in/documents/37343/931203/SHAHLIP22027V032122_HEALTH2049.pdf/f4d863fa-cd41-e55d-d747-d2ff2d88d060?download=true&t=1668769933635&version=1.1" };

export const forumFaqs = [
  { id: "timing", category: "Before surgery", question: "When should I consider cataract surgery?", answer: "The decision depends on how cataract affects daily activities, your eye examination and your preferences. A cataract diagnosis does not always mean immediate surgery. Discuss reading, driving, work and other difficulties with your ophthalmologist, along with the benefits and risks of waiting or proceeding.", sources: [nhs, nei] },
  { id: "eligibility", category: "Before surgery", question: "How will the clinic decide whether surgery is suitable for me?", answer: "An eye examination and pre-operative assessment help the team understand the cataract, other eye conditions and your general health. Bring your medicine list and tell the team about diabetes, previous eye procedures and any new symptoms. Suitability and the treatment plan must be determined by the treating team; an online enquiry cannot establish eligibility.", sources: [nhs] },
  { id: "lens", category: "Lens choices", question: "What is the difference between monofocal, toric, EDOF and multifocal lenses?", answer: "Monofocal lenses generally have one main focus. Toric lenses address suitable corneal astigmatism and can be combined with different focus designs. Multifocal and extended-depth-of-focus (EDOF) designs offer different ranges of focus, with trade-offs such as glare, halos or contrast changes. Suitability depends on your eye health and visual needs; no design is best for every patient.", sources: [aao] },
  { id: "glasses", category: "Lens choices", question: "Will I still need glasses after cataract surgery?", answer: "You may still need glasses for some tasks, depending on the lens, the planned focus and the final refractive result. Even a lens intended to reduce dependence on glasses does not guarantee glasses-free vision. Ask specifically about reading fine print, screens and night driving.", sources: [aao, nhs] },
  { id: "cost", category: "Costs & insurance", question: "What should I ask for in a written cataract cost estimate?", answer: "Ask the provider to itemise the proposed procedure, lens model, tests, medicines, follow-up and any separately billed services. Ask what could change the estimate and what happens if additional care is required. Published figures are indicative, not an offer or final bill. The clinical plan and provider's written estimate are the relevant starting points.", sources: [], note: "Practical billing checklist, not a standard package or insurer coverage rule." },
  { id: "cashless", category: "Costs & insurance", question: "Does health insurance automatically cover cataract surgery or a premium lens?", answer: "No universal coverage promise can be made. Policy wording may include waiting periods, cataract limits, exclusions or other conditions. Ask your insurer or TPA to confirm the current policy terms, proposed lens and procedure, network status, pre-authorisation and any amount payable by you in writing. An example policy is not evidence that another policy provides the same benefits, and cashless approval is not guaranteed.", sources: [policy] },
  { id: "panels", category: "Costs & insurance", question: "How do I check CGHS, ECHS or DGEHS arrangements?", answer: "Ask the relevant scheme and the hospital to confirm current empanelment for the specific branch and procedure, referral or authorisation requirements, applicable lens rules and any non-payable items. Do not assume a network-wide claim means a particular branch or treatment is approved.", sources: [], note: "Verification checklist only; this page does not confirm any hospital's panel status or entitlement." },
  { id: "recovery", category: "Recovery & safety", question: "What can I expect during recovery?", answer: "Vision may initially be blurred, and mild watering, redness or grittiness can occur. Recovery differs between people and should generally progress rather than worsen. Use prescribed drops and follow the treating team's instructions for eye protection, washing, activity and follow-up. Do not use someone else's recovery timetable as a target.", sources: [recovery, nhs] },
  { id: "urgent", category: "Recovery & safety", question: "Which symptoms need urgent help after surgery?", answer: "Contact your surgical team or an urgent eye service promptly for severe pain, worsening or sudden loss of vision, increasing redness or other concerning changes. New flashes, floaters or a curtain over vision also need urgent assessment. Do not wait for a forum reply or a screening callback. Follow the emergency contact instructions given by your hospital.", sources: [recovery, nhs] },
  { id: "callback", category: "Before surgery", question: "What should I prepare for a clinic callback?", answer: "Note your main vision concerns, which eye is affected, daily tasks that have become difficult, known eye conditions, medicines and questions about lens options. If asking about insurance, have your policy details ready for the clinic or insurer, but do not post policy numbers, phone numbers or medical records in a public discussion. A callback request is an enquiry, not a confirmed appointment.", sources: [nhs] },
] as const;