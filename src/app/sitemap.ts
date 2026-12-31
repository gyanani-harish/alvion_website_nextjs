import type { MetadataRoute } from "next";

const BASE_URL = "https://alviontechnologies.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: Array<{ path: string; priority: number }> = [
    { path: "", priority: 1.0 },
    { path: "/appian-development-services", priority: 0.95 },
    { path: "/hire-appian-developers", priority: 0.95 },
    { path: "/appian-staff-augmentation", priority: 0.95 },
    { path: "/appian-consulting", priority: 0.9 },
    { path: "/ai-development-services", priority: 0.9 },
    { path: "/ai-agent-development", priority: 0.9 },
    { path: "/business-process-automation", priority: 0.9 },
    { path: "/reactjs-development", priority: 0.85 },
    { path: "/react-native-development", priority: 0.85 },
    { path: "/it-staff-augmentation", priority: 0.85 },
    { path: "/custom-software-development-jaipur", priority: 0.85 },
    { path: "/services", priority: 0.85 },
    { path: "/services/intelligent-automation", priority: 0.85 },
    { path: "/services/banking", priority: 0.8 },
    { path: "/services/retail", priority: 0.8 },
    { path: "/services/healthcare", priority: 0.8 },
    { path: "/services/insurance", priority: 0.8 },
    { path: "/services/real-estate", priority: 0.8 },
    { path: "/warehouse-management-system", priority: 0.8 },
    { path: "/banking-approval", priority: 0.8 },
    { path: "/loan-automation", priority: 0.8 },
    { path: "/omnichannel-retail-transformation", priority: 0.8 },
    { path: "/digital-insurance-claims", priority: 0.8 },
    { path: "/insurx", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/blogs", priority: 0.75 },
    { path: "/contact", priority: 0.8 },
    { path: "/careers", priority: 0.6 },
  ];

  const lastModified = new Date();

  return routes.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "weekly",
    priority,
  }));
}
