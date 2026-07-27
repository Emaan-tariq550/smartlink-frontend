import React from 'react';
import SEO from '../components/common/SEO';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import Statistics from '../components/landing/Statistics';
import HowItWorks from '../components/landing/HowItWorks';
import Testimonials from '../components/landing/Testimonials';
import Pricing from '../components/landing/Pricing';
import FAQ from '../components/landing/FAQ';
import CTASection from '../components/landing/CTASection';

const LandingPage = () => {
  return (
    <div>
      <SEO
        title="Shorten Links. Amplify Reach."
        description="SmartLink AI turns long URLs into powerful, trackable short links with analytics, QR codes, and smart redirects."
      />
      <Hero />
      <Features />
      <Statistics />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTASection />
    </div>
  );
};

export default LandingPage;