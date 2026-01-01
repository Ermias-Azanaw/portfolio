export const projects = [
  {
    id: "brand-identity-design",
    title: "Brand Identity Design",
    category: "Branding",
    description: "Complete visual identity for a tech startup",
    color: "from-primary/40 to-primary/20",
  },
  {
    id: "ecommerce-ui-ux",
    title: "E-commerce UI/UX",
    category: "UI/UX Design",
    description: "Modern shopping experience redesign",
    color: "from-blue-500/40 to-blue-500/20",
  },
  {
    id: "social-media-campaign",
    title: "Social Media Campaign",
    category: "Social Media",
    description: "Viral campaign for lifestyle brand",
    color: "from-purple-500/40 to-purple-500/20",
  },
  {
    id: "mobile-app-design",
    title: "Mobile App Design",
    category: "App Design",
    description: "Health & wellness application",
    color: "from-green-500/40 to-green-500/20",
  },
  {
    id: "corporate-website",
    title: "Corporate Website",
    category: "Web Design",
    description: "Professional site for consulting firm",
    color: "from-amber-500/40 to-amber-500/20",
  },
  {
    id: "product-packaging",
    title: "Product Packaging",
    category: "Packaging",
    description: "Premium packaging for cosmetics line",
    color: "from-pink-500/40 to-pink-500/20",
  },
  {
    id: "startup-branding",
    title: "Startup Branding",
    category: "Branding",
    description: "Full brand strategy for fintech startup",
    color: "from-cyan-500/40 to-cyan-500/20",
  },
  {
    id: "dashboard-design",
    title: "Dashboard Design",
    category: "UI/UX Design",
    description: "Analytics dashboard for SaaS platform",
    color: "from-indigo-500/40 to-indigo-500/20",
  },
  {
    id: "instagram-content",
    title: "Instagram Content",
    category: "Social Media",
    description: "Monthly content creation for fashion brand",
    color: "from-rose-500/40 to-rose-500/20",
  },
];

// Function to get projects by category
export function getProjectsByCategory(category) {
  return projects.filter((project) => project.category === category);
}

// Function to get unique categories
export function getCategories() {
  return [...new Set(projects.map((project) => project.category))];
}
