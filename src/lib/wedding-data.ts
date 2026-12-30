import type { WeddingData } from "@/types/wedding";

const VENUE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Imagine+Resort,+CP-25,+Basant+Kunj,+IIM+Road,+Opp.+Joggers+Park,+Dubagga,+Lucknow";

export const WEDDING_DATA: WeddingData = {
  id: "wed-ruchika-gaurav",
  slug: "ruchika-gaurav",
  templateId: "template-1",

  groomName: "Ruchika",
  brideName: "Gaurav",
  groomParents: "D/o Mrs. Savitri Devi Verma & Mr. B.R. Verma",
  brideParents: "S/o Mrs. Suneeta Agrawal & Mr. Shrikrishna Agrawal",

  weddingDate: "2027-01-25T00:00:00+05:30",
  weddingDateDisplay: "Monday, 25th January 2027",
  weddingDayDisplay: "Monday, 25th January 2027",
  weddingTimeDisplay: "",
  ceremonyTitle: "Tilak & Shubh Vivah",

  invocationTitle: "॥ ॐ श्री गणेशाय नमः ॥",
  invocationShloka:
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः ।\nनिर्विघ्नं कुरुमेदेव सर्व कार्येषु सर्वदा ॥",
  eventsShlokaTitle: "!! श्री गणेशाय नमः !!",
  eventsShloka:
    "सर्व मंगल मांगल्ये, शिवे सर्वार्थ साधिके ।\nशरण्ये त्रयम्बके गौरी, नारायणी नमोऽस्तुते ॥",
  eventsTitle: "Golden Moments",
  introEyebrow: "Mrs. Savitri Devi Verma & Mr. B.R. Verma",
  introMessage:
    "request the pleasure of your gracious presence on the auspicious occasion of the wedding ceremony of their beloved daughter",
  familyBlessings: [],

  heroPhotoUrl: "/assets/templates/t1/save-the-date-bg.webp",
  venuePhotoUrl: "/assets/templates/t1/venue-lucknow-bg.webp",
  showMemories: true,
  galleryPhotos: [
    { url: "/assets/templates/t1/gallery-1.webp", caption: "Hand in hand" },
    { url: "/assets/templates/t1/gallery-2.webp", caption: "A shared smile" },
    { url: "/assets/templates/t1/gallery-3.webp", caption: "Forever begins" },
    { url: "/assets/templates/t1/gallery-4.webp", caption: "With love" },
    { url: "/assets/templates/t1/gallery-5.webp", caption: "Together always" },
  ],
  events: [
    {
      id: "ev-tel-poojan",
      name: "Tel Poojan",
      dateLabel: "Friday, 22nd January 2027",
      timeLabel: "",
      venue: "",
      address: "",
      description: "",
      mapUrl: VENUE_MAPS_URL,
      mediaUrl: "/assets/templates/t1/event-tel-poojan.webp",
      mediaType: "image",
      motif: "tel",
    },
    {
      id: "ev-matra-poojan",
      name: "Matra Poojan",
      dateLabel: "Saturday, 23rd January 2027",
      timeLabel: "",
      venue: "",
      address: "",
      description: "",
      mapUrl: VENUE_MAPS_URL,
      mediaUrl: "/assets/templates/t1/event-matra-poojan.webp",
      mediaType: "image",
      motif: "matra",
    },
    {
      id: "ev-vivah",
      name: "Tilak & Shubh Vivah",
      dateLabel: "Monday, 25th January 2027",
      timeLabel: "",
      venue: "",
      address: "",
      description: "",
      mapUrl: VENUE_MAPS_URL,
      mediaUrl: "/assets/templates/t1/wedding.mp4?v=2",
      mediaType: "video",
      posterUrl: "/assets/templates/t1/wedding-poster.webp",
      motif: "vivah",
    },
    {
      id: "ev-vidai",
      name: "Vidai",
      dateLabel: "Tuesday, 26th January 2027",
      timeLabel: "",
      venue: "",
      address: "",
      description: "",
      mapUrl: VENUE_MAPS_URL,
      mediaUrl: "/assets/templates/t1/event-vidai.webp",
      mediaType: "image",
      motif: "vidai",
    },
  ],

  venueName: "Imagine Resort",
  venueAddress: "CP-25, Basant Kunj, IIM Road, Opp. Joggers Park, Dubagga, Lucknow",
  venueCity: "Lucknow",
  venueState: "Uttar Pradesh, India",
  googleMapsUrl: VENUE_MAPS_URL,
  venueEmbedQuery: "Imagine Resort, Sector B, Basant Kunj, Dubagga, Lucknow",

  rsvpPhone: "919807753143",
  rsvpPhoneDisplay: "+91 98077 53143",
  rsvpNote:
    "Please let us know if you will be joining us — your reply opens directly on WhatsApp.",
  footerMessage:
    "for being part of our wedding celebrations, from Tel Poojan to the Shubh Vivah and Vidai. Your love and blessings mean the world to us.",
  musicUrl: "/assets/audio/sunehra.mp3?v=2",
};
