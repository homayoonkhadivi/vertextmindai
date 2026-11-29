import { Industry } from "@/types";

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare & Medical Imaging",
    tagline: "AI that gives clinicians an edge without adding to their burden",
    hero: {
      headline: "The data that could save lives is sitting unread.",
      subheadline:
        "Every day, hospitals generate thousands of scans, reports, and clinical records. Most of it is never fully analysed. The data is there. The insight is not.",
    },
    narrative: [
      {
        title: "The problem worth solving",
        body: "Radiologists work under enormous time pressure. Pathologists review slides manually. Clinicians make life-and-death decisions with incomplete pictures, not because they lack skill, but because the volume of data has outpaced what any human team can process. Early detection saves the most lives. It also depends on catching signals that are easy to miss when you are reviewing your fiftieth scan of the day.",
      },
      {
        title: "What I believe",
        body: "AI in healthcare should work alongside clinicians, not replace their judgement. The goal is not automation for its own sake. It is giving clinicians more time to do what only they can do. A system that flags what matters, surfaces patterns that would take hours to find manually, and keeps the human expert in the loop is the kind of AI that actually improves outcomes.",
      },
      {
        title: "What I build",
        body: "I build deep learning systems trained on annotated clinical datasets to detect disease at the earliest stages. I have built multimodal pipelines that extract structured data from handwritten clinical notes, scanned PDFs, and imaging reports, replacing manual review processes that once took hours per patient file. Built on AWS at clinical scale, designed for reliability in high-stakes environments.",
      },
      {
        title: "Where I am headed",
        body: "The next frontier is connecting the dots across the full patient journey, linking imaging findings, clinical records, and treatment outcomes into a single continuously learning system. I am building toward a world where every clinician, regardless of where they practise, has access to the kind of analytical depth that today only exists in the most advanced hospitals.",
      },
    ],
    useCases: [
      {
        title: "The radiologist reviewing scan number 80",
        hook: "Your team is talented. They are just completely overwhelmed.",
        problem: "A radiologist at a busy hospital reviews 60 to 100 scans a day. By scan 80, fatigue is real, and the subtle early-stage finding is the easiest to miss. It is not a skills problem. It is a volume problem. And the patient on that scan deserves the same attention as the first one of the morning.",
        idea: "What if every scan got a second set of eyes that never gets tired? An AI model that runs alongside the radiologist, not to replace them, but to flag anything worth a second look. It does not make the call. It just makes sure nothing slips through.",
        vision: "A clinic where early-stage detection rates climb not because you hired more staff, but because every clinician is working at their best, supported by a system that handles the volume so they can focus on the judgement.",
        outcome: "Deployed CNN models achieving diagnostic accuracy recognised at Gold Medal level on Kaggle. 70% improvement in patient outcome metrics in trial environments.",
      },
      {
        title: "The patient file that took 3 hours",
        hook: "Somewhere in a pile of PDFs and handwritten notes is the answer. Good luck finding it.",
        problem: "A new patient arrives. Their history is scattered across scanned referral letters, handwritten notes from three different GPs, and imaging reports from two different systems. Someone has to read all of it, manually, before the consultation. That someone is usually the most qualified person in the room, doing work that should not require their level of expertise.",
        idea: "I build pipelines that read the pile for you. Scanned PDFs, handwritten notes, imaging reports: ingested, structured, and summarised in seconds. The clinician walks into the consultation with a clear picture, not a reading list.",
        vision: "Consultations that start with understanding instead of catch-up. Clinicians spending their time on diagnosis, not document retrieval.",
        outcome: "95% extraction accuracy on multimodal clinical documents. Processing time from hours to minutes.",
      },
      {
        title: "The scan that looked fine until it did not",
        hook: "The finding was there. It was just easy to miss at that point.",
        problem: "A patient presents with a scan that is reviewed and cleared. Six months later, a follow-up reveals a growth that, in hindsight, was visible in the original scan as a faint early-stage marker. The radiologist who read it was not careless. They were reviewing 70 scans that day and the finding was subtle. This is not a rare edge case. It is a systematic problem caused by volume.",
        idea: "I build screening models that integrate into existing imaging workflows, running automatically on every scan and surfacing cases that warrant priority review. No disruption to the clinical process. Just a system that makes sure nothing waits when it should not.",
        vision: "A radiology department where every scan that needs a second look gets one, automatically, before it is filed.",
        outcome: "Early-stage detection accuracy improvements demonstrated in clinical trial settings. Zero workflow disruption.",
      },
    ],
    caseStudies: [
      {
        title: "Pneumonia and Cancer Detection",
        description:
          "I designed and deployed a CNN and transfer learning model to detect pneumonia from chest X-ray images, trained on annotated clinical datasets with reproducible deployment infrastructure. The model achieved diagnostic accuracy that earned a Kaggle Gold Medal.",
        outcome: "70% improvement in patient outcomes. Gold Medal on Kaggle.",
        tags: ["CNN", "Transfer Learning", "SageMaker", "DICOM"],
        demoUrl: "https://cancer-detection-application.streamlit.app/?embed=true",
      },
      {
        title: "Multimodal Clinical Document Intelligence",
        description:
          "I built a pipeline to extract structured data from scanned clinical PDFs, handwritten notes, and imaging reports, combining vision models with LLMs to replace a manual review process that previously took hours per patient file.",
        outcome: "95% extraction accuracy. Processing time from hours to minutes.",
        tags: ["Multimodal AI", "LLM", "Document Intelligence", "AWS Bedrock"],
      },
    ],
  },
  {
    slug: "energy",
    name: "Energy & Oil and Gas",
    tagline: "High-stakes operations deserve AI that works without shortcuts",
    hero: {
      headline: "In energy operations, the cost of missing something is never small.",
      subheadline:
        "The data exists. Video feeds, sensor streams, thousands of pages of technical documents. The infrastructure to act on it has not kept pace.",
    },
    narrative: [
      {
        title: "The scale of the challenge",
        body: "Energy operations span remote sites, complex infrastructure, and teams that move fast under pressure. Inspections happen constantly. Reports pile up. Engineers spend hours searching through technical documentation and specs for answers they need in minutes. Safety-critical decisions get made on incomplete information, not because people are careless, but because the sheer volume of data has made complete analysis impossible.",
      },
      {
        title: "My approach",
        body: "I build AI systems that work without needing large volumes of labelled training data, because in complex industrial environments perfectly annotated datasets are rarely available. These systems see, read, and reason, processing video, images, and large technical documents to surface what matters without requiring months of data preparation before a single insight is produced.",
      },
      {
        title: "Intelligence at the edge",
        body: "I have built computer vision and sensor analytics systems for industrial environments, applying zero-shot and few-shot learning techniques where annotated training data is limited. The goal is reliable detection and automated reporting without the multi-month labelling cycle that most computer vision projects require before they deliver value.",
      },
      {
        title: "The enterprise AI platform",
        body: "Beyond inspection, I have delivered end-to-end enterprise AI platforms that bring together multi-agent workflows, natural language querying of operational data, and seamless integration with Microsoft Teams, SharePoint, and Outlook.",
      },
    ],
    useCases: [
      {
        title: "The inspection no one has time to analyse",
        hook: "You are generating hours of footage every day. Almost none of it gets properly reviewed.",
        problem: "An industrial facility generates continuous video and sensor data across dozens of inspection points. The footage gets stored. Sometimes it gets reviewed when there is time, which is rarely. Anomalies that should trigger action sit in a hard drive instead. And the first sign something was wrong is often the incident itself.",
        idea: "I build real-time video intelligence that watches the footage for you, not by training a model on thousands of labelled examples, but using zero-shot approaches that can identify what is wrong without needing to have seen it before. Structured reports generated automatically. Alerts sent immediately.",
        vision: "Operations where nothing goes unseen. Where the 3am anomaly on camera 14 gets flagged before it becomes a shutdown event.",
        outcome: "High detection accuracy. Zero labelled training data required. Production deployment.",
      },
      {
        title: "The engineer who spent 4 hours on a document search",
        hook: "The answer to your question exists somewhere in your systems. Finding it should not be a half-day job.",
        problem: "A field engineer needs to cross-reference operational data from three different sites, find a specific reading from a 2019 inspection report, and check the engineering spec for a component replaced last year. Each document lives in a different system, formatted differently, some of them scanned PDFs. Four hours later, they have an answer. That is not unusual. That is Tuesday.",
        idea: "I designed a document intelligence platform that ingests every technical document, every report, every spec and makes it queryable. Ask a question in plain language and get a precise, grounded answer with the source cited, in seconds. Not a search engine. A reasoning system.",
        vision: "Engineering teams that spend their time on engineering, not information retrieval. Institutional knowledge that does not retire when a senior person does.",
        outcome: "Hours saved per query. Figure-level accuracy on technical documents. Deployed with S3 Vectors and AWS Bedrock Strands Agents.",
      },
      {
        title: "The AI platform that never connected to anything",
        hook: "You built something impressive. It just does not talk to the systems your people actually use.",
        problem: "A large energy company built an AI assistant. It was technically sound. But engineers used Teams. Operational data lived in an enterprise data platform. Reports needed to go into SharePoint. The AI answered questions in a chat window that nobody opened because it was not where work happened. Adoption was near zero.",
        idea: "I build platforms where the AI lives inside the tools your teams already use, surfacing in Teams conversations, pulling data from enterprise systems, pushing outputs to SharePoint. The intelligence comes to the workflow, not the other way around.",
        vision: "An organisation where AI assistance is invisible infrastructure, always available, always in context, never requiring a context switch.",
        outcome: "Production multi-agent platform serving cross-functional enterprise teams at a large enterprise.",
      },
    ],
    caseStudies: [
      {
        title: "Industrial Inspection Intelligence",
        description:
          "Computer vision system for automated industrial inspection, applying zero-shot learning to perform detection and generate structured reports without labelled training data.",
        outcome: "High detection accuracy. Zero labelled data required. Production deployment.",
        tags: ["Computer Vision", "Zero-Shot Learning", "AWS", "Industrial AI"],
      },
      {
        title: "Agentic Technical Document Assistant",
        description:
          "I replaced hours of manual document searching with a production agentic RAG system built on S3 Vectors and AWS Bedrock Strands Agents, enabling natural language querying of large technical document libraries.",
        outcome: "Hours saved per query. Figure-level accuracy.",
        tags: ["Agentic RAG", "S3 Vectors", "AWS Bedrock", "Strands Agents"],
      },
      {
        title: "Enterprise Multi-Agent Platform",
        description:
          "End-to-end delivery of a production platform integrating multi-agent AI, Microsoft Graph API, Snowflake Cortex, and automated document generation.",
        outcome: "Production platform serving multiple business units at a large enterprise.",
        tags: ["Multi-Agent", "FastAPI", "Snowflake Cortex", "Microsoft Graph"],
      },
    ],
  },
  {
    slug: "mining",
    name: "Mining & Resources",
    tagline: "When equipment fails, everything stops. We prevent that.",
    hero: {
      headline: "A machine that fails unexpectedly does not just cost money. It stops everything.",
      subheadline:
        "Mining operations run on assets that cannot afford downtime. The signals that predict failure are already there, buried in sensor data, waiting to be found.",
    },
    narrative: [
      {
        title: "The real cost of reactive maintenance",
        body: "In mining, unplanned equipment failure is not just an operational inconvenience. It can halt production across an entire site, create serious safety risks, and cost millions before the day is out. The industry has long known this, yet most operations still respond to failure rather than preventing it. Not because they lack data, but because no one has built the system to use it.",
      },
      {
        title: "What predictive intelligence looks like",
        body: "I build ML systems that monitor sensor streams from heavy equipment in real time, learning the patterns that precede failure hours or days before it happens. When you can replace a component during planned downtime instead of an emergency shutdown, everything changes.",
      },
      {
        title: "Beyond the machine",
        body: "The same data-driven discipline that predicts equipment failure can be applied across the mine. I have built financial risk models that reduced credit loss exposure and commodity price prediction models that gave commercial teams a quantitative edge.",
      },
      {
        title: "The vision for the future",
        body: "The mining industry is sitting on one of the richest untapped datasets in any sector. The next decade will see mining operations transformed by AI systems that optimise in real time, not just preventing failure, but continuously learning how to extract more safely, efficiently, and sustainably.",
      },
    ],
    useCases: [
      {
        title: "The truck that broke on a Friday",
        hook: "It never just breaks at a convenient time.",
        problem: "A haul truck at a copper mine shows no obvious signs of trouble on Thursday. On Friday afternoon, a critical component fails. The repair takes 36 hours. Production across the section stops. The maintenance team works through the weekend. The cost is not just the repair. It is everything that did not happen while the truck was down. And the frustrating part is that the sensor data showing the early warning signs was there all week.",
        idea: "I build predictive maintenance models that read those sensor streams continuously, learning the patterns that show up 24 to 48 hours before failure. The maintenance team gets a scheduled alert, not an emergency call. They plan the repair. The truck comes down at a time that works.",
        vision: "A mine where unplanned downtime becomes the exception rather than the constant background noise. Where maintenance is planned, not reactive, and the Friday breakdown becomes something that used to happen.",
        outcome: "20% reduction in unplanned downtime. $1M in annual savings at a copper mine.",
      },
      {
        title: "The geologist with a 30-year mental map",
        hook: "When they retire, the knowledge goes with them.",
        problem: "A senior geologist has spent three decades developing an intuitive understanding of the ore body, where the grade is highest, where the geology shifts, where the surprises tend to happen. That knowledge lives in their head. When they leave, it disappears. Junior geologists spend years developing the same intuition through trial and error rather than data.",
        idea: "I apply ML to geological datasets, learning grade distribution patterns from historical drill results, satellite imagery, and geophysical data to build predictive models of where the ore is and how much is there. Faster, scalable, and continuously improved as new data comes in.",
        vision: "Exploration and production planning driven by data intelligence. Reducing waste, improving yield, and preserving institutional knowledge in systems rather than people.",
        outcome: "Geospatial ML models deployed for ore grade prediction and geological feature mapping across active mine sites.",
      },
    ],
    caseStudies: [
      {
        title: "Predictive Maintenance at Copper Mine",
        description:
          "Predictive maintenance models for heavy equipment at Sarcheshmeh Copper Mine, processing real-time sensor streams to forecast component failure windows.",
        outcome: "20% reduction in operational downtime. $1M in annual savings.",
        tags: ["Predictive Maintenance", "Time Series", "Sensor Data", "Python"],
      },
      {
        title: "Financial Risk and Revenue Modelling",
        description:
          "Financial risk models to reduce credit loss exposure and commodity price prediction models leveraging ML on operational data.",
        outcome: "10% revenue increase. Over $1M saved annually through reduced credit losses.",
        tags: ["Financial ML", "Risk Modelling", "Forecasting", "Python"],
      },
    ],
  },
  {
    slug: "sports",
    name: "Sports Performance Analytics",
    tagline: "Elite performance is decided in fractions.",
    hero: {
      headline: "At the elite level, the difference between gold and fourth is invisible to the naked eye.",
      subheadline:
        "The margins that separate world champions from everyone else are measured in hundredths of a second. They are findable. Most teams just do not have the tools to find them.",
    },
    narrative: [
      {
        title: "What coaches are missing",
        body: "Elite coaches are exceptional at what they do. But even the best eye can only watch one athlete at a time. In a training session with fifteen swimmers, a coach cannot simultaneously track stroke rate, turn speed, velocity, and breathing pattern across the entire pool. The data that would reveal those marginal gains is being generated every second and most of it disappears the moment a session ends.",
      },
      {
        title: "My vision for sport",
        body: "Elite sport deserves the same analytical depth that Formula 1 brings to a race car. Every lap generates thousands of data points and every adjustment is informed by engineering precision. I am building the equivalent for human athletic performance.",
      },
      {
        title: "What I build",
        body: "Using computer vision, pose estimation, and time series modelling, I build systems that track biomechanical data at a level of precision that was previously only available in research facilities, now accessible from a single poolside camera or wearable device.",
      },
      {
        title: "The personal connection",
        body: "As a former competitive swimmer who represented Australia at the national level, I understand the gap between what coaches observe and what the data could reveal. That experience shapes every system I build in this space.",
      },
    ],
    useCases: [
      {
        title: "The swimmer who cannot figure out why they are losing",
        hook: "The times are not improving. The training load is high. Something is wrong. Nobody knows what.",
        problem: "An elite swimmer is a tenth of a second off their personal best in every race. They are training harder than ever. The coach watches every session and nothing obvious stands out. What nobody has measured is that their underwater kick phase after the turn is 12% less efficient than their nearest rival. That is a biomechanical detail that is completely invisible to the naked eye at poolside speed.",
        idea: "I use computer vision and pose estimation to track every joint and every movement at every moment of every lap, from a single poolside camera. The coach gets a report after every session showing exactly where the time is being lost and what the technique data looks like compared to the athlete's own best performances.",
        vision: "Coaches who know exactly what to fix, not just what to watch. Athletes who improve faster because feedback is precise, not intuitive.",
        outcome: "Multi-athlete simultaneous tracking from single high-angle camera. Individual session reports generated automatically.",
      },
      {
        title: "The injury that happened two weeks before trials",
        hook: "The worst injuries are the ones you saw coming but did not have the data to act on.",
        problem: "An elite athlete pushes hard in the build-up to a major competition. Their training load has been high. They feel fine, or at least they say they do. Two weeks before trials, they pull up with a soft tissue injury that ends their campaign. Looking back at the data, the warning signs were there in the load metrics for the previous three weeks.",
        idea: "I build load monitoring and injury risk models that sit on top of training data, wearable metrics, and historical injury patterns to identify when an athlete is heading into a risk zone. Not to stop them training. To flag the moment when recovery is as important as the next session.",
        vision: "Squads where the peak always coincides with the competition, not the week before.",
        outcome: "Early warning system for injury risk. Reduced reactive management across training squads.",
      },
    ],
    caseStudies: [
      {
        title: "Swim Stroke and Technique Analysis",
        description:
          "Computer vision pipeline using pose estimation to analyse swimmer technique from standard poolside video, extracting stroke rate, turn speed, and biomechanical metrics.",
        outcome: "Technique insights previously unavailable at training volume.",
        tags: ["Pose Estimation", "Computer Vision", "Time Series", "Python"],
      },
      {
        title: "Athlete Load and Injury Risk Modelling",
        description:
          "Time series models trained on wearable and training data to identify load patterns associated with elevated injury risk.",
        outcome: "Early warning system for injury risk. Reduced reactive management.",
        tags: ["Time Series", "Wearables", "Risk Modelling", "Python"],
      },
    ],
  },
  {
    slug: "digital-transformation",
    name: "Digital Transformation",
    tagline: "AI that ships, works, and keeps working",
    hero: {
      headline: "Most AI projects never make it out of a notebook.",
      subheadline:
        "The gap between a promising proof of concept and a system that delivers value in production is where most organisations get stuck. I close that gap.",
    },
    narrative: [
      {
        title: "The real problem with AI adoption",
        body: "Organisations across every industry are experimenting with AI. Most of those experiments produce genuinely promising results in a controlled environment, with clean data, in a Jupyter notebook. The problem comes when it is time to turn that experiment into a system that real people use, every day, at scale.",
      },
      {
        title: "What I believe",
        body: "AI strategy without execution is just a slide deck. I am not interested in writing roadmaps that gather dust. I assess where an organisation actually is and build a path from there to real, working systems.",
      },
      {
        title: "From strategy to production",
        body: "I work across the full AI delivery lifecycle, identifying where AI will genuinely move the needle, building the data infrastructure, developing and deploying models, and establishing the operational practices that keep those models working over time.",
      },
      {
        title: "Building internal capability",
        body: "A core measure of success is not just delivering a system. It is leaving an organisation capable of running, adapting, and extending it independently. The organisations that will win with AI over the next decade are the ones that built the internal muscle to keep innovating.",
      },
    ],
    useCases: [
      {
        title: "The AI project that never shipped",
        hook: "It worked perfectly in the notebook. It has been in review for seven months.",
        problem: "A data science team built a model that genuinely improves a key business metric. It is accurate, well documented, and ready to test. Nine months later it is still not in production. The bottleneck is not the model. It is everything around it: infrastructure, sign-off processes, integration work, monitoring, and the question of who owns it once it is live.",
        idea: "I build for production from day one, not as an afterthought. That means MLOps pipelines, monitoring, retraining triggers, proper data contracts, and infrastructure that a non-data-scientist can operate. The goal is a system that works next year without ongoing hand-holding.",
        vision: "AI projects that ship, run reliably, and get better over time. Not impressive demos that become expensive abandoned infrastructure.",
        outcome: "Production MLOps pipelines deployed. Model deployment time cut by 80%. Drift detection automated.",
      },
      {
        title: "The knowledge that lives in one person's head",
        hook: "If they left tomorrow, how much would you lose?",
        problem: "Every organisation has people who know where everything is, how decisions were made, and why the system works the way it does. That knowledge is not in any document. It lives in email threads, meeting notes, and years of accumulated context. When those people leave or move on, the institutional memory goes with them.",
        idea: "I build RAG systems on internal document corpora that make institutional knowledge accessible to everyone. Connect your contracts, reports, emails, and let anyone ask a question in plain language. Not a keyword search. A reasoning system that understands context, finds the relevant source, and explains what it found.",
        vision: "Organisations where institutional knowledge is accessible to everyone, not just the people who have been around long enough to know where to look.",
        outcome: "RAG systems deployed on internal document corpora. Hours saved per user per week. High adoption across teams.",
      },
    ],
    caseStudies: [
      {
        title: "RAG System on Internal Document Corpus",
        description:
          "RAG system on internal document corpus allowing natural language querying, delivering accurate, grounded answers in seconds.",
        outcome: "Hours saved per user per week. Rapid adoption across teams.",
        tags: ["LLM", "RAG", "LangChain", "AWS Bedrock"],
      },
      {
        title: "End-to-End MLOps Pipeline",
        description:
          "Full MLOps pipeline replacing a manual, error-prone process with automated monitoring, retraining, and deployment.",
        outcome: "Model drift detected automatically. Deployment time cut by 80%.",
        tags: ["MLOps", "SageMaker", "CI/CD", "Model Monitoring"],
      },
      {
        title: "Customer Intelligence: Gender & Sentiment from Text",
        description:
          "A machine learning system that reads customer-written text and infers audience profile and sentiment in real time. Built originally on Twitter descriptions, the same pipeline applies to any customer text: support tickets, reviews, sign-up forms, chat transcripts. Gives marketing and sales teams an automatic understanding of who they are talking to, without surveys or manual tagging.",
        outcome: "Instant audience segmentation from raw text. Deployable into any CRM or marketing automation pipeline.",
        tags: ["NLP", "Text Classification", "Sentiment Analysis", "Scikit-learn", "Streamlit"],
        demoUrl: "https://gender-classification-text-sentiment-analysis-bprfgtyn4pfjc2hb.streamlit.app/?embed=true",
      },
    ],
  },
];
