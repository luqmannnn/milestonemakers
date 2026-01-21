"use client";

import { CardData } from "@/app/page";

interface CardPreviewProps {
  cardData: CardData;
}

const templateStyles = {
  gold: {
    outer: "bg-gradient-to-br from-yellow-600 to-yellow-700",
    inner: "bg-gradient-to-br from-yellow-100 to-yellow-50",
    banner: "bg-yellow-600",
    signOff: "bg-yellow-600 text-white",
  },
  black: {
    outer: "bg-black",
    inner: "bg-gradient-to-br from-yellow-100 to-yellow-50",
    banner: "bg-black",
    signOff: "bg-black text-white",
  },
  blue: {
    outer: "bg-blue-700",
    inner: "bg-gradient-to-br from-blue-100 to-blue-50",
    banner: "bg-blue-700",
    signOff: "bg-blue-700 text-white",
  },
  gray: {
    outer: "bg-gray-400",
    inner: "bg-gradient-to-br from-gray-100 to-gray-50",
    banner: "bg-black",
    signOff: "bg-black text-white",
  },
  red: {
    outer: "bg-gradient-to-br from-red-900 to-red-950",
    inner: "bg-gradient-to-br from-pink-100 to-pink-50",
    banner: "bg-red-900",
    signOff: "bg-red-900 text-white",
  },
  green: {
    outer: "bg-green-800",
    inner: "bg-gradient-to-br from-green-100 to-green-50",
    banner: "bg-green-800",
    signOff: "bg-green-800 text-white",
  },
  purple: {
    outer: "bg-purple-800",
    inner: "bg-gradient-to-br from-purple-100 to-purple-50",
    banner: "bg-purple-800",
    signOff: "bg-purple-800 text-white",
  },
};

export default function CardPreview({ cardData }: CardPreviewProps) {
  const styles = templateStyles[cardData.template];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Check Out Your Card Now!</h2>

      {/* Card Container */}
      <div className={`${styles.outer} rounded-3xl p-6 shadow-2xl`}>
        {/* Inner Card */}
        <div className={`${styles.inner} rounded-2xl p-6`}>
          {/* Header with Occasion and Date */}
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-black text-black">
              {cardData.occasion || "OCCASION"}
            </h3>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-black text-black">
                {cardData.date || "DATE"}
              </span>
              <span className="text-pink-500 text-xl">♥</span>
            </div>
          </div>

          {/* Image Box */}
          <div className="relative mb-4">
            <div className="bg-gradient-to-b from-sky-300 to-sky-400 border-4 border-black rounded-lg overflow-hidden min-h-[280px] flex items-center justify-center relative">
              {cardData.image ? (
                <img
                  src={cardData.image}
                  alt="Uploaded"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0">
                  {/* Sky background with clouds */}
                  <div className="absolute top-0 left-0 right-0 h-2/3 bg-gradient-to-b from-sky-300 to-sky-200"></div>
                  <div className="absolute top-10 left-10 w-24 h-16 bg-white rounded-full opacity-80"></div>
                  <div className="absolute top-16 left-32 w-32 h-20 bg-white rounded-full opacity-70"></div>
                  {/* Ground */}
                  <div className="absolute bottom-0 left-0 right-0 h-1/3">
                    <div className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-b from-lime-400 to-lime-600"></div>
                    <svg className="absolute bottom-0 left-0 right-0" viewBox="0 0 1000 200" preserveAspectRatio="none">
                      <path d="M0,100 Q250,50 500,100 T1000,100 L1000,200 L0,200 Z" fill="#84cc16" opacity="0.7"/>
                      <path d="M0,120 Q250,80 500,120 T1000,120 L1000,200 L0,200 Z" fill="#65a30d"/>
                    </svg>
                  </div>
                </div>
              )}
            </div>
            {/* Name Banner */}
            <div className="relative -mt-3">
              <div className={`${styles.banner} text-white text-center py-2 font-black text-lg`}>
                {cardData.recipientName || "NAME OF RECIPIENT"}
              </div>
            </div>
          </div>

          {/* First Message Section */}
          <div className="mb-4">
            <div className="flex items-start gap-2 mb-1">
              <div className="flex flex-wrap gap-1 w-8 pt-1">
                <span className="text-pink-500 text-sm">♥</span>
                <span className="text-pink-500 text-sm">♥</span>
                <span className="text-pink-500 text-sm">♥</span>
                <span className="text-pink-500 text-sm">♥</span>
              </div>
              <div className="flex-1">
                <h4 className="text-base font-black text-black mb-1">
                  {cardData.textHeader1 || "TEXT HEADER 1"}
                </h4>
                <p className="text-sm text-black">
                  {cardData.inputBox1 || "INPUT BOX 1"}
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t-4 border-black my-4"></div>

          {/* Second Message Section */}
          <div className="mb-4">
            <div className="flex items-start gap-2 mb-1">
              <div className="flex flex-wrap gap-1 w-8 pt-1">
                <span className="text-pink-500 text-sm">♥</span>
                <span className="text-pink-500 text-sm">♥</span>
                <span className="text-pink-500 text-sm">♥</span>
                <span className="text-pink-500 text-sm">♥</span>
              </div>
              <div className="flex-1">
                <h4 className="text-base font-black text-black mb-1">
                  {cardData.textHeader2 || "TEXT HEADER 2"}
                </h4>
                <p className="text-sm text-black">
                  {cardData.inputBox2 || "INPUT BOX 2"}
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t-4 border-black my-4"></div>

          {/* Gaming Icons */}
          <div className="flex justify-center gap-4 mb-4">
            <div className="text-4xl">🎮</div>
            <div className="text-4xl">🎮</div>
          </div>

          {/* Sign Off */}
          <div className={`${styles.signOff} text-center py-3 px-4 font-black text-lg`}>
            {cardData.signOff || "SIGN OFF"}
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500 text-center mt-4">
        Ready To Order :)
      </p>
    </div>
  );
}
