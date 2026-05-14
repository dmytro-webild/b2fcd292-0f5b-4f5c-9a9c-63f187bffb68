"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        { name: "About", id: "#about" },
        { name: "Features", id: "#features" },
        { name: "Testimonials", id: "#testimonials" },
        { name: "FAQ", id: "#faq" },
        { name: "Contact", id: "#contact" }
      ]}
      brandName="FinPremium"
      button={{ text: "Get Started", href: "#contact" }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{ variant: "sparkles-gradient" }}
      title="Premium Financial Growth, Redefined."
      description="Secure your future with sophisticated investment strategies and personalized financial planning designed for global success."
      tag="Trusted Finance Expert"
      buttons={[{ text: "Get Started", href: "#contact" }]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/isolated-copy-space-screen-running-laptop-fintech-annual-reports_482257-126520.jpg" },
        { imageSrc: "http://img.b2bpic.net/free-photo/abstract-luxury-soft-red-background-christmas-valentines-layout-design-studio-room-web-template-business-report-with-smooth-circle-gradient-color_1258-71780.jpg" }
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      tag="Legacy of Excellence"
      title="Our Approach to Wealth"
      description="We combine heritage and innovation to secure your assets for generations."
      subdescription="Our advisors work round-the-clock to ensure your portfolio meets your bespoke goals."
      icon={ShieldCheck}
      imageSrc="http://img.b2bpic.net/free-photo/modern-minimalist-office_23-2151780739.jpg"
      useInvertedBackground={false}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      animationType="slide-up"
      textboxLayout="split"
      title="Comprehensive Financial Services"
      description="Tailored solutions that empower your wealth management."
      gridVariant="bento-grid"
      useInvertedBackground={false}
      features={[
        { title: "Digital Banking", description: "Secure banking infrastructure.", imageSrc: "http://img.b2bpic.net/free-photo/3d-illustration-wrong-password-screen-red-lock_107791-16604.jpg", titleImageSrc: "http://img.b2bpic.net/free-photo/3d-illustration-wrong-password-screen-red-lock_107791-16604.jpg", buttonText: "Learn More" },
        { title: "Analytics", description: "Data-driven insights.", imageSrc: "http://img.b2bpic.net/free-photo/dollar-sign-white-background_23-2147931149.jpg", titleImageSrc: "http://img.b2bpic.net/free-photo/dollar-sign-white-background_23-2147931149.jpg", buttonText: "Learn More" }
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      tag="Proven Impact"
      title="Numbers That Matter"
      useInvertedBackground={false}
      metrics={[
        { id: "1", value: "$500M+", description: "Assets Managed" },
        { id: "2", value: "99.9%", description: "Operational Uptime" },
        { id: "3", value: "50+", description: "Global Markets" }
      ]}
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      names={["Global Bank", "Trust Financial", "Market Insight", "Capital Growth"]}
      title="Our Trusted Partners"
      description="Recognized by industry leaders worldwide."
      textboxLayout="default"
      useInvertedBackground={false}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      title="Client Success Stories"
      description="See how we have helped clients achieve their financial goals through personalized strategies."
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        { id: "1", name: "Sarah Jenkins", role: "Entrepreneur", testimonial: "The guidance provided was unmatched in precision.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-businesswoman-with-charming-smile-posing-street-with-interesting-architecture-background_613910-14034.jpg" }
      ]}
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      title="Frequently Asked Questions"
      description="Get the answers you need about our services and process."
      textboxLayout="split"
      faqsAnimation="slide-up"
      useInvertedBackground={false}
      faqs={[
        { id: "1", title: "Is my data secure?", content: "Yes, we use top-tier encryption." },
        { id: "2", title: "Can I start small?", content: "Yes, we have plans for all stages." }
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      tag="Contact Us"
      title="Ready to get started?"
      description="Let's build your financial future together today."
      buttons={[{ text: "Schedule Consultation", href: "#contact" }]}
      useInvertedBackground={false}
      background={{ variant: "plain" }}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      logoText="FinPremium"
      columns={[
        { title: "Resources", items: [{ label: "Home", href: "/" }] }
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}