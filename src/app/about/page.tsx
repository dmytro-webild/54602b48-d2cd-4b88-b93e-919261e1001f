"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import FooterBase from '@/components/sections/footer/FooterBase';

export default function AboutPage() {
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

      <div id="about-section" data-section="about-section">
        <InlineImageSplitTextAbout
          heading={[
            {
              type: "text",
              content: "Family-Owned Concrete Pumping Company Serving",
            },
            {
              type: "image",
              src: "http://img.b2bpic.net/free-photo/labor-union-members-working-together_23-2150995044.jpg",
              alt: "Triple H family team",
            },
            {
              type: "text",
              content: "the Inland Empire",
            },
          ]}
          useInvertedBackground={false}
          buttons={[
            {
              text: "Learn Our Story",
              href: "/about",
            },
            {
              text: "Get Started Today",
              href: "/contact",
            },
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          testimonials={[
            {
              id: "1",
              name: "John Martinez",
              handle: "@johnmartinez",
              testimonial: "Great company they helped with demo and concrete installation. Very knowledgeable and professional. Would recommend to anyone looking for concrete work.",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-buisness-man_23-2148479585.jpg?_wi=2",
              imageAlt: "John Martinez",
            },
            {
              id: "2",
              name: "Sarah Thompson",
              handle: "@sarahthompson",
              testimonial: "Did great work on my family's driveways. Fast scheduling and professional crew. Competitive pricing and reliable service every time.",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-construction-worker_329181-3733.jpg?_wi=2",
              imageAlt: "Sarah Thompson",
            },
            {
              id: "3",
              name: "Mike Rodriguez",
              handle: "@mikerodriguez",
              testimonial: "Badass company, if you ever need concrete work come to the man great dude and family owned. They showed up when they said they would and did excellent work.",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-businessman-wearing-glasses_329181-677.jpg?_wi=2",
              imageAlt: "Mike Rodriguez",
            },
            {
              id: "4",
              name: "Lisa Chen",
              handle: "@lisachen",
              testimonial: "Professional, reliable, and affordable. They handled our commercial foundation pour flawlessly. Best concrete contractors in Riverside County.",
              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/male-worker-with-arms-crossed-standing-factory_107420-96042.jpg?_wi=2",
              imageAlt: "Lisa Chen",
            },
          ]}
          showRating={true}
          animationType="slide-up"
          title="What Our Clients Say"
          description="Real testimonials from contractors and homeowners who trust Triple H Concrete Pumping for their projects"
          textboxLayout="default"
          useInvertedBackground={true}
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