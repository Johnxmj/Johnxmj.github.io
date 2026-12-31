/**
 * Personal Homepage Configuration (site-data.js)
 * ------------------------------------------------
 * 以后更新主页内容只需编辑此文件，保存后 git push 即可自动生效。
 * Leave optional URLs as "" to hide them cleanly from the page.
 */
window.SITE_DATA = {
  profile: {
    name: "Mingjie Xu",
    affiliation: "Fudan University",
    department: "Department of Statistics",
    degreeLine: "Undergraduate in Statistics, Fudan University",
    location: "Shanghai, China",
    email: "19121828878@163.com",
    githubUrl: "https://github.com/Johnxmj",
    githubHandle: "@Johnxmj",
    scholarUrl: "",
    orcidUrl: "",
    cvUrl: "",
    bio: [
      "I am an undergraduate student in Statistics at Fudan University. My academic interests center on causal learning, sequential experimental design, and statistical decision-making under uncertainty.",
      "Currently, I work on transformer-based policy architectures and Bayesian benchmark environments for sequential causal interventions, connecting statistical causal inference with closed-loop learning systems."
    ],
    interests: [
      "Causal Learning & Sequential Interventions",
      "Bayesian Experimental Design",
      "Statistical Modeling & Optimization",
      "Policy Distillation & Decision Transformers"
    ]
  },

  research: [
    {
      id: "causal-transformer",
      category: "causal",
      period: "2026 to Present",
      status: "Ongoing Research",
      title: "CausalTransformer: Sequential Causal Intervention and Policy Learning",
      summary:
        "Developing a reproducible training and closed-loop evaluation scaffold for sequential causal-intervention experiments. The framework couples an exact Bayesian solver over Goal-Action-Observation trajectories with transformer behavior cloning and policy distillation across structured intervention benchmarks.",
      methods:
        "Sequential causal inference · Bayesian belief updates · Behavior cloning & policy distillation · PyTorch & Hydra",
      links: [
        // 仓库公开或论文上线后，取消下方注释或填入对应链接即可自动渲染
        // { label: "Preprint", url: "https://arxiv.org/abs/..." },
        // { label: "Code", url: "https://github.com/..." }
      ],
      note: "Active research project (repository currently private)"
    },
    {
      id: "mathematical-modeling",
      category: "modeling",
      period: "Undergraduate Practice",
      status: "Competition & Applied Statistics",
      title: "Mathematical Modeling Competitions (CUMCM)",
      summary:
        "Built statistical estimation, mathematical optimization, and computational simulation pipelines for open-ended real-world systems in the Contemporary Undergraduate Mathematical Contest in Modeling, translating domain hypotheses into verifiable quantitative models.",
      methods:
        "Statistical estimation · Mathematical optimization · Stochastic simulation · Scientific Python",
      links: [],
      note: "Team modeling, algorithm implementation, and technical paper writing"
    }
  ],

  /**
   * 未来有预印本或正式发表论文时，直接在数组中添加对象即可自动展示（支持一键展开 BibTeX）：
   * {
   *   title: "Paper Title",
   *   authors: ["Mingjie Xu", "Coauthor Name"],
   *   venue: "Preprint / Conference Name",
   *   year: "2027",
   *   pdfUrl: "",
   *   codeUrl: "",
   *   bibtex: "@article{xu2027...}"
   * }
   */
  publications: [],

  publicationsPlaceholder:
    "Working papers on sequential causal intervention and policy distillation are currently in preparation. Preprints and replication packages will appear in this section upon release.",

  education: [
    {
      institution: "Fudan University",
      location: "Shanghai, China",
      degree: "Undergraduate in Statistics",
      period: "Current",
      details:
        "Core training in probability theory, mathematical statistics, regression analysis, stochastic processes, and statistical computing."
    }
  ]
};
