// pages/index.js

import Image from "next/image";
import Head from "next/head";
import DefaultLayout from "../components/layout/DefaultLayout";
import HeroBanner from "../components/common/HeroBanner";
import AboutSection from "../components/common/AboutSection";
import OrganicProcess from "../components/about/OrganicProcess";
import PostCard from "../components/common/PostCard";
import { readPostsFromDb, formatPosts } from "../lib/utils";
import HeroSectionBlog from "../components/ecobacgiang/HeroSectionBlog";
import FQSection from "../components/tantruonggiang/FAQSection";
import NewsletterSignup from "../components/ecobacgiang/NewsletterSignup";
import FeaturedCourses from '../components/common/FeaturedCourses';
import TeachersSection from '../components/common/TeachersSection';
import teachersData from '../data/teachers.json';
import { ScrollingGallery } from '../components/gallery';
export default function Home({ posts, meta }) {
  // JSON-LD Schema.org cho BT Academy
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "BT Academy",
    alternateName: "Trung tâm đào tạo MC BT Academy",
    url: "https://btacademy.vn",
    logo: "https://btacademy.vn/logo.png",
    sameAs: [
      "https://www.facebook.com/btacademy",
      "https://www.youtube.com/btacademy",
      "https://www.instagram.com/btacademy",
    ],
    description:
      "BT Academy - Trung tâm đào tạo MC, dẫn chương trình, phát thanh viên chuyên nghiệp hàng đầu Việt Nam. Khóa học MC từ cơ bản đến nâng cao với đội ngũ giảng viên giàu kinh nghiệm.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "VN",
      addressLocality: "Hà Nội",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+84-xxx-xxx-xxx",
      contactType: "customer service",
    },
    offers: {
      "@type": "Offer",
      description: "Khóa học đào tạo MC chuyên nghiệp",
      category: "Education",
    },
  };

  return (
    <DefaultLayout meta={meta}>
      <Head>
        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <h1 className="hidden">
        BT Academy - Trung tâm đào tạo MC chuyên nghiệp - Khóa học dẫn chương trình, phát thanh viên
      </h1>
      <HeroBanner />
      <AboutSection />
      <FeaturedCourses />
      <TeachersSection 
        teachers={teachersData.slice(0, 3)}
        title="Đội ngũ giảng viên"
        subtitle="Những chuyên gia hàng đầu trong lĩnh vực MC"
      />
      <OrganicProcess />
      <ScrollingGallery />
      <HeroSectionBlog />
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 px-2 pb-6">
          {posts.slice(0, 4).map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
      <FQSection />
      <NewsletterSignup />
    </DefaultLayout>
  );
}

export async function getServerSideProps() {
  // Lấy bài viết và format
  const raw = await readPostsFromDb(8, 0);
  const posts = formatPosts(raw);

  // SEO meta cho BT Academy
  const meta = {
    title: "BT Academy – Trung tâm đào tạo MC chuyên nghiệp hàng đầu Việt Nam",
    description:
      "BT Academy - Trung tâm đào tạo MC, dẫn chương trình, phát thanh viên chuyên nghiệp hàng đầu Việt Nam. Khóa học MC từ cơ bản đến nâng cao với đội ngũ giảng viên giàu kinh nghiệm từ các đài truyền hình lớn.",
    keywords:
      "BT Academy, đào tạo MC, dẫn chương trình, phát thanh viên, khóa học MC, MC chuyên nghiệp, đào tạo truyền hình, MC VTV, MC HTV, học MC online, khóa học MC cơ bản, khóa học MC nâng cao",
    robots: "index, follow",
    author: "BT Academy",
    canonical: "https://btacademy.vn",
    og: {
      title: "BT Academy – Trung tâm đào tạo MC chuyên nghiệp hàng đầu Việt Nam",
      description:
        "BT Academy - Trung tâm đào tạo MC, dẫn chương trình, phát thanh viên chuyên nghiệp với đội ngũ giảng viên giàu kinh nghiệm từ các đài truyền hình lớn.",
      type: "website",
      image: "https://btacademy.vn/logo.png",
      imageWidth: "1200",
      imageHeight: "630",
      url: "https://btacademy.vn",
    },
    twitter: {
      card: "summary_large_image",
      title: "BT Academy – Trung tâm đào tạo MC chuyên nghiệp hàng đầu Việt Nam",
      description:
        "BT Academy - Trung tâm đào tạo MC, dẫn chương trình, phát thanh viên chuyên nghiệp với đội ngũ giảng viên giàu kinh nghiệm.",
      image: "https://btacademy.vn/logo.png",
    },
  };

  return {
    props: { posts, meta },
  };
}
