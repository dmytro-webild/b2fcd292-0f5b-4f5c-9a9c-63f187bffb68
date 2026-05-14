"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="small"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#features",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="FinPremium"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars",
      }}
      title="Premium Financial Growth, Redefined."
      description="Secure your future with sophisticated investment strategies and personalized financial planning designed for global success."
      tag="Trusted Finance Expert"
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/isolated-copy-space-screen-running-laptop-fintech-annual-reports_482257-126520.jpg",
          imageAlt: "financial dashboard UI",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-luxury-soft-red-background-christmas-valentines-layout-design-studio-room-web-template-business-report-with-smooth-circle-gradient-color_1258-71780.jpg",
          imageAlt: "financial advisor documents",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/female-manager-looking-horizontal-greenscreen-mobile-phone-working-corporate-office-with-chroma-key-display-young-woman-analyzing-smartphone-screen-with-isolated-mockup_482257-63251.jpg",
          imageAlt: "Female manager looking at horizontal greenscreen on mobile phone, working in corporate office with chroma key display. Young woman analyzing smartphone screen with isolated mockup.",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241199.jpg",
          imageAlt: "Modern and equipped computer lab",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/forex-trading-setup-vacant-office_482257-121461.jpg",
          imageAlt: "Forex trading setup in vacant office",
        },
      ]}
      mediaAnimation="blur-reveal"
      rating={5}
      ratingText="Rated 5.0/5.0 by 500+ clients"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Our Legacy of Excellence",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/modern-minimalist-office_23-2151780739.jpg",
          alt: "modern luxury office interior",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Digital Banking",
          descriptions: [
            "State-of-the-art secure banking infrastructure for global access.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/3d-illustration-wrong-password-screen-red-lock_107791-16604.jpg",
          imageAlt: "cyber security icon 3d",
        },
        {
          id: "f2",
          title: "Portfolio Analytics",
          descriptions: [
            "Advanced data-driven insights for smarter investment decisions.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/dollar-sign-white-background_23-2147931149.jpg",
          imageAlt: "growth chart abstract",
        },
        {
          id: "f3",
          title: "Risk Mitigation",
          descriptions: [
            "Comprehensive protection plans designed to safeguard your assets.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/protection-accessible-permission-verification-security-concept_53876-144425.jpg",
          imageAlt: "compliance security shield",
        },
      ]}
      title="Comprehensive Financial Services"
      description="Tailored solutions that empower your wealth management and growth ambitions."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "$500M+",
          title: "Assets Managed",
          description: "Global reach in assets under careful management.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-view-economy-concept_23-2148547923.jpg",
        },
        {
          id: "m2",
          value: "99.9%",
          title: "Operational Uptime",
          description: "Reliable digital access when you need it most.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-futuristic-landscape-shiny-cubes-monotone_1048-12329.jpg",
        },
        {
          id: "m3",
          value: "50+",
          title: "Global Markets",
          description: "Diverse market exposure across continents.",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-pressing-envelope-that-is-sent-world_1232-278.jpg",
        },
      ]}
      title="Our Impact in Numbers"
      description="Proven results helping our clients achieve their long-term financial goals."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Global Bank",
        "Trust Financial",
        "Market Insight",
        "Capital Growth",
        "Elite Capital",
        "Prime Ledger",
        "Secure Holdings",
      ]}
      title="Our Trusted Partners"
      description="Trusted by global market leaders to provide secure financial outcomes."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Jenkins",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-successful-businesswoman-with-charming-smile-posing-street-with-interesting-architecture-background_613910-14034.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-business-leader-using-smartphone-lobby_1262-5625.jpg",
        },
        {
          id: "3",
          name: "Robert Smith",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-senior-businesswoman-looking-camera-sitting-brainstorming-room-preparing-meeting-with-partners-manager-working-professional-start-up-financial-business-ready-conference_482257-13715.jpg",
        },
        {
          id: "4",
          name: "Elena Rodriguez",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-businessman-sitting-desk-table-business-company-office_482257-16773.jpg",
        },
        {
          id: "5",
          name: "David Wilson",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-portrait-beautiful-woman_23-2148317338.jpg",
        },
      ]}
      cardTitle="Client Success Stories"
      cardTag="Testimonials"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq-1",
          title: "How do we secure your assets?",
          content: "We employ enterprise-grade encryption and multi-layer authentication.",
        },
        {
          id: "faq-2",
          title: "Can I access my portfolio anytime?",
          content: "Yes, our client portal offers 24/7 access to your assets.",
        },
        {
          id: "faq-3",
          title: "Are there minimum investments?",
          content: "Our premium plans are tailored to individual financial profiles.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/piggy-bank-finance-savings-concept_53876-127188.jpg"
      title="Frequently Asked Questions"
      description="Clear answers to help you navigate our financial services with confidence."
      faqsAnimation="slide-up"
      imageAlt="financial support concept"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Connect With Us"
      title="Ready to Secure Your Future?"
      description="Schedule a personal consultation with our experts to discuss your financial roadmap."
      buttons={[
        {
          text: "Contact Us",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#features",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Help Center",
              href: "#",
            },
          ],
        },
      ]}
      logoText="FinPremium"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
