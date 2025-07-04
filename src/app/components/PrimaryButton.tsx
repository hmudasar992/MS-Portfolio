import React from "react";
import Button from "./Button";

interface PrimaryButtonProps {
  text: string;
  className?: string;
  icon?: string;
  path?: string;
  onClick?: () => void;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  text,
  className = "",
  icon,
  path = "#",
  onClick,
}) => {
  return (
    <Button
      text={text}
      className={`bg-primary text-white ${className}`}
      icon={icon}
      path={path}
      onClick={onClick}
    />
  );
};

export default PrimaryButton;
