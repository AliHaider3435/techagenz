export interface HomepageBlogCard {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

export const homepageBlogPosts: HomepageBlogCard[] = [
  {
    id: "manual-data-entry-automation",
    title: "Repetitive Data Entry: When Business Automation Is Worth Building",
    category: "Automation",
    readTime: "7 min read",
    date: "December 8, 2026",
    image: "/blog-images/manual-data-entry-automation.webp",
  },
  {
    id: "disconnected-business-systems",
    title: "Disconnected Business Systems: Fix Duplicate Records at the Source",
    category: "Automation",
    readTime: "7 min read",
    date: "December 8, 2026",
    image: "/blog-images/disconnected-business-systems.webp",
  },
  {
    id: "slow-approval-workflow",
    title: "Slow Business Approvals: When Workflow Software Can Help",
    category: "Automation",
    readTime: "7 min read",
    date: "December 8, 2026",
    image: "/blog-images/slow-approval-workflow.webp",
  },
];
