"use client";

import { useState } from "react";
import CardPreview from "@/components/CardPreview";
import CardForm from "@/components/CardForm";

export interface CardData {
  occasion: string;
  date: string;
  recipientName: string;
  textHeader1: string;
  inputBox1: string;
  textHeader2: string;
  inputBox2: string;
  signOff: string;
  image: string | null;
  template: "gold" | "black" | "blue" | "gray" | "red" | "green" | "purple";
}

export default function Home() {
  const [cardData, setCardData] = useState<CardData>({
    occasion: "",
    date: "",
    recipientName: "",
    textHeader1: "",
    inputBox1: "",
    textHeader2: "",
    inputBox2: "",
    signOff: "",
    image: null,
    template: "blue",
  });

  const handleSubmit = () => {
    // This will be where you handle the order submission
    console.log("Card data submitted:", cardData);
    alert("Order submitted! (This is a placeholder - you'll implement order handling later)");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          Milestone Makers
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Create personalized Pokemon cards for any occasion
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <CardForm cardData={cardData} setCardData={setCardData} />
            <button
              onClick={handleSubmit}
              className="w-full mt-6 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-800 font-bold py-4 px-6 rounded-lg shadow-lg transform transition hover:scale-105"
            >
              Submit Order
            </button>
          </div>

          <div className="lg:sticky lg:top-8 h-fit">
            <CardPreview cardData={cardData} />
          </div>
        </div>
      </div>
    </main>
  );
}
