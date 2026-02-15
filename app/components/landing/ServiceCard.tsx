'use client'

import Link from 'next/link';
import { toast } from 'sonner'; 

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href?: string;
  isNew?: boolean;
}

const ServiceCard = ({ title, description, icon, href, isNew }: ServiceCardProps) => {
  const content = (
    <div className="relative flex flex-col gap-3 rounded-lg border border-[#E0E0E0] bg-white p-4 shadow-sm transition-all duration-200 hover:border-[#30B54A] hover:shadow-md active:scale-95 cursor-pointer group">
      {isNew && (
        <div className="absolute top-2 right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
          NEW
        </div>
      )}
      <div className="text-primary group-hover:text-[#30B54A] transition-colors">
        <span className="material-symbols-outlined" style={{ fontSize: 24 }}>
          {icon}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="text-[#333333] text-base font-bold leading-tight">
          {title}
        </h2>
        <p className="text-[#757575] text-xs">
          {description}
        </p>
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return (
    <div onClick={() => toast.info(`${title} coming soon!`)}>
      {content}
    </div>
  );
};

export default ServiceCard;