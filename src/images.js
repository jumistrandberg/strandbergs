// -----------------------------------------------------------------------------
// All site photos live here. Every slot shows a placeholder until `src` is set.
//
// To add a real picture:
//   1. Put the file in src/assets/  (e.g. src/assets/om-oss.jpg)
//   2. Import it at the top of this file:
//        import omOss from "./assets/om-oss.jpg";
//   3. Replace `src: null` for that slot with `src: omOss`
//
// `label` = what the placeholder suggests for that slot (shown only while empty).
// `alt`   = description for screen readers. Update it when you add the photo.
// -----------------------------------------------------------------------------

export const images = {
  // Om oss – wide banner under "Vår vision"
  aboutBanner: {
    src: null,
    label: "Bred bild: assistent och brukare tillsammans",
    alt: "Assistent och brukare tillsammans",
  },

  // Tjänster – the three cards
  servicesAssistans: {
    src: null,
    label: "Bild: personlig assistans i vardagen",
    alt: "Assistent som stöttar i vardagen",
  },
  servicesLegal: {
    src: null,
    label: "Bild: rådgivning / samtal",
    alt: "Rådgivning och samtal",
  },
  servicesSwitch: {
    src: null,
    label: "Bild: byte av assistansbolag",
    alt: "Smidigt byte av assistansbolag",
  },

  // Tjänster – "Vi talar ditt språk" (the featured card)
  servicesLanguage: {
    src: null,
    label: "Bild: samtal mellan två personer",
    alt: "Två personer som samtalar",
  },

  // Karriär
  careerTeam: {
    src: null,
    label: "Bild: assistentteam",
    alt: "Assistenter i teamet",
  },
  careerRiktatid: {
    src: null,
    label: "Skärmbild: RiktaTid i mobilen",
    alt: "RiktaTid, systemet vi använder för schema och rapporter",
  },

  // Kontakt – team portraits (square)
  teamAnne: { src: null, label: "Anne", alt: "Anne Strandberg" },
  teamSuzanne: { src: null, label: "Suzanne", alt: "Suzanne Abbod" },
  teamGitte: { src: null, label: "Gitte", alt: "Gitte Hoffmann" },
  teamEdita: { src: null, label: "Edita", alt: "Edita Hromdzic" },
  teamSuzana: { src: null, label: "Suzana", alt: "Suzana Kulisic" },
};
