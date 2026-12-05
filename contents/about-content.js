/**
 * Group page content
 * ------------------
 * The profile photo, biography and links shown on the Group page.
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
        zh: "将于2026年12月加入<a href=\"https://aos.fudan.edu.cn\" target=\"_blank\" rel=\"noreferrer\">复旦大学大气与海洋科学系</a>，任相辉青年学者、助理教授、博士生导师，入选国家高层次青年人才计划（海外）。他的研究兴趣包括南极臭氧空洞的演变、大气化学与气候的相互作用，以及检测与归因方法和机器学习在化学–气候耦合系统中的应用。",
        en: "Peidong will join the <a href=\"https://aos.fudan.edu.cn\" target=\"_blank\" rel=\"noreferrer\">Department of Atmospheric and Oceanic Sciences at Fudan University</a> in December 2026 as an assistant professor and Xianghui Young Scholar. His research interests include the evolution of the Antarctic ozone hole, interactions between atmospheric chemistry and climate, and the use of detection and attribution methods and machine learning to study the coupled chemistry–climate system.",
      },
      {
        zh: "他于2019年获威斯康星大学麦迪逊分校学士学位，2025年获麻省理工学院博士学位，随后在斯坦福大学开展博士后研究。曾获选为斯坦福科学学者，另获麻省理工学院校长研究生奖学金、Jule Charney Fellowship 和 Carl-Gustaf Rossby 最佳博士论文奖。以第一作者或通讯作者身份在 Nature、PNAS、GRL 等期刊发表论文。",
        en: "He earned his B.S. from the University of Wisconsin–Madison in 2019 and his Ph.D. from MIT in 2025, then conducted postdoctoral research at Stanford University. His honors include the Stanford Science Fellowship, the MIT Presidential Graduate Fellowship, the Jule Charney Fellowship, and the Carl-Gustaf Rossby Award for best doctoral thesis. He has published as a first or corresponding author in journals including Nature, PNAS, and GRL.",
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
