"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";

const INTERVAL_MS = 2800;
const DESKTOP_BREAKPOINT = 1024;
const DESKTOP_COLS = 3;

const REVIEWS = [
  {
    title: '"좋은 치료는 좋은 기공물에서\n완성된다고 생각합니다."',
    body: "좋은 치료는 좋은 기공물에서 완성된다고 생각합니다. 늘 기공물의 완성도와 환자를 먼저 생각하는 마음으로 노력하시는 만큼 앞으로의 더 큰 발전과 번창을 진심으로 응원합니다.",
    mobileBody: "좋은 치료는 좋은 기공물에서 완성된다고 생각합니다.\n늘 기공물의 완성도와 환자를 먼저 생각하는 마음으로 노력하시는 만큼 앞으로의 더 큰 발전과 번창을\n진심으로 응원합니다.",
    businessName: "청담세브란스치과",
    name: "권혁준",
  },
  {
    title: "'아날로그와 디지털\n모두 잘 소화해 내는 기공역량.'",
    body: "강신일 소장님의 뛰어난 센스와 근면성실함 때문에 오랜 세월 믿고 거래해 왔습니다. 아날로그와 디지털 모두 잘 소화해 내는 기공역량을 갖추고 있을 뿐 아니라 항상 잘 소통하고 노력하는 모습이 맘에 듭니다. 앞으로도 계속 믿고 거래할 수 있는 기공소라 생각되어 다른 분께 추천드립니다.",
    mobileBody: "강신일 소장님의 뛰어난 센스와 근면성실함\n때문에 오랜 세월 믿고 거래해 왔습니다.\n아날로그와 디지털 모두 잘 소화해 내는\n기공역량을 갖추고 있을 뿐 아니라 항상 잘 소통하고\n노력하는 모습이 맘에 듭니다.\n앞으로도 계속 믿고 거래할 수 있는 기공소라 생각되어\n다른 분께 추천드립니다.",
    businessName: "예원부부치과",
    name: "오충원 원장",
  },
  {
    title: "'임상에서의 요구를 잘 이해하고 소통이\n원활해 더욱 믿고 맡길 수 있습니다.'",
    body: "심미보철을 위해 찾게 된 기공소입니다. 처음 거래했을 때 느꼈던 성실함과 책임감을 지금까지도 변함없이 지켜오고 있습니다. 작은 디테일까지 놓치지 않고 정성껏 보철물을 제작해 주며, 임상에서의 요구를 잘 이해하고 소통이 원활해 더욱 믿고 맡길 수 있습니다.",
    mobileBody: "심미보철을 위해 찾게 된 기공소입니다.\n처음 거래했을 때 느꼈던 성실함과 책임감을\n지금까지도 변함없이 지켜오고 있습니다.\n작은 디테일까지 놓치지 않고 정성껏 보철물을\n제작해 주며, 임상에서의 요구를 잘 이해하고 소통이\n원활해 더욱 믿고 맡길 수 있습니다.",
    businessName: "소나무치과",
    name: "김상준",
  },
  {
    title: '"좋은 보철물은 체어사이드와 기공소의\n긴밀한 소통에서 만들어집니다."',
    body: "개원 5년차, 열 군데가 넘는 기공소와 거래했지만 강냉이닷컴은 그 어떤 기공소도 못 따라가는 강점이 있습니다. 바로 소통입니다. 늘 요구사항을 면밀히 들어주시고 피드백을 먼저 요청해주신 덕분에 요즘은 체어에서 조정이 크게 필요하지 않아 너무 편안합니다.",
    mobileBody: "개원 5년차, 열 군데가 넘는 기공소와 거래했지만\n강냉이닷컴은 그 어떤 기공소도 못 따라가는\n강점이 있습니다. 바로 소통입니다.\n늘 요구사항을 면밀히 들어주시고 피드백을 먼저\n요청해주신 덕분에 요즘은 체어에서 조정이 크게\n필요하지 않아 너무 편안합니다.",
    businessName: "온당치과의원",
    name: "김영우 원장",
  },
];

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="#ecc744" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function ReviewCard({ review }: { review: (typeof REVIEWS)[number] }) {
  return (
    <div className="bg-white rounded-2xl p-4 tablet:p-6 flex flex-col gap-4 tablet:gap-6 flex-1">
      <p className="font-sans font-bold text-base tablet:text-2xl text-[#1c1c19] tracking-[-0.03em] leading-[1.3] whitespace-pre-wrap">
        {review.title}
      </p>
      <p className="font-sans font-normal text-sm tablet:text-base text-[rgba(28,28,25,0.56)] tracking-[-0.03em] leading-[1.4] flex-1">
        <span className="tablet:hidden whitespace-pre-line">{review.mobileBody ?? review.body}</span>
        <span className="hidden tablet:inline">{review.body}</span>
      </p>
      <div className="flex items-end justify-between w-full">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-full bg-[#cdd8f5] overflow-hidden relative shrink-0">
            <img
              src="/testimonials/dentist.svg"
              alt=""
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[31px]"
            />
          </div>
          <div className="flex flex-col gap-1 text-sm tablet:text-base text-[#1c1c19] tracking-[-0.03em] leading-[1.4]">
            <span className="font-medium">{review.businessName}</span>
            <span className="font-normal">{review.name}</span>
          </div>
        </div>
        <div className="flex shrink-0 ml-2">
          {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
        </div>
      </div>
    </div>
  );
}

export default function SectionTestimonial() {
  const [active, setActive] = useState(0);
  const [cols, setCols] = useState(1);
  const colsRef = useRef(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const mouseStartX = useRef(0);
  const isDragging = useRef(false);
  const isPaused = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const gap = () => typeof window !== "undefined" ? (window.innerWidth >= 810 ? 24 : 16) : 16;

  const slideWidth = () => {
    if (!cardRef.current) return 0;
    return cardRef.current.offsetWidth + gap();
  };

  const updateCols = useCallback(() => {
    if (typeof window === "undefined") return;
    const c = window.innerWidth >= DESKTOP_BREAKPOINT ? DESKTOP_COLS : 1;
    colsRef.current = c;
    setCols(c);
    const max = REVIEWS.length - c;
    setActive(prev => {
      if (prev > max) {
        gsap.set(trackRef.current, { x: -max * slideWidth() });
        return max;
      }
      return prev;
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, [updateCols]);

  const snapTo = useCallback((index: number) => {
    const max = REVIEWS.length - colsRef.current;
    const clamped = Math.max(0, Math.min(index, max));
    gsap.to(trackRef.current, {
      x: -clamped * slideWidth(),
      duration: 0.45,
      ease: "power3.inOut",
    });
    setActive(clamped);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (!isPaused.current) {
        setActive(prev => {
          const max = REVIEWS.length - colsRef.current;
          const next = prev >= max ? 0 : prev + 1;
          gsap.to(trackRef.current, {
            x: -next * slideWidth(),
            duration: 0.5,
            ease: "power3.inOut",
          });
          return next;
        });
      }
    }, INTERVAL_MS);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    startAutoPlay();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [startAutoPlay]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    isPaused.current = true;
    gsap.killTweensOf(trackRef.current);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const dx = e.touches[0].clientX - touchStartX.current;
    gsap.set(trackRef.current, { x: -active * slideWidth() + dx });
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const max = REVIEWS.length - colsRef.current;
    isPaused.current = false;
    if (dx < -50) snapTo(Math.min(active + 1, max));
    else if (dx > 50) snapTo(Math.max(active - 1, 0));
    else snapTo(active);
    startAutoPlay();
  };

  const onMouseDown = (e: React.MouseEvent) => {
    mouseStartX.current = e.clientX;
    isDragging.current = true;
    isPaused.current = true;
    gsap.killTweensOf(trackRef.current);
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - mouseStartX.current;
    gsap.set(trackRef.current, { x: -active * slideWidth() + dx });
  };
  const endMouseDrag = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    isPaused.current = false;
    const dx = e.clientX - mouseStartX.current;
    const max = REVIEWS.length - colsRef.current;
    if (dx < -50) snapTo(Math.min(active + 1, max));
    else if (dx > 50) snapTo(Math.max(active - 1, 0));
    else snapTo(active);
    startAutoPlay();
  };

  const dotCount = REVIEWS.length - cols + 1;

  return (
    <section className="bg-[#f5f5f5] py-8 tablet:py-24 px-5 tablet:px-8">
      <div className="flex flex-col gap-6 tablet:gap-12 items-center w-full max-w-[1440px] mx-auto">

        {/* Heading */}
        <div className="flex flex-col gap-2 tablet:gap-4 text-center w-full">
          <h2 className="font-display text-[32px] tablet:text-[56px] text-[#1c1c19] tracking-[-0.03em] leading-[1.2]">
            항상 최선을 다합니다
          </h2>
          <p className="font-sans font-normal text-base tablet:text-2xl text-[rgba(28,28,25,0.56)] tracking-[-0.03em] leading-[1.4]">
            함께한 치과의 이야기
          </p>
        </div>

        {/* Slider — all breakpoints */}
        <div className="w-full flex flex-col gap-4">
          <div
            ref={containerRef}
            className="w-full overflow-hidden cursor-grab active:cursor-grabbing select-none"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={endMouseDrag}
            onMouseLeave={endMouseDrag}
          >
            <div ref={trackRef} className="flex items-stretch gap-4 tablet:gap-6">
              {REVIEWS.map((review, i) => (
                <div
                  key={review.name}
                  ref={i === 0 ? cardRef : undefined}
                  className="grow-0 shrink-0 basis-full lg:basis-auto lg:w-[calc((100%-48px)/3)] flex flex-col"
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>

          {/* Dot indicators */}
          <div className="flex justify-center items-center gap-2">
            {Array.from({ length: dotCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => snapTo(i)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active === i ? "w-5 bg-[#1c1c19]" : "w-1.5 bg-[rgba(28,28,25,0.2)]"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
