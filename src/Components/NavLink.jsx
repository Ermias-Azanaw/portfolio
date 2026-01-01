import { NavLink as RouterNavLink } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "../lib/utils";

const NavLink = forwardRef(function NavLink(
  { className, activeClassName, pendingClassName, to, ...props },
  ref
) {
  return (
    <RouterNavLink
      ref={ref}
      to={to}
      className={function ({ isActive, isPending }) {
        return cn(
          className,
          isActive && activeClassName,
          isPending && pendingClassName
        );
      }}
      {...props}
    />
  );
});

export { NavLink };
