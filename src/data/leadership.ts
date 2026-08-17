import type { Leader } from "@/types";

/**
 * Leadership roster. The Founder and General Overseer's record below is
 * fully verified.
 *
 * No other leader has been verified yet, so no other entries appear here —
 * the Leadership page automatically shows a polished empty state for the
 * "Pastors & Leaders" grid whenever this array has only the General
 * Overseer, and switches to the full roster the moment real entries are
 * added below.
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
    shortBio:
      "Bishop-Elect Dr. Seth Nana Opoku is the Founder and General Overseer of Kingdom Grace Chapel. With 39 years of ministry experience, he carries an apostolic and prophetic mandate focused on transforming lives, raising leaders and taking the Gospel of Grace to the world. He is also an international speaker, life coach, counsellor and President of the Accra–Ga South Pastors Network.",
    bio: `Bishop-Elect Dr. Seth Nana Opoku is the Founder and General Overseer of Kingdom Grace Chapel, a ministry committed to taking the message of God's grace to the world. With 39 years of dedicated ministry experience, he has faithfully served the Body of Christ through preaching, teaching, pastoral leadership, counselling and apostolic ministry.

Under his visionary leadership, Kingdom Grace Chapel was established more than 34 years ago and has grown into a thriving ministry with branches in different communities. His leadership continues to raise believers, develop ministers and equip people to become responsible citizens and transformational ambassadors through the Gospel of Grace.

Bishop-Elect Dr. Seth Nana Opoku carries a strong apostolic and prophetic mantle. His ministry is marked by biblical teaching, spiritual insight, leadership development, discipleship and the transformation of lives through the grace and power of God. As an international speaker, he has ministered and participated in Christian engagements across several countries, including the United States of America, Canada, the United Kingdom, South Africa, Nigeria and Tanzania.

Beyond the pulpit, he is a respected life coach and counsellor, offering spiritual and practical guidance to individuals, families, leaders and ministers. His passion is to help people discover their God-given potential, grow spiritually and fulfil their purpose.

He also serves as the President of the Accra–Ga South Pastors Network, where he contributes to ministerial fellowship, pastoral unity, leadership development and the advancement of God's Kingdom.

Bishop-Elect Dr. Seth Nana Opoku studied Human Resource Management at the University of Ghana Business School. His educational and ministry experience have strengthened his approach to leadership, organisational development and the nurturing of people.

His life and ministry are deeply anchored in 2 Peter 3:18, which encourages believers to grow in the grace and knowledge of Jesus Christ. This scripture reflects his personal conviction and the central message of his ministry.

He is married to Mrs. Rachael Opoku, and they are blessed with four children. Together, they have remained committed to family, ministry and service to God.

Through his apostolic leadership, prophetic ministry and unwavering commitment to the Gospel, Bishop-Elect Dr. Seth Nana Opoku continues to inspire lives, raise leaders and advance the mandate of Kingdom Grace Chapel: Taking the Grace to the World.`,
    isPlaceholderBio: false,
    yearsInMinistry: 39,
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
   * ⚠️ PLACEHOLDER LEADERS — REPLACE BEFORE LAUNCH ⚠️
   *
   * The entries below are NOT real people. No names, roles, photos or
   * biographies have been supplied for anyone other than the General Overseer
   * above. They exist only so the leadership grid and detail layout can be
   * reviewed with more than one card present.
   *
   * Each carries a generic role label instead of an invented personal name,
   * and `isPlaceholderBio: true`, which the leadership page renders as a
   * visible "Profile to be confirmed" notice.
   *
   * TO REPLACE: overwrite each entry with a verified leader — real name,
   * position, photo and bio — and set `isPlaceholderBio: false`. Delete any
   * entry that does not correspond to a real member of the team, or remove
   * all of them to restore the "More of our team, coming soon" empty state.
   */
  {
    slug: "placeholder-senior-pastor",
    name: "[Placeholder] Senior Pastor",
    position: "Senior Pastor",
    photo: "/images/leadership/leader-1.svg",
    imageAlt: "Placeholder portrait — awaiting a verified photograph",
    shortBio:
      "[Placeholder] Name, role and biography to be confirmed with church leadership.",
    bio: "[Placeholder profile — not a real person.] This entry exists so the leadership layout can be reviewed. Replace it with a verified leader's name, position, photograph and biography.",
    isPlaceholderBio: true,
  },
  {
    slug: "placeholder-assistant-leader",
    name: "[Placeholder] Assistant Leader",
    position: "Assistant Leader",
    photo: "/images/leadership/leader-2.svg",
    imageAlt: "Placeholder portrait — awaiting a verified photograph",
    shortBio:
      "[Placeholder] Name, role and biography to be confirmed with church leadership.",
    bio: "[Placeholder profile — not a real person.] This entry exists so the leadership layout can be reviewed. Replace it with a verified leader's name, position, photograph and biography.",
    isPlaceholderBio: true,
  },
  {
    slug: "placeholder-ministry-leader",
    name: "[Placeholder] Ministry Leader",
    position: "Ministry Leader",
    photo: "/images/leadership/leader-3.svg",
    imageAlt: "Placeholder portrait — awaiting a verified photograph",
    shortBio:
      "[Placeholder] Name, role and biography to be confirmed with church leadership.",
    bio: "[Placeholder profile — not a real person.] This entry exists so the leadership layout can be reviewed. Replace it with a verified leader's name, position, photograph and biography.",
    isPlaceholderBio: true,
  },
  {
    slug: "placeholder-administrative-leader",
    name: "[Placeholder] Administrative Leader",
    position: "Administrative Leader",
    photo: "/images/leadership/leader-4.svg",
    imageAlt: "Placeholder portrait — awaiting a verified photograph",
    shortBio:
      "[Placeholder] Name, role and biography to be confirmed with church leadership.",
    bio: "[Placeholder profile — not a real person.] This entry exists so the leadership layout can be reviewed. Replace it with a verified leader's name, position, photograph and biography.",
    isPlaceholderBio: true,
  },
];

/** The featured senior leader — used on the leadership page and homepage. */
export const generalOverseer =
  leadership.find((l) => l.featured) ?? leadership[0];
