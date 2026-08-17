import type { ChurchInfo } from "@/types";

/**
 * Year Kingdom Grace Chapel was founded, used to derive
 * `yearsSinceFounding` so the figure cannot go stale.
 *
 * ⚠️ Derived from the verified statement that the church was established
 * "more than 34 years ago" (see the Founder's biography in
 * `data/leadership.ts`), which places the founding at 1991. The exact year
 * has NOT itself been confirmed by church leadership — confirm it before
 * launch, since it now drives the "years of faithfulness" figure shown in
 * the homepage hero.
 */
const FOUNDING_YEAR = 1991;

/**
 * SINGLE SOURCE OF TRUTH for church-wide details.
 * Edit this file to update information across the entire site.
 *
 * Fields marked "placeholder" have NOT been verified and must be
 * confirmed with church leadership before the site goes live.
 * Everything else below has been verified by the church.
 */
export const churchInfo: ChurchInfo = {
  name: "Kingdom Grace Chapel",
  shortName: "KGC",
  tagline: "Experience God's Grace. Discover Your Purpose.",
  slogan: "Taking the Grace to the World",
  vision:
    "To develop the creative potential of the Church and prepare them to become responsible citizens and transformational ambassadors through the Gospel of Grace.",
  mission: [
    {
      title: "Winning Souls",
      description: "Winning souls for the Kingdom of God.",
    },
    {
      title: "Transforming Lives",
      description: "Transforming lives through the ministry of His Grace.",
    },
    {
      title: "Experiencing His Presence",
      description:
        "Experiencing His presence and the power of the Holy Spirit.",
    },
    {
      title: "Grace as Our Solution",
      description: "Making the Grace of Jesus our solution.",
    },
  ],
  greaterGrace: {
    eyebrow: "Annual Convention",
    title: "Greater Grace",
    // Verified: Greater Grace is an annual gathering held in October.
    monthLabel: "Every October",
    paragraphs: [
      // Note on scope: "from our branches" rather than "from our branches
      // across Ghana" — the verified directory covers Greater Accra and
      // Kasoa, so a nationwide claim overstated the church's footprint.
      "Greater Grace is our annual convention, and the gathering our church family looks forward to all year. Each October, believers come from our branches to worship together, to sit under the Word, and to seek God for the season ahead.",
      "Throughout the convention we give ourselves to praise, to sound biblical teaching, and to prayer offered in expectation that God will answer. It is a time set apart from the ordinary rhythm of the year: testimonies are shared, burdens are laid down, and people return home changed.",
      "Whether you have belonged to this church for decades or are visiting for the very first time, there is a place for you at Greater Grace. Come expecting God to move. The God who has sustained this ministry for more than three decades is the same God who meets us each October.",
    ],
    highlight:
      "Greater Grace returns this October. Dates, venue and the full programme will be announced soon.",
    // TODO: Confirm with church leadership before launch — exact dates, daily
    // times, venue, guest ministers, and dedicated convention artwork. Only
    // `monthLabel` (October) has been verified, so no specific date is shown.
    //
    // The venue is deliberately NOT stated in the homepage section: it is
    // listed as unconfirmed in `data/events.ts`, so printing the
    // headquarters address there would have presented a guess as fact.
    image: "/images/hero/hero-1.jpg",
    imageAlt:
      "Kingdom Grace Chapel congregation gathered in worship at the Greater Grace convention",
  },
  logo: "/images/kingdom-grace-chapel-logo.png",
  country: "Ghana",
  generalOverseer: {
    name: "Bishop-Elect Dr. Seth Nana Opoku",
    title: "Founder and General Overseer",
    photo: "/images/leadership/bishop-elect-seth-nana-opoku.jpg",
    introMessage:
      "Grace and peace to you in the name of our Lord and Saviour, Jesus Christ.\n\n" +
      "It is my great joy to welcome you to the official website of Kingdom Grace Chapel. Whether you are visiting us for the first time, searching for a place of worship, seeking spiritual encouragement, or already part of our church family, we are honoured to have you here.\n\n" +
      "Kingdom Grace Chapel exists to proclaim the Gospel of Grace, win souls for the Kingdom of God, transform lives through the ministry of Jesus Christ, and raise responsible citizens and transformational ambassadors. We believe that every person carries God-given potential and that, through faith, sound biblical teaching, prayer and the power of the Holy Spirit, lives can be renewed and destinies fulfilled.\n\n" +
      "For more than three decades, the Lord has faithfully guided this ministry. By His grace, we continue to serve communities, develop leaders, strengthen families and create opportunities for people to encounter God's presence. Our desire is not only to gather people for worship, but also to equip them to grow in grace, discover their purpose and make a meaningful impact in the world.\n\n" +
      "At Kingdom Grace Chapel, you will find a welcoming family committed to prayer, worship, discipleship, fellowship and service. We invite you to explore our sermons, learn about our branches and ministries, join one of our services, or reach out to us with a prayer request.\n\n" +
      "May this website become a source of encouragement, direction and spiritual growth to you. It is our prayer that, as you connect with this ministry, you will experience the transforming grace of God in every area of your life.\n\n" +
      "Once again, welcome to Kingdom Grace Chapel.\n\n" +
      "Taking the Grace to the World.",
  },
  headquarters: {
    name: "Kingdom Grace Chapel — Headquarters",
    address: "Weija Waterworks Intake, Accra, Ghana",
    isPlaceholderAddress: false,
  },
  /**
   * Must match the number of entries in the verified directory in
   * `data/branches.ts` (currently 7). It was previously hardcoded to 10,
   * which overstated the roster the site can actually show.
   *
   * Not imported from `branches.ts` on purpose: that module already imports
   * `churchInfo` from here, so referencing it would create a circular
   * import. Update this by hand when a branch is added there.
   */
  branchCountApprox: 7,
  /**
   * Derived from the founding year rather than hardcoded — the previous
   * fixed `34` silently became wrong every January.
   */
  yearsSinceFounding: new Date().getFullYear() - FOUNDING_YEAR,
  contact: {
    phone: "+233 24 463 4135",
    phoneLink: "tel:+233244634135",
    email: "kingdomgracec@gmail.com",
    emailLink: "mailto:kingdomgracec@gmail.com",
    gpsCode: "GJ 038-8360",
    // WhatsApp has not been verified as a distinct contact channel yet.
    whatsappPlaceholder: "+233 [Placeholder WhatsApp Number]",
  },
  social: [
    {
      platform: "facebook",
      url: "https://web.facebook.com/profile.php?id=100064793313937&sk=about",
      label: "Kingdom Grace Chapel on Facebook",
    },
    {
      platform: "instagram",
      url: "https://www.instagram.com/kingdomgracechapel/",
      label: "Kingdom Grace Chapel on Instagram (@kingdomgracechapel)",
    },
    {
      platform: "tiktok",
      url: "https://www.tiktok.com/@kgchq",
      label: "Kingdom Grace Chapel on TikTok (@kgchq)",
    },
    {
      platform: "youtube",
      url: "https://www.youtube.com/@KGCHQ",
      label: "Kingdom Grace Chapel on YouTube (@KGCHQ)",
    },
  ],
  serviceTimes: [
    {
      id: "sunday-grace-touch",
      name: "Grace Touch Service",
      day: "Sunday",
      time: "8:00 AM – 11:30 AM",
      displayTime: "8:00 AM – 11:30 AM",
      startTime: "08:00",
      endTime: "11:30",
      sortOrder: 1,
      description: "Our main gathering of worship, the Word and community.",
    },
    {
      id: "monday-intercession",
      name: "Intercessory Prayers",
      day: "Monday",
      time: "6:00 PM – 7:00 PM",
      displayTime: "6:00 PM – 7:00 PM",
      startTime: "18:00",
      endTime: "19:00",
      sortOrder: 2,
      description: "A time of corporate intercession for the church and nation.",
    },
    {
      id: "tuesday-youth",
      name: "Youth Service",
      day: "Tuesday",
      time: "7:00 PM – 8:30 PM",
      displayTime: "7:00 PM – 8:30 PM",
      startTime: "19:00",
      endTime: "20:30",
      sortOrder: 3,
      description: "A dedicated service for young people to grow in faith together.",
    },
    {
      id: "friday-prayer-deliverance",
      name: "Prayer & Deliverance Service",
      day: "Friday",
      time: "7:00 PM – 9:00 PM",
      displayTime: "7:00 PM – 9:00 PM",
      startTime: "19:00",
      endTime: "21:00",
      sortOrder: 5,
      description: "A time of prayer, worship and deliverance ministry.",
    },
  ],
};

/** Instagram handle for display alongside the Instagram link/icon. */
export const instagramHandle = "@kingdomgracechapel";
