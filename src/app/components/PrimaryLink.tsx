import React from "react";
import LinkTag from "./LinkTag";

interface PrimaryLinkProps {
  text: string;
  className?: string;
  icon?: string;
  path: string;
}

const PrimaryLink: React.FC<PrimaryLinkProps> = ({
  text,
  className = "",
  icon,
  path,
}) => {
  return (
    <LinkTag
      text={text}
      className={`bg-primary text-white ${className}`}
      icon={icon}
      path={path}
    />
  );
};

export default PrimaryLink;
