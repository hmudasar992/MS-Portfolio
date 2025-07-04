import React from "react";
import LinkTag from "./LinkTag";

interface SecondaryLinkProps {
  text: string;
  className?: string;
  icon?: string;
  path: string;
}

const SecondaryLink: React.FC<SecondaryLinkProps> = ({
  text,
  className = "",
  icon,
  path,
}) => {
  return (
    <LinkTag
      text={text}
      className={`bg-[#f5f5f7] ${className}`}
      icon={icon}
      path={path}
    />
  );
};

export default SecondaryLink;
