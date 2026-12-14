"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { LinkedinIcon } from "lucide-react";
import Link from "next/link";

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: Card;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => {
    const [imgFailed, setImgFailed] = useState(false);

    useEffect(() => {
      setImgFailed(false);
    }, [card.src]);

    return (
      <div
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(index);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setHovered(null);
        }}
        onClick={() => setHovered((prev) => (prev === index ? null : index))}
        className={cn(
          "rounded-lg overflow-hidden relative bg-gray-100 dark:bg-neutral-900 aspect-square w-full cursor-pointer transition-all duration-300 ease-out",
          hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
        )}
      >
        <Image
          src={imgFailed ? "/alumni/placeholder.svg" : card.src}
          alt={card.title}
          fill
          onError={() => setImgFailed(true)}
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover object-top absolute inset-0 rounded-lg"
        />
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end text-left items-start p-4 transition-opacity duration-300",
            hovered === index ? "opacity-100" : "opacity-0"
          )}
        >
          <div className="flex justify-between w-full">
            <div className="text-xs md:text-sm font-bold bg-clip-text text-red-700 bg-gradient-to-b from-neutral-50 to-neutral-200">
              {card.title}
            </div>
            {card.linkedIn && (
              <Link
                href={card.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <LinkedinIcon className="text-blue-400 cursor-pointer" />
              </Link>
            )}
          </div>
          <div className="text-xs md:text-sm font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">
            {card.designation}
          </div>
          <div className="text-xs md:text-sm font-normal bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">
            {card.location}
          </div>
        </div>
      </div>
    );
  }
);

Card.displayName = "Card";

type Card = {
  title: string;
  src: string;
  designation: string;
  location: string;
  linkedIn: string;
};

export function FocusCards({ cards }: { cards: Card[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-sm sm:max-w-none md:max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full rounded-lg">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
