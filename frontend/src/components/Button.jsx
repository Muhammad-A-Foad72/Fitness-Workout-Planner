import { Link } from "react-router-dom";
import Icon from "./Icon";

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
  danger: "btn-danger",
};

export default function Button({ variant = "primary", icon, to, className = "", children, type = "button", ...props }) {
  const classes = `btn ${variants[variant]} ${className}`.trim();
  const content = (
    <>
      {icon && <Icon name={icon} className="size-5" />}
      {children}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
