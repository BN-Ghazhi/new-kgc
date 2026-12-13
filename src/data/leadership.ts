import type { Leader } from "@/types";
import {
  FOUNDING_YEAR,
  generalOverseerYearsInMinistry,
  yearsSince,
} from "./site";

/**
 * Leadership roster. The Founder and General Overseer's record below is
 * fully verified.
 *
 * The seven branch pastors that follow have verified NAMES and BRANCH
 * ASSIGNMENTS (supplied by the church), but their photographs and
 * biographies are still outstanding — see the note above that block.
 *
 * The Leadership page shows a polished empty state for the "Pastors &
 * Leaders" grid whenever this array holds only the General Overseer, and
 * switches to the full roster once other entries exist.
 *
 * HOW TO ADD A VERIFIED LEADER LATER
 * -----------------------------------
 * Add a new object to the array following the `Leader` type, e.g.:
 *
 * {
 *   slug: "jane-doe-assistant-leader",
 *   name: "Pastor Jane Doe",           // verified name
 *   position: "Assistant Leader",      // one of the Leader["position"] options
 *   photo: "/images/leadership/jane-doe.jpg",
 *   bio: "A verified biography once supplied by church leadership.",
 *   isPlaceholderBio: false,
 * }
 *
 * Only add a leader once their name, position and bio have been verified.
 * Do not invent any of these fields.
 */
export const leadership: Leader[] = [
  {
    slug: "bishop-elect-dr-seth-nana-opoku",
    name: "Bishop-Elect Dr. Seth Nana Opoku",
    title: "Bishop-Elect",
    position: "Founder and General Overseer",
    photo: "/images/leadership/bishop-elect-seth-nana-opoku.jpg",
    imageAlt:
      "Bishop-Elect Dr. Seth Nana Opoku, Founder and General Overseer of Kingdom Grace Chapel",
    featured: true,
    // The year figures below are interpolated, not written in, so the prose
    // ages with the ministry instead of going stale each January.
    shortBio: `Bishop-Elect Dr. Seth Nana Opoku is the Founder and General Overseer of Kingdom Grace Chapel. With ${generalOverseerYearsInMinistry} years of ministry experience, he carries an apostolic and prophetic mandate focused on transforming lives, raising leaders and taking the Gospel of Grace to the world. He is also an international speaker, life coach, counsellor and President of the Accra–Ga South Pastors Network.`,
    bio: `Bishop-Elect Dr. Seth Nana Opoku is the Founder and General Overseer of Kingdom Grace Chapel, a ministry committed to taking the message of God's grace to the world. With ${generalOverseerYearsInMinistry} years of dedicated ministry experience, he has faithfully served the Body of Christ through preaching, teaching, pastoral leadership, counselling and apostolic ministry.

Under his visionary leadership, Kingdom Grace Chapel was established more than ${yearsSince(FOUNDING_YEAR)} years ago and has grown into a thriving ministry with branches in different communities. His leadership continues to raise believers, develop ministers and equip people to become responsible citizens and transformational ambassadors through the Gospel of Grace.

Bishop-Elect Dr. Seth Nana Opoku carries a strong apostolic and prophetic mantle. His ministry is marked by biblical teaching, spiritual insight, leadership development, discipleship and the transformation of lives through the grace and power of God. As an international speaker, he has ministered and participated in Christian engagements across several countries, including the United States of America, Canada, the United Kingdom, South Africa, Nigeria and Tanzania.

Beyond the pulpit, he is a respected life coach and counsellor, offering spiritual and practical guidance to individuals, families, leaders and ministers. His passion is to help people discover their God-given potential, grow spiritually and fulfil their purpose.

He also serves as the President of the Accra–Ga South Pastors Network, where he contributes to ministerial fellowship, pastoral unity, leadership development and the advancement of God's Kingdom.

Bishop-Elect Dr. Seth Nana Opoku studied Human Resource Management at the University of Ghana Business School. His educational and ministry experience have strengthened his approach to leadership, organisational development and the nurturing of people.

His life and ministry are deeply anchored in 2 Peter 3:18, which encourages believers to grow in the grace and knowledge of Jesus Christ. This scripture reflects his personal conviction and the central message of his ministry.

He is married to Mrs. Rachael Opoku, and they are blessed with four children. Together, they have remained committed to family, ministry and service to God.

Through his apostolic leadership, prophetic ministry and unwavering commitment to the Gospel, Bishop-Elect Dr. Seth Nana Opoku continues to inspire lives, raise leaders and advance the mandate of Kingdom Grace Chapel: Taking the Grace to the World.`,
    isPlaceholderBio: false,
    yearsInMinistry: generalOverseerYearsInMinistry,
    ministryFocus: "Apostolic Ministry",
    education: "Human Resource Management, University of Ghana Business School",
    favouriteScripture: "2 Peter 3:18",
    spouse: "Mrs. Rachael Opoku",
    numberOfChildren: 4,
    otherRoles: [
      "International Speaker",
      "Life Coach",
      "Counsellor",
      "President, Accra–Ga South Pastors Network",
    ],
    ministryCountries: [
      "United States of America",
      "Canada",
      "United Kingdom",
      "South Africa",
      "Nigeria",
      "Tanzania",
    ],
    social: [
      {
        platform: "facebook",
        url: "https://web.facebook.com/R.S.OPrinciples/",
        label: "Visit Bishop-Elect Dr. Seth Nana Opoku on Facebook",
      },
    ],
  },
  /**
   * BRANCH PASTORS
   *
   * Names and branch assignments below were supplied by the church and are
   * treated as verified — they drive the "Branch Pastor" line on each branch
   * card and branch detail page via `pastorSlug`/`branchSlug`.
   *
   * Photographs and biographies have NOT been supplied for these pastors, so
   * each entry keeps `isPlaceholderBio: true` (the leadership card renders a
   * visible "Profile to be confirmed" badge) and points at a generic portrait
   * placeholder. Nothing here is invented: no bio text, no honorific beyond
   * what was given, no title expansion.
   *
   * TO COMPLETE A PROFILE: add `photo`, a real `bio`/`shortBio`, then set
   * `isPlaceholderBio: false`. Keep `slug` unchanged so the branch pages
   * continue to resolve.
   */
  {
    slug: "rev-matthew-frimpong",
    name: "Rev. Matthew Frimpong",
    position: "Branch Pastor",
    branchSlug: "weija-headquarters",
    photo: "/images/leadership/leader-1.svg",
    imageAlt: "Portrait placeholder — awaiting a photograph of Rev. Matthew Frimpong",
    shortBio: "Branch Pastor, Weija Headquarters. Full profile to be confirmed.",
    bio: "Profile to be confirmed. Rev. Matthew Frimpong serves as Branch Pastor of the Weija Headquarters of Kingdom Grace Chapel. A verified biography will be published once supplied by the church office.",
    isPlaceholderBio: true,
  },
  {
    slug: "pas-samuel-asafo",
    name: "Pas. Samuel Asafo",
    position: "Branch Pastor",
    branchSlug: "kasoa-buduburam",
    photo: "/images/leadership/leader-2.svg",
    imageAlt: "Portrait placeholder — awaiting a photograph of Pas. Samuel Asafo",
    shortBio: "Branch Pastor, Kasoa Buduburam Branch. Full profile to be confirmed.",
    bio: "Profile to be confirmed. Pas. Samuel Asafo serves as Branch Pastor of the Kasoa Buduburam Branch of Kingdom Grace Chapel. A verified biography will be published once supplied by the church office.",
    isPlaceholderBio: true,
  },
  {
    slug: "pas-seth-dumeloameo",
    name: "Pas. Seth Dumeloameo",
    position: "Branch Pastor",
    branchSlug: "kaneshie-mataheko",
    photo: "/images/leadership/leader-3.svg",
    imageAlt: "Portrait placeholder — awaiting a photograph of Pas. Seth Dumeloameo",
    shortBio: "Branch Pastor, Kaneshie Mataheko Branch. Full profile to be confirmed.",
    bio: "Profile to be confirmed. Pas. Seth Dumeloameo serves as Branch Pastor of the Kaneshie Mataheko Branch of Kingdom Grace Chapel. A verified biography will be published once supplied by the church office.",
    isPlaceholderBio: true,
  },
  {
    slug: "pas-george-akuamua",
    name: "Pas. George Akuamua",
    position: "Branch Pastor",
    branchSlug: "osu",
    photo: "/images/leadership/leader-4.svg",
    imageAlt: "Portrait placeholder — awaiting a photograph of Pas. George Akuamua",
    shortBio: "Branch Pastor, Osu Branch. Full profile to be confirmed.",
    bio: "Profile to be confirmed. Pas. George Akuamua serves as Branch Pastor of the Osu Branch of Kingdom Grace Chapel. A verified biography will be published once supplied by the church office.",
    isPlaceholderBio: true,
  },
  {
    slug: "pas-praise-opoku",
    name: "Pas. Praise Opoku",
    position: "Branch Pastor",
    branchSlug: "kwabenya",
    photo: "/images/leadership/leader-5.svg",
    imageAlt: "Portrait placeholder — awaiting a photograph of Pas. Praise Opoku",
    shortBio: "Branch Pastor, Kwabenya Branch. Full profile to be confirmed.",
    bio: "Profile to be confirmed. Pas. Praise Opoku serves as Branch Pastor of the Kwabenya Branch of Kingdom Grace Chapel. A verified biography will be published once supplied by the church office.",
    isPlaceholderBio: true,
  },
  {
    slug: "pas-emmanuel-k-agyin",
    name: "Pas. Emmanuel K. Agyin",
    position: "Branch Pastor",
    branchSlug: "la",
    photo: "/images/leadership/leader-1.svg",
    imageAlt: "Portrait placeholder — awaiting a photograph of Pas. Emmanuel K. Agyin",
    shortBio: "Branch Pastor, La Branch. Full profile to be confirmed.",
    bio: "Profile to be confirmed. Pas. Emmanuel K. Agyin serves as Branch Pastor of the La Branch of Kingdom Grace Chapel. A verified biography will be published once supplied by the church office.",
    isPlaceholderBio: true,
  },
  {
    slug: "proph-patrick-josiah",
    name: "Proph. Patrick Josiah",
    position: "Branch Pastor",
    branchSlug: "nungua",
    photo: "/images/leadership/leader-2.svg",
    imageAlt: "Portrait placeholder — awaiting a photograph of Proph. Patrick Josiah",
    shortBio: "Branch Pastor, Nungua Branch. Full profile to be confirmed.",
    bio: "Profile to be confirmed. Proph. Patrick Josiah serves as Branch Pastor of the Nungua Branch of Kingdom Grace Chapel. A verified biography will be published once supplied by the church office.",
    isPlaceholderBio: true,
  },
  {
    slug: "rev-samuel-antwi",
    name: "Rev. Samuel Antwi",
    position: "Branch Pastor",
    branchSlug: "united-kingdom",
    photo: "/images/leadership/leader-3.svg",
    imageAlt: "Portrait placeholder — awaiting a photograph of Rev. Samuel Antwi",
    shortBio: "Branch Pastor, United Kingdom Branch. Full profile to be confirmed.",
    bio: "Profile to be confirmed. Rev. Samuel Antwi serves as Branch Pastor of the United Kingdom Branch of Kingdom Grace Chapel. A verified biography will be published once supplied by the church office.",
    isPlaceholderBio: true,
  },
];

/** The featured senior leader — used on the leadership page and homepage. */
export const generalOverseer =
  leadership.find((l) => l.featured) ?? leadership[0];
