"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import InfoCardGrid from "./InfoCardGrid";

gsap.registerPlugin(ScrollTrigger);

const surgicalProcedures = [
  {
    title: "Spinal Fusion",
    description:
      "Spinal fusion surgery joins two or more vertebrae to improve spinal stability and reduce painful movement. It may be recommended for patients with spinal instability, degenerative conditions or structural deformities when conservative treatments have not provided sufficient relief.",
    image: "/spinal-fusion.jpeg",
  },
  {
    title: "Laminectomy & Decompression",
    description:
      "Laminectomy involves removing a portion of vertebral bone to create additional space for compressed spinal nerves. This procedure may help address pain, numbness and muscle weakness associated with spinal stenosis and other conditions involving nerve compression.",
    image: "/SPINE.png",
  },
  {
    title: "Microdiscectomy",
    description:
      "Microdiscectomy involves removing herniated disc material that places pressure on a spinal nerve. The procedure aims to relieve radiating arm or leg pain while preserving surrounding healthy tissue wherever possible.",
    image: "/microdiscectomy.webp",
  },
  {
    title: "Artificial Disc Replacement",
    description:
      "An alternative to spinal fusion for eligible patients, artificial disc replacement involves replacing a damaged spinal disc with a prosthetic implant. The procedure is designed to preserve movement at the treated spinal segment while addressing disc-related symptoms.",
    image: "/artificial-disc-replacement.jpeg",
  },
  {
    title: "Scoliosis Correction",
    description:
      "Surgical scoliosis correction addresses abnormal spinal curvature through carefully planned realignment and stabilization techniques. Treatment considerations include the severity of the deformity, spinal balance, neurological symptoms and the patient's functional needs.",
    image: "/SCOLIOSIS.png",
  },
  {
    title: "Revision Spine Surgery",
    description:
      "Revision surgery may be considered when symptoms persist or new complications develop following a previous spinal procedure. A detailed assessment helps identify the underlying problem and determine whether further surgical intervention is appropriate.",
    image: "/revision-spine-surgery.jpeg",
  },
];

const nonSurgicalProcedures = [
  {
    title: "Epidural Steroid Injections",
    description:
      "Targeted injections deliver anti-inflammatory medication into the epidural space to help manage inflammation and pain associated with irritated spinal nerves.",
    image: "/apidural-steroid-injections.jpeg",
  },
  {
    title: "Kyphoplasty & Vertebroplasty",
    description:
      "Minimally invasive procedures designed to stabilize selected vertebral compression fractures, manage associated pain and support spinal stability.",
    image: "/SPINE.png",
  },
  {
    title: "Physical Therapy & Rehabilitation",
    description:
      "Individualized rehabilitation programs focus on improving strength, flexibility, mobility and physical function following spinal injuries, surgical procedures or ongoing spinal conditions.",
    image: "/SPORTS.png",
  },
  {
    title: "Pain Management Consultation",
    description:
      "A comprehensive assessment of persistent neck and back pain to explore appropriate non-operative treatment options, improve symptom management and support everyday function.",
    image: "/service-1.png",
  },
];

const fusionTechniques = [
  {
    title: "XLIF - Extreme Lateral Interbody Fusion",
    description:
      "XLIF provides access to the lumbar spine through the side of the body, allowing disc removal and implant placement without directly approaching the spine through the back.",
  },
  {
    title: "ALIF - Anterior Lumbar Interbody Fusion",
    description:
      "ALIF involves accessing the lumbar spine through the abdomen. This approach allows placement of an interbody implant to support spinal stability, disc height and alignment.",
  },
  {
    title: "TLIF - Transforaminal Lumbar Interbody Fusion",
    description:
      "TLIF accesses the spinal disc through an approach from the back and side of the spine. It may be used to address instability and nerve compression in selected patients.",
  },
  {
    title: "Minimally Invasive Fusion",
    description:
      "Minimally invasive fusion techniques, including MIS TLIF, use specialized instruments and smaller surgical access points to limit disruption to surrounding muscles and soft tissues. Patient suitability depends on the underlying spinal condition and surgical objectives.",
  },
];

const discReplacements = [
  {
    title: "Cervical Disc Replacement",
    description:
      "Cervical disc replacement involves replacing a damaged disc in the neck with an artificial implant. This procedure aims to relieve pressure on spinal nerves or the spinal cord, preserve natural movement and improve cervical spine function in appropriately selected patients.",
  },
  {
    title: "Lumbar Disc Replacement",
    description:
      "Lumbar disc replacement involves replacing a damaged disc in the lower back with an artificial implant. This procedure aims to address pain associated with disc degeneration, preserve natural movement and improve lumbar spine function in patients who meet clinical criteria.",
  },
];

const outpatientParagraphs = [
  "Advancements in surgical techniques, anesthesia and postoperative care have made certain spinal procedures suitable for outpatient settings.",
  "For eligible patients, same day spine surgery may allow discharge without an overnight hospital stay. Suitability depends on the complexity of the procedure, medical history, overall health and available support during recovery.",
  "A thorough preoperative assessment helps determine whether outpatient care or an inpatient hospital stay is more appropriate. Recovery instructions, follow-up appointments and postoperative support are planned according to each patient's individual requirements.",
];

interface Procedure {
  title: string;
  description: string;
  image: string;
}

function ProcedureRow({ item, index }: { item: Procedure; index: number }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reversed = index % 2 === 1;

  useGSAP(
    () => {
      gsap.set(imageRef.current, { opacity: 0, xPercent: reversed ? 8 : -8 });
      gsap.set(textRef.current, { opacity: 0, xPercent: reversed ? -8 : 8 });

      gsap.to([imageRef.current, textRef.current], {
        opacity: 1,
        xPercent: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: rowRef.current, start: "top 80%" },
      });
    },
    { scope: rowRef }
  );

  return (
    <div
      ref={rowRef}
      className={`flex flex-col ${reversed ? "xl:flex-row-reverse" : "xl:flex-row"
        } items-center gap-8 xl:gap-14 mb-14 last:mb-0`}
    >
      <div ref={imageRef} className="w-full xl:w-2/5 flex justify-center">
        <div
          className="relative w-full max-w-[380px] aspect-[4/3] rounded-2xl overflow-hidden"
          style={{
            background:
              "linear-gradient(180deg, #e9d9a6 0%, rgba(255,255,255,1) 101.88%)",
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      <div ref={textRef} className="w-full xl:w-3/5 max-xl:text-center">
        <h3 className="text-[#545454] font-Adorage uppercase text-[24px] sm:text-[28px] leading-snug">
          {item.title}
        </h3>
        <p className="mt-4 text-[#555555] font-Matangi-Regular text-base leading-relaxed max-w-xl max-xl:mx-auto">
          {item.description}
        </p>
      </div>
    </div>
  );
}

function GroupHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-4 text-center">
      <h2 className="text-[#8E6C36] font-Adorage uppercase text-[32px] sm:text-[44px] md:text-[50px] leading-tight text-center text-balance">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 max-w-3xl mx-auto text-[#555555] font-Matangi-Regular text-base sm:text-lg leading-relaxed">
          {intro}
        </p>
      )}
    </div>
  );
}

function ProcedureGroup({
  title,
  intro,
  items,
}: {
  title: string;
  intro: string;
  items: Procedure[];
}) {
  return (
    <div className="mb-20 last:mb-0">
      <GroupHeading title={title} intro={intro} />
      {items.map((item, index) => (
        <ProcedureRow key={item.title} item={item} index={index} />
      ))}
    </div>
  );
}

export default function ProceduresSection() {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-12 select-none overflow-x-clip">
      <div className="max-w-[1100px] mx-auto">
        <ProcedureGroup
          title="Specialized Surgical Procedures"
          intro="Every spinal condition presents unique anatomical and functional challenges. Dr. Khaleel evaluates the underlying diagnosis, severity of symptoms and previous treatment outcomes to determine which surgical procedure may offer the most appropriate approach."
          items={surgicalProcedures}
        />
        <div className="mb-20">
          <GroupHeading
            title="Advanced Spinal Fusion Techniques"
            intro="Spinal fusion can be performed through different surgical approaches depending on the location of the affected vertebrae, the patient's anatomy and the complexity of the condition. Each technique offers distinct clinical considerations."
          />
          <InfoCardGrid items={fusionTechniques} />
        </div>
        <div className="mb-20">
          <GroupHeading
            title="Motion-Preserving Disc Replacement Procedures"
            intro="Unlike spinal fusion, artificial disc replacement is designed to maintain movement at the treated spinal segment. It may be considered for selected patients with symptomatic disc degeneration."
          />
          <InfoCardGrid items={discReplacements} />
        </div>
        <ProcedureGroup
          title="Non-Surgical & Minimally Invasive Treatments"
          intro="Not every spinal condition requires surgery. Treatment recommendations may include conservative therapies and targeted interventions based on the patient's symptoms, diagnosis and functional limitations."
          items={nonSurgicalProcedures}
        />
        <div>
          <GroupHeading title="Outpatient Spine Surgery" />
          <div className="max-w-3xl mx-auto space-y-5 text-center text-[#555555] font-Matangi-Regular text-base sm:text-lg leading-relaxed">
            {outpatientParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
