export type ProductStatus =
  "Available" | "Early Access" | "In Development" | "Experimental";

export type Product = {
  id: string;
  name: string;
  href: string;
  description: string;
  platforms: string[];
  platformNote?: string;
  status: ProductStatus;
  statusNote: string;
  cta: { label: string; href: string };
  featured?: boolean;
  icon: "minimii" | "seedee";
};

export const products: Product[] = [
  {
    id: "minimii",
    name: "MiniMii",
    href: "/minimii/",
    description:
      "A small illustrated companion that lives alongside your work. Add plugins and connect the tools you choose.",
    platforms: ["macOS", "iPhone"],
    status: "In Development",
    statusNote: "Coming soon",
    cta: { label: "Meet MiniMii", href: "/minimii/" },
    featured: true,
    icon: "minimii",
  },
  {
    id: "seedee-app",
    name: "Seedee app",
    href: "/#seedee-app",
    description:
      "A place to build, nurture and manage a personal creative agency. Still in the lab.",
    platforms: [],
    platformNote: "Platform not announced",
    status: "Experimental",
    statusNote: "In the lab",
    cta: { label: "See the Seedee app", href: "/experiments/" },
    icon: "seedee",
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}
