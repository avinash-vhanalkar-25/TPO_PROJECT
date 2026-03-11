import { Card } from "primereact/card";
import { Button } from "primereact/button";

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
    <Card title={title} subTitle={subTitle} className="shadow-2 border-round-xl">
      <div className="flex flex-column gap-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex justify-content-between align-items-center"
          >
            <div>
              <div className="font-semibold">{item.title}</div>
              {item.subtitle && (
                <div className="text-sm text-600">{item.subtitle}</div>
              )}
            </div>

            <div className="text-right">
              {item.rightPrimary && (
                <div className="font-semibold">{item.rightPrimary}</div>
              )}
              {item.rightSecondary && (
                <div className="text-sm text-500">
                  {item.rightSecondary}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {footerLabel && (
        <div className="mt-3">
          <Button
            label={footerLabel}
            link
            icon={footerIcon}
            onClick={onFooterClick}
          />
        </div>
      )}
    </Card>
  );
}
