import React from "react";
import "./button.css";

const Button = ({
  children,
  variant = "primary",
  onClick,
  type = "button",
  disabled = false,
  loading = false,
  className = "",
}) => {
  return (
    <button
      className={`btn btn-${variant} ${loading ? "btn-loading" : ""} ${className}`}
      onClick={onClick}
      type={type}
      disabled={disabled || loading}
    >
      {loading && <span className="loader"></span>}
      {children}
    </button>
  );
};

export default Button;
