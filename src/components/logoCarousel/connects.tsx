import React from "react";
import Image from "next/image";
import { GraduationCap } from "lucide-react";

type ConnectItem = {
  name: string;
  logo?: string;
  accent?: string;
};

const industryConnects: ConnectItem[] = [
  { name: "Apple", logo: "/connects/apple-color.svg" },
  { name: "NVIDIA", logo: "/connects/nvidia-color.svg" },
  { name: "Google", logo: "/connects/google-color.svg" },
  { name: "Microsoft", logo: "/connects/microsoft-color.svg" },
  { name: "Amazon", logo: "/connects/amazon-color.svg" },
  { name: "Meta", logo: "/connects/meta-color.svg" },
  { name: "Facebook", logo: "/connects/facebook-color.svg" },
  { name: "Qualcomm", logo: "/connects/qualcomm-color.svg" },
  { name: "Sony AI", logo: "/connects/sony-color.svg" },
  { name: "Dyson", logo: "/connects/dyson-color.svg" },
  { name: "Mercedes-Benz", logo: "/connects/mercedes-color.svg" },
  { name: "Oracle", logo: "/connects/oracle-color.svg" },
  { name: "MathWorks", logo: "/connects/mathworks-color.svg" },
  { name: "Citi", logo: "/connects/citi-color.svg" },
  { name: "Deutsche Bank", logo: "/connects/deutschebank-color.svg" },
  { name: "Deloitte", logo: "/connects/deloitte-color.svg" },
  { name: "Glassdoor", logo: "/connects/glassdoor-color.svg" },
  { name: "Philips", logo: "/connects/philips-color.svg" },
  { name: "Motorola", logo: "/connects/motorola-color.svg" },
  { name: "Axis Bank", logo: "/connects/axis-color.svg" },
  { name: "SLB", logo: "/connects/slb-color.svg" },
  { name: "Hyundai", logo: "/connects/hyundai-color.svg" },
  { name: "Bharat Electronics", logo: "/connects/bel-logo.svg" },
  { name: "Coinbase", logo: "/connects/coinbase-color.svg" },
  { name: "Coursera", logo: "/connects/coursera-color.svg" },
  { name: "Robu.in", logo: "/connects/robu-color.svg" },
];

const universityConnects: ConnectItem[] = [
  { name: "RWTH Aachen University", accent: "text-sky-400" },
  { name: "University of Washington", accent: "text-purple-400" },
  { name: "UC Santa Cruz", accent: "text-amber-400" },
  { name: "CU Boulder", accent: "text-yellow-400" },
  { name: "Penn State University", accent: "text-blue-400" },
  { name: "Washington University in St. Louis", accent: "text-emerald-400" },
  { name: "National University of Singapore", accent: "text-orange-400" },
  { name: "IIT Bombay", accent: "text-cyan-400" },
  { name: "IIIT Hyderabad", accent: "text-rose-400" },
  { name: "State University of New York", accent: "text-indigo-400" },
];

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: ConnectItem[];
  reverse?: boolean;
}) {
  const animClass = reverse
    ? "animate-marquee-reverse group-hover:[animation-play-state:paused]"
    : "animate-marquee group-hover:[animation-play-state:paused]";

  const renderItems = (keyPrefix: string) =>
    items.map((item, index) => (
      <div
        key={`${keyPrefix}-${index}`}
        className="flex items-center gap-3 mx-8 py-2 transition-transform duration-300 hover:scale-110"
      >
        {item.logo ? (
          <Image
            src={item.logo}
            alt={item.name}
            width={36}
            height={36}
            className="h-9 w-9 object-contain shrink-0 drop-shadow-[0_6px_12px_rgba(255,255,255,0.22)]"
          />
        ) : (
          <GraduationCap
            className={`h-8 w-8 shrink-0 drop-shadow-[0_6px_12px_rgba(255,255,255,0.2)] ${
              item.accent ?? "text-[#c73808]"
            }`}
          />
        )}
        <span className="text-base md:text-lg font-semibold text-neutral-100 whitespace-nowrap drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
          {item.name}
        </span>
      </div>
    ));

  return (
    <div className="group flex overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex shrink-0 items-center whitespace-nowrap ${animClass}`}
        style={{ animationDuration: reverse ? "35s" : "65s" }}
      >
        {renderItems("a")}
      </div>
      <div
        className={`flex shrink-0 items-center whitespace-nowrap ${animClass}`}
        style={{ animationDuration: reverse ? "35s" : "65s" }}
      >
        {renderItems("b")}
      </div>
    </div>
  );
}

const IndustryUniversityReach: React.FC = () => {
  return (
    <div className="min-w-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl sm:text-4xl md:text-5xl text-center font-semibold text-white mb-10">
          Industry &amp; University{" "}
          <span className="text-[#c73808]">Reach</span>
        </h3>
        <div className="space-y-8">
          <MarqueeRow items={industryConnects} />
          <MarqueeRow items={universityConnects} reverse />
        </div>
      </div>
    </div>
  );
};

export default IndustryUniversityReach;
