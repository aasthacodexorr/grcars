const CERTIFIED_IMAGE_SEQUENCE = [
  "https://phaeton.b-cdn.net/images/car-service-person.png?v=2",
  "https://phaeton.b-cdn.net/images/automotive-diagnostic-scan-inside-modern-car.png",
  "https://phaeton.b-cdn.net/images/focused-mechanic-diagnosing-car-laptop.png",
  "https://phaeton.b-cdn.net/images/tire-servicing.png",
  "https://phaeton.b-cdn.net/images/focused-mechanic-servicing-blue-sedan.png",
  "https://phaeton.b-cdn.net/images/two-professional-talking.png",
  "https://phaeton.b-cdn.net/images/woman-browsing-white-volvo-suv.png",
  "https://phaeton.b-cdn.net/images/professional-tire-service-team.png",
] as const;

const imageAt = (slot: number) =>
  CERTIFIED_IMAGE_SEQUENCE[(slot - 1) % CERTIFIED_IMAGE_SEQUENCE.length];

// Slot numbers follow page order; the pillar shields and orbit car retain their local assets.
export const CERTIFIED_IMAGES = {
  heroFocusSequence: [
    CERTIFIED_IMAGE_SEQUENCE[7],
    ...CERTIFIED_IMAGE_SEQUENCE.slice(0, 7),
  ],
  heroCollage: [
    [
      imageAt(1),
      imageAt(2),
      imageAt(3),
    ],
    [
      imageAt(4),
      imageAt(5),
      imageAt(6),
    ],
    [
      imageAt(7),
      imageAt(8),
      imageAt(9),
    ],
    [
      imageAt(10),
      imageAt(11),
      imageAt(12),
    ],
    [
      imageAt(13),
      imageAt(14),
      imageAt(15),
    ],
  ],
  reports: {
    inspection: imageAt(20),
    diagnostics: imageAt(21),
    carfax: imageAt(22),
  },
  reconditioning: {
    inspect: imageAt(23),
    address: imageAt(24),
    review: imageAt(25),
  },
} as const;
