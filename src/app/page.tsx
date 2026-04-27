"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmall"
        background="circleGradient"
        cardStyle="inset"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Collection",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Ceer Fashion"
      button={{
        text: "Visit Store",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "radial-gradient",
      }}
      title="Timeless Elegance in Gorakhpur"
      description="Discover Ceer Fashion, your premier destination for curated style and sophisticated tailoring in Ilaibagh."
      tag="New Season"
      buttons={[
        {
          text: "Explore Collection",
          href: "#products",
        },
        {
          text: "Visit Us",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/customers-donate-wares-thrift-shop_482257-76552.jpg",
          imageAlt: "Fashion store interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-velvet-texture_23-2149305953.jpg",
          imageAlt: "Collection showcase",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/futuristic-store-with-abstract-concept-architecture_23-2150862160.jpg",
          imageAlt: "Boutique aesthetic",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bride-s-dress-her-two-bridesmaids-dresses-are-hanging-hangers_8353-9796.jpg",
          imageAlt: "Elegant display",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/studio-with-props-photography_23-2148885656.jpg",
          imageAlt: "Retail space",
        },
      ]}
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Story"
      title="Crafting Fashion Heritage"
      description="Located in the heart of Ilaibagh, Gorakhpur, Ceer Fashion represents a fusion of traditional craftsmanship and contemporary style."
      subdescription="We believe that fashion is a language of self-expression. Our dedicated studio ensures that every piece meets the highest standards of quality and aesthetics."
      icon={Award}
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-man-sewing-workshop_23-2149007404.jpg"
      imageAlt="Ceer Fashion Studio"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySix
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          title: "Premium Materials",
          description: "We source only the finest fabrics for durability and comfort.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-pigments-made-with-natural-ingredients-composition_23-2148734229.jpg",
          buttonIcon: "Sparkles",
        },
        {
          title: "Custom Fitting",
          description: "Perfect silhouettes tailored precisely to your unique measurements.",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-designers-working-clothing-line-atelier_23-2148846757.jpg",
          buttonIcon: "CheckCircle",
        },
        {
          title: "Curated Style",
          description: "Expertly selected collections that define modern elegance.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-female-friends-enjoying-shopping-clothes-store-together-holding-dress-posing-taking-pictures-mobile-phone-consumerism-shopping-concept_74855-11789.jpg",
          buttonIcon: "Star",
        },
        {
          title: "Ethical Sourcing",
          description: "Commitment to sustainable practices in all our processes.",
          imageSrc: "http://img.b2bpic.net/free-photo/women-having-sustainable-garden-indoors_23-2148999347.jpg",
          buttonIcon: "Shield",
        },
      ]}
      title="Why Choose Ceer Fashion?"
      description="Excellence in every thread, designed for your sophisticated lifestyle."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split-actions"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic Evening Gown",
          price: "₹4,999",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-couple-fashionable-clothes-standing-against-wall_23-2148151766.jpg",
        },
        {
          id: "p2",
          name: "Modern Formal Kurti",
          price: "₹2,500",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-sexy-model-woman-shiny-lace-evening-dress-posing-sitting-chair-beige-color_285396-7779.jpg",
        },
        {
          id: "p3",
          name: "Designer Shawl Wrap",
          price: "₹1,800",
          imageSrc: "http://img.b2bpic.net/free-photo/student-with-goth-style-school_23-2150576841.jpg",
        },
        {
          id: "p4",
          name: "Silk Blend Saree",
          price: "₹5,200",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-customers-buying-formal-wear-modern-boutique-shopping-stylish-clothes-from-new-fashion-collection-diverse-people-looking-hangers-full-with-fashionable-merchandise-store_482257-67427.jpg",
        },
        {
          id: "p5",
          name: "Floral Casual Dress",
          price: "₹2,200",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-confident-woman-sitting-sofa-indoors_171337-16900.jpg",
        },
        {
          id: "p6",
          name: "Chic Jacket Blazer",
          price: "₹3,500",
          imageSrc: "http://img.b2bpic.net/free-photo/gen-z-person-exploring-absurdist-fashion-beauty_23-2151104004.jpg",
        },
      ]}
      title="Our Collection"
      description="Explore our curated selection of luxury apparel."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Priya Singh",
          role: "Corporate Professional",
          testimonial: "Exceptional fitting and quality fabrics. My favorite store in Gorakhpur.",
          imageSrc: "http://img.b2bpic.net/free-photo/career-success-office-concert-senior_1262-2793.jpg",
        },
        {
          id: "t2",
          name: "Neha Sharma",
          role: "Entrepreneur",
          testimonial: "The collection is always trendy and the service is incredibly personalized.",
          imageSrc: "http://img.b2bpic.net/free-photo/cute-young-woman-with-coffee-terrace-cafe_624325-938.jpg",
        },
        {
          id: "t3",
          name: "Ritu Verma",
          role: "Designer",
          testimonial: "A true boutique experience. Ceer Fashion captures classic elegance perfectly.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-woman-with-paper-bags-standing-street_23-2147823587.jpg",
        },
        {
          id: "t4",
          name: "Ayesha Khan",
          role: "Student",
          testimonial: "I love the unique designs here. Always feel confident in their clothing.",
          imageSrc: "http://img.b2bpic.net/free-photo/asian-friend-assisting-middle-eastern-wheelchair-user-buying-new-clothes_482257-112830.jpg",
        },
        {
          id: "t5",
          name: "Sunita Devi",
          role: "Housewife",
          testimonial: "They understand traditional wear better than anyone else in town.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-women-shopping_23-2149241334.jpg",
        },
      ]}
      title="Voices of Style"
      description="Our community values elegance and quality."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer home delivery?",
          content: "Yes, we offer local delivery services throughout Gorakhpur.",
        },
        {
          id: "f2",
          title: "Can I request custom tailoring?",
          content: "Absolutely, our studio specializes in bespoke custom fitting.",
        },
        {
          id: "f3",
          title: "What are your store hours?",
          content: "We are open Monday through Saturday, 11:00 AM - 8:00 PM.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Everything you need to know about shopping with us."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Fashion Daily",
        "Style Weekly",
        "Gorakhpur Times",
        "Trend Setter",
        "Elegant Living",
        "Crafts Corner",
      ]}
      title="Partnered with Quality"
      description="Trusted by industry experts and local trendsetters."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Contact Us"
      title="Visit Ceer Fashion Today"
      description="Located in the heart of Ilaibagh, Gorakhpur. Come discover your new look."
      buttons={[
        {
          text: "Get Directions",
          href: "#",
        },
        {
          text: "Call Now",
          href: "tel:+919876543210",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/pleasant-girl-texting-message-lunch-balcony-elegant-young-woman-sitting-terrace-with-croissant-tea_197531-11379.jpg"
      logoText="CEER FASHION"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "All Products",
              href: "#products",
            },
            {
              label: "New Arrivals",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Legal",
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
      ]}
      copyrightText="© 2025 Ceer Fashion, Gorakhpur"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
