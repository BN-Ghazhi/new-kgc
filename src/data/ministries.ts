import type { Ministry } from "@/types";

/**
 * MINISTRIES — currently PLACEHOLDER data (see the warning below).
 *
 * The Ministries page shows a polished empty state whenever this array is
 * empty, so emptying it again is always a safe fallback.
 *
 * SHAPE OF A VERIFIED MINISTRY
 * -----------------------------------
 * Add a new object to the array following the `Ministry` type, e.g.:
 *
 * {
 *   slug: "childrens-ministry",
 *   name: "Children's Ministry",              // verified name
 *   image: "/images/ministries/children.jpg",
 *   shortDescription: "A verified one-line summary.",
 *   overview: "A verified overview of the ministry's approach.",
 *   mission: "A verified mission statement.",
 *   activities: ["Verified activity 1", "Verified activity 2"],
 *   meetingInfo: "Verified meeting day/time, once supplied",
 *   gallery: ["/images/ministries/children.jpg"],
 *   upcomingProgrammes: [],
 * }
 *
 * Only add a ministry once its name, description and activities have been
 * verified. Do not invent any of these fields.
 */
/**
 * ⚠️ PLACEHOLDER CONTENT — REPLACE BEFORE LAUNCH ⚠️
 *
 * The six ministry NAMES below are real (they match `ministryCategoryNames`,
 * already shown on the homepage). Everything else — descriptions, overviews,
 * activities, meeting times, programmes — is PLACEHOLDER text written to give
 * the pages a realistic shape for review. None of it has been confirmed by
 * church leadership.
 *
 * Every placeholder field is prefixed `[PLACEHOLDER]` in `meetingInfo` and
 * flagged per-record below, so nothing here can be mistaken for verified copy.
 *
 * TO REPLACE: for each ministry, confirm with leadership and overwrite
 * `shortDescription`, `overview`, `mission`, `activities`, `meetingInfo` and
 * `upcomingProgrammes`. Swap `image`/`gallery` for real photography, and set
 * `leaderSlug` once ministry leaders are added to `leadership.ts`.
 */
export const ministries: Ministry[] = [
  {
    slug: "childrens-ministry",
    name: "Children's Ministry",
    image: "/images/ministries/ministry-1.svg",
    shortDescription:
      "[Placeholder] Nurturing children in the knowledge and love of Christ through age-appropriate teaching.",
    overview:
      "[Placeholder overview — to be replaced with verified copy.] Our Children's Ministry creates a safe, joyful environment where children learn the Scriptures at their own level, build friendships, and take their first steps in faith. Trained teachers and volunteers serve each age group every Sunday.",
    mission:
      "[Placeholder] To lay a firm biblical foundation in every child and partner with parents in raising them in the faith.",
    activities: [
      "[Placeholder] Sunday children's classes by age group",
      "[Placeholder] Bible memory and storytelling sessions",
      "[Placeholder] Annual children's week celebration",
      "[Placeholder] Holiday Bible club",
    ],
    meetingInfo: "[PLACEHOLDER — confirm day, time and venue with leadership]",
    gallery: [],
    upcomingProgrammes: [],
  },
  {
    slug: "youth-ministry",
    name: "Youth Ministry",
    image: "/images/ministries/ministry-2.svg",
    shortDescription:
      "[Placeholder] Equipping young people to follow Christ with conviction and discover their God-given purpose.",
    overview:
      "[Placeholder overview — to be replaced with verified copy.] The Youth Ministry is a community where teenagers and young adults grow in Scripture, ask honest questions, and are mentored towards purpose. We meet for teaching, worship and fellowship, and serve together in outreach.",
    mission:
      "[Placeholder] To raise a generation of young believers grounded in the Word and prepared to lead.",
    activities: [
      "[Placeholder] Weekly youth service",
      "[Placeholder] Mentorship and discipleship groups",
      "[Placeholder] Skills and career guidance sessions",
      "[Placeholder] Youth camp and retreats",
    ],
    meetingInfo:
      "[PLACEHOLDER — a Tuesday youth service is listed in site.ts service times; confirm details]",
    gallery: [],
    upcomingProgrammes: [],
  },
  {
    slug: "womens-ministry",
    name: "Women's Ministry",
    image: "/images/ministries/ministry-3.svg",
    shortDescription:
      "[Placeholder] Building women in faith, family and purpose through fellowship, prayer and the Word.",
    overview:
      "[Placeholder overview — to be replaced with verified copy.] The Women's Ministry brings women of every season together for Bible study, prayer and mutual encouragement, with practical support for marriage, motherhood and vocation.",
    mission:
      "[Placeholder] To strengthen women in their walk with God and equip them to serve their homes, church and communities.",
    activities: [
      "[Placeholder] Monthly women's fellowship",
      "[Placeholder] Bible study and prayer meetings",
      "[Placeholder] Marriage and family seminars",
      "[Placeholder] Community care and visitation",
    ],
    meetingInfo: "[PLACEHOLDER — confirm day, time and venue with leadership]",
    gallery: [],
    upcomingProgrammes: [],
  },
  {
    slug: "mens-ministry",
    name: "Men's Ministry",
    image: "/images/ministries/ministry-4.svg",
    shortDescription:
      "[Placeholder] Calling men to godly leadership in the home, the church and the workplace.",
    overview:
      "[Placeholder overview — to be replaced with verified copy.] The Men's Ministry gathers men for teaching, accountability and service, addressing faith, fatherhood, work and integrity with candour and biblical grounding.",
    mission:
      "[Placeholder] To develop men of integrity who lead their families and serve faithfully in the Kingdom.",
    activities: [
      "[Placeholder] Monthly men's fellowship",
      "[Placeholder] Accountability and discipleship groups",
      "[Placeholder] Fatherhood and leadership seminars",
      "[Placeholder] Practical service and church projects",
    ],
    meetingInfo: "[PLACEHOLDER — confirm day, time and venue with leadership]",
    gallery: [],
    upcomingProgrammes: [],
  },
  {
    slug: "music-ministry",
    name: "Music Ministry",
    image: "/images/ministries/ministry-5.svg",
    shortDescription:
      "[Placeholder] Leading the congregation into God's presence through worship, song and instrumentation.",
    overview:
      "[Placeholder overview — to be replaced with verified copy.] The Music Ministry comprises the choir, praise team and instrumentalists who lead worship at every service and at the church's conventions and special programmes.",
    mission:
      "[Placeholder] To lead the church in worship that honours God and prepares hearts to receive His Word.",
    activities: [
      "[Placeholder] Weekly choir and praise team rehearsals",
      "[Placeholder] Sunday worship leading",
      "[Placeholder] Instrument training for new members",
      "[Placeholder] Ministration at conventions and special services",
    ],
    meetingInfo: "[PLACEHOLDER — confirm rehearsal day, time and venue]",
    gallery: [],
    upcomingProgrammes: [],
  },
  {
    slug: "missions-and-evangelism",
    name: "Missions & Evangelism",
    image: "/images/ministries/ministry-6.svg",
    shortDescription:
      "[Placeholder] Taking the Gospel of Grace beyond our walls through outreach, missions and community service.",
    overview:
      "[Placeholder overview — to be replaced with verified copy.] Missions & Evangelism mobilises the church for outreach — street evangelism, community support and support for branch planting across Ghana, in line with the church's calling to take the Grace to the world.",
    mission:
      "[Placeholder] To win souls for the Kingdom and support the growth of the church across Ghana and beyond.",
    activities: [
      "[Placeholder] Community outreach and street evangelism",
      "[Placeholder] Branch planting support",
      "[Placeholder] Hospital and prison visitation",
      "[Placeholder] Relief and community assistance",
    ],
    meetingInfo: "[PLACEHOLDER — confirm outreach schedule with leadership]",
    gallery: [],
    upcomingProgrammes: [],
  },
];

/**
 * Ministry category names for the homepage teaser row only — just labels,
 * not full Ministry records. Link to the general /ministries directory
 * rather than an individual slug, since none of these has a verified
 * detail page yet.
 */
export const ministryCategoryNames = [
  "Children's Ministry",
  "Youth Ministry",
  "Women's Ministry",
  "Men's Ministry",
  "Music Ministry",
  "Missions & Evangelism",
];
