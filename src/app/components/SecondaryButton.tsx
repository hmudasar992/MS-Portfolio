import React from "react";
import Button from "./Button";

interface SecondaryButtonProps {
  text: string;
  className?: string;
  icon?: string;
  path?: string;
  onClick?: () => void;
}

const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  text,
  className = "",
  icon,
  path = "#",
  onClick,
}) => {
  return (
    <Button
      text={text}
      className={`bg-white border border-primary text-primary ${className}`}
      icon={icon}
      path={path}
      onClick={onClick}
    />
  );
};

export default SecondaryButton;
