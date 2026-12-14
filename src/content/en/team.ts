import type { Person } from "../types";

/** Source: navidentclinic.com/en/doctors and individual doctor pages. */
export const doctors: Person[] = [
  {
    slug: "ardian-mazreku",
    name: "Dr. Ardian Mazreku",
    role: "Medical Director and Oral Surgeon",
    image: "/images/team/ardian-mazreku.jpg",
    focus: ["Oral surgery", "Implant dentistry", "Full-mouth rehabilitation"],
    bio: [
      "Dr. Ardian Mazreku serves as Medical Director of Navident Clinic, bringing extensive clinical experience and a strong commitment to excellence in patient care. He oversees the clinic’s clinical and operational protocols, ensuring consistent quality throughout every stage of the treatment pathway, from diagnosis and treatment planning to the delivery of the final restoration.",
      "His role combines clinical expertise with technical leadership. Dr. Mazreku coordinates the work of the dental team and the in-house laboratory, promoting seamless collaboration between clinicians and technicians. His focus is to ensure that every treatment meets the highest standards of clinical precision, function, aesthetics, and patient care while respecting the agreed treatment plan and timelines.",
      "Dr. Mazreku has particular expertise in oral surgery, implant dentistry, and complex full-mouth rehabilitation, including All-on-X treatments, immediate implant placement and immediate-loading protocols, surgical and complex extractions, bone reconstruction and augmentation, Guided Bone Regeneration (GBR), and Platelet-Rich Fibrin (PRF) techniques.",
      "His clinical approach integrates surgical, implant, prosthetic, and regenerative dentistry, with particular emphasis on comprehensive treatment planning and predictable functional and aesthetic outcomes, including the management of complex cases requiring both hard- and soft-tissue reconstruction.",
      "Through careful supervision and a quality-driven approach, Dr. Mazreku helps maintain Navident Clinic’s commitment to advanced dentistry, predictable outcomes, and consistently high standards of patient care.",
    ],
  },
  {
    slug: "mirlanda-vukaj",
    name: "Dr. Mirlanda Vukaj",
    role: "Dental Prosthetist",
    image: "/images/team/mirlanda-vukaj.jpg",
    focus: ["Veneers", "Crowns & Bridges"],
    specialisations: [
      { label: "Veneers", href: "/treatments/veneers" },
      { label: "Crowns & Bridges", href: "/treatments/crowns-bridges" },
    ],
    education: [
      "Degree in Dentistry and Dental Prosthetics",
      "Postgraduate Training in Aesthetic Prosthetics and Full-Mouth Rehabilitation",
    ],
    certifications: ["Licensed Dental Prosthetist", "Digital Workflow and Smile Design Certification"],
    bio: [
      "Dr. Mirlanda Vukaj is a passionate and meticulous dental prosthetist who specializes in designing aesthetic and functional prosthetic rehabilitations. Her in-depth training in prosthetic dentistry allows her to manage complex clinical cases with a workflow grounded in digital planning and attention to the final outcome.",
      "At Navident, Dr. Vukaj handles ceramic veneers, zirconia and E-max crowns, bridges on both natural teeth and implants, and full-mouth rehabilitations. She works closely with the dental laboratory to ensure natural, harmonious results that fit each patient's face and expectations.",
      "Her approach combines technical rigor with aesthetic sensitivity: every smile is designed as a balance between masticatory function, gum health, and natural beauty. Dr. Vukaj takes the time to listen to her patients, explaining each treatment step to build a lasting relationship of trust.",
    ],
  },
  {
    slug: "ardit-tusha",
    name: "Dr. Ardit Tusha",
    role: "Dental Prosthetist",
    image: "/images/team/ardit-tusha.jpg",
  },
];

export const staff: Person[] = [
  { name: "Esi Karaj", role: "Coordinator", image: "/images/team/esi-karaj.jpg" },
  { name: "Borana Kenga", role: "Coordinator", image: "/images/team/borana-kenga.jpg" },
  { name: "Lola Mukaj", role: "Nurse", image: "/images/team/lola-mukaj.jpg" },
  { name: "Arlinda Tafa", role: "Dental Assistant", image: "/images/team/arlinda-tafa.jpg" },
  { name: "Sofi Halla", role: "Dental Technician", image: "/images/team/sofi-halla.jpg" },
  { name: "Xhan Umut Can Çomak", role: "Dental Technician", image: "/images/team/xhan-umut-can-comak.jpg" },
];
