"use client";

import { CardData } from "@/app/page";

interface CardFormProps {
  cardData: CardData;
  setCardData: (data: CardData) => void;
}

export default function CardForm({ cardData, setCardData }: CardFormProps) {
  const handleInputChange = (field: keyof CardData, value: string) => {
    setCardData({
      ...cardData,
      [field]: value,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCardData({
          ...cardData,
          image: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Customize Your Card</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Card Template Color
          </label>
          <select
            value={cardData.template}
            onChange={(e) => handleInputChange("template", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="gold">Gold</option>
            <option value="black">Black</option>
            <option value="blue">Blue</option>
            <option value="gray">Gray</option>
            <option value="red">Red</option>
            <option value="green">Green</option>
            <option value="purple">Purple</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Occasion
          </label>
          <input
            type="text"
            placeholder="e.g. Happy Birthday! / Congratulations on the new job!"
            value={cardData.occasion}
            onChange={(e) => handleInputChange("occasion", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date
          </label>
          <input
            type="text"
            placeholder="e.g. 12.02.25"
            value={cardData.date}
            onChange={(e) => handleInputChange("date", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Recipient Name
          </label>
          <input
            type="text"
            placeholder="e.g. My Bestie Michelle / To The Best Dad Ever"
            value={cardData.recipientName}
            onChange={(e) => handleInputChange("recipientName", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Image Upload
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">
            Upload an image for your card
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Text Header 1
          </label>
          <input
            type="text"
            // placeholder="e.g. You're the best!, My sweetest girl"
            value={cardData.textHeader1}
            onChange={(e) => handleInputChange("textHeader1", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Message 1
          </label>
          <textarea
            // placeholder="e.g. Thank you for all that you've given me, I really appreciate your effort"
            value={cardData.inputBox1}
            onChange={(e) => handleInputChange("inputBox1", e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Text Header 2
          </label>
          <input
            type="text"
            // placeholder="e.g. Can't Wait For 2026!"
            value={cardData.textHeader2}
            onChange={(e) => handleInputChange("textHeader2", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Message 2
          </label>
          <textarea
            // placeholder="e.g. Hope that 2026 will be an even better year for us!"
            value={cardData.inputBox2}
            onChange={(e) => handleInputChange("inputBox2", e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sign Off
          </label>
          <input
            type="text"
            placeholder="e.g. Your love, Andy / Lots of love, Tom"
            value={cardData.signOff}
            onChange={(e) => handleInputChange("signOff", e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>
    </div>
  );
}
