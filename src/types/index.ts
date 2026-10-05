// Central type definitions for all editable church content.
// Keeping these separate from data files means data files stay
// lightweight and get full autocomplete + type-checking when edited.

export interface NavLink {
  label: string;
  href: string;
  /** True for links that leave the site (opens in a new tab with an external-link icon). */
  external?: boolean;
  children?: NavLink[];
}

export interface SocialLink {
  platform:
    | "facebook"
    | "instagram"
    | "youtube"
    | "tiktok"
    | "twitter"
    | "whatsapp";
  url: string;
  label: string;
}

export interface ServiceTime {
  id: string;
  name: string; // e.g. "Sunday Worship Service"
  day: string; // e.g. "Sunday"
  time: string; // display-friendly time, e.g. "8:00 AM – 11:30 AM"
  description?: string;
  startTime?: string; // machine-friendly 24-hour time, e.g. "08:00"
  endTime?: string; // machine-friendly 24-hour time, e.g. "11:30"
  displayTime?: string; // explicit 12-hour format for display
  sortOrder?: number; // week order fallback
}

export interface MissionPoint {
  title: string;
  description: string;
}

export interface ChurchInfo {
  name: string;
  shortName: string;
  tagline: string;
  /** Official verified slogan — distinct from the homepage hero headline copy. */
  slogan: string;
  /** Official verified vision statement — display in full on dedicated pages. */
  vision: string;
  /** Official verified four-point mission statement. */
  mission: MissionPoint[];
  /**
   * Homepage section for Greater Grace, the church's annual convention held
   * each October. Only the month is verified — exact dates, times, venue and
   * speakers must be confirmed with leadership before launch.
   */
  greaterGrace: {
    eyebrow: string;
    title: string;
    /** When the convention runs, e.g. "Every October". Month-level only until
     *  specific dates are verified. */
    monthLabel: string;
    /** Where the convention is held — verified as the Weija headquarters. */
    venueLabel: string;
    /** Rendered as separate paragraphs, in order. */
    paragraphs: string[];
    /** Short pull-quote shown beneath the body copy. */
    highlight: string;
    image: string;
    imageAlt: string;
  };
  /** Path to the official church logo/crest under /public. */
  logo: string;
  country: string;
  generalOverseer: {
    name: string;
    title: string;
    photo: string;
    introMessage: string;
  };
  headquarters: {
    name: string;
    address: string; // placeholder if not confirmed
    isPlaceholderAddress: boolean;
  };
  branchCountApprox: number;
  /** Sourced from the General Overseer's verified bio ("established more than 34 years ago"). */
  yearsSinceFounding: number;
  contact: {
    phone: string;
    phoneLink: string;
    email: string;
    emailLink: string;
    gpsCode: string;
    whatsapp: string;
    /** wa.me link: international format, digits only, no leading 0 or +. */
    whatsappLink: string;
  };
  social: SocialLink[];
  serviceTimes: ServiceTime[];
}

export interface Leader {
  slug: string;
  name: string;
  /** Official title, e.g. "Bishop-Elect" — distinct from `position`. */
  title?: string;
  position:
    | "Founder and General Overseer"
    | "General Overseer"
    | "Assistant Leader"
    | "Senior Pastor"
    | "Branch Pastor"
    | "Ministry Leader"
    | "Administrative Leader";
  photo: string;
  imageAlt?: string;
  /** Highlights this leader prominently (e.g. on the leadership page and homepage). */
  featured?: boolean;
  /** Concise profile for cards and homepage previews. */
  shortBio?: string;
  /** Full biography for the leadership detail section. May contain multiple paragraphs separated by blank lines. */
  bio: string; // clearly marked placeholder unless verified
  isPlaceholderBio: boolean;
  yearsInMinistry?: number;
  ministryFocus?: string;
  education?: string;
  favouriteScripture?: string;
  spouse?: string;
  numberOfChildren?: number;
  otherRoles?: string[];
  ministryCountries?: string[];
  branchSlug?: string;
  ministrySlug?: string;
  social?: SocialLink[];
}

export interface Ministry {
  slug: string;
  name: string;
  image: string;
  shortDescription: string;
  overview: string;
  mission: string;
  activities: string[];
  leaderSlug?: string;
  meetingInfo: string; // placeholder
  gallery: string[];
  upcomingProgrammes: { title: string; date: string }[];
}

export interface Branch {
  id: string;
  slug: string;
  name: string;
  /** Public-facing display name, e.g. "Weija Headquarters" */
  displayName: string;
  area: string;
  city: string;
  region: string;
  isHeadquarters: boolean;
  /** Short branch overview. Placeholder until verified copy is supplied. */
  description?: string;
  pastorSlug?: string;
  /** Empty array until a branch's own service schedule is verified. */
  serviceTimes: ServiceTime[];
  /** Null until a verified street address is supplied — never invented. */
  address: string | null;
  isPlaceholderAddress: boolean;
  /** Null until a verified branch phone number is supplied — never invented. */
  phone: string | null;
  /** Null until a verified branch email is supplied — never invented. */
  email: string | null;
  /** Google Maps share link. Null means "Map Coming Soon" — never fabricated. */
  googleMaps: string | null;
  image: string;
  gallery: string[];
  mapEmbedPlaceholder: boolean;
  latitude?: number;
  longitude?: number;
}

export interface Sermon {
  id: string;
  slug: string;
  title: string;
  speaker: string;
  date: string; // ISO date
  scripture: string;
  series?: string;
  bibleBook?: string;
  description: string;
  /** Where this sermon is hosted once added. */
  platform?: "youtube" | "facebook" | "other";
  videoUrl?: string;
  audioUrl?: string;
  thumbnail: string;
  downloadLinkPlaceholder?: string;
  notesLinkPlaceholder?: string;
  /** Highlights this sermon as the featured entry on the sermon library. */
  featured?: boolean;
  /** Display duration, e.g. "58 min". */
  duration?: string;
}

export type EventCategory =
  | "Worship"
  | "Conference"
  | "Outreach"
  | "Youth"
  | "Children"
  | "Prayer"
  | "Other";

export interface ChurchEvent {
  slug: string;
  title: string;
  /** Lead image, used on cards, the hero and social previews. */
  image: string;
  /**
   * Additional photographs from the event, shown as a gallery on its detail
   * page. Omit or leave empty when no photography has been supplied.
   */
  gallery?: string[];
  startDate: string; // ISO
  endDate?: string; // ISO
  /**
   * How precisely the date above is actually known.
   *
   * "day"   — exact dates confirmed; render them in full.
   * "month" — only the month is confirmed. `startDate` is then the 1st of that
   *           month, present purely so the event can be sorted and filtered;
   *           the UI must show month and year only, never the day.
   *
   * Defaults to "day" when omitted.
   */
  datePrecision?: "day" | "month";
  time: string; // placeholder-friendly display string
  /** Free display text for the location, shown to visitors. */
  venue: string;
  /**
   * Slug of the branch hosting this event, when it is held at one of our
   * branches. This — not `venue` — is what links the event to that branch's
   * page, so `venue` stays free-form display copy.
   */
  branchSlug?: string;
  description: string;
  speaker?: string;
  registrationLinkPlaceholder?: string;
  contactPerson?: string;
  category: EventCategory;
}

export interface Testimony {
  id: string;
  name: string;
  photoPlaceholder?: string;
  excerpt: string;
  fullText: string;
  isAnonymous: boolean;
  dateSubmitted: string;
}
