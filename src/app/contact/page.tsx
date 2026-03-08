"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ContactText from '@/components/sections/contact/ContactText';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function ContactPage() {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  const footerColumns = [
    {
      title: "Services",
      items: [
        { label: "Concrete Pumping", href: "#services" },
        { label: "Driveways", href: "#services" },
        { label: "Foundations", href: "#services" },
        { label: "Demolition", href: "#services" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Service Areas", href: "#services" },
        { label: "Contact", href: "/contact" },
        { label: "Testimonials", href: "#testimonials" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Call: (951) 347-4723", href: "tel:(951) 347-4723" },
        { label: "8250 Mission Blvd, Riverside, CA 92509", href: "#" },
        { label: "Open 24 Hours", href: "#" },
        { label: "Get a Free Quote", href: "/contact" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="largeSmallSizeMediumTitles"
      background="floatingGradient"
      cardStyle="outline"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={navItems}
          brandName="Triple H"
          bottomLeftText="Riverside, CA"
          bottomRightText="(951) 347-4723"
        />
      </div>

      <div id="cta-section" data-section="cta-section">
        <ContactText
          text="Need Concrete Pumping Today? Our team is ready 24/7 for fast scheduling and professional service."
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttons={[
            {
              text: "Call Now (951) 347-4723",
              href: "tel:(951) 347-4723",
            },
            {
              text: "Request a Quote",
              href: "/contact",
            },
          ]}
        />
      </div>

      <div id="trust-bar" data-section="trust-bar">
        <SocialProofOne
          title="Why Contractors Trust Triple H"
          description="Serving Riverside and the Inland Empire with professional concrete solutions since we started"
          names={[
            "24 Hour Service",
            "Family Owned",
            "Professional Equipment",
            "Fast Scheduling",
            "Competitive Pricing",
            "Reliable Crew",
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          speed={35}
          showCard={true}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          columns={footerColumns}
          logoText="Triple H Concrete Pumping"
          copyrightText="© 2025 Triple H Concrete Pumping LLC | All rights reserved"
        />
      </div>
    </ThemeProvider>
  );
}