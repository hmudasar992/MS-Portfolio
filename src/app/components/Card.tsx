import React, { ReactNode } from "react";

// ✅ Define props type explicitly
interface CardProps {
  children: ReactNode;
}

const Card: React.FC<CardProps> = ({ children }) => {
  return (
    <div className="dark:border-[#ffffff0d] dark:bg-box-dark border border-[#E3E3E3] rounded-[6px] p-[10px] lg:p-[20px] xl:p-[24px] 2xl:p-[30px] mb-10">
      {children}
    </div>
  );
};

export default Card;
