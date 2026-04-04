import React from "react";
import "./card.css";

const Card = ({ title, children, footer, image, className = "" }) => {
  return (
    <div className={`card ${className}`}>
      {image && <div className="card-image"><img src={image} alt={title} /></div>}
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};

export default Card;
