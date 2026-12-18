import { Link } from "react-router";
import { isExternal } from "../lib/format.js";

/** Internal links use the router; external, mailto: and tel: links use a plain anchor. */
export function SmartLink({ href = "/", children, ...rest }) {
  if (isExternal(href)) {
    const blank = /^https?:/i.test(href);
    return (
      <a href={href} {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={href} {...rest}>
      {children}
    </Link>
  );
}
