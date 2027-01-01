import { useEffect, useState } from "react";

const KITCHEN_SLIDES = [
  {
    src: "/src/assets/images/castiel_about_bright_kitchen_1798725617285.jpg",
    alt: "Homeowner checking a smartphone in a spotless sunlit kitchen",
  },
  {
    src: "/src/assets/images/castiel_about_phone_1798663586425.jpg",
    alt: "Scheduling an apartment clean from a phone in bright daylight",
  },
];

const LIVING_SLIDES = [
  {
    src: "/src/assets/images/castiel_about_bright_home_1798725616385.jpg",
    alt: "Smiling woman relaxing in a freshly cleaned sunlit apartment",
  },
  {
    src: "/src/assets/images/castiel_about_living_1798663587044.jpg",
    alt: "Freshly tidied modern living room filled with natural light",
  },
];

const AVATAR_CLUSTER = [
  {
    src: "/src/assets/images/avatar_3d_one_1798836056916.jpg",
    alt: "3D avatar of a Nigerian woman with natural coiled hair",
    bg: "#e6e3fc",
    offsetY: "0.08em",
    sizeEm: "0.94em",
  },
  {
    src: "/src/assets/images/avatar_3d_two_1798836056917.jpg",
    alt: "3D avatar of a Nigerian man wearing glasses",
    bg: "#d8eef8",
    offsetY: "-0.06em",
    sizeEm: "1.02em",
  },
  {
    src: "/src/assets/images/avatar_3d_three_1798836057232.jpg",
    alt: "3D avatar of a Nigerian woman with her hair in a bun",
    bg: "#dbf5e6",
    offsetY: "-0.05em",
    sizeEm: "0.98em",
  },
  {
    src: "/src/assets/images/avatar_3d_four_1798836057036.jpg",
    alt: "3D avatar of a Nigerian man with short twists",
    bg: "#fdeee1",
    offsetY: "0.07em",
    sizeEm: "0.94em",
  },
];

function AvatarClusterPill() {
  return (
    <span
      className="mx-[0.22em] inline-flex items-center align-[-0.14em]"
      style={{ lineHeight: 0 }}
      aria-label="Cleaners and customers on Castiel"
    >
      <span className="inline-flex items-center -space-x-[0.24em]">
        {AVATAR_CLUSTER.map((item, idx) => (
          <span
            key={item.src}
            className="inline-block shrink-0 overflow-hidden rounded-full shadow-[0_6px_14px_rgba(12,18,74,0.28)] ring-[2.5px] ring-[#7b81ff]"
            style={{
              width: item.sizeEm,
              height: item.sizeEm,
              backgroundColor: item.bg,
              zIndex: idx === 1 ? 4 : idx === 2 ? 3 : idx === 0 ? 2 : 1,
              transform: `translateY(${item.offsetY})`,
            }}
          >
            <img
              src={item.src}
              alt={item.alt}
              width={96}
              height={96}
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full scale-[1.06] object-cover object-center"
            />
          </span>
        ))}
      </span>
    </span>
  );
}

function CyclingSplitPhoto({
  slides,
  index,
}: {
  slides: { src: string; alt: string }[];
  index: number;
}) {
  const current = slides[index % slides.length];
  const next = slides[(index + 1) % slides.length];

  return (
    <span
      tabIndex={0}
      className="split-card-trigger relative mx-[0.2em] inline-block h-[1em] w-[1.52em] cursor-default align-[-0.14em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <span
        aria-hidden="true"
        className="split-card-back absolute inset-0 overflow-hidden rounded-[9px] bg-white/20 opacity-65 shadow-[0_6px_14px_rgba(12,18,74,0.22)] ring-1 ring-white/40"
        style={{ transform: "translate(-2px, -1px) rotate(-3deg)" }}
      >
        <img
          src={next.src}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </span>
      <span className="split-card-front relative block h-full w-full overflow-hidden rounded-[9px] bg-white/15 shadow-[0_8px_20px_rgba(12,18,74,0.32)] ring-2 ring-white/40">
        <img
          src={current.src}
          alt={current.alt}
          width={120}
          height={80}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center transition-opacity duration-500"
        />
      </span>
    </span>
  );
}

export function AboutSection() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => prev + 1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="company"
      className="about-grid-bg w-full py-24 sm:py-28 lg:py-32"
      aria-label="About Castiel"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <p className="font-display mx-auto max-w-[920px] text-center text-[26px] font-medium leading-[1.38] tracking-[-0.025em] text-white sm:text-[34px] lg:text-[40px]">
          <span className="text-white">Castiel connects busy people</span>
          <AvatarClusterPill />
          <span className="text-[#d6d8ff]">
            with cleaners they can count on,
          </span>{" "}
          <span className="text-white">so your weekends stay yours.</span>{" "}
          <span className="text-[#d6d8ff]">Tell us what needs doing</span>
          <CyclingSplitPhoto slides={KITCHEN_SLIDES} index={slideIdx} />
          <span className="text-[#d6d8ff]">, we find the right person,</span>{" "}
          <span className="text-white">
            and you come home to a fresh apartment
          </span>
          <CyclingSplitPhoto slides={LIVING_SLIDES} index={slideIdx} />
          <span className="text-white">.</span>
        </p>
      </div>
    </section>
  );
}
