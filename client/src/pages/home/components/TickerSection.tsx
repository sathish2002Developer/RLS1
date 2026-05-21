import { tickerItems } from "@/mocks/labrix-data";

export default function TickerSection() {
  const renderItems = () =>
    tickerItems.map((item, i) => (
      <span
        key={i}
        className="flex items-center gap-3 text-primary font-bold text-lg md:text-xl whitespace-nowrap"
      >
        <img
          src="https://html.awaikenthemes.com/labrix/images/icon-sparkle.svg"
          alt=""
          className="w-5 h-5"
        />
        {item}
      </span>
    ));

  return (
    <div className="our-scrolling-ticker bg-surface py-6 overflow-hidden">
      <div className="scrolling-ticker-box">
        <div className="scrolling-content">
          {renderItems()}
          {renderItems()}
        </div>
        <div className="scrolling-content" aria-hidden="true">
          {renderItems()}
          {renderItems()}
        </div>
      </div>
    </div>
  );
}