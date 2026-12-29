import type { Metadata } from "next";
import ConditionPage, { type ConditionContent } from "../compounts/ConditionPage";

const content: ConditionContent = {
  eyebrow: "Spine Trauma",
  title: "Spine Trauma Surgeon in Frisco, TX",
  description: "Traumatic spinal injuries require careful evaluation and timely medical intervention. Dr. Khaleel provides specialized spine care focused on addressing structural damage, protecting neurological function and supporting long-term recovery.",
  image: "/SPINE.png",
  imageAlt: "Patient with a neck brace receiving trauma care",
  understanding: {
    title: "Understanding Spine Trauma and Its Impact",
    text: "Spine trauma occurs when an external force damages the vertebrae, spinal discs, ligaments or spinal cord. These injuries can result from motor vehicle accidents, falls, sporting incidents or workplace accidents.",
    listIntro: "Common types of spinal trauma include:",
    list: [
      "Vertebral compression fractures",
      "Burst fractures",
      "Spinal dislocations",
      "Traumatic disc herniation",
      "Spinal cord and nerve injuries",
    ],
    closing: "A spine trauma specialist evaluates the extent of structural damage and neurological involvement to determine appropriate treatment.",
  },
  symptoms: {
    title: "Recognizing the Signs of Traumatic Spinal Injuries",
    items: [
      {
        title: "Severe Neck or Back Pain",
        description: "Sudden or persistent pain following an accident or physical impact may indicate damage to spinal structures. Discomfort can intensify with movement or changes in body position.",
      },
      {
        title: "Numbness and Altered Sensation",
        description: "Tingling, numbness or reduced sensation in the arms, legs or other areas of the body may indicate nerve compression or injury involving the spinal cord.",
      },
      {
        title: "Muscle Weakness",
        description: "Reduced strength in the upper or lower extremities may result from neurological damage. Patients may experience difficulty walking, maintaining balance or performing previously manageable physical activities.",
      },
      {
        title: "Changes in Spinal Alignment",
        description: "Visible changes in posture or spinal alignment following trauma may indicate vertebral fractures or structural instability. These changes require prompt medical evaluation to determine their severity.",
      },
    ],
  },
  evaluation: {
    title: "Comprehensive Evaluation by a Spinal Cord Injury Specialist Doctor",
    paragraphs: [
      "Diagnosing spine trauma involves assessing structural damage, spinal stability and neurological function. Diagnostic imaging, including X-rays, CT scans and MRI, helps identify fractures, ligament damage and spinal cord compression.",
      "These findings help guide treatment decisions based on injury severity and individual patient needs.",
    ],
  },
  treatment: {
    title: "Specialized Spinal Fracture Treatment in Frisco, TX",
    intro: "Treatment depends on fracture severity, spinal stability and neurological involvement.",
    items: [
      {
        title: "Non-Surgical Spinal Trauma Treatment",
        description: "Stable spinal fractures may be managed through bracing, medication, activity modification and supervised rehabilitation. Conservative treatment focuses on supporting natural healing, maintaining spinal alignment and gradually restoring physical function.",
      },
      {
        title: "Surgical Care With an Experienced Spinal Fracture Surgeon",
        description: "Unstable fractures or injuries involving neurological compression may require surgery. Procedures such as spinal fixation, decompression or fusion aim to restore stability, protect neural structures and support recovery.",
      },
    ],
  },
  consult: {
    title: "When to Consult a Spine Trauma Specialist in Frisco, TX",
    text: "Persistent pain or mobility limitations following a spinal injury warrant specialist evaluation.",
    note: "Suspected spinal fractures, sudden weakness, loss of sensation or bladder and bowel dysfunction following trauma require immediate emergency medical attention.",
    urgent: true,
  },
  cta: {
    title: "Expert Care for Your Spinal Recovery",
    description: "Consult Dr. Khaleel, a spine trauma surgeon in Frisco, TX, to understand your diagnosed spinal injury and explore appropriate treatment and recovery options.",
  },
};

export const metadata: Metadata = {
  title: `${content.title} | Mohammed Adeel Khaleel, MD`,
  description: content.description,
};

export default function SpineTraumaPage() {
  return <ConditionPage content={content} />;
}
