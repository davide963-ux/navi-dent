import type { GalleryCategory, GalleryImage } from "../types";

/**
 * Real photography from navidentclinic.com (/en/gallery and /en/clinic).
 * The original site publishes patient portraits, not clinical before/after
 * pairs, so none are shown here. The /en/clinic "Smile Transformations"
 * images are the same patients as below and are not duplicated.
 */
const img = (src: string, alt: string, width: number, height: number): GalleryImage => ({ src, alt, width, height });

export const galleryCategories: GalleryCategory[] = [
  {
    id: "patients",
    label: "Our Patients",
    description: "The people behind the smiles — international patients photographed at the clinic after treatment.",
    images: [
      img("/images/patients/klient-1.jpg", "Paolo R., Navident patient", 1086, 1448),
      img("/images/patients/klient-2.jpg", "David H., Navident patient", 1086, 1448),
      img("/images/patients/klient-3.jpg", "Petra S., Navident patient", 1086, 1448),
      img("/images/patients/patient-real-2.jpg", "Giulia M., Navident patient", 1200, 1800),
      img("/images/patients/patient-real-1.jpg", "Maria B., Navident patient", 1200, 1800),
      img("/images/patients/patient-real-3.jpg", "James T., Navident patient", 922, 1152),
      img("/images/patients/patient-real-4.jpg", "Hans W., Navident patient", 1200, 1800),
      img("/images/patients/klient-4.jpg", "Navident patient", 1184, 1800),
      img("/images/patients/klient-5.jpg", "Navident patient", 1086, 1448),
      img("/images/patients/klient-6.jpg", "Navident patient", 1086, 1448),
      img("/images/patients/klient-7.jpg", "Navident patient", 1086, 1448),
      img("/images/patients/klient-8.jpg", "Navident patient", 1350, 1800),
    ],
  },
  {
    id: "reception",
    label: "Reception & Staff",
    description: "Where every patient journey begins.",
    images: [
      img("/images/clinic/reception-handshake.jpg", "Patient and staff member shaking hands at Navident reception", 1013, 1800),
      img("/images/clinic/staff-team.jpg", "Navident staff team at the clinic", 1200, 1800),
      img("/images/team/clinical-team.jpg", "The Navident clinical team in the clinic hallway", 1333, 2000),
    ],
  },
  {
    id: "technology",
    label: "Equipment & Technology",
    description: "Digital diagnostics, CAD/CAM design and our in-house laboratory.",
    images: [
      img("/images/clinic/equipment-1.jpg", "State-of-the-art dental equipment and technology at Navident", 1013, 1800),
      img("/images/clinic/equipment-2.jpg", "State-of-the-art dental equipment and technology at Navident", 1013, 1800),
      img("/images/clinic/equipment-3.jpg", "State-of-the-art dental equipment and technology at Navident", 1013, 1800),
      img("/images/clinic/equipment-4.jpg", "State-of-the-art dental equipment and technology at Navident", 1013, 1800),
      img("/images/clinic/equipment-5.jpg", "State-of-the-art dental equipment and technology at Navident", 1013, 1800),
      img("/images/clinic/lab-technician.jpg", "Dental technician hand-finishing a crown and bridge under a magnifier", 1080, 1350),
    ],
  },
  {
    id: "care",
    label: "Patient Care",
    description: "Treatment rooms and the team at work.",
    images: [
      img("/images/clinic/patient-care-1.jpg", "Patient care at Navident dental clinic", 1013, 1800),
      img("/images/clinic/patient-care-2.jpg", "Patient care at Navident dental clinic", 1013, 1800),
      img("/images/clinic/patient-care-3.jpg", "Patient care at Navident dental clinic", 1013, 1800),
      img("/images/clinic/patient-care-4.jpg", "Patient care at Navident dental clinic", 1013, 1800),
      img("/images/clinic/patient-care-5.jpg", "Patient care at Navident dental clinic", 1013, 1800),
      img("/images/clinic/patient-care-6.jpg", "Patient care at Navident dental clinic", 1013, 1800),
    ],
  },
];

export const clinicCategories = galleryCategories.filter((c) => ["reception", "technology", "care"].includes(c.id));
