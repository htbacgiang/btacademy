// pages/du-an/index.js
import ProjectCard from "../../components/tantruonggiang/ProjectCard";
import { projects } from "../../components/tantruonggiang/data/projects";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import Head from "next/head";
import Image from "next/image";
import DefaultLayout from "../../components/layout/DefaultLayout";
import ContactForm from "../../components/header/ContactForm";
import { ProjectGridSkeleton } from "../../components/common/ProjectSkeleton";
import { FaFilter, FaEye, FaBuilding, FaHome, FaStar, FaRulerCombined, FaPalette, FaUsers, FaArrowRight } from "react-icons/fa";

export default function DuAn({ meta = {} }) {
  const [filter, setFilter] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const modalRef = useRef(null);

  // Simulate loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const filteredProjects = projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "chung-cu") return project.location === "Chung cư";
    if (filter === "nha-pho") return project.location === "Nhà phố";
    return true;
  });

  const toggleForm = () => {
    setIsFormOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!isFormOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") toggleForm();
    };

    const modal = modalRef.current;
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTab = (e) => {
      if (e.key === "Tab") {
        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    firstElement?.focus();
    modal.addEventListener("keydown", handleTab);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      modal.removeEventListener("keydown", handleTab);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFormOpen]);

  const defaultMeta = {
    title: "Danh Sách Dự Án – GreenLa Home",
    description:
      "Khám phá danh sách dự án thi công nội thất cao cấp của GreenLa Home, từ biệt thự, nhà phố đến chung cư. Tất cả đều mang phong cách thiết kế hiện đại, sang trọng, tối ưu không gian và chi phí, đáp ứng mọi nhu cầu của gia đình Việt.",
    keywords:
      "dự án nội thất, thi công nội thất, GreenLa Home, biệt thự, nhà phố, chung cư, thiết kế nội thất",
    author: "GreenLa Home",
    robots: "index, follow",
    canonical: "https://greenlahome.vn/du-an",
    og: {
      title: "Danh Sách Dự Án Nội Thất – GreenLa Home",
      description:
        "Khám phá danh sách dự án thi công nội thất cao cấp của GreenLa Home, từ biệt thự, nhà phố đến chung cư. Tất cả đều mang phong cách thiết kế hiện đại, sang trọng, tối ưu không gian và chi phí, đáp ứng mọi nhu cầu của gia đình Việt.",
      type: "website",
      image: "/images/noi-that-1.jpg",
      imageWidth: "1200",
      imageHeight: "630",
      url: "https://greenlahome.vn/du-an",
      siteName: "GreenLa Home",
      locale: "vi_VN",
    },
    twitter: {
      card: "summary_large_image",
      title: "Danh Sách Dự Án – GreenLa Home",
      description:
        "Khám phá danh sách dự án thi công nội thất cao cấp của GreenLa Home, từ biệt thự, nhà phố đến chung cư. Tất cả đều mang phong cách thiết kế hiện đại, sang trọng, tối ưu không gian và chi phí, đáp ứng mọi nhu cầu của gia đình Việt.",
      image: "/images/noi-that-1.jpg",
      site: "@GreenLaHome",
    },
  };

  const safeMeta = { ...defaultMeta, ...meta };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: safeMeta.title,
    description: safeMeta.description,
    url: safeMeta.canonical,
    image: safeMeta.og.image,
    publisher: {
      "@type": "Organization",
      name: "GreenLa Home",
      url: "https://greenlahome.vn",
      logo: "https://greenlahome.vn/greenlahomelogo.png",
      description:
        "GreenLa Home chuyên thiết kế và thi công nội thất chung cư, nhà phố, nội thất chọn gói gỗ công nghiệp chất lượng cao, tối ưu chi phí và thẩm mỹ.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Địa chỉ cụ thể của GreenLa Home",
        addressLocality: "Thành phố",
        addressCountry: "VN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+84962922332",
        contactType: "Customer Service",
        email: "contact@greenlahome.vn",
      },
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Trang chủ",
          item: "https://greenlahome.vn",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Dự án",
          item: safeMeta.canonical,
        },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: (projects || []).map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          url: `https://greenlahome.vn/du-an/${project.slug}`,
          image: project.image,
          description: project.description || "Dự án nội thất cao cấp từ GreenLa Home.",
        },
      })),
    },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Thiết kế và thi công nội thất",
    provider: {
      "@type": "Organization",
      name: "GreenLa Home",
      url: "https://greenlahome.vn",
      logo: "https://greenlahome.vn/greenlahomelogo.png",
    },
    description:
      "GreenLa Home cung cấp dịch vụ thiết kế và thi công nội thất cao cấp cho biệt thự, nhà phố, chung cư với phong cách hiện đại, sang trọng, tối ưu không gian và chi phí.",
    areaServed: "Việt Nam",
  };

  return (
    <DefaultLayout>
      <Head>
        <title>{safeMeta.title}</title>
        <meta name="description" content={safeMeta.description} />
        <meta name="keywords" content={safeMeta.keywords} />
        <meta name="author" content={safeMeta.author} />
        <meta name="robots" content={safeMeta.robots} />
        <link rel="canonical" href={safeMeta.canonical} />
        <meta property="og:title" content={safeMeta.og.title} />
        <meta property="og:description" content={safeMeta.og.description} />
        <meta property="og:type" content={safeMeta.og.type} />
        <meta property="og:image" content={safeMeta.og.image} />
        <meta property="og:image:width" content={safeMeta.og.imageWidth} />
        <meta property="og:image:height" content={safeMeta.og.imageHeight} />
        <meta property="og:url" content={safeMeta.og.url} />
        <meta property="og:site_name" content={safeMeta.og.siteName} />
        <meta property="og:locale" content={safeMeta.og.locale} />
        <meta name="twitter:card" content={safeMeta.twitter.card} />
        <meta name="twitter:title" content={safeMeta.twitter.title} />
        <meta name="twitter:description" content={safeMeta.twitter.description} />
        <meta name="twitter:image" content={safeMeta.twitter.image} />
        <meta name="twitter:site" content={safeMeta.twitter.site} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
      </Head>
      
      <div className="bg-gray-50 text-gray-900 min-h-screen">
        {/* Hero Section */}
        <div className="relative bg-white border-b border-gray-200">
          <div className="pt-20 pb-16">
            <div className="container mx-auto px-6 md:px-10">
              <div className="text-center max-w-4xl mx-auto">
                <div className="mb-8">
                  <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold bg-orange-100 text-orange-700 border border-orange-200">
                    <FaStar className="w-4 h-4 mr-2" />
                    Portfolio Dự Án Nội Thất
                  </span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-gray-900 leading-tight">
                  <span className="text-orange-600">Khám Phá Dự Án</span>
                  <br />
                  <span className="text-gray-800">Của Chúng Tôi</span>
                </h1>
                
                <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                  Lọc dự án theo loại hình để tìm kiếm phong cách phù hợp với không gian của bạn. 
                  <span className="text-orange-600 font-semibold">Mỗi dự án là một câu chuyện riêng</span>
                </p>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto mb-16">
                  <div className="text-center bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">{projects.length}+</div>
                    <div className="text-gray-600 text-sm font-medium">Dự Án Hoàn Thành</div>
                  </div>
                  <div className="text-center bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">{projects.filter(p => p.location === "Chung cư").length}+</div>
                    <div className="text-gray-600 text-sm font-medium">Chung Cư</div>
                  </div>
                  <div className="text-center bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{projects.filter(p => p.location === "Nhà phố").length}+</div>
                    <div className="text-gray-600 text-sm font-medium">Nhà Phố</div>
                  </div>
                  <div className="text-center bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">100%</div>
                    <div className="text-gray-600 text-sm font-medium">Hài Lòng</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="container mx-auto px-6 md:px-10 py-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Lọc Theo Loại Hình Dự Án
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Chọn loại hình phù hợp để khám phá các thiết kế độc đáo và sang trọng
            </p>
          </div>

                    {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <button
              onClick={() => setFilter("all")}
              className={`flex items-center space-x-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                filter === "all"
                  ? "bg-orange-500 text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-orange-300 hover:text-orange-600 shadow-md"
              }`}
              aria-label="Xem tất cả dự án"
            >
              <FaStar className="w-5 h-5" />
              <span>Tất cả dự án</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                filter === "all" 
                  ? "bg-white bg-opacity-20 text-white" 
                  : "bg-gray-100 text-gray-600"
              }`}>
                {projects.length}
              </span>
            </button>
            
            <button
              onClick={() => setFilter("chung-cu")}
              className={`flex items-center space-x-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                filter === "chung-cu"
                  ? "bg-purple-500 text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-purple-300 hover:text-purple-600 shadow-md"
              }`}
              aria-label="Xem dự án chung cư"
            >
              <FaBuilding className="w-5 h-5" />
              <span>Chung cư</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                filter === "chung-cu" 
                  ? "bg-white bg-opacity-20 text-white" 
                  : "bg-gray-100 text-gray-600"
              }`}>
                {projects.filter(p => p.location === "Chung cư").length}
              </span>
            </button>
            
            <button
              onClick={() => setFilter("nha-pho")}
              className={`flex items-center space-x-3 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                filter === "nha-pho"
                  ? "bg-blue-500 text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:text-blue-600 shadow-md"
              }`}
              aria-label="Xem dự án nhà phố"
            >
              <FaHome className="w-5 h-5" />
              <span>Nhà phố</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                filter === "nha-pho" 
                  ? "bg-white bg-opacity-20 text-white" 
                  : "bg-gray-100 text-gray-600"
              }`}>
                {projects.filter(p => p.location === "Nhà phố").length}
              </span>
            </button>
          </div>

          {/* Projects Grid */}
          <div className="relative">
            {/* Background decoration */}
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/5 via-purple-500/5 to-blue-500/5 rounded-3xl blur-3xl"></div>
            
                        <div className="relative bg-white/40 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50 shadow-xl">
              {isLoading ? (
                <ProjectGridSkeleton count={6} />
              ) : filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
                  {filteredProjects.map((project, index) => (
                    <div 
                      key={project.id}
                      className="transform transition-all duration-500"
                      style={{
                        animationDelay: `${index * 100}ms`,
                        animation: 'fadeInUp 0.6s ease-out forwards'
                      }}
                    >
                <ProjectCard
                  project={project}
                  onQuoteClick={toggleForm}
                />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-24">
                  <div className="relative">
                    <div className="text-8xl mb-6">🔍</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-purple-500/20 rounded-full blur-3xl"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Không tìm thấy dự án</h3>
                  <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
                    Không có dự án nào phù hợp với bộ lọc đã chọn. Hãy thử lọc khác hoặc xem tất cả dự án.
                  </p>
                <button
                  onClick={() => setFilter("all")}
                    className="group relative inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                >
                    <FaStar className="w-5 h-5" />
                    <span>Xem tất cả dự án</span>
                    <FaArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            )}
            </div>
          </div>

          {/* Call to Action */}
          <div className="relative mt-24 mb-8">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-purple-500/10 to-blue-500/10 rounded-3xl blur-3xl"></div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-white via-gray-50/50 to-orange-50/30 rounded-3xl p-12 lg:p-16 border border-gray-200/50 shadow-2xl backdrop-blur-sm">
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/10 to-green-500/10 rounded-full blur-3xl"></div>
                
                <div className="relative text-center max-w-4xl mx-auto">
                  <div className="mb-8">
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-orange-500/10 to-purple-500/10 text-orange-600 border border-orange-200/50 mb-6">
                      <FaUsers className="w-4 h-4 mr-2" />
                      Tư Vấn Chuyên Nghiệp
                    </span>
                    
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-orange-600 to-purple-600 bg-clip-text text-transparent leading-tight">
                      Bạn có muốn thiết kế nội thất 
                      <br className="hidden md:block" />
                      cho không gian của mình?
              </h3>
                    
                    <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Hãy để chúng tôi giúp bạn tạo ra không gian sống hoàn hảo với thiết kế chuyên nghiệp và chất lượng cao cấp.
                      <span className="text-orange-600 font-semibold">Tư vấn hoàn toàn miễn phí!</span>
                    </p>
                  </div>

                  {/* Features grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaPalette className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-sm font-semibold text-gray-800">Thiết kế độc đáo</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaRulerCombined className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-sm font-semibold text-gray-800">Tối ưu không gian</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaUsers className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-sm font-semibold text-gray-800">Tư vấn miễn phí</div>
                    </div>
                    <div className="text-center p-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                        <FaStar className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-sm font-semibold text-gray-800">Chất lượng cao</div>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={toggleForm}
                      className="group relative inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                    >
                      <FaUsers className="w-5 h-5" />
                      <span>Tư vấn miễn phí ngay</span>
                      <FaArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                    
                    <Link href="/lien-he">
                      <button className="group inline-flex items-center space-x-3 px-8 py-4 bg-white/70 backdrop-blur-sm text-gray-700 font-semibold rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-gray-200/70">
                        <FaEye className="w-5 h-5" />
                        <span>Xem thêm thông tin</span>
                        <FaArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Modal */}
        {isFormOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Form đặt lịch tư vấn"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={(e) => {
              if (e.target === e.currentTarget) toggleForm();
            }}
          >
            {/* Background particles */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 9 }).map((_, index) => (
                <div
                  key={index}
                  className="particle"
                  style={{
                    left: `${10 + index * 10}%`,
                    animationDelay: `${index * 1000}ms`
                  }}
                ></div>
              ))}
            </div>

            <div
              ref={modalRef}
              className="rounded-3xl w-full max-w-md sm:max-w-lg md:max-w-2xl lg:max-w-5xl relative bg-white/95 backdrop-blur-lg border border-gray-200/50 shadow-2xl transform transition-all duration-500 scale-100 animate-in zoom-in-95"
            >
              {/* Decorative gradient border */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-orange-500/20 via-purple-500/20 to-blue-500/20 p-[1px]">
                <div className="w-full h-full rounded-3xl bg-white/95 backdrop-blur-lg"></div>
              </div>

              <button
                className="absolute top-4 right-4 z-10 text-gray-600 hover:text-gray-800 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 border border-gray-200/50"
                onClick={toggleForm}
                aria-label="Đóng form"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              
              <div className="relative">
              <ContactForm />
              </div>
            </div>
          </div>
        )}
      </div>
    </DefaultLayout>
  );
}

export async function getServerSideProps() {
  try {
    const projectImage = projects?.[0]?.image || "/images/noi-that-1.jpg";

    const meta = {
      title: "Danh Sách Dự Án – GreenLa Home",
      description:
        "Khám phá danh sách dự án thi công nội thất cao cấp của GreenLa Home, từ biệt thự, nhà phố đến chung cư. Tất cả đều mang phong cách thiết kế hiện đại, sang trọng, tối ưu không gian và chi phí, đáp ứng mọi nhu cầu của gia đình Việt.",
      keywords:
        "dự án nội thất, thi công nội thất, GreenLa Home, biệt thự, nhà phố, chung cư, thiết kế nội thất",
      author: "GreenLa Home",
      robots: "index, follow",
      canonical: "https://greenlahome.vn/du-an",
      og: {
        title: "Danh Sách Dự Án Nội Thất – GreenLa Home",
        description:
          "Xem các dự án thi công nội thất cao cấp từ GreenLa Home: biệt thự, nhà phố, chung cư với thiết kế hiện đại, sang trọng, tối ưu không gian sống.",
        type: "website",
        image: projectImage,
        imageWidth: "1200",
        imageHeight: "630",
        url: "https://greenlahome.vn/du-an",
        siteName: "GreenLa Home",
        locale: "vi_VN",
      },
      twitter: {
        card: "summary_large_image",
        title: "Danh Sách Dự Án – GreenLa Home",
        description:
          "Danh sách dự án nội thất cao cấp của GreenLa Home: biệt thự, nhà phố, chung cư, thiết kế hiện đại.",
        image: projectImage,
        site: "@GreenLaHome",
      },
    };

    return {
      props: {
        meta,
      },
    };
  } catch (error) {
    console.error("Error in getServerSideProps:", error);
    return {
      props: {
        meta: {
          title: "Danh Sách Dự Án – GreenLa Home",
          description:
            "Xem các dự án thi công nội thất cao cấp từ GreenLa Home: biệt thự, nhà phố, chung cư với thiết kế hiện đại, sang trọng, tối ưu không gian sống.",
          canonical: "https://greenlahome.vn/du-an",
        },
      },
    };
  }
}