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
    title: "AI Chatbot for Advocates: A Practical Design and Safety Checklist",
    category: "AI & ML",
    readTime: "8 min read",
    date: "December 1, 2026",
    image: "/blog-images/ai-chatbot-for-advocates-checklist.webp",
  },
  {
    id: "business-ai-assistant-scoping-guide",
    title: "Business AI Assistant: How to Scope Tasks, Tools, and Human Review",
    category: "AI & ML",
    readTime: "8 min read",
    date: "December 1, 2026",
    image: "/blog-images/business-ai-assistant-scoping-guide.webp",
  },
  {
    id: "custom-crm-development-services",
    title: "Custom CRM Software Development: Build a Sales Workflow Around Your Business",
    category: "Custom Software",
    readTime: "6 min read",
    date: "November 19, 2026",
    image: "/blog-images/custom-crm-development-services.webp",
  },
];
