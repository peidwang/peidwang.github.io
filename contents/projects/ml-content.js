/**
 * Research theme: Interpretable machine learning
 * ----------------------------------------------
 * Card on the Research page and the detail page projects/ml.html: text, images
 * and related publications (BibTeX keys from contents/*.bib).
 */

window.RESEARCH_PROJECTS = window.RESEARCH_PROJECTS || [];
window.RESEARCH_PROJECTS.push({
  id: "ml",
  page: "projects/ml.html",
  cardImage: "assets/research/cards/research-ml.jpg",
  detailImage: "assets/research/details/lrp_demo.jpg",
  title: {
    zh: "气候过程研究中的可解释机器学习",
    en: "Interpretable Machine Learning for Climate Processes",
  },
  summary: {
    zh: "神经网络如何利用风场信息估算次网格过程，又如何利用海洋信息预测北大西洋的多年代际变化？",
    en: "How do neural networks use wind fields to represent subgrid processes and ocean conditions to predict multidecadal variability in the North Atlantic?",
  },
  paragraphs: [
    {
      zh: "通过逐层相关性传播（LRP），我们可以追溯哪些输入对神经网络的预测贡献最大。我们利用这一方法，理解神经网络在次网格对流参数化和大西洋多年代际变率预测中所依据的物理过程。",
      en: "Layer-wise relevance propagation (LRP) traces a neural network’s prediction back to the inputs that contributed most. We use it to understand the physical processes that neural networks rely on in subgrid convection parameterizations and predictions of Atlantic Multidecadal Variability.",
    },
    {
      zh: "我们用相邻 3 × 3 个模式格柱的数据训练神经网络。在离线测试中，这些非局地输入提高了多种次网格过程的预测精度，对动量输送的改善尤其明显。可解释性分析表明，这种改进部分来自神经网络对水平风散度的利用；将散度或垂直速度作为单独输入，同样能显著提升离线表现。",
      en: "We trained neural networks on inputs from a 3 × 3 grid of model columns. In offline tests, these nonlocal inputs improved predictions of several subgrid processes, particularly momentum transport. Interpretability analysis shows that the improvement partly relies on horizontal wind divergence, and that adding divergence or vertical velocity as a separate input also substantially improves offline performance.",
    },
    {
      zh: "在预测北大西洋海表温度的多年代际变化时，使用海洋变量的神经网络优于使用大气变量的模型和持续性预报，预测时效最长可达 25 年。LRP 分析表明，湾流和北大西洋暖流一带的海洋信息对预测尤为重要。",
      en: "In multidecadal prediction of North Atlantic sea surface temperature, networks trained on ocean variables outperform both networks trained on atmospheric variables and persistence forecasts at lead times of up to 25 years. LRP shows that the networks consistently rely on the Gulf Stream–North Atlantic Current region for skillful predictions.",
    },
  ],
  figureCaption: {
    zh: "逐层相关性传播（LRP）方法示意图",
    en: "Illustration of layer-wise relevance propagation (LRP)",
  },
  figureSource: {
    citation: "Montavon et al., 2019",
    url: "https://link.springer.com/chapter/10.1007/978-3-030-28954-6_10",
  },
  relatedPublicationKeys: [
    "liu_physical_2023",
    "wang_non-local_2022",
  ],
});
