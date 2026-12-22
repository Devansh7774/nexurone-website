"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

function paintFillOrigin(node, clientX, clientY) {
  const rect = node.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const radius = Math.hypot(
    Math.max(x, rect.width - x),
    Math.max(y, rect.height - y)
  );

  node.style.setProperty("--fill-x", `${x}px`);
  node.style.setProperty("--fill-y", `${y}px`);
  node.style.setProperty("--fill-max", `${Math.ceil(radius + 2)}px`);
}

function Label({ label, iconClassName, inverted = false }) {
  return (
    <span
      className={`fill-hover-btn__label${
        inverted ? " fill-hover-btn__label--invert" : ""
      }`}
      aria-hidden={inverted || undefined}
    >
      {label}
      <ArrowRight className={iconClassName} aria-hidden />
    </span>
  );
}

export default function FillHoverLink({
  href = "/contact",
  label,
  className = "",
  iconClassName = "h-4 w-4",
  onClick,
}) {
  function handlePointerEnter(event) {
    const node = event.currentTarget;
    paintFillOrigin(node, event.clientX, event.clientY);
    node.classList.add("is-filled");
  }

  function handlePointerLeave(event) {
    const node = event.currentTarget;
    paintFillOrigin(node, event.clientX, event.clientY);
    node.classList.remove("is-filled");
  }

  function handleFocus(event) {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    paintFillOrigin(node, rect.left + rect.width / 2, rect.top + rect.height / 2);
    node.classList.add("is-filled");
  }

  function handleBlur(event) {
    event.currentTarget.classList.remove("is-filled");
  }

  return (
    <Link
      href={href}
      className={`fill-hover-btn ${className}`}
      onClick={onClick}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <span className="fill-hover-btn__fill" aria-hidden />
      <Label label={label} iconClassName={iconClassName} />
      <Label label={label} iconClassName={iconClassName} inverted />
    </Link>
  );
}
