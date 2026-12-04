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
    id: "ai-chatbot-for-advocates-checklist",
    title: "AI Chatbots for Advocates: Safety Checklist",
    category: "AI & ML",
    readTime: "8 min read",
    date: "December 1, 2026",
    image: "/blog-images/ai-chatbot-for-advocates-checklist.webp",
  },
  {
    id: "business-ai-assistant-scoping-guide",
    title: "Planning a Business AI Assistant",
    category: "AI & ML",
    readTime: "8 min read",
    date: "December 1, 2026",
    image: "/blog-images/business-ai-assistant-scoping-guide.webp",
  },
  {
    id: "custom-crm-development-services",
    title: "Custom CRM for Your Sales Workflow",
    category: "Custom Software",
    readTime: "6 min read",
    date: "November 19, 2026",
    image: "/blog-images/custom-crm-development-services.webp",
  },
];
