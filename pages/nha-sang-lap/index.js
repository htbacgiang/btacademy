import React from 'react';
import Head from 'next/head';
import FounderProfile from '../../components/about/FounderProfile';
import EducationExperience from '../../components/about/EducationExperience';
import MediaCoverage from '../../components/about/MediaCoverage';
import PhotoGallery from '../../components/about/PhotoGallery';
import DefaultLayout from '../../components/layout/DefaultLayout';

const FounderPage = () => {
  return (
    <DefaultLayout>
      <Head>
        <title>Lê Bích Thủy - Founder & CEO | BT Academy</title>
        <meta 
          name="description" 
          content="Tìm hiểu về Lê Bích Thủy - Founder & CEO của BT Academy, một doanh nhân đam mê về giáo dục và công nghệ với hơn 10 năm kinh nghiệm." 
        />
        <meta name="keywords" content="Lê Bích Thủy, Founder, CEO, BT Academy, giáo dục, công nghệ" />
        <meta property="og:title" content="Lê Bích Thủy - Founder & CEO | BT Academy" />
        <meta 
          property="og:description" 
          content="Tìm hiểu về Lê Bích Thủy - Founder & CEO của BT Academy, một doanh nhân đam mê về giáo dục và công nghệ." 
        />
        <meta property="og:type" content="profile" />
        <meta property="og:image" content="/founder-profile.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Lê Bích Thủy - Founder & CEO | BT Academy" />
        <meta 
          name="twitter:description" 
          content="Tìm hiểu về Lê Bích Thủy - Founder & CEO của BT Academy, một doanh nhân đam mê về giáo dục và công nghệ." 
        />
        <meta name="twitter:image" content="/founder-profile.jpg" />
        <link rel="canonical" href="https://btacademy.vn/founder" />
      </Head>
      <div className="h-[80px] bg-white"></div>
      
      <FounderProfile />
      <EducationExperience />
      <PhotoGallery />
      <MediaCoverage />
    </DefaultLayout>
  );
};

export default FounderPage;
