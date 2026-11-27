import { useLanguage } from "../i18n/LanguageProvider";
import { Quote } from "lucide-react";

const Quats = () => {
  const { messages, text } = useLanguage();
  return (
    <div className="mb-6">
      <div className="bg-gray-900 my-5 p-6 border border-gray-800 rounded-lg w-full">
        <h2 className="flex items-center gap-2 mb-6 font-bold text-white text-2xl">
          <Quote className="text-gray-400" size={24} /> {text("inspire")}
        </h2>

        <div className="space-y-4">
          {messages.quotes.map((quote) => (
            <div
              key={quote.text}
              className="bg-gray-800/50 p-4 border border-gray-700 hover:border-gray-600 rounded-lg transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 bg-blue-400 mt-2 rounded-full w-2 h-2" />
                <div className="flex-1">
                  <p className="mb-2 text-gray-300 text-sm md:text-base italic leading-relaxed">
                    &quot;{quote.text}&quot;
                  </p>
                  <div className="flex justify-end mt-2">
                    <span className="font-medium text-gray-400 text-xs md:text-sm">
                      — {quote.author}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-gray-900 my-5 p-6 border border-gray-800 rounded-lg w-full">
        {/* <h2 className="flex items-center gap-2 mb-6 font-bold text-white text-2xl">
          <Quote className="text-gray-400" size={24} />
          Request
        </h2> */}
        <div className="space-y-4">
          <div className="bg-gray-800/50 p-4 border border-gray-700 hover:border-gray-600 rounded-lg transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="mb-2 text-red-300 text-sm md:text-base italic leading-relaxed">
                  {text("prayer")}
                </p>
                <div className="flex mt-2">
                  <span className="font-medium text-red-200 text-xs md:text-sm">
                    {text("dedication")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quats;
