import { ImageAsset } from "@/lib/media";

type RepoOverride = {
  displayName?: string;
  description?: string;
  liveUrl?: string;
  forceTop?: boolean;
  includeFork?: boolean;
  hide?: boolean;
  screenshot?: ImageAsset;
};

export const repoOverrides: Record<string, RepoOverride> = {
  grainshare: {
    displayName: "Grainshare",
    description: "Featured project selected from GitHub.",
    forceTop: true,
    liveUrl: "https://sharon404.github.io/Grainshare/",
    screenshot: {
      src: "/projects/grainshare-screenshot.png",
      alt: "Grainshare live interface preview",
      width: 1200,
      height: 800,
    },
  },
  sharon404: {
    hide: true,
  },
  wordpress: {
    hide: true,
  },
  feb2224: {
    hide: true,
  },
  dart2422: {
    hide: true,
  },
  virtualfit: {
    hide: true,
  },
  skillforge: {
    includeFork: true,
    description: "Forked project significantly extended with custom features and improvements.",
  },
  "tutorial-app": {
    displayName: "Tutorial App",
    liveUrl: "https://tutorial-app-iac8.onrender.com/",
    description:
      "Responsive tutorial platform UI with structured learning flows and production deployment on Render.",
    screenshot: {
      src: "/projects/tutorial-app-screenshot.png",
      alt: "Tutorial App live interface preview",
      width: 1792,
      height: 1024,
    },
    forceTop: true,
  },
  "sacco-management-system": {
    displayName: "Sacco Management System",
    description:
      "Comprehensive, fully responsive SACCO management interface covering dashboard analytics, member records, contributions, loans, welfare, and financial reporting workflows.",
    liveUrl: "https://sharon404.github.io/Sacco-Management-System/",
    screenshot: {
      src: "/projects/sacco-management-screenshot.png",
      alt: "Sacco Management System dashboard UI with finance cards and transaction table",
      width: 1200,
      height: 800,
    },
    forceTop: true,
  },
  "furniture-store": {
    displayName: "BEDS - Trend Furniture",
    description:
      "Modern furniture storefront with responsive product browsing, curated collections, cart experiences, and a polished retail interface.",
    liveUrl: "https://furniture-store-b5xv.onrender.com/",
    screenshot: {
      src: "/projects/furniture-store-screenshot.png",
      alt: "BEDS - Trend Furniture live storefront preview",
      width: 1792,
      height: 1024,
    },
    forceTop: true,
  },
  portfolio: {
    displayName: "Creative Portfolio",
    description:
      "A responsive portfolio for presenting design work, code projects, case studies, and creative production experience.",
    liveUrl: "https://portfolio-gules-seven-48.vercel.app",
    screenshot: {
      src: "/projects/portfolio-screenshot.png",
      alt: "Creative portfolio website homepage",
      width: 1792,
      height: 1024,
    },
    forceTop: true,
  },
};

