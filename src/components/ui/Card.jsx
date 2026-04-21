import React from "react";
import "./Card.css";

function Card({
  children,
  title,
  icon,
  variant = "default",
  onClick,
  className = "",
}) {
  return (
    <div className={`card card-${variant} ${className}`} onClick={onClick}>
      {icon && <div className="card-icon">{icon}</div>}
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">{children}</div>
    </div>
  );
}

export default Card;
