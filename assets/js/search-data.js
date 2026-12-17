// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "publications by reversed chronological order",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Please click the PDF logo to see my PDF. An abbreviated version of my CV can be found below.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-travel",
          title: "Travel",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/travel/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-phd-defense",
          title: 'PhD Defense',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/Defense/";
            },},{id: "news-i-ve-started-a-new-position-at-virginia-tech",
          title: 'I’ve started a new position at Virginia Tech!',
          description: "",
          section: "News",},{id: "news-our-paper-effect-of-redundancy-on-syndrome-based-decoding-for-qldpc-codes-is-now-available-and-i-presented-it-at-the-international-symposium-on-topics-in-coding-istc-2025-at-ucla",
          title: 'Our paper, Effect of redundancy on syndrome-based decoding for QLDPC codes, is now...',
          description: "",
          section: "News",},{id: "news-spoke-on-redundancy-characterizations-of-qldpc-codes-at-the-ams-fall-southeastern-sectional-meeting-at-tulane-university-and-co-organized-an-introduction-to-magma-workshop-with-giuseppe-cotardo-and-julia-shapiro",
          title: 'Spoke on Redundancy Characterizations of QLDPC Codes at the AMS Fall Southeastern Sectional...',
          description: "",
          section: "News",},{id: "news-at-the-joint-mathematics-meetings-in-washington-d-c-i-co-organized-the-ams-special-session-on-coding-theory-trends-and-modern-applications-and-spoke-on-exploring-black-gray-flip-for-quantum-decoding-i-also-began-as-a-virginia-tech-research-and-innovation-postdoctoral-scholar",
          title: 'At the Joint Mathematics Meetings in Washington, D.C., I co-organized the AMS Special...',
          description: "",
          section: "News",},{id: "news-spoke-on-graphical-analysis-of-codes-from-quasi-dyadic-matrices-at-special-applied-algebra-days-at-the-university-of-south-florida-and-on-combinatorial-properties-of-quasi-dyadic-codes-over-f2-in-the-virginia-tech-applied-algebra-seminar",
          title: 'Spoke on Graphical Analysis of Codes from Quasi-Dyadic Matrices at Special Applied Algebra...',
          description: "",
          section: "News",},{id: "news-visited-aalto-university-in-finland-as-a-visiting-scientist-and-spoke-in-the-algebra-number-theory-and-applications-seminar-on-graphical-analysis-of-dyadic-and-quasi-dyadic-codes-i-also-co-organized-the-ams-southeastern-sectional-special-session-on-coding-theory-and-its-applications-to-quantum-error-correction-and-cryptography-with-gretchen-matthews-and-rodrigo-san-josé",
          title: 'Visited Aalto University in Finland as a visiting scientist and spoke in the...',
          description: "",
          section: "News",},{id: "news-participated-in-the-aim-workshop-on-combinatorial-coding-theory-in-pasadena-working-on-constructions-of-asymptotically-good-raa-codes-and-hierarchical-ldpc-codes",
          title: 'Participated in the AIM Workshop on Combinatorial Coding Theory in Pasadena, working on...',
          description: "",
          section: "News",},{id: "news-new-preprint-with-anthony-gómez-fonseca-gretchen-matthews-and-tefjol-pllaha-combinatorial-analysis-of-dyadic-and-quasi-dyadic-codes-i-also-spoke-on-graph-properties-of-codes-from-dyadic-and-quasi-dyadic-matrices-at-ilas-2026-at-virginia-tech",
          title: 'New preprint with Anthony Gómez-Fonseca, Gretchen Matthews and Tefjol Pllaha: Combinatorial Analysis of...',
          description: "",
          section: "News",},{id: "news-new-preprint-with-ragnar-freij-hollanti-and-patricija-šapokaitė-graphical-analysis-of-lifted-product-code-constructions-i-also-joined-the-workshop-on-applications-of-commutative-algebra-and-coding-theory-at-cimat-in-guanajuato-mexico",
          title: 'New preprint with Ragnar Freij-Hollanti and Patricija Šapokaitė: Graphical Analysis of Lifted Product...',
          description: "",
          section: "News",},{id: "news-co-organized-the-virginia-tech-collaboration-workshop-at-the-vt-steger-center-in-riva-san-vitale-switzerland-with-gretchen-matthews-hiram-lópez-jason-legrow-and-rodrigo-san-josé",
          title: 'Co-organized the Virginia Tech Collaboration Workshop at the VT Steger Center in Riva...',
          description: "",
          section: "News",},{id: "news-joined-the-2026-27-cohort-of-maa-project-next-fellows-and-served-on-the-mathfest-panel-advocacy-a-shared-responsibility-for-our-community-i-m-also-co-pi-on-the-commonwealth-cyber-initiative-project-quantum-and-post-quantum-algorithms-for-secure-high-performance-systems",
          title: 'Joined the 2026–27 cohort of MAA Project NExT Fellows and served on the...',
          description: "",
          section: "News",},{id: "news-participated-in-the-birs-workshop-bridging-theoretical-discrete-math-advancements-with-open-source-resource-development-in-banff-canada",
          title: 'Participated in the BIRS workshop Bridging Theoretical Discrete Math Advancements with Open Source...',
          description: "",
          section: "News",},{id: "news-spoke-on-graph-theoretic-characterizations-of-lifted-product-codes-at-the-ams-fall-central-sectional-meeting-at-the-university-of-minnesota-duluth-and-gave-an-hour-long-talk-on-graphical-properties-of-lifted-product-quantum-ldpc-codes-in-the-coding-theory-cryptography-and-their-applications-session-of-the-lix-congreso-nacional-de-la-sociedad-matemática-mexicana-in-tlaxcala",
          title: 'Spoke on Graph-Theoretic Characterizations of Lifted Product Codes at the AMS Fall Central...',
          description: "",
          section: "News",},{id: "news-gave-a-seminar-talk-at-virginia-commonwealth-university",
          title: 'Gave a seminar talk at Virginia Commonwealth University.',
          description: "",
          section: "News",},{id: "news-new-preprint-permutation-codes-via-spectral-graph-theory-with-aida-abiad-delio-jaramillo-velez-and-joachim-rosenthal-is-now-on-the-arxiv-we-use-the-eigenvalue-method-to-obtain-upper-spectral-bounds-on-permutation-codes-in-the-hamming-ulam-cayley-and-kendall-metrics-improving-the-double-ball-bound-of-buzaglo-and-etzion-in-the-kendall-metric-and-the-sphere-packing-bound-in-the-cayley-metric",
          title: 'New preprint: Permutation codes via spectral graph theory, with Aida Abiad, Delio Jaramillo-Velez...',
          description: "",
          section: "News",},{id: "news-new-preprint-codes-from-n-adic-matrices-structure-and-operations-with-anthony-gómez-fonseca-gretchen-matthews-and-tefjol-pllaha-is-now-on-the-arxiv-we-establish-structural-properties-of-n-adic-matrices-derive-bounds-on-the-girth-of-the-associated-tanner-graphs-and-give-new-constructions-of-linear-and-quantum-codes-that-avoid-the-commutativity-required-in-prior-work",
          title: 'New preprint: Codes from n-adic Matrices: Structure and Operations, with Anthony Gómez-Fonseca, Gretchen...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "trips-mexico-city-and-guanajuato-mexico",
          title: 'Mexico City and Guanajuato, Mexico',
          description: "",
          section: "Trips",handler: () => {
              window.location.href = "/travel/2026-06-mexico/";
            },},{id: "trips-riva-san-vitale-switzerland",
          title: 'Riva San Vitale, Switzerland',
          description: "",
          section: "Trips",handler: () => {
              window.location.href = "/travel/2026-07-switzerland/";
            },},{id: "trips-banff-canada",
          title: 'Banff, Canada',
          description: "",
          section: "Trips",handler: () => {
              window.location.href = "/travel/2026-09-banff/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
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
