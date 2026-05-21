"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Data Plans",
          id: "pricing",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="E.L Global Data"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardRotatedCarousel
      background={{
        variant: "rotated-rays-static",
      }}
      title="E.L Global Data Service"
      description="Fast, affordable, and secure MTN data bundles delivered to you instantly. Your reliable connection for all needs."
      buttons={[
        {
          text: "WhatsApp Us",
          href: "https://wa.me/233576459018",
        },
      ]}
      carouselItems={[
        {
          id: "c1",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E2F2k7DN5tVJsIzrE08O9xU5Yq/uploaded-1779369715498-datf2omk.jpg?_wi=1",
          imageAlt: "Customer smiling with MTN data plan",
        },
        {
          id: "c2",
          imageSrc: "http://img.b2bpic.net/free-photo/delivery-african-american-man-yellow-polo-shirt-cap-looking-screen-his-mobilephone-pointig-finger-up-smiling-standing-blue_141793-18780.jpg?_wi=1",
          imageAlt: "Data service user",
        },
        {
          id: "c3",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businessman_1098-15114.jpg?_wi=1",
          imageAlt: "Mobile connectivity",
        },
        {
          id: "c4",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-curly-sitting-bicycle-using-smartphone_171337-12054.jpg?_wi=1",
          imageAlt: "Fast internet",
        },
        {
          id: "c5",
          imageSrc: "http://img.b2bpic.net/free-photo/studio-portrait-handsome-senior-man-using-tablet-with-headphones-dark-background_613910-10338.jpg?_wi=1",
          imageAlt: "Secure transactions",
        },
        {
          id: "c6",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-man-working-tablet_23-2148594483.jpg?_wi=1",
          imageAlt: "Reliable MTN service",
        },
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "p1",
          badge: "Popular",
          price: "GHc 6.00",
          subtitle: "1GB Data",
          features: [
            "Fast connection",
            "Instant delivery",
          ],
          buttons: [
            {
              text: "Buy Now",
              href: "https://wa.me/233576459018",
            },
          ],
        },
        {
          id: "p2",
          badge: "Best Seller",
          price: "GHc 10.00",
          subtitle: "2GB Data",
          features: [
            "Reliable access",
            "Instant delivery",
          ],
          buttons: [
            {
              text: "Buy Now",
              href: "https://wa.me/233576459018",
            },
          ],
        },
        {
          id: "p3",
          badge: "Pro",
          price: "GHc 15.00",
          subtitle: "3GB Data",
          features: [
            "High speed",
            "Secure service",
          ],
          buttons: [
            {
              text: "Buy Now",
              href: "https://wa.me/233576459018",
            },
          ],
        },
      ]}
      title="MTN Data Packages"
      description="Our best-selling data bundles. Contact us to purchase instantly."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Reliability You Can Trust"
      buttons={[
        {
          text: "Chat on WhatsApp",
          href: "https://wa.me/233576459018",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardNineteen
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          tag: "Speed",
          title: "20min Delivery",
          subtitle: "Standard Delivery",
          description: "Get your data within 20 minutes.",
          imageSrc: "http://img.b2bpic.net/free-photo/delivery-african-american-man-yellow-polo-shirt-cap-looking-screen-his-mobilephone-pointig-finger-up-smiling-standing-blue_141793-18780.jpg?_wi=2",
          imageAlt: "MTN logo telecommunications",
        },
        {
          tag: "Secure",
          title: "Safe Transactions",
          description: "Your payments are processed safely.",
          subtitle: "Secure",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3E2F2k7DN5tVJsIzrE08O9xU5Yq/uploaded-1779369715498-datf2omk.jpg?_wi=2",
          imageAlt: "MTN logo telecommunications",
        },
        {
          tag: "Support",
          title: "Customer First",
          subtitle: "Friendly Service",
          description: "We are available to serve you.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-businessman_1098-15114.jpg?_wi=2",
          imageAlt: "MTN logo telecommunications",
        },
      ]}
      title="Why Choose Us"
      description="Benefits of our data service."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah A.",
          handle: "@sarah",
          testimonial: "Excellent service, fast delivery every time!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-businessman_1098-15114.jpg?_wi=3",
        },
        {
          id: "2",
          name: "John B.",
          handle: "@john",
          testimonial: "Most affordable data plans I've found.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-curly-sitting-bicycle-using-smartphone_171337-12054.jpg?_wi=2",
        },
        {
          id: "3",
          name: "Kofi M.",
          handle: "@kofi",
          testimonial: "Reliable connection for my work.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/studio-portrait-handsome-senior-man-using-tablet-with-headphones-dark-background_613910-10338.jpg?_wi=2",
        },
        {
          id: "4",
          name: "Esi P.",
          handle: "@esi",
          testimonial: "Very friendly and efficient support.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-man-working-tablet_23-2148594483.jpg?_wi=2",
        },
        {
          id: "5",
          name: "Yaw D.",
          handle: "@yaw",
          testimonial: "Highly recommended data service.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/surprised-man-receiving-discount-notifications-smartphone-while-leaning-railing-shopping-mall_662251-1516.jpg",
        },
      ]}
      showRating={true}
      title="Customer Reviews"
      description="What our happy users say."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How long does delivery take?",
          content: "Usually within 20 minutes, sometimes 10.",
        },
        {
          id: "f2",
          title: "How can I pay?",
          content: "Payment is done through mobile transfer.",
        },
        {
          id: "f3",
          title: "Are these plans for MTN only?",
          content: "Yes, we currently support MTN data plans.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Send us a message on WhatsApp 0576459018 to purchase your data bundle now!"
      buttons={[
        {
          text: "Send WhatsApp Message",
          href: "https://wa.me/233576459018",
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
              label: "Home",
              href: "#hero",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "https://wa.me/233576459018",
            },
          ],
        },
      ]}
      logoText="E.L Global"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
