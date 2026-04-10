interface InfoItem {
  title: string;
  subtitle?: string;
  rightPrimary?: string;
  rightSecondary?: string;
}

interface InfoListCardProps {
  title: string;
  subTitle?: string;
  items: InfoItem[];
  footerLabel?: string;
  footerIcon?: string;
  onFooterClick?: () => void;
}

export default function InfoListCard({
  title,
  subTitle,
  items,
  footerLabel,
  footerIcon,
  onFooterClick,
}: InfoListCardProps) {
  return (
    <div className="bg-[#1a1a1a] border border-[#2e2e2e] rounded-xl p-5 shadow-lg w-full transition-all duration-300 hover:shadow-2xl">
      <div className="mb-5">
        <h2 className="text-white text-lg font-bold m-0 tracking-wide">{title}</h2>
        {subTitle && (
          <p className="text-gray-400 text-xs m-0 mt-1 font-medium">{subTitle}</p>
        )}
      </div>

      <div className="flex flex-col gap-5">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center"
          >
            <div className="flex flex-col">
              <span className="text-white text-sm font-semibold tracking-wide">{item.title}</span>
              {item.subtitle && (
                <span className="text-gray-400 text-xs mt-1">{item.subtitle}</span>
              )}
            </div>

            <div className="flex flex-col items-end text-right">
              {item.rightPrimary && (
                <span className="text-white text-sm font-semibold tracking-wide">{item.rightPrimary}</span>
              )}
              {item.rightSecondary && (
                <span className="text-gray-400 text-xs mt-1">{item.rightSecondary}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {footerLabel && (
        <div className="mt-6 pt-3 border-t border-[#2e2e2e]">
          <button
            onClick={onFooterClick}
            className="bg-transparent border-none p-0 cursor-pointer text-[#bd57d9] hover:text-[#e089f8] transition-colors flex items-center font-semibold text-xs group"
          >
             <i className={`${footerIcon} mr-2 text-[10px] group-hover:translate-x-1 transition-transform`}></i>
             {footerLabel}
          </button>
        </div>
      )}
    </div>
  );
}
