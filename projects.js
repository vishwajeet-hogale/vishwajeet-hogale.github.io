// Your projects. Edit this file only, the page updates automatically.
//
// To add a project, copy one { ... } block, paste it below, and change the values.
// To remove one, delete its block. Order here is the order on the page.
//
// Fields:
//   title        Project name (required)
//   subtitle     Optional line under the title, e.g. "Course project" or "In progress"
//   description  One or two sentences about what it does
//   image        Path to a thumbnail, e.g. "images/my-project.png" (grey box if missing)
//   links        Any number of { label, url } pairs, shown as "Code | Demo | Paper"
//   highlight    true gives it a yellow background, like a featured item

window.PROJECTS = [
  {
    title: "Agent-OS: A Local Multi-Agent System for My Job Search",
    subtitle: "Personal project",
    description: "A personal AI agent that helps run my job search. I chat with it in plain language, like \"reach out to this recruiter\" or \"prep me for Friday's interview\", and an orchestrator hands each request to the right specialist: agents that match my resumes to a role, write cold emails and follow-ups, watch my inbox for replies, and help me prepare for interviews. The agents act through MCP servers for Gmail and email sending, and nothing leaves my machine without my approval. Short-term memory follows the current conversation, while long-term memory remembers past chats, contacts, and outreach history, so it picks up where we left off. It all runs on small open models on my laptop.",
    image: "images/agent-os.gif",
    links: [
      { label: "Code", url: "https://github.com/vishwajeet-hogale/Agent-OS" }
    ],
    highlight: false
  },
  {
    title: "Tiny-VLA: Robot Imitation Learning with LeRobot",
    subtitle: "Personal project (in progress)",
    description: "A hands-on build-up to vision-language-action models, starting with the PushT pushing task in Hugging Face LeRobot. I wrote my own rollout loop for a pretrained diffusion policy (simulator-to-policy observation mapping, normalization, and the action-chunk queue), instrumented it to count denoising passes and peak GPU memory, and validated it against lerobot-eval on the same seeds (80% vs 70% success). Next: training an ACT policy on a 4GB GPU and evaluating every checkpoint.",
    image: "images/tiny-vla.gif",
    links: [
         {label: "Code", url: "https://github.com/vishwajeet-hogale/Tiny-VLA"}
    ],
    highlight: false
  },
    {
    title: "GymDriveVLA: A Tiny Language-Conditioned Driving Policy",
    subtitle: "Personal project (in progress)",
    description: "An 11M-parameter vision-language-action policy that drives a car in Gymnasium CarRacing from pixels and a text instruction like \"go fast\" or \"go slow\". I wrote a privileged expert that follows the track centerline with pure pursuit, collected demos with steering noise so the model learns to recover from drift, and trained a ResNet-18 + frozen MiniLM policy by behavior cloning on a MacBook. Debugging closed-loop rollouts exposed a start-state mismatch that left the car crawling; fixing it took the model from 13% to 99% of an unseen track with no off-track steps. Next: evaluating across 20+ held-out tracks and adding \"stay on the inside\" and \"stop at the marker\".",
    image: "images/gymdrivevla.gif",
    links: [
      { label: "Code", url: "https://github.com/vishwajeet-hogale/GymDriveVLA" }
    ],
    highlight: false
  },

  {
    title: "AutoClaim AI: Vehicle Damage Segmentation and LLM-Powered Insurance Claims",
    subtitle: "Team project. I trained the segmentation models and designed the LangGraph workflow",
    description: "An end-to-end pipeline that takes a photo of a damaged car, segments the damage at the pixel level (UNet, YOLOv8-seg, and Mask2Former on the CarDD dataset), and turns it into a draft insurance claim. A LangGraph workflow over Gemini, GPT, and Qwen-VL writes the claim letter, damage report, and coverage notes, with a Streamlit app for uploads and LangFuse for tracing each step.",
    image: "images/autoclaim.gif",
    links: [
      { label: "Code", url: "https://github.com/vishwajeet-hogale/Segment-Damage" },
      { label: "Sample report", url: "https://github.com/vishwajeet-hogale/Segment-Damage/blob/main/reports/autoclaim_report.pdf" }
    ],
    highlight: false
  },

  {
    title: "4DoF 3D Object Detection",
    subtitle: "Personal project (in progress)",
    description: "A 3D detector for cars, pedestrians, and cyclists on nuScenes that predicts each agent's 4-DoF pose (x, y, z, yaw) and 3D size by fusing LiDAR with all six cameras, following the BEVFusion architecture. LiDAR is encoded as pillars with a PointNet-style network; frozen DINOv2 image features are lifted into the same bird's-eye-view grid with LiDAR-guided depth (Lift-Splat), fused with the LiDAR features, and passed through a multi-scale backbone and a CenterPoint-style heatmap head.",
    image: "images/4dof-agent-detection.gif",
    links: [
      { label: "Code", url: "https://github.com/vishwajeet-hogale/Hybrid-Scene-Encoder-For-Agent-Detection" }
    ],
    highlight: false
  },

  {
    title: "Hybrid Search Engine for Khoury Research",
    subtitle: "Course project",
    description: "A search engine for Northeastern Khoury research. It scrapes faculty profiles, lab pages, and research topics, then answers natural language questions like \"who works on deep learning?\" with ranked professors and labs. Queries are expanded with related terms from the scraped data, then retrieved with hybrid BM25 plus vector search and reranked. Each stage is compared with Precision@K, Recall@K, and NDCG.",
    image: "images/search-engine.gif",
    links: [
      { label: "Code", url: "https://github.com/vishwajeet-hogale/RAG-based-Search-Engine" }
    ],
    highlight: false
  },

  {
    title: "Transformers From Scratch: ViT and DETR",
    subtitle: "Personal project",
    description: "Hand-written PyTorch implementations of a Vision Transformer (patch embedding, multi-head self-attention, CLS token) and a simplified DETR with learnable object queries, Hungarian matching, and a set-based loss, trained on the CPPE-5 medical PPE dataset.",
    image: "images/transformers-from-scratch.gif",
    links: [
      { label: "Code", url: "https://github.com/vishwajeet-hogale/Transformers-From-Scratch" }
    ],
    highlight: false
  },

  {
    title: "Thea: Image Captioning on MS COCO",
    subtitle: "Project",
    description: "An encoder-decoder image captioning model trained on MS COCO. A ResNet-101 encoder turns each image into feature maps, and an LSTM decoder with attention generates the caption one word at a time.",
    image: "images/thea-architecture.png",
    links: [
      { label: "Code", url: "https://github.com/vishwajeet-hogale/Thea/tree/master/image_captioning" }
    ],
    highlight: false
  },

  {
    title: "Music Reconstruction with Genetic Algorithms",
    subtitle: "Team project (6 members)",
    description: "Generates new songs by recombining pieces of existing MIDI files. Tracks are split by instrument and described by pitch, tempo, velocity, and key, then a genetic algorithm evolves candidate songs through mutation, crossover, and a fitness function over 100 generations. Includes a Node.js web app to upload MIDI files, run the evolution, and play back or download the best song.",
    image: "images/music-reconstruction.gif",
    links: [
      { label: "Code", url: "https://github.com/vishwajeet-hogale/Music-Reconstruction" }
    ],
    highlight: false
  }
];
