"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import ContactText from "@/components/sections/contact/ContactText";
import FooterBase from "@/components/sections/footer/FooterBase";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServicesPage() {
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
        { label: "Concrete Pumping", href: "/services" },
        { label: "Driveways", href: "/services" },
        { label: "Foundations", href: "/services" },
        { label: "Demolition", href: "/services" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Service Areas", href: "/services" },
        { label: "Contact", href: "/contact" },
        { label: "Testimonials", href: "/" },
      ],
    },
    {
      title: "Contact",
      items: [
        { label: "Call: (951) 347-4723", href: "tel:(951) 347-4723" },
        {
          label: "8250 Mission Blvd, Riverside, CA 92509",
          href: "#",
        },
        { label: "Open 24 Hours", href: "#" },
        { label: "Get a Free Quote", href: "/contact" },
      ],
    },
  ];

  const allServices = [
    {
      title: "Concrete Pumping",
      description:
        "Professional concrete pumping for foundations, slabs, and complex pours. Faster delivery to hard-to-reach areas with efficient crew coordination. We use state-of-the-art equipment and trained operators to ensure precise placement and optimal flow rates.",
      imageSrc:
        "http://img.b2bpic.net/free-photo/industrial-crane-boom-system-detail_632498-60855.jpg",
      imageAlt: "Professional concrete pumping equipment",
      buttonIcon: ArrowRight,
      buttonHref: "/contact",
    },
    {
      title: "Driveway Installation",
      description:
        "Expert residential and commercial driveway concrete installation. Clean, professional finishes built to last with proper grading and drainage. Our team ensures proper slope, finishing, and curing for a beautiful driveway.",
      imageSrc:
        "http://img.b2bpic.net/free-photo/stepping-stone-garden-path_1252-1028.jpg?_wi=2",
      imageAlt: "Finished residential concrete driveway",
      buttonIcon: ArrowRight,
      buttonHref: "/contact",
    },
    {
      title: "Foundation Work",
      description:
        "Precision concrete foundation pouring for residential and commercial projects. Engineered solutions for reliable structural support. We work with architects and engineers to ensure code compliance and longevity.",
      imageSrc:
        "http://img.b2bpic.net/free-photo/construction-tall-concrete-pylon-bridge-using-tower-crane_1112-1141.jpg?_wi=3",
      imageAlt: "Concrete foundation construction",
      buttonIcon: ArrowRight,
      buttonHref: "/contact",
    },
    {
      title: "Concrete Demolition",
      description:
        "Professional concrete demolition and removal services. Clean job sites and responsible disposal of concrete debris. We handle safe, efficient removal while protecting surrounding structures.",
      imageSrc:
        "http://img.b2bpic.net/free-photo/dirty-dumped-objects-arrangement_23-2148996944.jpg?_wi=2",
      imageAlt: "Concrete demolition equipment",
      buttonIcon: ArrowRight,
      buttonHref: "/contact",
    },
    {
      title: "Concrete Installation",
      description:
        "Complete concrete installation services for patios, slabs, and custom projects. Quality workmanship with attention to detail. From site prep to finishing, we deliver outstanding results.",
      imageSrc:
        "http://img.b2bpic.net/free-photo/industrial-crane-boom-cable-system-detail_632498-60855.jpg?_wi=3",
      imageAlt: "Concrete installation project",
      buttonIcon: ArrowRight,
      buttonHref: "/contact",
    },
    {
      title: "Commercial Projects",
      description:
        "Large-scale commercial concrete work. We handle multi-day pours and complex projects with professional crews and advanced equipment. Our experience spans warehouses, parking lots, and industrial facilities.",
      imageSrc:
        "http://img.b2bpic.net/free-photo/construction-tall-concrete-pylon-bridge-using-tower-crane_1112-1141.jpg?_wi=4",
      imageAlt: "Commercial concrete project",
      buttonIcon: ArrowRight,
      buttonHref: "/contact",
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

      <div id="services-detail" data-section="services-detail">
        <FeatureCardTwentySix
          title="Our Complete Service Portfolio"
          description="Triple H Concrete Pumping offers a comprehensive range of concrete services tailored to residential, commercial, and industrial needs. Each service is delivered with professional expertise, modern equipment, and a commitment to excellence."
          features={allServices}
          textboxLayout="default"
          useInvertedBackground={true}
          mediaAnimation="slide-up"
        />
      </div>

      <div id="services-cta" data-section="services-cta">
        <ContactText
          text="Ready to schedule your concrete project? Contact Triple H Concrete Pumping today for a free quote and professional consultation."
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