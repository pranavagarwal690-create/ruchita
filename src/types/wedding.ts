export type TemplateId = "template-1";

export interface WeddingEvent {
  id: string;
  name: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
  description: string;
  mapUrl: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  posterUrl?: string;
  motif?: "haldi" | "mehndi" | "tel" | "matra" | "vivah" | "vidai";
}

export interface GalleryPhoto {
  url: string;
  caption: string;
}

export interface FamilyBlessingGroup {
  groupLabel: string;
  members: string;
}

export interface WeddingData {
  id: string;
  slug: string;
  templateId: TemplateId;

  groomName: string;
  brideName: string;
  groomParents: string;
  brideParents: string;

  weddingDate: string;
  weddingDateDisplay: string;
  weddingDayDisplay: string;
  weddingTimeDisplay: string;
  ceremonyTitle: string;

  invocationTitle: string;
  invocationShloka: string;
  eventsShlokaTitle?: string;
  eventsShloka?: string;
  eventsTitle?: string;
  introEyebrow: string;
  introMessage: string;
  kidsInviteLine?: string;
  kidsInviteNames?: string;
  familyBlessings: FamilyBlessingGroup[];
  wbcfLine?: string;

  heroPhotoUrl: string;
  venuePhotoUrl?: string;
  showMemories?: boolean;
  galleryPhotos: GalleryPhoto[];
  events: WeddingEvent[];

  venueName: string;
  venueAddress: string;
  venueCity: string;
  venueState: string;
  googleMapsUrl: string;
  venueEmbedQuery: string;

  rsvpPhone: string;
  rsvpPhoneDisplay: string;
  rsvpNote: string;
  footerMessage: string;
  musicUrl: string;
}
