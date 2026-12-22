import type { DatasetMilestone, Publication } from "@/content/types";
import polyvision from "@/assets/fig/polyvision.webp";
import liveAssistant from "@/assets/fig/live-assistant.webp";
import tcaCaptioner from "@/assets/fig/TCA-captioner.webp";
import romerl from "@/assets/fig/romerl.webp";
import openvidPlusPlus from "@/assets/fig/openvid-plusplus.webp";
import instancecap from "@/assets/fig/instancecap.webp";
import motionsight from "@/assets/fig/motionsight.webp";
import openvid from "@/assets/fig/openvid.webp";
import ultrahr from "@/assets/fig/ultrahr100k.webp";
import solidSolution from "@/assets/fig/solid-solution.webp";
import polyvisionPoster from "@/assets/posters/polyvision.webp";
import liveAssistantPoster from "@/assets/posters/live-assistant.webp";
import romerlPoster from "@/assets/posters/romerl.webp";
import tcaCaptionerPoster from "@/assets/posters/tca-captioner.webp";
import openvidPlusPlusPoster from "@/assets/posters/openvid-plusplus.webp";
import instancecapPoster from "@/assets/posters/instancecap.webp";
import motionsightPoster from "@/assets/posters/motionsight.webp";
import openvidPoster from "@/assets/posters/openvid.webp";
import ultrahrPoster from "@/assets/posters/ultrahr.webp";
import solidSolutionPoster from "@/assets/posters/solid-solution.webp";

// Hugging Face's downloadsAllTime for the original dataset, also referenced by its IJCV extension.
export const openVidDownloads: DatasetMilestone = {
  publicationId: "nan2024openvid",
  name: "OpenVid-1M",
  url: "https://huggingface.co/datasets/nkp37/OpenVid-1M",
  date: "2026-12-18",
  downloads: 1_309_039,
  milestone: "1.3M",
};

export const publications: Publication[] = [
  {
    id: "fan2026polyvision",
    title: "PolyVision: Conditional Visual Scaling Via Dynamic Expert Routing For Vision-Centric MLLMs",
    venue: "NeurIPS",
    year: 2026,
    type: "conference",
    authors: "Tiehan Fan, Chen Zhao, Nikai Du, Zili Yi, Jian Yang, Ying Tai",
    contributionTag: "First Author",
    screenshotUrl: polyvision,
    paperUrl: "https://neurips.cc/virtual/2026/loc/sydney/poster/151361",
    scholarUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=F11LXvYAAAAJ&citation_for_view=F11LXvYAAAAJ:Tyk-4Ss8FVUC",
    screenshotPrompt: "PolyVision architecture with the Attentive Router, VisPack, and weighted visual expert outputs",
    poster: {
      archive: "neurips 2026",
      shortTitle: "PolyVision",
      concept: "A satin stitch for the beak, a knot for the breast.",
      accent: "#1f3fb0",
      layout: "motion-thread",
      meta: "first author / conditional visual scaling",
      caption: "Patch-wise routing to heterogeneous visual experts",
      theme: "Visual understanding",
      derivation:
        "Ochre stitches sharpen the kingfisher's beak, green stitches overlap on the wing, and red knots give the breast its texture. A cobalt thread leads to the shoulder still on the needle. Each part calls for a different stitch, just as PolyVision's Attentive Router selects visual experts for each image patch. VisPack groups the routed tokens by expert while keeping samples separate, and the expert outputs are combined by weight.",
      imageUrl: polyvisionPoster,
    },
  },
  {
    id: "gao2026liveassistant",
    title: "Live Assistant: Learning Whether, When, and Whom to Assist in Real-World Live Social Streams",
    venue: "ICLR",
    year: 2027,
    type: "conference",
    authors:
      "Shujian Gao, Jiamei Yan, Yuchen Yang, Penghao Zhou, Qinglei Wang, Tiehan Fan, Yuan Wang, Zuxuan Wu, Yu-gang Jiang",
    contributionTag: "",
    screenshotUrl: liveAssistant,
    paperUrl: "https://arxiv.org/abs/2609.27303",
    scholarUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=F11LXvYAAAAJ&citation_for_view=F11LXvYAAAAJ:zYLM7Y9cAGgC",
    screenshotPrompt: "Live Assistant observes a cooking livestream, remembers the heat setting and assists viewers or the host",
    poster: {
      archive: "iclr 2027",
      shortTitle: "Live Assistant",
      concept: "A flash above. A beat later, the grass replies.",
      accent: "#a6b722",
      layout: "alignment-bridge",
      meta: "multimodal agents / livestream assistance",
      caption: "Selective, real-time help for livestream viewers and hosts",
      theme: "Video understanding",
      derivation:
        "Among the fireflies overhead, only one draws an answering flash from the grass. Live Assistant follows the video, audio, and chat, staying quiet when no one needs help. In a cooking stream, it might remember that the host said to use medium heat and repeat that detail when a viewer asks. If several viewers say they’re falling behind, it might instead suggest that the host slow down.",
      imageUrl: liveAssistantPoster,
    },
  },
  {
    id: "yang2026romerl",
    title: "RoMeRL: Balancing Feedback Coverage and the Memory-Reward Trap in Self-Evolving Agent Memory via Reduced-Order Utility States",
    venue: "arXiv",
    year: 2026,
    type: "preprint",
    authors:
      "Yi Yang, Zhennan Chen, Yihong Zhuang, Tiehan Fan, Yinan Chen, Jian Li, Jian Yang, Ying Tai",
    contributionTag: "",
    screenshotUrl: romerl,
    paperUrl: "https://arxiv.org/abs/2608.02508",
    screenshotPrompt:
      "RoMeRL reduced-order memory reinforcement learning framework for self-evolving LLM agent memory",
    poster: {
      archive: "arxiv 2026",
      shortTitle: "RoMeRL",
      concept: "A whole meadow, kept in a few cells.",
      accent: "#b8860b",
      layout: "alignment-bridge",
      meta: "preprint / self-evolving agent memory",
      caption: "Reduced-order memory RL for self-evolving agents",
      theme: "Agents and memory",
      derivation:
        "Bees carry a whole meadow back to a small hexagonal frame of honey cells. RoMeRL keeps an agent's memory in a fixed number of utility states however much experience accumulates, so the picture fits a wide field into a few cells.",
      imageUrl: romerlPoster,
    },
  },
  {
    id: "nan2026openvidplusplus",
    title: "OpenVid++: A Large-scale High-quality Dataset for Text-to-video Generation",
    venue: "IJCV",
    year: 2026,
    type: "journal",
    authors:
      "Kepan Nan, Tiehan Fan, Rui Xie, Penghao Zhou, Yilin Zhang, Xiang Li, Jian Yang, Zhenheng Yang, Ying Tai",
    contributionTag: "Co-First Author",
    screenshotUrl: openvidPlusPlus,
    paperUrl: "https://doi.org/10.1007/s11263-026-02989-8",
    dataset: openVidDownloads,
    screenshotPrompt:
      "OpenVid++ text-to-video dataset comparison, expressive motion-aware captions, high-quality video dataset",
    poster: {
      archive: "ijcv 2026",
      shortTitle: "OpenVid++",
      concept: "The same swarm, refined again.",
      accent: "#d84a2b",
      layout: "dataset-grid",
      meta: "published in IJCV / text-to-video dataset",
      caption: "High-quality T2V data with motion-aware captions",
      theme: "Datasets",
      derivation:
        "Two streams of cream butterflies sweep across an ultramarine field. OpenVid++ extends OpenVid-1M, so the poster returns to the earlier poster's swarm and draws it again.",
      imageUrl: openvidPlusPlusPoster,
    },
  },
  {
    id: "zhao2026tca",
    title: "Temporal and Cross-Modal Alignment for Enhanced Audiovisual Video Captioning",
    venue: "ECCV",
    year: 2026,
    type: "conference",
    authors:
      "Chen Zhao, Jiajun Ma, Qilong Huang, Tiehan Fan, Hongyu Li, Zhuoliang Kang, Xiaoming Wei, Jian Yang, Ying Tai",
    contributionTag: "",
    screenshotUrl: tcaCaptioner,
    paperUrl: "https://arxiv.org/abs/2607.01667",
    scholarUrl:
      "https://scholar.google.com/citations?view_op=view_citation&hl=zh-CN&user=F11LXvYAAAAJ&citation_for_view=F11LXvYAAAAJ:UeHWp8X0CEIC",
    screenshotPrompt:
      "observer-checker-corrector framework for temporal and cross-modal alignment in audiovisual video captioning",
    poster: {
      archive: "eccv 2026",
      shortTitle: "TCA-Captioner",
      concept: "Sound and sight, tied at the moments they agree.",
      accent: "#0088a8",
      layout: "alignment-bridge",
      meta: "audiovisual captioning / observer-checker-corrector",
      caption: "Temporal alignment for grounded audiovisual captions",
      theme: "Video understanding",
      derivation:
        "Two swallows fly over two lines of music that are tied together at three points. TCA-Captioner aligns audio and video over time, and the knots mark the moments where sound and sight agree.",
      imageUrl: tcaCaptionerPoster,
    },
  },
  {
    id: "fan2025instancecap",
    title: "InstanceCap: Improving Text-to-Video Generation via Instance-Aware Structured Caption",
    venue: "CVPR",
    year: 2025,
    type: "conference",
    authors:
      "Tiehan Fan, Kepan Nan, Rui Xie, Penghao Zhou, Zhenheng Yang, Chaoyou Fu, Xiang Li, Jian Yang, Ying Tai",
    contributionTag: "First Author",
    screenshotUrl: instancecap,
    paperUrl: "https://openaccess.thecvf.com/content/CVPR2025/papers/Fan_InstanceCap_Improving_Text-to-Video_Generation_via_Instance-aware_Structured_Caption_CVPR_2025_paper.pdf",
    screenshotPrompt:
      "minimal abstract paper figure, instance-aware structured captions, text-to-video generation, clean diagram on dark background, crisp typography",
    poster: {
      archive: "cvpr 2025",
      shortTitle: "InstanceCap",
      concept: "One instance lifted from the whole.",
      accent: "#1f3fb0",
      layout: "lifted-cell",
      meta: "first author / structured captions",
      caption: "Instance-aware captions for text-to-video generation",
      theme: "Video generation",
      derivation:
        "Three specimens are drawn sharply while the field behind them fades. InstanceCap describes one instance at a time with everything else blurred, which the poster renders as a specimen plate.",
      imageUrl: instancecapPoster,
    },
  },
  {
    id: "du2025motionsight",
    title: "MotionSight: Boosting Fine-Grained Motion Understanding in Multimodal LLMs",
    venue: "ICLR",
    year: 2026,
    type: "conference",
    authors:
      "Yipeng Du, Tiehan Fan, Kepan Nan, Rui Xie, Penghao Zhou, Xiang Li, Jian Yang, Zhenheng Yang, Ying Tai",
    contributionTag: "Co-First Author",
    screenshotUrl: motionsight,
    paperUrl: "https://proceedings.iclr.cc/paper_files/paper/2026/hash/034d7bfeace2a9a258648b16fc626298-Abstract-Conference.html",
    screenshotPrompt:
      "minimal abstract paper figure, fine-grained motion understanding, multimodal LLM, clean chart and timeline, dark elegant background",
    poster: {
      archive: "iclr 2026",
      shortTitle: "MotionSight",
      concept: "Motion separated from camera drift.",
      accent: "#d1452c",
      layout: "motion-thread",
      meta: "co-first author / motion reasoning",
      caption: "Fine-grained motion understanding in multimodal LLMs",
      theme: "Video understanding",
      derivation:
        "One butterfly's path, in color, crosses reeds bent by wind. MotionSight separates an object's own motion from camera motion, and the drawing separates the flight from the sway of the field.",
      imageUrl: motionsightPoster,
    },
  },
  {
    id: "nan2024openvid",
    title: "OpenVid-1M: A Large-Scale High-Quality Dataset for Text-to-Video Generation",
    venue: "ICLR",
    year: 2025,
    type: "conference",
    authors:
      "Kepan Nan, Rui Xie, Penghao Zhou, Tiehan Fan, Zhenheng Yang, Zhijie Chen, Xiang Li, Jian Yang, Ying Tai",
    contributionTag: "",
    screenshotUrl: openvid,
    paperUrl: "https://proceedings.iclr.cc/paper_files/paper/2025/hash/0396ca5a4c628936609aa819bfbca916-Abstract-Conference.html",
    dataset: openVidDownloads,
    screenshotPrompt:
      "minimal abstract paper figure, dataset overview for text-to-video generation, grid of thumbnails as placeholder, dark modern",
    poster: {
      archive: "iclr 2025",
      shortTitle: "OpenVid-1M",
      concept: "A field of clips, narrowed to the best.",
      accent: "#2f6b45",
      layout: "dataset-grid",
      meta: "dataset / text-to-video",
      caption: "Million-scale high-quality text-to-video dataset",
      theme: "Datasets",
      derivation:
        "A mass of printed butterflies narrows to a few solid ones at the bottom. OpenVid-1M filters a large source collection down to a usable set, which the image draws as a funnel.",
      imageUrl: openvidPoster,
    },
  },
  {
    id: "zhao2025ultrahr",
    title: "UltraHR-100K: Enhancing UHR Image Synthesis with a Large-Scale High-Quality Dataset",
    venue: "NeurIPS",
    year: 2025,
    type: "conference",
    authors:
      "Chen Zhao, En Ci, Yunzhe Xu, Tiehan Fan, Shanyan Guan, Yanhao Ge, Jian Yang, Ying Tai",
    contributionTag: "",
    screenshotUrl: ultrahr,
    paperUrl: "https://papers.nips.cc/paper_files/paper/2025/hash/0506ad3d1bcc8398a920db9340f27fe4-Abstract-Conference.html",
    screenshotPrompt:
      "minimal abstract paper figure, ultra-high-resolution image synthesis, dataset scale infographic, dark premium style",
    poster: {
      archive: "neurips 2025",
      shortTitle: "UltraHR-100K",
      concept: "Detail that holds at the finest branch.",
      accent: "#5b3b8c",
      layout: "resolution-window",
      meta: "dataset / image synthesis",
      caption: "Large-scale data for ultra-high-resolution synthesis",
      theme: "Image generation",
      derivation:
        "A fern frond branches down to its finest tips, with violet only at the smallest ends. UltraHR-100K targets fine detail in ultra-high-resolution images, so the color sits where resolution matters most.",
      imageUrl: ultrahrPoster,
    },
  },
  {
    id: "fan2023effective",
    title:
      "An Effective Framework for Predicting Performance of Solid-Solution Copper Alloys Using a Feature Engineering Technique in Machine Learning",
    venue: "Metals (JCR Q2)",
    year: 2023,
    type: "journal",
    authors: "Tiehan Fan, Jianxin Hou, Jian Hu",
    contributionTag: "First Author",
    screenshotUrl: solidSolution,
    paperUrl: "https://doi.org/10.3390/met13101641",
    screenshotPrompt:
      "minimal abstract paper figure, materials science machine learning, feature engineering workflow diagram, dark clean",
    poster: {
      archive: "metals 2023",
      shortTitle: "Copper Alloy",
      concept: "One lattice, two elements.",
      accent: "#c88a1e",
      layout: "alloy-sheet",
      meta: "first author / feature engineering",
      caption: "Feature engineering for copper alloy performance prediction",
      theme: "Materials",
      derivation:
        "A single flower grows from a stem annotated with phase notes and a mixing curve. The paper predicts the properties of solid-solution copper alloys, and the poster's own line reads: one lattice, two elements.",
      imageUrl: solidSolutionPoster,
    },
  },
];

export const selectedPublicationIds = [
  "fan2026polyvision",
  "gao2026liveassistant",
  "yang2026romerl",
  "nan2026openvidplusplus",
  "zhao2026tca",
  "fan2025instancecap",
  "du2025motionsight",
  "nan2024openvid",
];
