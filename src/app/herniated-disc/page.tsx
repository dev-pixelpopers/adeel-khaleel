import type { Metadata } from "next";
import ConditionPage, { type ConditionContent } from "../compounts/ConditionPage";

const content: ConditionContent = {
  eyebrow: "Herniated Disc",
  title: "Herniated Disc Treatment in Frisco, TX",
  description: "A herniated disc can cause persistent pain, nerve compression and reduced mobility. Dr. Khaleel provides personalized treatment options focused on relieving neurological pressure, restoring physical function and supporting long-term spinal health.",
  image: "/service-1.png",
  imageAlt: "Doctor explaining a spinal model to a patient",
  understanding: {
    title: "Understanding Herniated Discs and Their Causes",
    text: "A herniated disc occurs when the soft inner material of a spinal disc pushes through its outer layer, potentially irritating or compressing nearby nerves. Although herniation can occur anywhere along the spine, it most commonly affects the lumbar and cervical regions.",
    listIntro: "Common contributing factors include:",
    list: [
      "Age-related disc degeneration",
      "Repetitive spinal strain",
      "Improper lifting techniques",
      "Traumatic spinal injuries",
      "Excessive mechanical stress",
    ],
    closing: "Understanding the location and severity of disc herniation helps determine the appropriate course of treatment.",
  },
  symptoms: {
    title: "Recognizing the Signs of a Herniated Disc",
    items: [
      {
        title: "Localized Spinal Pain",
        description: "Persistent discomfort in the neck or lower back may result from disc damage and surrounding inflammation. Pain can intensify during bending, lifting or prolonged sitting.",
      },
      {
        title: "Radiating Nerve Pain",
        description: "Compression of spinal nerves may cause sharp or burning pain that travels into the shoulders, arms, buttocks or legs, depending on the affected spinal region.",
      },
      {
        title: "Numbness and Tingling",
        description: "Pressure on nearby spinal nerves can produce tingling, numbness or altered sensations in the extremities, potentially interfering with everyday movements and normal physical activities.",
      },
      {
        title: "Muscle Weakness",
        description: "Nerve compression associated with a herniated disc may reduce muscle strength, affecting grip, walking ability or coordination. Progressive weakness requires prompt medical evaluation and appropriate intervention.",
      },
    ],
  },
  evaluation: {
    title: "Clinical Evaluation by a Herniated Disc Specialist in Frisco, TX",
    paragraphs: [
      "Accurate diagnosis involves evaluating symptoms, medical history, spinal mobility and neurological function. MRI scans and other diagnostic tests may help identify disc herniation, nerve compression and associated spinal abnormalities.",
      "A herniated disc surgeon uses these findings to determine whether conservative management or surgical intervention is appropriate.",
    ],
  },
  treatment: {
    title: "Personalized Treatment for Herniated Discs",
    intro: "Treatment depends on symptom severity, disc location, neurological involvement and the patient's response to conservative care.",
    items: [
      {
        title: "Non-Surgical Herniated Disc Treatment",
        description: "Conservative management may include physical therapy, activity modification, medication and targeted spinal injections. These approaches focus on reducing inflammation, managing discomfort, improving mobility and supporting functional recovery.",
      },
      {
        title: "Minimally Invasive Herniated Disc Surgery",
        description: "When conservative treatment provides insufficient relief, procedures such as endoscopic discectomy may be considered. These techniques aim to remove compressive disc material while minimizing disruption to surrounding tissues.",
      },
    ],
  },
  consult: {
    title: "When to Consult a Herniated Disc Surgeon in Frisco, TX",
    text: "Persistent radiating pain, recurring numbness or progressive muscle weakness warrant specialist evaluation. Early assessment can help determine the extent of nerve compression and appropriate treatment options.",
    note: "Sudden loss of bladder or bowel control or rapidly progressing weakness requires immediate emergency medical attention.",
    urgent: true,
  },
  cta: {
    title: "Take the Next Step Toward Spinal Recovery",
    description: "Explore personalized herniated disc treatment in Frisco, TX, with Dr. Khaleel and better understand your condition, treatment options and recovery pathway.",
  },
};

export const metadata: Metadata = {
  title: `${content.title} | Mohammed Adeel Khaleel, MD`,
  description: content.description,
};

export default function HerniatedDiscPage() {
  return <ConditionPage content={content} />;
}
