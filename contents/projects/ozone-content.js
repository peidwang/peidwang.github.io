/**
 * Research theme: Ozone depletion and recovery
 * --------------------------------------------
 * Card on the Research page and the detail page projects/ozone.html: text, images
 * and related publications (BibTeX keys from contents/*.bib).
 */

window.RESEARCH_PROJECTS = window.RESEARCH_PROJECTS || [];
window.RESEARCH_PROJECTS.push({
  id: "ozone",
  page: "projects/ozone.html",
  cardImage: "assets/research/cards/research-ozone.jpg",
  detailImage: "assets/research/details/ben_slide.jpg",
  title: {
    zh: "平流层臭氧损耗与恢复的检测与归因",
    en: "Detection and Attribution of Stratospheric Ozone Depletion and Recovery",
  },
  summary: {
    zh: "从内部气候变率的背景噪声中，识别人类活动在臭氧层损耗与恢复中留下的指纹。",
    en: "Identifying the human fingerprint on ozone depletion and recovery against the background noise of internal climate variability.",
  },
  paragraphs: [
    {
      zh: "臭氧受太阳辐射、温度和大气输送的共同影响，其变化趋势因月份和高度而异。我们利用这种时空分布作为“指纹”，从自然变率中识别人类活动对臭氧层的影响。",
      en: "Sunlight, temperature, and atmospheric transport all affect ozone, so ozone trends vary with both month and altitude. We use this pattern as a fingerprint to identify the human influence on the ozone layer amid natural variability.",
    },
    {
      zh: "结果表明，观测到的南极臭氧趋势在各月份和高度上的分布主要由消耗臭氧层物质排放下降所驱动；在 95% 置信水平上，内部变率不足以单独解释这一变化。",
      en: "Our results show that the observed month-by-altitude trend in Antarctic ozone is driven primarily by declining emissions of ozone-depleting substances. At the 95% confidence level, internal variability alone cannot account for the observed change.",
    },
    {
      zh: "我们也用这一方法研究人类活动对臭氧层的影响最早何时可见。如果从 1950 年起就有准确的平流层臭氧观测，最早可能在 1957 年就能从热带上平流层辨认出人为臭氧损耗的信号。那里的内部变率较小，人为影响更容易显现。这一时期，广泛用作溶剂的四氯化碳（CCl₄）是臭氧损耗的主要驱动因素，其作用超过了氯氟烃（CFC）。",
      en: "We also asked how early a human influence on ozone could have been detected. Assuming accurate stratospheric ozone observations from 1950 onward, human-caused ozone depletion was likely identifiable as early as 1957 in the tropical upper stratosphere, where low internal variability lets the signal emerge first. Carbon tetrachloride (CCl₄), widely used as a solvent, contributed more to this early loss than CFCs did.",
    },
  ],
  figureCaption: {
    zh: "基于时空分布的指纹识别方法示意图",
    en: "Illustration of a pattern-based fingerprint approach",
  },
  figureSource: {
    citation: "Ben Santer",
    courtesy: true,
  },
  relatedPublicationKeys: [
    "guan_emergence_2026",
    "wang_fingerprinting_2025",
  ],
});
