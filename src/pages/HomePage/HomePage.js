import React from 'react';
import MainLayout from '../../layouts/MainLayout/MainLayout';
import HeroSection from '../../sections/HeroSection/HeroSection';
import CollectionsSection from '../../sections/CollectionsSection/CollectionsSection';
import TrendyProductsSection from '../../sections/TrendyProductsSection/TrendyProductsSection';
import DealOfTheWeekSection from '../../sections/DealOfTheWeekSection/DealOfTheWeekSection';
import NewsletterSection from '../../sections/NewsLetterSection/NewsLetterSection';

const HomePage = () => {
  return (
    <MainLayout>
      <HeroSection />
      <CollectionsSection />
      <TrendyProductsSection />
      <DealOfTheWeekSection />
      <NewsletterSection />
    </MainLayout>
  );
};

export default HomePage;