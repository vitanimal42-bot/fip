"use client";

import { trackEvent } from "@/lib/analytics";

export default function TrackedLink({
  eventName,
  eventParams,
  onClick,
  children,
  ...props
}) {
  return (
    <a
      {...props}
      onClick={(e) => {
        if (eventName) trackEvent(eventName, eventParams);
        if (onClick) onClick(e);
      }}
    >
      {children}
    </a>
  );
}
