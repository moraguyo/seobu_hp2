import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight, Info, Calendar, MapPin, Navigation, BookOpen, ArrowRight } from "lucide-react";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1614638964097-20e7104dea3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZm9yZXN0JTIwc3Vuc2V0fGVufDF8fHx8MTc3ODc0Njg0NHww&ixlib=rb-4.1.0&q=80&w=2000",
  "https://images.unsplash.com/photo-1439792675105-701e6a4ab6f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwbGFuZHNjYXBlJTIwc3Vuc2V0fGVufDF8fHx8MTc3ODc0Njg0OHww&ixlib=rb-4.1.0&q=80&w=2000"
];

const ABSTRACT_PAINTING = "https://images.unsplash.com/photo-1734606901353-5561d3c3ec72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHBhaW50aW5nJTIwb2NocmUlMjBzYWdlJTIwZ3JlZW58ZW58MXx8fHwxNzc4NzQ2ODQ0fDA&ixlib=rb-4.1.0&q=80&w=2000";

export function Home() {
  return (
    <main className="relative w-full" style={{ position: "relative" }}>
      <HeroSection />
      <WelcomeSection />
      <SermonSection />
      <NextGenSection />
      <MinistrySection />
      <NoticeSection />
      <MarqueeStrip />
      <Footer />
    </main>
  );
}

function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <section className="relative w-full h-screen">
      {/* GNB */}
      <header className="absolute top-0 left-0 w-full z-50 px-8 md:px-16 py-4 flex justify-between items-center text-white">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent pointer-events-none -z-10 h-32" />
        <div className="flex items-center gap-3 cursor-pointer">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
            <path d="M12 2v20M5 8h14" />
          </svg>
          <span className="font-sans font-medium text-lg tracking-tight">서부제일교회</span>
        </div>
        <nav className="hidden md:flex gap-10 font-sans font-normal text-[14px]">
          <Link to="#" className="hover:text-white/70 transition-colors">교회소개</Link>
          <Link to="#" className="hover:text-white/70 transition-colors">예배와찬양</Link>
          <Link to="#" className="hover:text-white/70 transition-colors">다음세대</Link>
          <Link to="#" className="hover:text-white/70 transition-colors">사역</Link>
          <Link to="#" className="hover:text-white/70 transition-colors">선교/나눔</Link>
          <Link to="#" className="hover:text-white/70 transition-colors">교회소식</Link>
          <Link to="#" className="hover:text-white/70 transition-colors">후원</Link>
        </nav>
      </header>

      {/* Carousel */}
      <div className="overflow-hidden w-full h-full" ref={emblaRef}>
        <div className="flex w-full h-full">
          {HERO_IMAGES.map((img, i) => (
            <div key={i} className="flex-[0_0_100%] min-w-0 relative w-full h-full">
              <img src={img} alt={`Hero ${i}`} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/30" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="text-white text-5xl md:text-7xl font-sans font-light tracking-tight text-center leading-snug"
                >
                  고요히, <br />주님 앞에 머무는 시간
                </motion.h1>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={scrollPrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
      >
        <ChevronLeft className="w-12 h-12" strokeWidth={1} />
      </button>
      <button 
        onClick={scrollNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
      >
        <ChevronRight className="w-12 h-12" strokeWidth={1} />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi && emblaApi.scrollTo(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              selectedIndex === i ? "bg-white w-6" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function WelcomeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // 0% -> 40% of the 300vh scroll
  // Start as a circle, expand to fullscreen
  const imageSize = useTransform(scrollYProgress, [0, 0.4], [20, 100]);
  const imageWidth = useTransform(imageSize, (s) => `${s}vw`);
  const imageHeight = useTransform(scrollYProgress, [0, 0.4], ["20vw", "100vh"]);
  const imageY = useTransform(scrollYProgress, [0, 0.4], ["0vh", "0vh"]);
  const imageRadius = useTransform(scrollYProgress, [0, 0.4], [9999, 0]);

  // Text goes from slightly above center to exact center
  const textY = useTransform(scrollYProgress, [0, 0.4], ["-10vh", "-8vh"]);
  const textColor = useTransform(scrollYProgress, [0, 0.4], ["var(--color-dark)", "var(--color-offwhite)"]);

  // Cross fades out as image merges
  const crossY = useTransform(scrollYProgress, [0, 0.4], ["8vh", "0vh"]);
  const crossOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  // Buttons fade in later
  const buttonsOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  const buttonsY = useTransform(scrollYProgress, [0.4, 0.6], [20, 0]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[var(--color-beige)]" style={{ position: "relative" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">
        
        {/* Abstract Image Layer */}
        <motion.div
          style={{
            width: imageWidth,
            height: imageHeight,
            y: imageY,
            borderRadius: imageRadius,
            backgroundImage: `url(${ABSTRACT_PAINTING})`,
            overflow: "hidden",
          }}
          className="absolute z-0 bg-cover bg-center"
        >
          {/* Dark Overlay for readability when zoomed in */}
          <motion.div 
            style={{ opacity: useTransform(scrollYProgress, [0, 0.4], [0, 0.6]) }} 
            className="absolute inset-0 bg-black/80 rounded-[inherit]"
          />
        </motion.div>

        {/* Cross Layer */}
        <motion.div
          style={{ y: crossY, opacity: crossOpacity }}
          className="absolute z-10 text-[var(--color-sage)]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 opacity-80">
            <path d="M12 2v20M5 8h14" />
          </svg>
        </motion.div>

        {/* Text Layer */}
        <motion.div
          style={{ y: textY, color: textColor }}
          className="absolute z-20 flex flex-col items-center pointer-events-none"
        >
          <h2 className="font-serif text-[40px] md:text-[64px] tracking-wide text-center flex flex-col items-center">
            <span className="font-script text-5xl md:text-[80px] -mb-6 opacity-90 pr-12 text-[var(--color-sage)]">welcome to</span>
            Seobujeil Church
          </h2>

          {/* Icon Buttons Group */}
          <motion.div
            style={{ opacity: buttonsOpacity, y: buttonsY }}
            className="mt-16 flex flex-wrap justify-center gap-4 md:gap-8 pointer-events-auto"
          >
            <IconButton label="인사말" icon={<Info size={24} />} />
            <IconButton label="예배안내" icon={<Calendar size={24} />} />
            <IconButton label="공간안내" icon={<MapPin size={24} />} />
            <IconButton label="오시는길" icon={<Navigation size={24} />} />
            <IconButton label="주보" icon={<BookOpen size={24} />} />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

function IconButton({ label, icon }: { label: string, icon: React.ReactNode }) {
  return (
    <button className="group flex flex-col items-center gap-3 transition-transform hover:-translate-y-1">
      <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-white/20 group-hover:border-white/40 transition-all">
        {icon}
      </div>
      <span className="text-white text-sm font-sans tracking-wide opacity-90 group-hover:opacity-100">
        {label}
      </span>
    </button>
  );
}

function SermonSection() {
  const sermons = [
    {
      id: 1,
      title: "빛으로 오신 예수",
      date: "2026. 05. 10",
      preacher: "김목사",
      thumbnail: "https://images.unsplash.com/photo-1610414961792-b7fffebddd14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0b3IlMjBwcmVhY2hpbmd8ZW58MXx8fHwxNzc4NjMzNzMyfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 2,
      title: "하나님의 부르심",
      date: "2026. 05. 03",
      preacher: "이목사",
      thumbnail: "https://images.unsplash.com/photo-1507692049790-de58290a4334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JzaGlwJTIwc2VydmljZXxlbnwxfHx8fDE3Nzg3NDgxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 3,
      title: "은혜로 걷는 길",
      date: "2026. 04. 26",
      preacher: "박목사",
      thumbnail: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWJsZSUyMHN0dWR5fGVufDF8fHx8MTc3ODYzMzczNXww&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <section className="w-full bg-[var(--color-offwhite)] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--color-dark)]">SERMON</h2>
          <Link to="#" className="text-[var(--color-dark)]/60 hover:text-[var(--color-dark)] flex items-center gap-1 font-sans text-sm transition-colors">
            전체보기 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
          {sermons.map(sermon => (
            <div key={sermon.id} className="group cursor-pointer">
              <div className="aspect-video w-full rounded-2xl overflow-hidden mb-5 bg-[var(--color-sage-light)] relative">
                <img src={sermon.thumbnail} alt={sermon.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
              </div>
              <h3 className="font-sans font-bold text-xl text-[var(--color-dark)] mb-2 group-hover:text-[var(--color-dark)]/80 transition-colors">{sermon.title}</h3>
              <p className="font-sans text-sm text-[var(--color-dark)]/50">{sermon.date} | {sermon.preacher}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NextGenSection() {
  const depts = [
    { name: "영아부", age: "0–3세", path: "#" },
    { name: "유치부", age: "4–7세", path: "#" },
    { name: "유년부", age: "초1–초3", path: "#" },
    { name: "초등부", age: "초4–초6", path: "#" },
    { name: "중등부", age: "중1–중3", path: "#" },
    { name: "고등부", age: "고1–고3", path: "#" },
    { name: "청년부", age: "19–34세", path: "#" },
    { name: "어린이 영어예배부", age: "초등", path: "#" },
  ];

  return (
    <section className="w-full bg-[var(--color-beige)] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-[var(--color-dark)] mb-6">NEXT GENERATION</h2>
        <p className="font-sans text-[var(--color-dark)]/80 text-lg md:text-xl font-light mb-16">
          믿음의 씨앗이 자라나는 곳,<br className="md:hidden" /> 다음세대를 함께 세워갑니다.
        </p>

        <div className="grid grid-cols-4 gap-x-4 gap-y-3 max-w-5xl justify-items-center">
          {depts.map((dept, i) => (
            <Link key={i} to={dept.path} className="group flex items-center gap-6 px-6 py-3.5 rounded-full bg-white border border-[var(--color-beige)] hover:border-[var(--color-sage)] hover:shadow-md transition-all">
              <div className="flex items-center gap-2.5">
                <span className="font-sans font-bold text-[15px] text-[var(--color-dark)]">{dept.name}</span>
                <span className="text-[var(--color-dark)]/30">·</span>
                <span className="font-sans text-[13px] text-[var(--color-dark)]/50">{dept.age}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--color-dark)]/40 group-hover:text-[var(--color-dark)] transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function MinistrySection() {
  const ministries = [
    {
      id: 1,
      label: "양육",
      image: "https://images.unsplash.com/photo-1741308478101-e492713fb238?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtaW5pbWFsJTIwd2hpdGUlMjBiZWlnZSUyMGFic3RyYWN0JTIwcGxhbnRzJTIwZ3Jvd3RofGVufDF8fHx8MTc3ODc1NDgzNXww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 2,
      label: "전도",
      image: "https://images.unsplash.com/photo-1518528802892-ec2191995c99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwd2hpdGUlMjBiZWlnZSUyMGxpZ2h0JTIwY2FuZGxlJTIwZ2xvd3xlbnwxfHx8fDE3Nzg3NTQ4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 3,
      label: "선교",
      image: "https://images.unsplash.com/photo-1594450280609-3cacc7c4179f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtaW5pbWFsJTIwd2hpdGUlMjBiZWlnZSUyMGdsb2JlJTIwd29ybGQlMjBtYXB8ZW58MXx8fHwxNzc4NzU0ODM3fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 4,
      label: "문화",
      image: "https://images.unsplash.com/photo-1572853566597-b83cde546912?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwd2hpdGUlMjBiZWlnZSUyMHBvdHRlcnklMjBhcnQlMjBzdHVkaW98ZW58MXx8fHwxNzc4NzU0ODM3fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <section className="w-full bg-[var(--color-offwhite)] py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--color-dark)]">MINISTRY</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ministries.map(ministry => (
            <Link
              key={ministry.id}
              to="#"
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[var(--color-sage-light)] cursor-pointer"
            >
              <img
                src={ministry.image}
                alt={ministry.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/5 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              <div className="absolute inset-0 p-6 flex items-center justify-center">
                <h3 className="font-sans font-bold text-2xl text-white drop-shadow-lg group-hover:text-white/90 transition-colors">
                  {ministry.label}
                </h3>
                <ArrowRight className="w-5 h-5 text-white/80 group-hover:text-white group-hover:translate-x-1 transition-all duration-500 ml-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function NoticeSection() {
  return (
    <section className="relative w-full h-[420px] overflow-hidden flex items-center bg-[var(--color-beige)]">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://images.unsplash.com/photo-1602464729960-f95937746b68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjBvY2hyZSUyMG1pbmltYWwlMjBhYnN0cmFjdCUyMHBhaW50aW5nfGVufDF8fHx8MTc3ODc1MzQ5N3ww&ixlib=rb-4.1.0&q=80&w=2000"
          alt="Abstract Background"
          className="w-full h-full object-cover opacity-70"
        />
        {/* Soft overlay for readability */}
        <div className="absolute inset-0 bg-white/40" />
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-20 flex flex-row items-center justify-between gap-12">
        <div className="flex-1 min-w-[600px] max-w-[70%]">
          <p className="font-sans text-[var(--color-dark)]/50 mb-4 tracking-[0.3em] text-xs uppercase">NOTICE</p>
          <h2 className="font-sans text-[26px] md:text-[28px] text-[var(--color-dark)] leading-[1.6] whitespace-normal" style={{ writingMode: 'horizontal-tb' }}>
            서부제일교회에 오신 것을 환영합니다.<br />
            이곳에서 함께 예배하며,<br />
            함께 자라나기를 소망합니다.
          </h2>
        </div>
        <div className="shrink-0">
          <Link to="#" className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white border border-[var(--color-beige)] text-[var(--color-dark)] hover:border-[var(--color-sage)] hover:shadow-md transition-all duration-300">
            <span className="font-sans font-medium text-[15px]">교회소식 바로가기</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function MarqueeStrip() {
  const items = Array.from({ length: 10 }).map(() => "WELCOME TO SEOBUJEIL CHURCH ✦");
  
  return (
    <div className="w-full bg-[#D1E054] py-5 overflow-hidden flex relative">
      <motion.div
        className="flex whitespace-nowrap gap-8 pr-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
      >
        <div className="flex gap-8 items-center">
          {items.map((item, i) => (
            <span key={`a-${i}`} className="font-sans font-bold text-sm md:text-base tracking-[0.2em] text-[var(--color-dark)]/90">
              {item}
            </span>
          ))}
        </div>
        <div className="flex gap-8 items-center">
          {items.map((item, i) => (
            <span key={`b-${i}`} className="font-sans font-bold text-sm md:text-base tracking-[0.2em] text-[var(--color-dark)]/90">
              {item}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-[var(--color-offwhite)] py-12 px-8 md:px-16 text-[var(--color-dark)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          <div className="flex items-start gap-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-blue-600 mt-1">
              <path d="M12 2v20M5 8h14" />
            </svg>
            <div>
              <h3 className="font-sans font-bold text-xl tracking-tight mb-1">서부제일교회</h3>
              <p className="font-sans text-sm text-[var(--color-dark)]/60">담임목사 김목사</p>
            </div>
          </div>

          <div className="flex flex-col gap-1 font-sans text-sm text-[var(--color-dark)]/70">
            <p>(54594) 서울특별시 강서구 서부로 37 서부제일교회</p>
            <p>Tel. 02)123-4567~8 | Fax. 02)123-4569</p>
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--color-dark)]/10">
          <p className="font-sans text-xs text-[var(--color-dark)]/50">
            Copyright© {new Date().getFullYear()} 서부제일교회. All rights reserved. Designed by Claude Code
          </p>
        </div>
      </div>
    </footer>
  );
}
