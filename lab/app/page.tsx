"use client";

import dynamic from "next/dynamic";
import { VoxelStoryVideoCard } from "@/components/ui/voxel-story-video-card";
import "./arcade.css";
import "@/src/sections/navigation-ai-video/style.css";
import "@/src/sections/customer-trust/style.css";
import "@/src/sections/made-to-be-seen/style.css";
import "@/src/sections/editable-on-brand-ai-video/style.css";
import "@/src/sections/you-describe-arcade-builds/style.css";
import "@/src/sections/arcade-wherever-you-work/style.css";
import "@/src/sections/customer-testimonial/style.css";
import "@/src/sections/signup-and-sales-call-to/style.css";
import "@/src/sections/footer/style.css";
import "./arcade-dark.css";

const NavigationAiVideo = dynamic(
  () => import("@/src/sections/navigation-ai-video/App.jsx"),
  { ssr: false },
);
const CustomerTrust = dynamic(
  () => import("@/src/sections/customer-trust/App.jsx"),
  { ssr: false },
);
const MadeToBeSeen = dynamic(
  () => import("@/src/sections/made-to-be-seen/App.jsx"),
  { ssr: false },
);
const EditableOnBrandAiVideo = dynamic(
  () => import("@/src/sections/editable-on-brand-ai-video/App.jsx"),
  { ssr: false },
);
const YouDescribeArcadeBuilds = dynamic(
  () => import("@/src/sections/you-describe-arcade-builds/App.jsx"),
  { ssr: false },
);
const ArcadeWhereverYouWork = dynamic(
  () => import("@/src/sections/arcade-wherever-you-work/App.jsx"),
  { ssr: false },
);
const CustomerTestimonial = dynamic(
  () => import("@/src/sections/customer-testimonial/App.jsx"),
  { ssr: false },
);
const SignupAndSalesCallTo = dynamic(
  () => import("@/src/sections/signup-and-sales-call-to/App.jsx"),
  { ssr: false },
);
const Footer = dynamic(() => import("@/src/sections/footer/App.jsx"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <div className="navigation-ai-video-root">
        <NavigationAiVideo />
      </div>
      <div className="customer-trust-root">
        <CustomerTrust />
      </div>
      <div className="made-to-be-seen-root">
        <MadeToBeSeen />
      </div>
      <div className="editable-on-brand-ai-video-root">
        <EditableOnBrandAiVideo />
      </div>
      <div className="you-describe-arcade-builds-root">
        <YouDescribeArcadeBuilds />
      </div>
      <div className="voxel-story-root">
        <VoxelStoryVideoCard />
      </div>
      <div className="arcade-wherever-you-work-root">
        <ArcadeWhereverYouWork />
      </div>
      <div className="customer-testimonial-root">
        <CustomerTestimonial />
      </div>
      <div className="signup-and-sales-call-to-root">
        <SignupAndSalesCallTo />
      </div>
      <div className="footer-root">
        <Footer />
      </div>
    </>
  );
}
