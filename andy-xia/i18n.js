/* ============================================================
   i18n content — zh / en / ja
   Single source of truth for every string on the page.
   ============================================================ */

const LANGS = ["zh", "en", "ja"];

const ACC = {
  ice: "#7dd3fc",
  mint: "#5eead4",
  sky: "#93c5fd",
  violet: "#a78bfa",
  lilac: "#c4b5fd",
  amber: "#fcd34d",
  ember: "#fb923c",
};

/* 3D anchor for each chapter — [x, y, z] in scene units */
const NODES = [
  [1.7, 0.25, 0],
  [2.7, -1.05, -19],
  [1.15, 1.35, -38],
  [3.25, -0.35, -58],
  [1.6, 1.7, -78],
  [2.85, -1.25, -99],
  [1.85, 0.65, -122],
];

/* Camera path through the same corridor */
/* One camera control point per chapter node, in the same order.
   With matching counts, scrolling chapter N into view puts the lens
   beside node N (t = (i-1)/6 for seven chapters). */
const CAM_PATH = [
  [0.0, 0.5, 6],
  [0.6, -0.1, -12],
  [0.2, 1.05, -31],
  [1.3, 0.2, -50],
  [0.45, 1.35, -70],
  [1.0, -0.55, -91],
  [1.1, 0.7, -106],
];

const data = {
  /* ---------------------------------------------------------- ZH */
  zh: {
    meta: {
      title: "夏晔 Andy Xia — 16 年，一条从上海到大阪、东京再回来的线",
      desc:
        "夏晔（Andy Xia）的交互式履历：16 年软件工程，中国与日本两地，从对日外包到日本大厂现场，再到创业公司技术负责人与 Nike 前沿部署工程师。",
    },
    nav: {
      about: "关于",
      timeline: "时间线",
      skills: "技能",
      work: "项目",
      contact: "联系",
    },
    hero: {
      eyebrow: "交互式履历 · Interactive Résumé",
      cn: "夏晔",
      en: "Andy Xia",
      role: "后端 · 全栈 · AI 应用<br>现于 <em>Nike</em> 任前沿部署工程师（FDE）",
      meta: ["上海 · 中国", "2009 — 2026", "16 年 · 两地"],
      tag:
        "商务日语专业出身，靠一行一行代码走到今天。<br>在大阪研修，在上海写对日外包，在东京的大厂现场待了五年，<br>带过 10 人的多国籍团队，也一个人把一个医疗 SaaS 从零做到上线。",
      scroll: "向下滚动 · 沿航线前进",
    },
    about: {
      kicker: "01 / Profile",
      title: "先学会听懂，再学会交付",
      lede:
        "我的路径不太标准：语言专业出身，转行写代码，中间被日本的工作方式重新打磨了一遍。",
      p1:
        "我不是科班出身的工程师。2009 年从商务日语专业毕业，靠一次机缘去了大阪做一年技术研修，回来才真正开始写代码。",
      p2:
        "此后十六年，我的工作其实一直围绕同一件事：把别人嘴里说不清楚的业务，变成能跑起来、还能维护的系统。对日外包那三年是基本功——需求怎么确认、规格怎么落到代码。在东京的五年是在大厂现场练手——软银、三菱 UFJ、NTT DATA 这类客户的系统，容错率很低。",
      p3:
        "2018 年第一次做技术负责人，带 10 人多国籍团队，学会从「我做完」变成「团队做完」。2022 年疫情回国，赶上上海封城，以 contractor 身份进 Nike，一边独立交付一个日本医疗 SaaS。现在在供应链团队做 FDE：直接坐在业务那边，把模糊的需求拆成能上线的 AI 工具。",
      stats: [
        { n: "16", u: "年", l: "软件开发" },
        { n: "9", u: "年", l: "在日本 · 大阪 + 东京" },
        { n: "10", u: "人", l: "带过的多国籍团队" },
        { n: "3", u: "门", l: "工作语言 · 中 / 日 / 英" },
        { n: "180→45", u: "天", l: "供应链计划周期" },
        { n: "80.4万", u: "IP/日", l: "Nike 中国官网日均" },
      ],
    },
    timeline: {
      kicker: "02 / Timeline",
      title: "七个节点，两次出海",
      lede:
        "从上海出发，经大阪、东京，再回到上海。每一次移动都换了一套技术栈，也换了一种做事方式。",
    },
    chapters: [
      {
        idx: "01",
        years: "2005 — 2009",
        acc: ACC.ice,
        place: "上海 · 中国",
        title: "起点：语言先于代码",
        role: "商务日语 · 大专",
        body:
          "我在上海读商务日语，2009 年毕业。那会儿完全没想过要写代码——先学会的是语言，是理解另一种人怎么想事情、怎么把话说清楚。回头看，这个「非技术」的专业反而是我后来最硬的一张底牌。",
        note: null,
        bullets: [],
        callout: null,
        tags: ["商务日语", "2009 毕业", "上海"],
      },
      {
        idx: "02",
        years: "2009 — 2010",
        acc: ACC.mint,
        place: "大阪 · 日本",
        title: "第一次出海：大阪的一年",
        role: "技术研修生 · 实习",
        body:
          "毕业那年机缘巧合拿到一个去日本的机会，在大阪做了一年技术培训和实习。第一次看到软件工程是怎么被一整套流程管起来的：需求怎么确认、代码怎么评审、进度怎么汇报。这一年在技术上只是入门，但把后面十几年的工作方式定了型。",
        note: "机缘巧合，去了日本 —— 人生的第一个转折点。",
        bullets: [
          "大阪一年技术研修与实习",
          "熟悉日本开发流程与团队协作方式",
          "从「日语专业」转向「软件工程」的分水岭",
        ],
        callout: null,
        tags: ["大阪", "技术研修", "第一次出国"],
      },
      {
        idx: "03",
        years: "2010 — 2013",
        acc: ACC.sky,
        place: "上海 · 中国",
        title: "正式入行：对日外包的三年",
        role: "初级软件工程师 · 上海 NCS",
        body:
          "回国后先系统补了一年软件工程，然后进入上海 NCS 做对日外包，用 VB.NET + SQL Server 写制造管理系统的批处理程序和页面。直接跟日方确认需求与规格——这是我第一份真正意义上的工程工作，也是「把别人的业务变成能跑的代码」这件事的开头。",
        note: null,
        bullets: [
          "2010 年系统学习软件工程一年",
          "VB.NET + SQL Server：制造管理系统批处理与页面",
          "直接与日方沟通需求、规格与验收",
        ],
        callout: null,
        tags: ["VB.NET", "SQL Server", "对日外包"],
      },
      {
        idx: "04",
        years: "2013 — 2018",
        acc: ACC.violet,
        place: "东京 · 日本",
        title: "再渡日本：五年，大厂现场",
        role: "高级工程师 · Power Star",
        body:
          "2013 年再渡日本，进了 Power Star，在客户现场一待五年。软银的呼叫中心系统迁移、三菱 UFJ 证券 / Kabu.com 的内部股票交易系统、NTT DATA 的 WAON POINT iOS 读卡器……写 C# / .NET + SQL Server，处理复杂查询和交易数据，也做 jQuery 前端和 Objective-C。",
        note: "这些系统，容错率是零。",
        bullets: [
          "SoftBank 呼叫中心系统迁移",
          "三菱 UFJ 证券 / Kabu.com 内部股票交易系统",
          "NTT DATA · WAON POINT iOS 读卡器",
          "C# / .NET + SQL Server，复杂 SQL 与交易数据处理",
        ],
        callout: null,
        tags: ["SoftBank", "MUFG", "Kabu.com", "NTT DATA", "C# / .NET"],
      },
      {
        idx: "05",
        years: "2018 — 2021",
        acc: ACC.lilac,
        place: "东京 · 日本",
        title: "带团队：技术负责人与一次上市",
        role: "技术负责人（Team Lead）· Institution for a Global Society",
        body:
          "2018 年加入 Institution for a Global Society，第一次真正做技术负责人。负责日本应届生招聘评估系统的整体架构：Go / Echo 后端、Angular 招聘方与管理后台、Vue + Fabric.js 移动答题端、ECharts 报表。带 10 人多国籍团队，分活、控进度，直接对客户和产品。",
        note: "加入后的第 4 年，公司在东京证券交易所 Growth 市场上市。",
        bullets: [
          "整体架构与技术方案设计",
          "Go / Echo · Angular · Vue + Fabric.js · ECharts",
          "10 人多国籍团队的分工与进度把控",
          "直接对接客户与产品侧，把评估规则拆成技术方案",
        ],
        callout: { k: "上市", v: "东证 Growth 市场 · 4 年内" },
        tags: ["Go / Echo", "Angular", "Vue", "Fabric.js", "Team Lead"],
      },
      {
        idx: "06",
        years: "2021 — 至今",
        acc: ACC.amber,
        place: "上海 · 中国",
        title: "回国：疫情、封城与一份独立交付",
        role: "首席工程师（兼职）· M-INT",
        body:
          "2022 年疫情中回国，正好赶上上海封城。那段时间以 contractor 的身份加入 Nike，同时以兼职身份独立负责一个面向日本医疗机构的 SaaS 平台。一边是稳定的活，一边是从零到一的完整交付：Go 后端、Vue 前端、全国医疗机构主数据 ETL、AI 生成转诊文书。",
        note: "上海封城那几个月，反而是一个人写代码效率最高的时期。",
        bullets: [
          "M-INT 医疗 SaaS：架构、Go（Gin）、MySQL / PostgreSQL、Vue",
          "日本全国医疗机构主数据 ETL：网页抓取、PDF 解析、清洗入库",
          "Airflow 调度 + Spark 处理大批量数据",
          "AI 生成诊疗信息提供书，已进入真实医疗业务流",
        ],
        callout: null,
        tags: ["Go", "Airflow", "Spark", "PyMuPDF", "医疗 SaaS"],
      },
      {
        idx: "07",
        years: "2022 — 至今",
        acc: ACC.ember,
        place: "上海 · 中国",
        title: "Nike：从官网迁移到 AI 前沿部署",
        role: "高级软件工程师 III / FDE",
        body:
          "在 Nike 的这几年是三段完全不同的工作：先是 Nike 中国官网的本地化迁移，6 个月上线，把整站跑到国内方案上；然后把电商和活动报名小程序重构成一套可复用的基础；现在作为供应链团队的 FDE，直接坐在业务那边，把说不清的需求变成能跑的 AI 工具。",
        note: "2025 年转为 Nike 正式员工。",
        bullets: [
          "官网迁移：阿里云 CDN / 反爬 / 监控 / SDK 替换，Docker + Jenkins，Playwright E2E",
          "小程序：Taro + TypeScript 重构，抽取两条业务线共用模块",
          "供应链：Databricks Apps + Jobs，LangGraph / RAG 智能体",
          "全程 vibe coding，单人维持每周 150–200 个 PR",
        ],
        callout: { k: "计划周期", v: "180 天 → 45 天" },
        tags: ["Next.js", "Taro", "Databricks", "LangGraph", "RAG", "FDE"],
      },
    ],
    skills: {
      kicker: "03 / Stack",
      title: "用得上的东西",
      lede: "不追新，但每一样都在真实项目里用过、上线过、维护过。",
      cards: [
        {
          h: "后端",
          sub: "Backend",
          chips: ["Go · Gin / Echo", "Python · FastAPI", "Node.js", "C# / .NET"],
        },
        {
          h: "数据库",
          sub: "Database",
          chips: ["PostgreSQL", "MySQL", "SQL Server", "复杂 SQL · 交易数据"],
        },
        {
          h: "数据工程",
          sub: "Data",
          chips: ["Databricks Apps / Jobs", "AI Gateway", "Airflow", "Spark", "ETL"],
        },
        {
          h: "AI 应用",
          sub: "AI",
          chips: ["LangGraph", "RAG", "AI Agent", "CrewAI", "Chroma", "PyTorch"],
        },
        {
          h: "前端",
          sub: "Frontend",
          chips: ["React", "Next.js", "TypeScript", "Vue", "Taro", "Ant Design"],
        },
        {
          h: "云与交付",
          sub: "Cloud & Delivery",
          chips: ["AWS", "阿里云", "Docker", "Jenkins CI/CD", "Playwright", "Git"],
        },
      ],
    },
    work: {
      kicker: "04 / Selected Work",
      title: "四件我自己会拿出来说的事",
      lede: "有的事看数字，有的事看难度，有的事看它现在还在不在跑。",
      items: [
        {
          title: "Nike 中国官网本地化迁移",
          role: "前端工程师 · 本地化迁移负责人（C4C）",
          time: "2022.03 — 2024.03",
          metric: { v: "6", u: "个月上线" },
          desc:
            "整站要在国内方案上独立运行，同时和全球站保持一致。主导本地化：地区内容、第三方资源、合规改造；把全球供应商换成阿里云 CDN、阿里云反爬、Sensor SDK、Grafana、TalkingData；与北美团队共定迁移策略，Docker + Jenkins 跑 CI/CD，Playwright 做上线前 E2E 回归。",
          stack: ["Next.js", "React", "Playwright", "Docker", "Jenkins", "AWS", "阿里云"],
        },
        {
          title: "电商与活动报名小程序重构",
          role: "全栈工程师",
          time: "2024.03 — 2025.03",
          metric: { v: "2", u: "条业务线收敛" },
          desc:
            "两条业务线的小程序各写各的，重复代码多、维护成本高。用 Taro + TypeScript 重写，统一代码结构，抽出共用模块和组件，后续新小程序可以直接复用。",
          stack: ["Taro", "TypeScript", "React"],
        },
        {
          title: "供应链 AI 智能体与数据工具",
          role: "前沿部署工程师（FDE）",
          time: "2025.04 — 至今",
          metric: { v: "180→45", u: "天" },
          desc:
            "直接对接计划员和业务方，把说不清的需求拆成能做的方案并排期落地。在 Databricks 上开发内部应用（Apps + Jobs），把供应链数据预处理从手工改成自动；用 Python + LangGraph 搭 RAG 智能体，接知识库与内部数据，业务方用自然语言就能查数、问答。全程 vibe coding，单人每周 150–200 个 PR。",
          stack: ["Python", "LangGraph", "RAG", "Databricks", "React", "Ant Design"],
        },
        {
          title: "日本医疗机构 SaaS 平台",
          role: "首席工程师 · 独立开发（兼职）",
          time: "2021.12 — 2026.09",
          metric: { v: "0→1", u: "从零到上线" },
          desc:
            "日本医疗机构之间信息不互通，需要一个平台共享患者与转诊信息。从零设计并开发：Go（Gin）后端、MySQL / PostgreSQL 数据层、Vue 前端；构建全国医疗机构主数据 ETL（网页抓取、PDF 解析、清洗标准化）跑在 Airflow 与 Spark 上；交付 AI 生成转诊文书功能，已在真实医疗业务中使用。",
          stack: ["Go", "Gin", "PyMuPDF", "Airflow", "Spark", "MySQL", "Vue"],
        },
      ],
    },
    contact: {
      kicker: "05 / Contact",
      title: "如果你在找一个能落地的人",
      sub:
        "后端、全栈、或者直接坐在业务团队里的 FDE 角色，我都在看。中 / 日 / 英都能直接沟通。",
      links: [
        { label: "541075770@qq.com", small: "Email", href: "mailto:541075770@qq.com" },
        { label: "+86 175 2113 4477", small: "Phone", href: "tel:+8617521134477" },
        {
          label: "www.medi-locator.com",
          small: "Portfolio",
          href: "https://www.medi-locator.com/",
          ext: true,
        },
      ],
      right: "© 2026 夏晔 · Andy Xia",
      note: "Built with Three.js · 单文件 · 无构建步骤",
    },

    ui: {
      langLabel: "语言",
      chapters: "章节",
    },
  },

  /* ---------------------------------------------------------- EN */
  en: {
    meta: {
      title: "Andy Xia — 16 years, one line from Shanghai to Osaka, Tokyo and back",
      desc:
        "An interactive résumé for Andy Xia: 16 years of software engineering across China and Japan — offshore delivery, Japanese enterprise on-site work, technical lead at a startup that went public, and now Forward Deployed Engineer at Nike.",
    },
    nav: {
      about: "About",
      timeline: "Timeline",
      skills: "Stack",
      work: "Work",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Interactive Résumé",
      cn: "Andy Xia",
      en: "夏晔",
      role: "Backend · Full-Stack · AI Applications<br>Forward Deployed Engineer at <em>Nike</em>",
      meta: ["Shanghai, China", "2009 — 2026", "16 years · two countries"],
      tag:
        "A business-Japanese graduate who got here one line of code at a time.<br>One year in Osaka, three years of offshore work in Shanghai, five years on-site in Tokyo,<br>a 10-person multinational team, and one healthcare SaaS built from scratch alone.",
      scroll: "Scroll — follow the route",
    },
    about: {
      kicker: "01 / Profile",
      title: "Learn to listen first. Then learn to ship.",
      lede:
        "My path is not the standard one: a language major who became an engineer, and got re-shaped by Japanese engineering practice along the way.",
      p1:
        "I am not a computer-science graduate. I finished a Business Japanese degree in 2009, got a chance to spend a year in Osaka as a technical trainee, and only then started writing code for real.",
      p2:
        "Sixteen years on, the job has stayed the same underneath: turn the vague thing a business person is trying to say into a system that runs and can still be maintained. Three years of offshore delivery taught me the fundamentals — how requirements get confirmed, how a spec becomes code. Five years in Tokyo taught me what it costs to get it wrong: SoftBank, Mitsubishi UFJ, NTT DATA systems do not tolerate error.",
      p3:
        "In 2018 I became a technical lead for the first time, running a 10-person multinational team and learning to move from “I finished it” to “the team finished it.” In 2022 I came back to China during the pandemic, landed in the Shanghai lockdown, joined Nike as a contractor — and independently delivered a Japanese healthcare SaaS on the side. Today I am an FDE on the supply chain team: sitting with the business, turning loose requirements into AI tools that actually ship.",
      stats: [
        { n: "16", u: "yrs", l: "software engineering" },
        { n: "9", u: "yrs", l: "in Japan · Osaka + Tokyo" },
        { n: "10", u: "ppl", l: "multinational team led" },
        { n: "3", u: "langs", l: "Chinese / Japanese / English" },
        { n: "180→45", u: "days", l: "supply-chain planning cycle" },
        { n: "804K", u: "IPs/day", l: "Nike China site traffic" },
      ],
    },
    timeline: {
      kicker: "02 / Timeline",
      title: "Seven stops, two departures",
      lede:
        "Out of Shanghai, to Osaka, to Tokyo, and back. Every move came with a different stack and a different way of working.",
    },
    chapters: [
      {
        idx: "01",
        years: "2005 — 2009",
        acc: ACC.ice,
        place: "Shanghai · China",
        title: "Starting point: language before code",
        role: "Business Japanese · Diploma",
        body:
          "I studied Business Japanese in Shanghai and graduated in 2009. Writing software was nowhere in the plan — what I learned first was language: how another kind of person thinks, how to make a point land. In hindsight that “non-technical” major became the strongest card I had.",
        note: null,
        bullets: [],
        callout: null,
        tags: ["Business Japanese", "Graduated 2009", "Shanghai"],
      },
      {
        idx: "02",
        years: "2009 — 2010",
        acc: ACC.mint,
        place: "Osaka · Japan",
        title: "First departure: one year in Osaka",
        role: "Technical trainee · Internship",
        body:
          "The year I graduated, a chance introduction got me to Japan for a year of technical training and internship in Osaka. For the first time I saw how software engineering gets held together by process: how requirements are confirmed, how code is reviewed, how progress is reported. Technically it was only a beginning — but it set the working style for the next fifteen years.",
        note: "A chance encounter took me to Japan. The first turning point.",
        bullets: [
          "One year of technical training and internship in Osaka",
          "Learned Japanese development process and team practice",
          "The watershed from “Japanese major” to software engineering",
        ],
        callout: null,
        tags: ["Osaka", "Trainee", "First time abroad"],
      },
      {
        idx: "03",
        years: "2010 — 2013",
        acc: ACC.sky,
        place: "Shanghai · China",
        title: "Entering the trade: three years offshore",
        role: "Junior Software Engineer · Shanghai NCS",
        body:
          "Back home, I spent a year studying software engineering properly, then joined Shanghai NCS doing offshore work for Japanese clients — batch jobs and screens for manufacturing management systems in VB.NET + SQL Server. I confirmed requirements and specs directly with the Japanese side. It was my first real engineering job, and the start of “turn someone else's business into code that runs.”",
        note: null,
        bullets: [
          "A full year of formal software engineering study in 2010",
          "VB.NET + SQL Server: batch processing and screens for manufacturing systems",
          "Direct requirement and acceptance communication with the Japanese client",
        ],
        callout: null,
        tags: ["VB.NET", "SQL Server", "Offshore"],
      },
      {
        idx: "04",
        years: "2013 — 2018",
        acc: ACC.violet,
        place: "Tokyo · Japan",
        title: "Second departure: five years on-site",
        role: "Senior Engineer · Power Star",
        body:
          "In 2013 I went back to Japan and joined Power Star, spending five years on client sites. SoftBank's call-center migration, the Mitsubishi UFJ / Kabu.com internal trading system, NTT DATA's WAON POINT iOS card reader. C# / .NET + SQL Server for complex queries and trading data, plus jQuery on the frontend and Objective-C for iOS.",
        note: "Systems where the error budget is zero.",
        bullets: [
          "SoftBank call-center system migration",
          "Mitsubishi UFJ Securities / Kabu.com internal trading system",
          "NTT DATA · WAON POINT iOS card reader",
          "C# / .NET + SQL Server: complex queries and trading data",
        ],
        callout: null,
        tags: ["SoftBank", "MUFG", "Kabu.com", "NTT DATA", "C# / .NET"],
      },
      {
        idx: "05",
        years: "2018 — 2021",
        acc: ACC.lilac,
        place: "Tokyo · Japan",
        title: "Leading: technical lead, and a listing",
        role: "Technical Lead · Institution for a Global Society",
        body:
          "In 2018 I joined Institution for a Global Society and became a technical lead for real. I owned the architecture of a graduate recruitment assessment system: Go / Echo backend, Angular recruiter and admin dashboards, Vue + Fabric.js candidate app, ECharts reporting. I ran a 10-person multinational team — task allocation, schedule, and direct client and product communication.",
        note: "Four years after I joined, the company listed on the Tokyo Stock Exchange Growth Market.",
        bullets: [
          "Overall architecture and technical design",
          "Go / Echo · Angular · Vue + Fabric.js · ECharts",
          "Task allocation and schedule for a 10-person multinational team",
          "Direct client and product communication, turning assessment rules into designs",
        ],
        callout: { k: "Listing", v: "TSE Growth · within 4 years" },
        tags: ["Go / Echo", "Angular", "Vue", "Fabric.js", "Team Lead"],
      },
      {
        idx: "06",
        years: "2021 — present",
        acc: ACC.amber,
        place: "Shanghai · China",
        title: "Coming home: pandemic, lockdown, one solo delivery",
        role: "Principal Engineer (part-time) · M-INT",
        body:
          "I came back to China in 2022, straight into the Shanghai lockdown. During that stretch I joined Nike as a contractor and, on the side, took sole ownership of a SaaS platform for Japanese healthcare institutions. One half was steady work; the other was a full zero-to-one delivery: Go backend, Vue frontend, nationwide institution master-data ETL, AI-generated referral documents.",
        note: "Those lockdown months turned out to be my most productive stretch of solo coding.",
        bullets: [
          "M-INT healthcare SaaS: architecture, Go (Gin), MySQL / PostgreSQL, Vue",
          "Japan-wide institution master data ETL: scraping, PDF parsing, normalization",
          "Airflow scheduling with Spark for large batches",
          "AI-generated referral documents (shōshin jōhō teishosho), live in clinical workflows",
        ],
        callout: null,
        tags: ["Go", "Airflow", "Spark", "PyMuPDF", "Healthcare SaaS"],
      },
      {
        idx: "07",
        years: "2022 — present",
        acc: ACC.ember,
        place: "Shanghai · China",
        title: "Nike: from site migration to forward deployment",
        role: "Senior Software Engineer III / FDE",
        body:
          "My time at Nike has been three quite different jobs. First the localization migration of the Nike China site — live in six months, the whole site running on a domestic stack. Then a rebuild of the e-commerce and event mini-programs into one reusable foundation. Now, as an FDE on the supply chain team, I sit with the business and turn requirements nobody can quite articulate into AI tools that run.",
        note: "Converted to a full-time Nike employee in 2025.",
        bullets: [
          "Site migration: Alibaba Cloud CDN, anti-bot, monitoring, SDK swap; Docker + Jenkins; Playwright E2E",
          "Mini-programs: rebuilt in Taro + TypeScript with shared modules across two business lines",
          "Supply chain: Databricks Apps + Jobs, LangGraph / RAG agents",
          "Vibe coding throughout — 150–200 PRs per week, solo",
        ],
        callout: { k: "Planning cycle", v: "180 → 45 days" },
        tags: ["Next.js", "Taro", "Databricks", "LangGraph", "RAG", "FDE"],
      },
    ],
    skills: {
      kicker: "03 / Stack",
      title: "Things I can actually use",
      lede: "No chasing trends — but every one of these has shipped, run, and been maintained in a real project.",
      cards: [
        {
          h: "Backend",
          sub: "Backend",
          chips: ["Go · Gin / Echo", "Python · FastAPI", "Node.js", "C# / .NET"],
        },
        {
          h: "Databases",
          sub: "Database",
          chips: ["PostgreSQL", "MySQL", "SQL Server", "Complex SQL · trading data"],
        },
        {
          h: "Data Engineering",
          sub: "Data",
          chips: ["Databricks Apps / Jobs", "AI Gateway", "Airflow", "Spark", "ETL"],
        },
        {
          h: "AI Applications",
          sub: "AI",
          chips: ["LangGraph", "RAG", "AI Agent", "CrewAI", "Chroma", "PyTorch"],
        },
        {
          h: "Frontend",
          sub: "Frontend",
          chips: ["React", "Next.js", "TypeScript", "Vue", "Taro", "Ant Design"],
        },
        {
          h: "Cloud & Delivery",
          sub: "Cloud & Delivery",
          chips: ["AWS", "Alibaba Cloud", "Docker", "Jenkins CI/CD", "Playwright", "Git"],
        },
      ],
    },
    work: {
      kicker: "04 / Selected Work",
      title: "Four things I bring up myself",
      lede: "Some are about the numbers, some about the difficulty, some about whether they still run today.",
      items: [
        {
          title: "Nike China site localization migration",
          role: "Frontend Engineer · Localization Migration Lead (C4C)",
          time: "Mar 2022 — Mar 2024",
          metric: { v: "6", u: "months to launch" },
          desc:
            "The whole site had to run independently on a domestic stack while staying identical to the global site. I led the localization: regional content, third-party resources, compliance-related frontend work; replaced global vendors with Alibaba Cloud CDN, Alibaba Cloud anti-bot, Sensor SDK, Grafana, TalkingData; set the migration strategy with the North America team; ran Docker + Jenkins CI/CD and Playwright E2E regression before launch.",
          stack: ["Next.js", "React", "Playwright", "Docker", "Jenkins", "AWS", "Alibaba Cloud"],
        },
        {
          title: "E-commerce and event mini-program refactor",
          role: "Full-Stack Engineer",
          time: "Mar 2024 — Mar 2025",
          metric: { v: "2", u: "business lines unified" },
          desc:
            "The two business lines each had their own mini-program: duplicated code, high maintenance cost. Rebuilt in Taro + TypeScript with one structure, extracting shared modules and components that future mini-programs can reuse directly.",
          stack: ["Taro", "TypeScript", "React"],
        },
        {
          title: "Supply-chain AI agents and data tools",
          role: "Forward Deployed Engineer (FDE)",
          time: "Apr 2025 — present",
          metric: { v: "180→45", u: "days" },
          desc:
            "Working directly with planners and business stakeholders, turning vague needs into buildable plans and schedules. Built internal Databricks apps (Apps + Jobs) that moved supply-chain data preprocessing from manual to automated; built a Python + LangGraph RAG agent over the knowledge base and internal data so business users can query in natural language. Vibe coding throughout — 150–200 PRs per week, solo.",
          stack: ["Python", "LangGraph", "RAG", "Databricks", "React", "Ant Design"],
        },
        {
          title: "Japanese healthcare SaaS platform",
          role: "Principal Engineer · Sole developer (part-time)",
          time: "Dec 2021 — Sep 2026",
          metric: { v: "0→1", u: "built and shipped" },
          desc:
            "Japanese healthcare institutions had no shared way to exchange patient and referral information. Designed and built the platform from scratch: Go (Gin) backend, MySQL / PostgreSQL data layer, Vue frontend; built the nationwide institution master-data ETL (scraping, PDF parsing, normalization) on Airflow and Spark; shipped AI-generated referral documents, now used in real clinical workflows.",
          stack: ["Go", "Gin", "PyMuPDF", "Airflow", "Spark", "MySQL", "Vue"],
        },
      ],
    },
    contact: {
      kicker: "05 / Contact",
      title: "If you need someone who ships",
      sub:
        "Backend, full-stack, or an FDE role embedded with the business team — I am open to all three. Chinese, Japanese and English all work directly.",
      links: [
        { label: "541075770@qq.com", small: "Email", href: "mailto:541075770@qq.com" },
        { label: "+86 175 2113 4477", small: "Phone", href: "tel:+8617521134477" },
        {
          label: "www.medi-locator.com",
          small: "Portfolio",
          href: "https://www.medi-locator.com/",
          ext: true,
        },
      ],
      right: "© 2026 Andy Xia · 夏晔",
      note: "Built with Three.js · single file · no build step",
    },

    ui: {
      langLabel: "Language",
      chapters: "Chapters",
    },
  },

  /* ---------------------------------------------------------- JA */
  ja: {
    meta: {
      title: "夏曄（Andy Xia）— 上海から大阪、東京、そして上海へ 16年間の航路",
      desc:
        "夏曄（Andy Xia）のインタラクティブな職務経歴。日中間16年のソフトウェア開発。オフショア開発、日本企業の現場、上場スタートアップのテックリード、そして現在はNikeのForward Deployed Engineer。",
    },
    nav: {
      about: "概要",
      timeline: "経歴",
      skills: "技術",
      work: "実績",
      contact: "連絡先",
    },
    hero: {
      eyebrow: "インタラクティブ履歴書",
      cn: "夏曄",
      en: "Andy Xia",
      role: "バックエンド · フルスタック · AIアプリケーション<br><em>Nike</em> にて Forward Deployed Engineer（FDE）",
      meta: ["中国・上海", "2009 — 2026", "16年 · 2か国"],
      tag:
        "ビジネス日本語専攻から、コードを一行ずつ積み上げてここまで来ました。<br>大阪で1年、上海で3年のオフショア、東京の現場で5年、<br>10人の多国籍チームを率い、医療SaaSを一人でゼロから立ち上げました。",
      scroll: "スクロール · 航路をたどる",
    },
    about: {
      kicker: "01 / Profile",
      title: "まず聴くことを学び、次に届けることを学ぶ",
      lede:
        "私の道は標準的ではありません。語学専攻からエンジニアに転じ、その過程で日本の仕事の進め方に鍛え直されました。",
      p1:
        "情報系の出身ではありません。2009年にビジネス日本語専攻で卒業し、ご縁で大阪へ1年間の技術研修に向かい、そこで初めて本格的にコードを書くようになりました。",
      p2:
        "それからの16年、仕事の中身は一貫して同じです。相手がうまく言葉にできない業務を、動くだけでなく保守できる仕組みに変えること。対日オフショアの3年間で基礎を叩き込み、東京の5年間で「間違えるコスト」を学びました。ソフトバンク、三菱UFJ、NTTデータのシステムは、エラーを許しません。",
      p3:
        "2018年に初めてテックリードになり、10人の多国籍チームを率いて「自分が終わらせる」から「チームが終わらせる」へと視点を移しました。2022年にパンデミック下で帰国し、上海のロックダウンを経験。Nikeに業務委託として入り、並行して日本の医療SaaSを一人で納品しました。現在はサプライチェーン部門のFDEとして、事業側の隣に座り、曖昧な要件を実際に動くAIツールへ落とし込んでいます。",
      stats: [
        { n: "16", u: "年", l: "ソフトウェア開発" },
        { n: "9", u: "年", l: "日本在住 · 大阪＋東京" },
        { n: "10", u: "人", l: "率いた多国籍チーム" },
        { n: "3", u: "言語", l: "中 / 日 / 英" },
        { n: "180→45", u: "日", l: "サプライチェーン計画" },
        { n: "80.4万", u: "IP/日", l: "Nike中国公式サイト" },
      ],
    },
    timeline: {
      kicker: "02 / Timeline",
      title: "7つの停泊地、2度の渡航",
      lede:
        "上海から大阪へ、東京へ、そして上海へ。移動のたびに技術スタックも、仕事の作法も変わりました。",
    },
    chapters: [
      {
        idx: "01",
        years: "2005 — 2009",
        acc: ACC.ice,
        place: "上海 · 中国",
        title: "出発点：コードより先に言葉",
        role: "ビジネス日本語 · 短大卒",
        body:
          "上海でビジネス日本語を学び、2009年に卒業しました。当時、コードを書くことなど考えてもいませんでした。最初に身につけたのは言葉、つまり別の文化の人がどう考えるかを理解し、こちらの意図を確実に伝える力です。振り返れば、この「非技術」の専攻が、後に一番強い武器になりました。",
        note: null,
        bullets: [],
        callout: null,
        tags: ["ビジネス日本語", "2009年卒業", "上海"],
      },
      {
        idx: "02",
        years: "2009 — 2010",
        acc: ACC.mint,
        place: "大阪 · 日本",
        title: "最初の渡航：大阪の1年間",
        role: "技術研修生 · インターン",
        body:
          "卒業の年にご縁をいただき、大阪で1年間の技術研修と実習に参加しました。ソフトウェア開発がプロセスによって支えられていることを初めて目の当たりにしました。要件をどう確定するか、コードをどうレビューするか、進捗をどう報告するか。技術的には入門にすぎませんでしたが、その後の15年の働き方がここで決まりました。",
        note: "ご縁で日本へ。人生最初の転機でした。",
        bullets: [
          "大阪での1年間の技術研修・実習",
          "日本の開発プロセスとチーム開発の作法を習得",
          "「日本語専攻」から「ソフトウェアエンジニア」への分岐点",
        ],
        callout: null,
        tags: ["大阪", "技術研修", "初の海外"],
      },
      {
        idx: "03",
        years: "2010 — 2013",
        acc: ACC.sky,
        place: "上海 · 中国",
        title: "入業：対日オフショアの3年",
        role: "ソフトウェアエンジニア · 上海NCS",
        body:
          "帰国後、まず1年間きちんとソフトウェア工学を学び、その後上海NCSに入社して対日オフショアに従事しました。VB.NET＋SQL Serverで製造管理システムのバッチ処理と画面を開発。日本側と直接要件・仕様を確認する立場でした。これが最初の本格的な開発職であり、「他人の業務を動くコードに変える」という仕事の始まりです。",
        note: null,
        bullets: [
          "2010年にソフトウェア工学を1年間体系的に学習",
          "VB.NET＋SQL Server：製造管理システムのバッチ処理・画面",
          "日本側と直接、要件・仕様・検収のやり取りを担当",
        ],
        callout: null,
        tags: ["VB.NET", "SQL Server", "オフショア"],
      },
      {
        idx: "04",
        years: "2013 — 2018",
        acc: ACC.violet,
        place: "東京 · 日本",
        title: "二度目の渡航：現場で5年",
        role: "シニアエンジニア · Power Star",
        body:
          "2013年に再び日本へ渡り、Power Starに入社して顧客先で5年間過ごしました。ソフトバンクのコールセンター移行、三菱UFJ証券／Kabu.comの社内株式取引システム、NTTデータのWAON POINT向けiOSカードリーダー。C#／.NET＋SQL Serverで複雑なクエリと取引データを扱い、jQueryのフロントエンドやObjective-CによるiOS開発も担当しました。",
        note: "ここでのシステムは、エラーが許されません。",
        bullets: [
          "ソフトバンク コールセンターシステム移行",
          "三菱UFJ証券／Kabu.com 社内株式取引システム",
          "NTTデータ · WAON POINT iOSカードリーダー",
          "C#／.NET＋SQL Server：複雑なSQLと取引データ処理",
        ],
        callout: null,
        tags: ["ソフトバンク", "三菱UFJ", "Kabu.com", "NTTデータ", "C#／.NET"],
      },
      {
        idx: "05",
        years: "2018 — 2021",
        acc: ACC.lilac,
        place: "東京 · 日本",
        title: "率いる：テックリードと上場",
        role: "テックリード · Institution for a Global Society",
        body:
          "2018年にInstitution for a Global Societyへ入社し、初めて本格的にテックリードを務めました。日本の新卒採用評価システムのアーキテクチャ全体を担当し、Go／Echoのバックエンド、Angularの採用担当者・管理者画面、Vue＋Fabric.jsの応募者向けモバイル画面、EChartsのレポートを設計・開発。10人の多国籍チームを率い、タスク割り当て、進捗管理、顧客・プロダクトとの直接調整を担いました。",
        note: "入社から4年後、会社は東京証券取引所グロース市場に上場しました。",
        bullets: [
          "システム全体のアーキテクチャと技術方針の設計",
          "Go／Echo · Angular · Vue＋Fabric.js · ECharts",
          "10人の多国籍チームのタスク割り当てと進捗管理",
          "顧客・プロダクトと直接連携し、評価ルールを実装可能な設計へ",
        ],
        callout: { k: "上場", v: "東証グロース · 4年以内" },
        tags: ["Go／Echo", "Angular", "Vue", "Fabric.js", "テックリード"],
      },
      {
        idx: "06",
        years: "2021 — 現在",
        acc: ACC.amber,
        place: "上海 · 中国",
        title: "帰国：パンデミック、ロックダウン、一人での納品",
        role: "主任エンジニア（パートタイム）· M-INT",
        body:
          "2022年にパンデミック下で帰国し、ちょうど上海のロックダウンに重なりました。その時期にNikeへ業務委託として参画し、並行して日本の医療機関向けSaaSプラットフォームを単独で担当しました。片方は安定した仕事、もう片方はゼロからの完全な納品です。Goのバックエンド、Vueのフロントエンド、全国医療機関マスターデータのETL、AIによる診療情報提供書の生成。",
        note: "ロックダウンの数か月は、逆に一人で書く code の生産性が最も高い時期でした。",
        bullets: [
          "M-INT 医療SaaS：アーキテクチャ、Go（Gin）、MySQL／PostgreSQL、Vue",
          "全国医療機関マスターデータETL：スクレイピング、PDF解析、名寄せ・正規化",
          "Airflowによるジョブ管理、Sparkによる大規模データ処理",
          "AI診療情報提供書の生成機能を実装、実際の医療業務で運用中",
        ],
        callout: null,
        tags: ["Go", "Airflow", "Spark", "PyMuPDF", "医療SaaS"],
      },
      {
        idx: "07",
        years: "2022 — 現在",
        acc: ACC.ember,
        place: "上海 · 中国",
        title: "Nike：サイト移行からAIの現場展開まで",
        role: "シニアソフトウェアエンジニア III／FDE",
        body:
          "Nikeでの数年間は、まったく性格の異なる3つの仕事でした。まずNike中国公式サイトのローカライズ移行。6か月でリリースし、サイト全体を中国国内の構成へ移しました。次にECとイベント予約のミニプログラムを、再利用可能な共通基盤へ再構築。現在はサプライチェーン部門のFDEとして、事業側の隣で、誰もうまく言語化できない要件を動くAIツールに変えています。",
        note: "2025年にNikeの正社員へ転換しました。",
        bullets: [
          "サイト移行：Alibaba Cloud CDN、Bot対策、監視、SDK置換、Docker＋Jenkins、Playwright E2E",
          "ミニプログラム：Taro＋TypeScriptで再構築、2業務領域の共通モジュールを抽出",
          "サプライチェーン：Databricks Apps＋Jobs、LangGraph／RAGエージェント",
          "バイブコーディングを徹底し、1人で週150〜200件のPRを継続",
        ],
        callout: { k: "計画サイクル", v: "180日 → 45日" },
        tags: ["Next.js", "Taro", "Databricks", "LangGraph", "RAG", "FDE"],
      },
    ],
    skills: {
      kicker: "03 / Stack",
      title: "実際に使えるもの",
      lede: "流行を追うことはしませんが、ここにあるものはすべて実際の案件でリリースし、運用し、保守してきたものです。",
      cards: [
        {
          h: "バックエンド",
          sub: "Backend",
          chips: ["Go · Gin／Echo", "Python · FastAPI", "Node.js", "C#／.NET"],
        },
        {
          h: "データベース",
          sub: "Database",
          chips: ["PostgreSQL", "MySQL", "SQL Server", "複雑なSQL · 取引データ"],
        },
        {
          h: "データ基盤",
          sub: "Data",
          chips: ["Databricks Apps／Jobs", "AI Gateway", "Airflow", "Spark", "ETL"],
        },
        {
          h: "AIアプリケーション",
          sub: "AI",
          chips: ["LangGraph", "RAG", "AIエージェント", "CrewAI", "Chroma", "PyTorch"],
        },
        {
          h: "フロントエンド",
          sub: "Frontend",
          chips: ["React", "Next.js", "TypeScript", "Vue", "Taro", "Ant Design"],
        },
        {
          h: "クラウド・デリバリー",
          sub: "Cloud & Delivery",
          chips: ["AWS", "Alibaba Cloud", "Docker", "Jenkins CI/CD", "Playwright", "Git"],
        },
      ],
    },
    work: {
      kicker: "04 / Selected Work",
      title: "自分から話す4つの仕事",
      lede: "数字で語れるもの、難度で語れるもの、そして今も動いているかどうかで語れるもの。",
      items: [
        {
          title: "Nike中国公式サイトのローカライズ移行",
          role: "フロントエンドエンジニア · ローカライズ移行リード（C4C）",
          time: "2022.03 — 2024.03",
          metric: { v: "6", u: "か月でリリース" },
          desc:
            "サイト全体を中国国内の構成で独立運用しつつ、グローバルサイトと同一の体験を保つ必要がありました。ローカライズを主導し、地域コンテンツ、サードパーティリソース、コンプライアンス関連のフロントエンド改修を担当。グローバルベンダーをAlibaba Cloud CDN、Bot対策、Sensor SDK、Grafana、TalkingDataへ置換し、北米チームと移行方針を策定。Docker＋JenkinsでCI/CDを構築し、リリース前にPlaywrightでE2E回帰を実施しました。",
          stack: ["Next.js", "React", "Playwright", "Docker", "Jenkins", "AWS", "Alibaba Cloud"],
        },
        {
          title: "EC・イベント予約ミニプログラムの再構築",
          role: "フルスタックエンジニア",
          time: "2024.03 — 2025.03",
          metric: { v: "2", u: "業務領域を統合" },
          desc:
            "2つの業務領域がそれぞれ別々にミニプログラムを実装しており、重複コードが多く保守コストが高い状態でした。Taro＋TypeScriptで書き直し、コード構成を統一。共通モジュールとコンポーネントを抽出し、新規ミニプログラムでそのまま再利用できる形にしました。",
          stack: ["Taro", "TypeScript", "React"],
        },
        {
          title: "サプライチェーン向けAIエージェントとデータツール",
          role: "Forward Deployed Engineer（FDE）",
          time: "2025.04 — 現在",
          metric: { v: "180→45", u: "日" },
          desc:
            "計画担当者・事業部門と直接連携し、曖昧な要件を実行可能な案に分解して日程まで落とし込みます。Databricks上で社内向けアプリ（Apps＋Jobs）を開発し、サプライチェーンデータの前処理を手作業から自動化。Python＋LangGraphでRAGエージェントを構築し、ナレッジベースと社内データを接続。事業担当者が自然言語でデータ検索・質問応答を行えるようにしました。バイブコーディング中心で、1人あたり週150〜200件のPRを継続しています。",
          stack: ["Python", "LangGraph", "RAG", "Databricks", "React", "Ant Design"],
        },
        {
          title: "日本の医療機関向けSaaSプラットフォーム",
          role: "主任エンジニア · 個人開発（パートタイム）",
          time: "2021.12 — 2026.09",
          metric: { v: "0→1", u: "ゼロからリリース" },
          desc:
            "日本の医療機関の間で患者情報・紹介情報を共有する手段がなく、そのためのプラットフォームが必要でした。ゼロから設計・開発し、Go（Gin）バックエンド、MySQL／PostgreSQLのデータ層、Vueフロントエンドを担当。全国医療機関マスターデータのETL（スクレイピング、PDF解析、正規化）をAirflowとSparkで構築し、AIによる診療情報提供書の生成機能を納品。現在も実際の医療業務で運用されています。",
          stack: ["Go", "Gin", "PyMuPDF", "Airflow", "Spark", "MySQL", "Vue"],
        },
      ],
    },
    contact: {
      kicker: "05 / Contact",
      title: "最後まで届けられる人をお探しなら",
      sub:
        "バックエンド、フルスタック、あるいは事業チームに入り込むFDE。いずれも歓迎です。中国語・日本語・英語、いずれも直接のコミュニケーションが可能です。",
      links: [
        { label: "541075770@qq.com", small: "Email", href: "mailto:541075770@qq.com" },
        { label: "+86 175 2113 4477", small: "Phone", href: "tel:+8617521134477" },
        {
          label: "www.medi-locator.com",
          small: "Portfolio",
          href: "https://www.medi-locator.com/",
          ext: true,
        },
      ],
      right: "© 2026 夏曄 · Andy Xia",
      note: "Three.js製 · 単一ファイル · ビルド不要",
    },

    ui: {
      langLabel: "言語",
      chapters: "章",
    },
  },
};

const PLACE_ABBR = {
  zh: ["沪", "阪", "沪", "東", "東", "沪", "沪"],
  en: ["SHA", "OSA", "SHA", "TYO", "TYO", "SHA", "SHA"],
  ja: ["上海", "大阪", "上海", "東京", "東京", "上海", "上海"],
};


/* ------------------------------------------------------------ exported */
window.PORTFOLIO_DATA   = data;
window.PORTFOLIO_ACC    = ACC;
window.PORTFOLIO_NODES  = NODES;
window.PORTFOLIO_CAMPATH = CAM_PATH;
window.PORTFOLIO_ABBR   = PLACE_ABBR;
window.PORTFOLIO_LANGS  = LANGS;
