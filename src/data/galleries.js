// Sports shown on the site. `slug` is used in URLs and in folder names (lowercase).
export const sports = [
  { slug: "football",  name: "Football" },
  { slug: "rugby",     name: "Rugby" },
  { slug: "climbing",  name: "Climbing" },
  { slug: "cycling",   name: "Cycling" },
  { slug: "athletics", name: "Athletics" },
  { slug: "hockey",    name: "Hockey" }
];

// One entry per event. Full-size photos go in:
//   originals/events/<sport>/<slug>/
// then run `npm run events` to create the low-res previews and the
// high-quality downloads. See README.md ("Event photos and downloads").
//
//   sport    one of the slugs above
//   slug     lowercase-with-dashes, used in the folder name and URL
//   date     match date, YYYY-MM-DD
//   added    day you uploaded it, YYYY-MM-DD (newest one is the
//            "Just added" message on the home page)
//   note     optional: replaces the default home page wording
const galleries = [
  {
    sport: "football",
    slug: "rushmoor-vs-beacon-hill",
    title: "Rushmoor vs Beacon Hill",
    location: "Rushmoor",
    date: "2026-11-28",   // TODO: set the real match date
    added: "2026-12-04",
    note: ""
  }
];

export default galleries;
