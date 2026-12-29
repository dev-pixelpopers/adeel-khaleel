import type { Metadata } from "next";
import ConditionPage, { type ConditionContent } from "../compounts/ConditionPage";

const content: ConditionContent = {
  eyebrow: "Specialized Spinal Deformity Care",
  title: "Scoliosis Surgeon in Frisco, TX",
  description: "Dr. Khaleel provides specialized evaluation and treatment for scoliosis and complex spinal deformities, with individualized care focused on spinal alignment, mobility and long-term physical function.",
  image: "/SCOLIOSIS.png",
  imageAlt: "Scoliosis care",
  understanding: {
    title: "Understanding Scoliosis and Spinal Deformities",
    text: "Scoliosis is a condition characterized by an abnormal sideways curvature of the spine, often accompanied by spinal rotation. It can develop during adolescence or adulthood, with symptoms and severity varying between individuals.",
    listIntro: "Common types of scoliosis include:",
    list: [
      "Idiopathic scoliosis: Spinal curvature without an identifiable cause.",
      "Degenerative scoliosis: Curvature associated with age-related spinal changes.",
      "Congenital scoliosis: Caused by abnormal spinal development before birth.",
      "Neuromuscular scoliosis: Associated with conditions affecting muscles and nerves.",
    ],
    closing: "Early evaluation helps determine the type, severity and potential progression of the curvature.",
  },
  symptoms: {
    title: "Recognizing the Signs and Symptoms of Scoliosis",
    items: [
      {
        title: "Uneven Shoulders",
        description: "One shoulder may appear higher or more prominent than the other.",
      },
      {
        title: "Asymmetrical Waistline",
        description: "Uneven hips or waist contours may indicate changes in spinal alignment.",
      },
      {
        title: "Persistent Back Pain",
        description: "Recurring discomfort or muscle fatigue associated with altered spinal mechanics.",
      },
      {
        title: "Changes in Posture",
        description: "Visible leaning, trunk imbalance or difficulty maintaining an upright position.",
      },
    ],
  },
  evaluation: {
    title: "Clinical Evaluation by a Scoliosis Orthopedic Surgeon",
    paragraphs: [
      "An accurate assessment involves more than identifying spinal curvature. Dr. Khaleel evaluates spinal alignment, posture, neurological function and medical history to understand how scoliosis affects each patient.",
      "Standing spinal X-rays help measure the degree of curvature, while additional imaging may be recommended to assess spinal structures, nerve compression or associated degenerative changes.",
    ],
  },
  treatment: {
    title: "Personalized Scoliosis Treatment in Frisco",
    intro: "Treatment depends on the patient's age, skeletal maturity, curvature severity, symptoms and risk of progression.",
    items: [
      {
        title: "Non-Surgical Scoliosis Treatment",
        description: "Conservative management may include observation, physical therapy, pain management and bracing when appropriate. These approaches aim to manage symptoms, maintain mobility and limit curvature progression in selected growing patients.",
      },
      {
        title: "Surgical Scoliosis Correction",
        description: "For progressive or severe spinal deformities, a scoliosis surgeon may recommend surgical correction. Procedures such as spinal fusion aim to improve alignment, stabilize the spine and address nerve compression when indicated.",
      },
    ],
  },
  consult: {
    title: "When to Consult a Spinal Deformity Surgeon in Frisco, TX",
    text: "Progressive spinal curvature, persistent discomfort and noticeable postural changes warrant specialist evaluation.",
    note: "If your search for a scoliosis specialist near me is prompted by these concerns, a comprehensive assessment with Dr. Khaleel can help determine the severity of your condition and appropriate treatment options.",
  },
  cta: {
    title: "Take the Next Step Toward Better Spinal Alignment",
    description: "Schedule a consultation with Dr. Khaleel, a scoliosis specialist in Frisco, TX, to understand your condition, discuss treatment options and establish an appropriate care plan.",
  },
};

export const metadata: Metadata = {
  title: `${content.title} | Mohammed Adeel Khaleel, MD`,
  description: content.description,
};

export default function ScoliosisPage() {
  return <ConditionPage content={content} />;
}
