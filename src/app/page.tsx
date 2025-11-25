"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TagAbout from '@/components/sections/about/TagAbout';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { Shield, CheckCircle, Sparkles, Award } from 'lucide-react';

export default function MedicalCannabisPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="small"
      sizing="large"
      background="fluid"
      cardStyle="glass-flat"
      primaryButtonStyle="flat"
      secondaryButtonStyle="solid"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="MediCare Cannabis"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Schedule Consultation",
            href: "contact"
          }}
          buttonClassName="px-6 py-2"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Medical Cannabis for Your Health"
          description="Access quality-tested medical cannabis products prescribed by healthcare professionals. Legally compliant, professionally managed, patient-focused care."
          tag="Licensed Medical Provider"
          tagIcon={Shield}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082193452-atnkct18.jpg"
          imageAlt="Medical cannabis plant in healthcare setting"
          frameStyle="card"
          buttons={[
            { text: "Browse Products", href: "products" },
            { text: "Learn More", href: "about" }
          ]}
          className="w-full"
          containerClassName="px-4 md:px-8"
          titleClassName="text-4xl md:text-5xl font-bold"
          descriptionClassName="text-lg md:text-xl"
        />
      </div>

      <div id="about" data-section="about">
        <TagAbout
          tag="Our Mission"
          description="We believe medical cannabis is a legitimate therapeutic option for patients with qualifying conditions. Our platform connects patients with licensed medical professionals who carefully evaluate eligibility, educate on proper use, and monitor treatment outcomes. Every product in our catalog is third-party tested for potency, purity, and safety. We prioritize patient privacy, legal compliance, and evidence-based medical care."
          className="w-full"
          containerClassName="px-4 md:px-8 py-16"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSeven
          title="Why Choose MediCare Cannabis"
          description="Industry-leading standards and patient-centered care"
          tag="Key Benefits"
          tagIcon={CheckCircle}
          textboxLayout="default"
          animationType="slide-up"
          features={[
            {
              id: 1,
              title: "Licensed Healthcare Providers",
              description: "All consultations conducted by verified medical professionals who understand cannabis therapeutics and can properly evaluate your medical history.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082194648-60o336rj.jpg"
            },
            {
              id: 2,
              title: "Third-Party Lab Testing",
              description: "Every product undergoes rigorous testing for cannabinoid profiles, contaminants, and potency to ensure safety and consistency.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082196893-usdx4zr6.jpg"
            },
            {
              id: 3,
              title: "Legal Compliance",
              description: "We operate within all applicable state and local regulations. Your medical card is verified, and all purchases are documented for legal protection.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082197691-vnof94zr.jpg"
            },
            {
              id: 4,
              title: "Patient Education",
              description: "Comprehensive guidance on dosing, administration methods, potential interactions, and expected outcomes to help you use cannabis safely and effectively.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082193452-atnkct18.jpg"
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardOne
          title="Our Medical Cannabis Products"
          description="Quality-tested products available through licensed medical consultation"
          tag="Available Now"
          tagIcon={Sparkles}
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="blur-reveal"
          products={[
            {
              id: "cbd-oil-500mg",
              name: "CBD Oil 500mg",
              price: "$45",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082194648-60o336rj.jpg",
              imageAlt: "CBD Oil 500mg bottle"
            },
            {
              id: "thc-capsules-10mg",
              name: "THC Capsules 10mg",
              price: "$60",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082196893-usdx4zr6.jpg",
              imageAlt: "THC Capsules 10mg per serving"
            },
            {
              id: "balanced-ratio-spray",
              name: "Balanced Ratio Spray 1:1",
              price: "$55",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082197691-vnof94zr.jpg",
              imageAlt: "Balanced THC CBD Spray 1:1 ratio"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="Patient & Provider Reviews"
          description="Real experiences from patients and healthcare professionals"
          tag="Trusted Care"
          tagIcon={Award}
          textboxLayout="default"
          animationType="slide-up"
          testimonials={[
            {
              id: "1",
              name: "Dr. Sarah Mitchell",
              role: "Neurologist, Boston Medical Center",
              testimonial: "MediCare Cannabis provides the clinical rigor our patients deserve. Thorough testing, professional consultation, and evidence-based dosing guidance make this the gold standard for medical cannabis access.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082198843-qeiwkdng.jpg",
              imageAlt: "Dr. Sarah Mitchell portrait"
            },
            {
              id: "2",
              name: "James Rodriguez",
              role: "Chronic Pain Patient",
              testimonial: "After years of opioid dependency, medical cannabis has given me my life back. MediCare's pharmacists answer all my questions, and the products are consistently high quality. I feel respected and cared for.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082199974-2rq2paa0.jpg",
              imageAlt: "James Rodriguez portrait"
            },
            {
              id: "3",
              name: "Dr. Elena Kovacs",
              role: "Rheumatologist, Los Angeles",
              testimonial: "I recommend MediCare to patients when medical cannabis is appropriate. The platform makes prescribing safe, compliant, and easy. My patients report excellent outcomes with minimal side effects.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082200951-4uytxr2r.jpg",
              imageAlt: "Dr. Elena Kovacs portrait"
            },
            {
              id: "4",
              name: "Patricia Chen",
              role: "Cancer Survivor",
              testimonial: "During chemotherapy, medical cannabis from MediCare helped with nausea and appetite. The staff was compassionate, the dosing was perfect, and I felt completely safe. Highly recommend.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082201969-fwxd2zis.jpg",
              imageAlt: "Patricia Chen portrait"
            }
          ]}
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Healthcare Partners"
          description="Partnered with leading medical institutions and clinics"
          tag="Healthcare Network"
          textboxLayout="default"
          logos={[
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082204914-vday14c8.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082206210-7yel1w8j.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082207335-frvdxevy.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082208945-gsdqq3or.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082210120-ufau2r58.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082211275-94nfl341.jpg",
            "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082212474-6elelwbm.jpg"
          ]
          speed={50}
          showCard={true}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Learn more about medical cannabis, legality, and how our service works"
          tag="Education"
          textboxLayout="default"
          animationType="smooth"
          showCard={true}
          faqs={[
            {
              id: "1",
              title: "Is medical cannabis legal?",
              content: "Medical cannabis is legal in 38 U.S. states with qualifying conditions. Legality varies by jurisdiction. Our platform only serves patients in states where medical cannabis is legal. You must have a valid medical card from a licensed healthcare provider."
            },
            {
              id: "2",
              title: "What conditions qualify for medical cannabis?",
              content: "Qualifying conditions vary by state but typically include chronic pain, epilepsy, PTSD, multiple sclerosis, cancer, and others. Our licensed providers evaluate your medical history to determine eligibility within your state's guidelines."
            },
            {
              id: "3",
              title: "How do I start a consultation?",
              content: "Contact us through our website or phone. We'll verify your location, confirm you have a valid medical card, and schedule a consultation with a licensed healthcare provider who can discuss whether medical cannabis is appropriate for your condition."
            },
            {
              id: "4",
              title: "What products do you offer?",
              content: "We provide oils, capsules, sprays, and other delivery methods with varying THC and CBD ratios. All products are third-party tested. Our pharmacists help match products to your specific medical needs and preferences."
            },
            {
              id: "5",
              title: "Will medical cannabis show up on drug tests?",
              content: "Yes, cannabis metabolites can appear on standard drug tests. If you have employment or legal concerns, discuss this with your healthcare provider before starting. We can provide documentation of your valid medical card."
            },
            {
              id: "6",
              title: "Are there side effects?",
              content: "Common side effects are generally mild and may include dry mouth, dizziness, or changes in appetite. Our providers discuss potential interactions with other medications and help you find an optimal dose that minimizes side effects."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Schedule Your Consultation"
          description="Connect with a licensed healthcare provider to discuss if medical cannabis is right for you. All consultations are confidential and HIPAA-compliant."
          inputs={[
            { name: "fullName", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
            { name: "medicalCard", type: "text", placeholder: "Medical Card ID (optional)", required: false }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your condition and why you're interested in medical cannabis",
            rows: 5,
            required: true
          }}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_32SgGlSmvaVv2SYOkECykbr8Q49/uploaded-1764082203528-oxcx19k0.jpg"
          imageAlt="Medical consultation healthcare office"
          mediaPosition="right"
          buttonText="Request Consultation"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="MediCare Cannabis"
          columns={[
            {
              items: [
                { label: "Home", href: "hero" },
                { label: "About Us", href: "about" },
                { label: "Products", href: "products" }
              ]
            },
            {
              items: [
                { label: "FAQ", href: "faq" },
                { label: "Contact", href: "contact" },
                { label: "Consultations", href: "contact" }
              ]
            },
            {
              items: [
                { label: "Privacy Policy", href: "privacy" },
                { label: "Terms of Service", href: "terms" },
                { label: "Legal", href: "legal" }
              ]
            },
            {
              items: [
                { label: "Patient Resources", href: "resources" },
                { label: "Healthcare Providers", href: "providers" },
                { label: "HIPAA Compliance", href: "hipaa" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}