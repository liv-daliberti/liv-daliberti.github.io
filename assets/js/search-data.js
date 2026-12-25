// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "My notes on research, teaching, and life as a Ph.D. student.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-research-explained",
          title: "research explained",
          description: "My papers, explained in more detail. What we wanted to understand, what we tried, and what we learned about learning agents.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "publications",
          description: "My publications on reinforcement learning, AI reasoning, interpretability, privacy, and applied machine learning.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses I teach at Johns Hopkins Engineering for Professionals and my teaching assistantships at Princeton and Georgetown.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-patents",
          title: "patents",
          description: "Patent applications from my work on federated learning and graph transformer networks.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/patents/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "My education, research, teaching, and publications.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "post-i-passed-my-generals-exam",
      
        title: "I passed my generals exam",
      
      description: "Bringing my Ph.D. research together for the Princeton computer science generals exam.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2026/generals-exam/";
        
      },
    },{id: "post-learning-to-write-better-analysis",
      
        title: "Learning to write better analysis",
      
      description: "My first semester back in school, through cryptography and advanced algorithm design.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2025/Cryptography/";
        
      },
    },{id: "post-why-i-left-my-great-job-to-become-a-ph-d-student",
      
        title: "Why I left my great job to become a Ph.D. student",
      
      description: "Why I left a research job I loved to study reinforcement learning.",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/blog/2024/why-I-left/";
        
      },
    },{id: "news-i-started-my-computer-science-ph-d-at-princeton-university",
          title: 'I started my Computer Science Ph.D. at Princeton University!',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-to-law-at-neurips-2025-the-workshop-is-december-7-at-the-san-diego-convention-center",
          title: 'Our paper was accepted to LAW at NeurIPS 2025. The workshop is December...',
          description: "",
          section: "News",},{id: "news-our-paper-was-accepted-as-a-poster-at-wmw-2026-february-4-6-at-mila",
          title: 'Our paper was accepted as a poster at WMW 2026, February 4–6 at...',
          description: "",
          section: "News",},{id: "news-preprint-released-the-illusion-of-insight-in-reasoning-models",
          title: 'Preprint released: The Illusion of Insight in Reasoning Models.',
          description: "",
          section: "News",},{id: "news-wmw-2026-was-great",
          title: 'WMW 2026 was great.',
          description: "",
          section: "News",},{id: "news-the-illusion-of-insight-in-reasoning-models-was-accepted-to-findings-of-acl-2026",
          title: 'The Illusion of Insight in Reasoning Models was accepted to Findings of ACL...',
          description: "",
          section: "News",},{id: "news-new-preprint-behavior-consistent-deep-reinforcement-learning-is-out",
          title: 'New preprint! Behavior-Consistent Deep Reinforcement Learning is out.',
          description: "",
          section: "News",},{id: "news-i-passed-my-princeton-c-s-generals-exam",
          title: 'I passed my Princeton C.S. generals exam!',
          description: "",
          section: "News",},{id: "news-our-paper-behavior-consistent-deep-reinforcement-learning-was-accepted-to-autorl-at-rlc-2026",
          title: 'Our paper, Behavior-Consistent Deep Reinforcement Learning, was accepted to AutoRL at RLC 2026!...',
          description: "",
          section: "News",},{id: "news-our-preprint-measuring-and-mitigating-solution-mode-collapse-in-rlvr-is-out-it-s-also-been-accepted-to-math-ai-at-neurips-2026",
          title: 'Our preprint, Measuring and Mitigating Solution Mode Collapse in RLVR, is out! It’s...',
          description: "",
          section: "News",},{id: "news-we-ll-be-presenting-can-language-models-forecast-inductively-as-a-poster-at-socialagent-at-neurips-2026",
          title: 'We’ll be presenting Can Language Models Forecast Inductively? as a poster at SocialAgent...',
          description: "",
          section: "News",},{id: "news-our-paper-can-language-models-forecast-inductively-was-accepted-at-iclr-2027-i-wrote-more-about-what-we-found-here",
          title: 'Our paper, Can Language Models Forecast Inductively?, was accepted at ICLR 2027! I...',
          description: "",
          section: "News",},{
        id: 'social-bluesky',
        title: 'Bluesky',
        section: 'Socials',
        handler: () => {
          window.open("https://bsky.app/profile/liv-daliberti.bsky.social", "_blank");
        },
      },{
        id: 'social-dblp',
        title: 'DBLP',
        section: 'Socials',
        handler: () => {
          window.open("https://dblp.org/pid/374/8954", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6C%69%76.%64%61%6C%69%62%65%72%74%69@%70%72%69%6E%63%65%74%6F%6E.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/liv-daliberti", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/liv-d-aliberti-89b546130", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-3139-5960", "_blank");
        },
      },{
        id: 'social-researchgate',
        title: 'ResearchGate',
        section: 'Socials',
        handler: () => {
          window.open("https://www.researchgate.net/profile/Liv-Daliberti/", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=wNgmnzQAAAAJ", "_blank");
        },
      },{
        id: 'social-work',
        title: 'Work',
        section: 'Socials',
        handler: () => {
          window.open("https://citp.princeton.edu/people/liv-daliberti", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/livdaliberti", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
