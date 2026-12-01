"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  Sparkles,
} from "lucide-react";

import {
  Autoplay,
  Keyboard,
  Navigation,
  Pagination,
  EffectFade,
} from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { authClient } from "@/lib/auth-client";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    id: 1,
    kicker: "A WORLD OF STORIES AWAITS",
    title: "Every great journey",
    highlight: "begins with a book.",
    description:
      "Discover stories that inspire, ideas that challenge, and books that stay with you long after the last page.",
    image: "hero-art-one",
    badge: "CURATED SHELVES",
    note: "Find your next chapter",
    subnote: "Browse community-shared fiction, classics, and non-fiction.",
    number: "01",
  },
  {
    id: 2,
    kicker: "DISCOVER SOMETHING NEW",
    title: "A little curiosity",
    highlight: "goes a long way.",
    description:
      "From timeless fiction to fascinating discoveries, explore a growing collection made for curious minds.",
    image: "hero-art-two",
    badge: "FRESH ARRIVALS",
    note: "Explore our collection",
    subnote: "Filter by genre and borrow books available near you.",
    number: "02",
  },
  {
    id: 3,
    kicker: "READ. SHARE. CONNECT.",
    title: "Good books are",
    highlight: "better when shared.",
    description:
      "Share the books you love, borrow something unexpected, and become part of a community that loves reading.",
    image: "hero-art-three",
    badge: "COMMUNITY LIBRARY",
    note: "Be part of our community",
    subnote: "List books from your shelf and track every borrow easily.",
    number: "03",
  },
];

export function HomeHero() {
  const { data: session } = authClient.useSession();
  const isLoggedIn = Boolean(session?.user);

  return (
    <section className="home-hero" aria-label="Welcome to BookNook">
      <div className="home-hero-inner">
        <Swiper
          modules={[Autoplay, Keyboard, Navigation, Pagination, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          slidesPerView={1}
          speed={800}
          loop
          keyboard={{ enabled: true }}
          autoplay={{
            delay: 5500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation={{
            prevEl: ".hero-prev-btn",
            nextEl: ".hero-next-btn",
          }}
          pagination={{
            clickable: true,
            el: ".hero-custom-pagination",
          }}
          className="home-hero-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="hero-panel">
                {/* Left Content */}
                <div className="hero-content">
                  <div className="hero-kicker">
                    <Sparkles size={14} />
                    <span>{slide.kicker}</span>
                  </div>

                  <h1>
                    {slide.title}
                    <span>{slide.highlight}</span>
                  </h1>

                  <p className="hero-description">{slide.description}</p>

                  <div className="hero-actions">
                    <Link href="/books" className="hero-primary-button">
                      Explore Books
                      <ArrowRight size={17} />
                    </Link>

                    {isLoggedIn ? (
                      <Link href="/add-book" className="hero-secondary-button gap-2">
                        <PlusCircle size={16} />
                        Share a Book
                      </Link>
                    ) : (
                      <Link href="/register" className="hero-secondary-button">
                        Join BookNook
                      </Link>
                    )}
                  </div>

                  <div className="hero-bottom-note">
                    <div className="hero-book-icon">
                      <BookOpen size={19} />
                    </div>

                    <div>
                      <strong>One book at a time.</strong>
                      <span>A little more inspiration every day.</span>
                    </div>
                  </div>
                </div>

                {/* Right Visual */}
                <div className={`hero-art ${slide.image}`}>
                  <div className="hero-art-overlay" />

                  <div className="hero-art-label">
                    <span className="hero-label-dot" />
                    <span>{slide.badge}</span>
                  </div>

                  <div className="hero-floating-card">
                    <span className="hero-card-number">{slide.number}</span>

                    <div>
                      <strong>{slide.note}</strong>
                      <p>{slide.subnote}</p>
                    </div>

                    <BookOpen size={24} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Slider Controls */}
        <div className="hero-slider-footer">
          <div className="hero-slider-caption">
            <span>BOOKNOOK</span>
            <span className="hero-caption-line" />
            <span>YOUR NEXT CHAPTER STARTS HERE</span>
          </div>

          <div className="hero-pagination-wrapper">
            <div className="hero-custom-pagination" />
            <div className="hero-nav-buttons">
              <button
                type="button"
                className="hero-nav-btn hero-prev-btn"
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="hero-nav-btn hero-next-btn"
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
