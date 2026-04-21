import React from "react";
import "./Button.css";

function Button({
  children,
  onClick,
  variant = "primary",
  icon = null,
  disabled = false,
  className = "",
}) {
  return (
    <button
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <span className="btn-icon">{icon}</span>}
      <span className="btn-text">{children}</span>
    </button>
  );
}

export default Button;
