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
        zh: "现任<a href=\"https://aos.fudan.edu.cn\" target=\"_blank\" rel=\"noreferrer\">复旦大学大气与海洋科学系</a>助理教授、博士生导师、相辉青年学者，入选国家高层次青年人才计划（海外）。研究兴趣包括平流层大气化学与动力学、极地气候与臭氧空洞演变、化学–气候相互作用、气候自然变率、海气相互作用，以及检测与归因方法和机器学习在化学–气候耦合系统研究中的应用。",
        en: "Peidong Wang is an Assistant Professor and Xianghui Young Scholar in the <a href=\"https://aos.fudan.edu.cn\" target=\"_blank\" rel=\"noreferrer\">Department of Atmospheric and Oceanic Sciences at Fudan University</a>. His research interests include stratospheric chemistry and dynamics, polar climate and the evolution of the ozone hole, chemistry–climate interactions, natural climate variability, air–sea interactions, and the application of detection and attribution methods and machine learning to the study of coupled chemistry–climate systems.",
      },
      {
        zh: "2019年获威斯康星大学麦迪逊分校学士学位，2025年获麻省理工学院博士学位，随后在斯坦福大学开展博士后研究。曾获选为斯坦福科学学者，另获麻省理工学院校长研究生奖学金、Jule Charney Fellowship 和 Carl-Gustaf Rossby 最佳博士论文奖。以第一/通讯作者在 Nature、PNAS、GRL 等期刊发表多篇论文。",
        en: "He earned his B.S. from the University of Wisconsin–Madison in 2019 and his Ph.D. from MIT in 2025, then conducted postdoctoral research at Stanford University. His honors include the Stanford Science Fellowship, the MIT Presidential Graduate Fellowship, the Jule Charney Fellowship, and the Carl-Gustaf Rossby Award for best doctoral thesis. He has published as a first or corresponding author in journals including Nature, PNAS, and GRL.",
      },
    ],
    links: [
      { label: { zh: "pdwang@fudan.edu.cn", en: "pdwang@fudan.edu.cn" } },
      { label: { zh: "CV", en: "CV" }, url: "assets/about/CV_PeidongWang.pdf" },
      { label: { zh: "Google Scholar", en: "Google Scholar" }, url: "https://scholar.google.com/citations?user=6-8u9dYAAAAJ&hl=en" },
      { label: { zh: "ORCID", en: "ORCID" }, url: "https://orcid.org/0000-0002-6491-7171" },
    ],
  },
};
