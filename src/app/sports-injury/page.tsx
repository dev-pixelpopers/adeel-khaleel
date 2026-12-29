import type { Metadata } from "next";
import ConditionPage, { type ConditionContent } from "../compounts/ConditionPage";

const content: ConditionContent = {
  eyebrow: "Sports Injury",
  title: "Sports Spine Injury Specialist in Frisco, TX",
  description: "Sports-related spinal injuries can affect mobility, physical performance and everyday activities. Dr. Khaleel provides specialized evaluations and personalized treatment options focused on recovery, spinal stability and a safe return to physical activity.",
  image: "/SPORTS.png",
  imageAlt: "Athlete with a back injury being assessed",
  understanding: {
    title: "Understanding Sports-Related Spinal Injuries",
    text: "Repetitive movements, sudden impacts and excessive physical strain can place significant stress on the spine. These injuries can affect professional athletes, recreational sports participants and physically active individuals.",
    listIntro: "Common sports-related spinal injuries include:",
    list: [
      "Herniated or bulging discs",
      "Muscle and ligament strains",
      "Stress fractures and spondylolysis",
      "Spinal nerve compression",
      "Traumatic spinal fractures",
    ],
    closing: "Understanding the nature and severity of an injury is essential to developing an appropriate recovery plan.",
  },
  symptoms: {
    title: "Recognizing the Symptoms of Sports Spine Injuries",
    items: [
      {
        title: "Localized Back Pain",
        description: "Persistent discomfort in a specific area of the spine that may intensify during exercise, repetitive movements or physical exertion. Pain may continue even after the activity has stopped.",
      },
      {
        title: "Radiating Pain",
        description: "Pain that extends from the neck or lower back into the shoulders, arms or legs. This may indicate spinal nerve irritation or compression resulting from an injury.",
      },
      {
        title: "Muscle Weakness",
        description: "Reduced muscle strength or stability that can affect balance, coordination and athletic performance. In some cases, weakness may indicate an underlying nerve or spinal injury.",
      },
      {
        title: "Restricted Mobility",
        description: "Difficulty bending, twisting or performing movements essential to sporting activities. Reduced flexibility and spinal stiffness may interfere with training, physical performance and everyday activities.",
      },
    ],
  },
  evaluation: {
    title: "Clinical Evaluation by an Athletic Spine Injury Specialist",
    paragraphs: [
      "Accurate diagnosis is essential for understanding the extent of a sports-related spinal injury. Dr. Khaleel evaluates injury mechanisms, medical history, spinal mobility and neurological function to identify the underlying problem.",
      "Diagnostic imaging, including X-rays, MRI or CT scans, may be recommended to assess disc injuries, fractures, soft tissue damage or nerve compression.",
    ],
  },
  treatment: {
    title: "Personalized Sports Spine Injury Treatment in Frisco",
    intro: "Treatment recommendations depend on injury severity, spinal stability, neurological symptoms and the patient's physical activity goals.",
    items: [
      {
        title: "Non-Surgical Sports-Related Back Injury Treatment",
        description: "Conservative care may include targeted physical therapy, activity modification, medication management and rehabilitation. These approaches focus on reducing discomfort, restoring mobility, improving spinal stability and supporting a gradual return to activity.",
      },
      {
        title: "Surgical Treatment for Sports Spine Injuries",
        description: "Surgical intervention may be considered for significant structural damage, spinal instability or persistent nerve compression. Depending on the diagnosis, procedures may address damaged spinal structures, relieve neurological pressure and restore stability.",
      },
    ],
  },
  consult: {
    title: "When Should You Consult Doctors for Back Injuries?",
    text: "Persistent pain, recurring injuries or difficulty returning to physical activity should not be overlooked. Specialist evaluation can help identify underlying spinal damage and establish an appropriate treatment and rehabilitation plan.",
    note: "Severe spinal pain following a collision or fall, sudden weakness or loss of sensation requires immediate medical attention.",
    urgent: true,
  },
  cta: {
    title: "Get Back to the Activities That Matter to You",
    description: "Schedule a consultation with Dr. Khaleel to understand your sports-related spinal injury, explore appropriate treatment options and develop a recovery plan aligned with your physical activity goals.",
  },
};

export const metadata: Metadata = {
  title: `${content.title} | Mohammed Adeel Khaleel, MD`,
  description: content.description,
};

export default function SportsInjuryPage() {
  return <ConditionPage content={content} />;
}
