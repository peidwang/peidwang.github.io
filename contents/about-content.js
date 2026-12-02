/**
 * About page content
 * ------------------
 * The profile photo, biography and links shown on the About page.
 * Links without a url (the email address) are shown as plain text. Each link gets an
 * icon automatically: no url = email, .pdf = CV, Google Scholar, ORCID, or a generic link.
 */

window.PAGE_CONTENT = {
  title: { zh: "课题组成员", en: "Group Members" },
  futureMember: {
    image: "assets/about/future-member.jpg",
    alt: { zh: "穿着衬衣的小猴子", en: "A little monkey wearing a shirt" },
    caption: { zh: "下一位组员，也许就是你！", en: "This could be you!" },
  },
  profile: {
    name: { zh: "王沛东", en: "Peidong Wang" },
    image: "assets/about/profile.jpg",
    // One object per paragraph. Inline links use <a href="..." target="_blank" rel="noreferrer">text</a>.
    biography: [
      {
        zh: "王沛东将于 2026 年 12 月加入<a href=\"https://aos.fudan.edu.cn\" target=\"_blank\" rel=\"noreferrer\">复旦大学大气与海洋科学系</a>，担任助理教授、相辉青年学者。他研究平流层化学与全球气候系统之间的耦合。",
        en: "Peidong Wang will join the <a href=\"https://aos.fudan.edu.cn\" target=\"_blank\" rel=\"noreferrer\">Department of Atmospheric and Oceanic Sciences at Fudan University</a> in December 2026 as an assistant professor and Xianghui Young Scholar. He studies the coupling between stratospheric chemistry and the global climate system.",
      },
      {
        zh: "他目前在斯坦福大学从事博士后研究，合作导师是 <a href=\"https://climatelab.stanford.edu/\" target=\"_blank\" rel=\"noreferrer\">Noah Diffenbaugh</a>。他于 2025 年获麻省理工学院博士学位，师从 <a href=\"https://www.ssolomongroup.mit.edu/\" target=\"_blank\" rel=\"noreferrer\">Susan Solomon</a>。2019 年获威斯康星大学麦迪逊分校学士学位，本科导师为 <a href=\"https://hollowaygroup.org/\" target=\"_blank\" rel=\"noreferrer\">Tracey Holloway</a>。",
        en: "He is a postdoctoral researcher at Stanford University, where he works with <a href=\"https://climatelab.stanford.edu/\" target=\"_blank\" rel=\"noreferrer\">Noah Diffenbaugh</a>. He earned his PhD from MIT in 2025 under the supervision of <a href=\"https://www.ssolomongroup.mit.edu/\" target=\"_blank\" rel=\"noreferrer\">Susan Solomon</a>. He earned his B.S. in 2019 at the University of Wisconsin–Madison, where he worked with <a href=\"https://hollowaygroup.org/\" target=\"_blank\" rel=\"noreferrer\">Tracey Holloway</a>.",
      },
    ],
    links: [
      { label: { zh: "pdwang@stanford.edu", en: "pdwang@stanford.edu" } },
      { label: { zh: "CV", en: "CV" }, url: "assets/about/CV_PeidongWang.pdf" },
      { label: { zh: "Google Scholar", en: "Google Scholar" }, url: "https://scholar.google.com/citations?user=6-8u9dYAAAAJ&hl=en" },
      { label: { zh: "ORCID", en: "ORCID" }, url: "https://orcid.org/0000-0002-6491-7171" },
    ],
  },
};
