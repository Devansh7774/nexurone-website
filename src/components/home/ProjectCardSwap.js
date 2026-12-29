"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import Image from "next/image";
import { HandGrab, MoveHorizontal } from "lucide-react";
import "./ProjectCardSwap.css";

const SKEW = 5;
const AUTOPLAY_MS = 4200;
const DOWN = { x: 0, y: 1 };
const DEMO_KEY = "nexuron-project-swipe-intro";
const DEMO_DELAY = 450;
const DEMO_DURATION = 2300;

function demoSeen() {
  try {
    return window.localStorage.getItem(DEMO_KEY) === "1";
  } catch {
    return false;
  }
}

function markDemoSeen() {
  try {
    window.localStorage.setItem(DEMO_KEY, "1");
  } catch {
    /* Storage can be blocked; the preview then simply plays once per load. */
  }
}

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Returns how far the preview has pulled the card, from 0 at rest to 1 at full reach.
function demoPull(progress) {
  if (progress < 0.16) return 0;
  if (progress < 0.5) return easeInOut((progress - 0.16) / 0.34);
  if (progress < 0.62) return 1;
  if (progress < 0.88) return 1 - easeInOut((progress - 0.62) / 0.26);
  return 0;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function metricsFor(width) {
  if (width < 640) return { visible: 3, stepX: 14, stepY: 12, stepZ: 52 };
  if (width < 1024) return { visible: 4, stepX: 30, stepY: 22, stepZ: 66 };
  return { visible: 4, stepX: 40, stepY: 26, stepZ: 74 };
}

function restPose(slot, spread, metrics) {
  const open = 1 + spread;
  const depth = Math.min(Math.max(slot, 0), metrics.visible);
  return {
    x: depth * metrics.stepX * open,
    y: depth * -metrics.stepY * open,
    z: depth * -metrics.stepZ,
    r: 0,
    p: depth,
  };
}

function springAxis(value, velocity, target, dt, omega, zeta) {
  const steps = Math.max(1, Math.ceil(dt / (1 / 120)));
  const h = dt / steps;
  const stiffness = omega * omega;
  const damping = 2 * zeta * omega;
  let next = value;
  let speed = velocity;
  for (let i = 0; i < steps; i += 1) {
    speed += (stiffness * (target - next) - damping * speed) * h;
    next += speed * h;
  }
  return [next, speed];
}

const ProjectCardSwap = forwardRef(function ProjectCardSwap(
  { items, onActiveIndexChange, reducedMotion = false },
  ref
) {
  const rootRef = useRef(null);
  const cardRefs = useRef([]);
  const shadeRefs = useRef([]);
  const apiRef = useRef(null);
  const tipRef = useRef(null);
  const demoRef = useRef(null);
  const changeRef = useRef(onActiveIndexChange);
  changeRef.current = onActiveIndexChange;

  useImperativeHandle(ref, () => ({
    next: () => apiRef.current?.shift(1),
    prev: () => apiRef.current?.shift(-1),
  }));

  useEffect(() => {
    const root = rootRef.current;
    if (!root || items.length === 0) return undefined;

    const count = items.length;
    const cards = items.map((_, index) => ({
      index,
      slot: index,
      fromSlot: index,
      holdUntil: 0,
      x: 0,
      y: 0,
      z: 0,
      r: 0,
      p: index,
      vx: 0,
      vy: 0,
      vz: 0,
      vr: 0,
      vp: 0,
      leaving: false,
      returning: false,
      entering: false,
      dragging: false,
      dirX: DOWN.x,
      dirY: DOWN.y,
      exitX: 0,
      exitY: 0,
      exitR: 0,
    }));

    const state = {
      order: items.map((_, index) => index),
      raf: 0,
      last: 0,
      timer: 0,
      queueTimer: 0,
      spread: 0,
      spreadTarget: 0,
      hover: false,
      inView: true,
      drag: null,
      dragged: false,
      width: 420,
      height: 270,
      metrics: metricsFor(typeof window === "undefined" ? 1280 : window.innerWidth),
      shifting: false,
      queued: 0,
      demoPending: count > 1 && !demoSeen(),
      demo: null,
      demoTimer: 0,
      tip: { on: false, x: 0, y: 0, tx: 0, ty: 0 },
    };

    const tipEl = tipRef.current;
    const demoEl = demoRef.current;

    const measure = () => {
      state.metrics = metricsFor(window.innerWidth);
      const front = cardRefs.current[state.order[0]];
      if (!front) return;
      state.width = front.offsetWidth || state.width;
      state.height = front.offsetHeight || state.height;
    };

    const clearance = (dirX, dirY) =>
      Math.abs(dirX) * state.width + Math.abs(dirY) * state.height + 18;

    const paint = (card) => {
      const el = cardRefs.current[card.index];
      const shade = shadeRefs.current[card.index];
      if (!el) return;
      const { visible } = state.metrics;
      const fade = clamp(visible - card.p, 0, 1);
      const moving = card.leaving || card.returning || card.entering || card.dragging;
      const hidden = fade <= 0.02 && !moving;
      el.style.transform = `translate3d(calc(-50% + ${card.x.toFixed(2)}px), calc(-50% + ${card.y.toFixed(2)}px), ${card.z.toFixed(2)}px) rotate(${card.r.toFixed(2)}deg) skewY(${SKEW}deg)`;
      el.style.zIndex = String(
        card.leaving || card.dragging
          ? 48
          : card.returning || card.entering
            ? 6
            : 24 - Math.min(card.slot, visible)
      );
      el.style.opacity = hidden ? "0" : fade < 0.999 ? fade.toFixed(3) : "1";
      el.style.visibility = hidden ? "hidden" : "visible";
      el.dataset.front =
        card.slot === 0 && !card.leaving && !card.returning ? "true" : "false";
      el.dataset.dragging = card.dragging ? "true" : "false";
      if (shade) {
        const depth = clamp(card.p / Math.max(1, visible - 1), 0, 1);
        shade.style.opacity =
          card.leaving || card.dragging || card.returning || card.slot === 0
            ? "0"
            : (depth * 0.34).toFixed(3);
      }
    };

    const poseFor = (card, time) => {
      if (card.dragging) {
        return { x: card.x, y: card.y, z: 32, r: card.r, p: 0 };
      }
      if (card.leaving) {
        const reach = clearance(card.dirX, card.dirY) * 1.28;
        return {
          x: card.exitX + card.dirX * reach,
          y: card.exitY + card.dirY * reach,
          z: 28,
          r: card.exitR,
          p: 0,
        };
      }
      if (card.entering) {
        const front = restPose(0, state.spread, state.metrics);
        return {
          x: front.x,
          y: front.y + clearance(DOWN.x, DOWN.y) * 1.15,
          z: front.z,
          r: 0,
          p: 0,
        };
      }
      const slot = time < card.holdUntil ? card.fromSlot : card.slot;
      const pose = restPose(slot, state.spread, state.metrics);
      if (state.demo && state.demo.index === card.index && !reducedMotion) {
        const pull = state.demo.pull;
        pose.x -= state.width * 0.13 * pull;
        pose.y += state.height * 0.05 * pull;
        pose.z += 20 * pull;
        pose.r = -3.5 * pull;
      }
      return pose;
    };

    const snap = (card, target) => {
      card.x = target.x;
      card.y = target.y;
      card.z = target.z;
      card.r = target.r;
      card.p = target.p;
      card.vx = 0;
      card.vy = 0;
      card.vz = 0;
      card.vr = 0;
      card.vp = 0;
    };

    const integrate = (card, target, dt) => {
      if (reducedMotion) {
        snap(card, target);
        return;
      }
      const moving = card.leaving || card.entering;
      const omega = moving ? 13.2 : card.returning ? 11.4 : 10.6;
      const zeta = moving ? 0.96 : card.returning ? 0.88 : 0.82;
      const axes = [
        ["x", "vx"],
        ["y", "vy"],
        ["z", "vz"],
        ["r", "vr"],
        ["p", "vp"],
      ];
      for (const [axis, velocity] of axes) {
        const [next, speed] = springAxis(
          card[axis],
          card[velocity],
          target[axis],
          dt,
          omega,
          zeta
        );
        card[axis] = next;
        card[velocity] = speed;
      }
    };

    const settled = (card, target) =>
      Math.abs(target.x - card.x) < 0.45 &&
      Math.abs(target.y - card.y) < 0.45 &&
      Math.abs(target.r - card.r) < 0.15 &&
      Math.abs(target.p - card.p) < 0.02 &&
      Math.abs(card.vx) + Math.abs(card.vy) < 1.6;

    const releaseShift = () => {
      state.shifting = false;
      if (!state.queued) return;
      const nextDirection = state.queued;
      state.queued = 0;
      window.setTimeout(() => shift(nextDirection), 40);
    };

    const beginReturn = (card) => {
      card.leaving = false;
      card.returning = true;
      card.slot = state.order.indexOf(card.index);
      card.fromSlot = card.slot;
      card.holdUntil = 0;
      releaseShift();
    };

    const frame = (time) => {
      state.raf = 0;
      const dt = state.last ? Math.min(0.032, (time - state.last) / 1000) : 1 / 60;
      state.last = time;
      state.spread += (state.spreadTarget - state.spread) * (reducedMotion ? 1 : 0.16);
      let busy = Math.abs(state.spreadTarget - state.spread) > 0.002;

      if (state.demo) {
        const progress = clamp((time - state.demo.start) / DEMO_DURATION, 0, 1);
        state.demo.pull = demoPull(progress);
        if (progress >= 1) endDemo();
        else {
          busy = true;
          if (demoEl && progress > 0.8) demoEl.dataset.visible = "false";
        }
      }

      const tip = state.tip;
      if (tipEl && tip.on) {
        const follow = reducedMotion ? 1 : 1 - Math.exp(-dt * 22);
        tip.x += (tip.tx - tip.x) * follow;
        tip.y += (tip.ty - tip.y) * follow;
        tipEl.style.transform = `translate3d(${tip.x.toFixed(1)}px, ${tip.y.toFixed(1)}px, 0)`;
        if (Math.abs(tip.tx - tip.x) + Math.abs(tip.ty - tip.y) > 0.3) busy = true;
      }

      for (const card of cards) {
        if (card.dragging) {
          paint(card);
          busy = true;
          continue;
        }

        const target = poseFor(card, time);
        if (state.demo && state.demo.index === card.index && !reducedMotion) snap(card, target);
        else integrate(card, target, dt);

        if (card.leaving) {
          const travelled =
            (card.x - card.exitX) * card.dirX + (card.y - card.exitY) * card.dirY;
          if (travelled >= clearance(card.dirX, card.dirY)) beginReturn(card);
        } else if (card.entering) {
          const front = restPose(0, state.spread, state.metrics);
          if (card.y - front.y >= clearance(DOWN.x, DOWN.y) * 0.72) {
            card.entering = false;
          }
        } else if (card.returning && settled(card, poseFor(card, time))) {
          card.returning = false;
        }

        if (
          card.leaving ||
          card.returning ||
          card.entering ||
          card.holdUntil > time ||
          !settled(card, poseFor(card, time))
        ) {
          busy = true;
        }
        paint(card);
      }

      if (state.demo && demoEl) {
        const card = cards[state.demo.index];
        demoEl.style.setProperty("--demo-x", `${card.x.toFixed(1)}px`);
        demoEl.style.setProperty("--demo-y", `${card.y.toFixed(1)}px`);
        demoEl.style.setProperty("--demo-pull", state.demo.pull.toFixed(3));
      }

      if (busy) state.raf = requestAnimationFrame(frame);
      else state.last = 0;
    };

    const wake = () => {
      if (!state.raf) state.raf = requestAnimationFrame(frame);
    };

    const schedule = () => {
      window.clearTimeout(state.timer);
      if (
        reducedMotion ||
        count < 2 ||
        state.hover ||
        state.demoPending ||
        state.demo ||
        state.drag ||
        !state.inView ||
        document.hidden
      ) {
        return;
      }
      state.timer = window.setTimeout(() => shift(1), AUTOPLAY_MS);
    };

    const applyOrder = (direction, leavingIndex, options = {}) => {
      const now = performance.now();
      const stagger = reducedMotion ? 0 : 48;

      if (direction > 0) {
        state.order = [...state.order.slice(1), leavingIndex];
        state.order.forEach((itemIndex, slot) => {
          const card = cards[itemIndex];
          if (itemIndex === leavingIndex) return;
          card.fromSlot = card.slot;
          card.slot = slot;
          card.holdUntil = now + slot * stagger;
          card.returning = false;
          card.entering = false;
        });

        const front = cards[leavingIndex];
        front.leaving = true;
        front.returning = false;
        front.entering = false;
        front.slot = 0;
        front.fromSlot = 0;
        front.holdUntil = 0;
        front.dirX = options.dirX ?? DOWN.x;
        front.dirY = options.dirY ?? DOWN.y;
        front.exitX = options.exitX ?? front.x;
        front.exitY = options.exitY ?? front.y;
        front.exitR = clamp(options.exitR ?? (front.r || 5), -12, 12);
        if (options.vy) front.vy = options.vy;
        if (options.vx) front.vx = options.vx;

        state.shifting = !reducedMotion;
        if (reducedMotion) {
          front.leaving = false;
          front.slot = state.order.indexOf(front.index);
          snap(front, restPose(front.slot, 0, state.metrics));
          state.shifting = false;
        }
      } else {
        const backIndex = state.order[count - 1];
        state.order = [backIndex, ...state.order.slice(0, count - 1)];
        state.order.forEach((itemIndex, slot) => {
          const card = cards[itemIndex];
          card.fromSlot = card.slot;
          card.slot = slot;
          card.holdUntil = now + Math.max(0, slot - 1) * stagger;
          card.leaving = false;
          card.returning = false;
        });

        const incoming = cards[backIndex];
        incoming.slot = 0;
        incoming.fromSlot = 0;
        incoming.holdUntil = 0;
        incoming.entering = !reducedMotion;
        if (reducedMotion) {
          snap(incoming, restPose(0, 0, state.metrics));
        } else {
          incoming.p = 0;
        }
        state.shifting = false;
      }

      changeRef.current?.(state.order[0]);
      wake();
      schedule();
    };

    const showTip = (on) => {
      if (!tipEl || state.tip.on === on) return;
      state.tip.on = on;
      tipEl.dataset.visible = on ? "true" : "false";
      if (on) {
        state.tip.x = state.tip.tx;
        state.tip.y = state.tip.ty;
        wake();
      }
    };

    const onHoverMove = (event) => {
      if (!tipEl || event.pointerType !== "mouse" || count < 2) return;
      const cardEl = event.target.closest?.("[data-swap-index]");
      const index = cardEl ? Number(cardEl.getAttribute("data-swap-index")) : -1;
      const front = cards[index];
      const allowed =
        front &&
        index === state.order[0] &&
        !front.leaving &&
        !front.returning &&
        !front.entering &&
        !state.drag &&
        !state.shifting &&
        !state.demo;
      if (!allowed) {
        showTip(false);
        return;
      }
      const box = root.getBoundingClientRect();
      const width = tipEl.offsetWidth;
      const height = tipEl.offsetHeight;
      const px = event.clientX - box.left;
      const py = event.clientY - box.top;
      const rightLimit = Math.min(box.width + 24, window.innerWidth - box.left - 12);
      state.tip.tx = px + 18 + width > rightLimit ? px - width - 14 : px + 18;
      state.tip.ty = Math.min(py + 20, box.height - height);
      showTip(true);
      wake();
    };

    const endDemo = () => {
      window.clearTimeout(state.demoTimer);
      state.demoTimer = 0;
      if (!state.demoPending && !state.demo) return;
      state.demoPending = false;
      state.demo = null;
      markDemoSeen();
      if (demoEl) demoEl.dataset.visible = "false";
      demoObserver.disconnect();
      wake();
      schedule();
    };

    const armDemo = () => {
      window.clearTimeout(state.demoTimer);
      state.demoTimer = 0;
      if (state.demoPending && state.demoReady && !document.hidden) {
        state.demoTimer = window.setTimeout(startDemo, DEMO_DELAY);
      }
    };

    const startDemo = () => {
      state.demoTimer = 0;
      if (!state.demoPending || state.drag || document.hidden) return;
      state.demoPending = false;
      markDemoSeen();
      showTip(false);
      state.demo = { index: state.order[0], start: performance.now(), pull: 0 };
      if (demoEl) {
        demoEl.style.setProperty("--demo-x", "0px");
        demoEl.style.setProperty("--demo-y", "0px");
        demoEl.dataset.visible = "true";
      }
      schedule();
      wake();
    };

    const demoObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!state.demoPending) {
          if (state.demo && !entry.isIntersecting) endDemo();
          return;
        }
        const needed = Math.min(entry.boundingClientRect.height, window.innerHeight) * 0.6;
        state.demoReady = entry.isIntersecting && entry.intersectionRect.height >= needed;
        if (state.demoReady && state.demoTimer) return;
        armDemo();
      },
      { threshold: [0, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] }
    );

    const shift = (direction) => {
      if (count < 2) return;
      showTip(false);
      if (state.demoPending || state.demo) endDemo();
      if (state.shifting && !reducedMotion) {
        state.queued = direction;
        return;
      }
      if (direction > 0) applyOrder(1, state.order[0]);
      else applyOrder(-1);
    };

    const goTo = (itemIndex) => {
      const position = state.order.indexOf(itemIndex);
      if (position <= 0) return;
      window.clearTimeout(state.queueTimer);
      let remaining = position;
      const tick = () => {
        if (remaining <= 0) return;
        if (state.shifting && !reducedMotion) {
          state.queueTimer = window.setTimeout(tick, 70);
          return;
        }
        shift(1);
        remaining -= 1;
        state.queueTimer = window.setTimeout(tick, reducedMotion ? 0 : 90);
      };
      tick();
    };

    const stopWindowDrag = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };

    const onPointerDown = (event) => {
      if (event.button > 0 || count < 2) return;
      const cardEl = event.target.closest?.("[data-swap-index]");
      if (!cardEl || !root.contains(cardEl)) return;
      const index = Number(cardEl.getAttribute("data-swap-index"));
      if (index !== state.order[0] || cards[index].leaving || cards[index].returning) {
        return;
      }
      showTip(false);
      endDemo();
      if (state.drag) onPointerUp({ pointerId: state.drag.id, type: "pointercancel" });
      state.dragged = false;
      state.drag = {
        id: event.pointerId,
        index,
        startX: event.clientX,
        startY: event.clientY,
        active: false,
      };
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
      schedule();
    };

    const onPointerMove = (event) => {
      if (!state.drag || state.drag.id !== event.pointerId) return;
      const card = cards[state.drag.index];
      const dx = event.clientX - state.drag.startX;
      const dy = event.clientY - state.drag.startY;
      if (!state.drag.active) {
        if (Math.hypot(dx, dy) < 6) return;
        state.drag.active = true;
        state.dragged = true;
        card.dragging = true;
        try {
          root.setPointerCapture?.(event.pointerId);
        } catch {
          /* Pointer capture is unavailable for some synthetic or cancelled pointers. */
        }
      }
      card.x = dx;
      card.y = dy;
      card.r = clamp(dx * 0.03, -8, 8);
      card.z = 32;
      card.p = 0;
      paint(card);
    };

    const onPointerUp = (event) => {
      const drag = state.drag;
      if (!drag || drag.id !== event.pointerId) return;
      state.drag = null;
      stopWindowDrag();
      const card = cards[drag.index];
      if (!drag.active) {
        schedule();
        return;
      }
      card.dragging = false;
      try {
        root.releasePointerCapture?.(event.pointerId);
      } catch {
        /* Capture may already be released. */
      }
      const distance = Math.hypot(card.x, card.y);
      const shouldAdvance =
        event.type !== "pointercancel" &&
        (distance > Math.min(state.width, state.height) * 0.18 || card.y > 56);
      if (shouldAdvance) {
        const length = Math.hypot(card.x, card.y) || 1;
        state.shifting = false;
        applyOrder(1, drag.index, {
          dirX: card.x / length,
          dirY: card.y / length,
          exitX: card.x,
          exitY: card.y,
          exitR: card.r,
          vx: card.vx,
          vy: Math.max(140, card.y),
        });
      } else {
        wake();
        schedule();
      }
    };

    const onClick = (event) => {
      if (state.dragged) {
        state.dragged = false;
        return;
      }
      const cardEl = event.target.closest?.("[data-swap-index]");
      if (!cardEl || !root.contains(cardEl)) return;
      goTo(Number(cardEl.getAttribute("data-swap-index")));
    };

    const onEnter = () => {
      state.hover = true;
      state.spreadTarget = reducedMotion ? 0 : 0.12;
      schedule();
      wake();
    };

    const onLeave = () => {
      showTip(false);
      if (state.drag?.active) return;
      state.hover = false;
      state.spreadTarget = 0;
      schedule();
      wake();
    };

    const onKey = (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        shift(1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        shift(-1);
      }
    };

    measure();
    cards.forEach((card) => {
      snap(card, restPose(card.slot, 0, state.metrics));
      paint(card);
    });
    wake();
    schedule();
    apiRef.current = { shift, goTo };

    const onResize = () => {
      measure();
      wake();
    };
    const resize = new ResizeObserver(onResize);
    resize.observe(root);
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver((entries) => {
      state.inView = entries[entries.length - 1]?.isIntersecting ?? true;
      schedule();
    });
    observer.observe(root);
    if (state.demoPending) demoObserver.observe(root);

    const onVisibility = () => {
      armDemo();
      schedule();
    };

    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointermove", onHoverMove);
    root.addEventListener("pointerup", onPointerUp);
    root.addEventListener("pointercancel", onPointerUp);
    root.addEventListener("click", onClick);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(state.raf);
      window.clearTimeout(state.timer);
      window.clearTimeout(state.queueTimer);
      window.clearTimeout(state.demoTimer);
      demoObserver.disconnect();
      if (tipEl) tipEl.dataset.visible = "false";
      if (demoEl) demoEl.dataset.visible = "false";
      root.removeEventListener("pointermove", onHoverMove);
      resize.disconnect();
      window.removeEventListener("resize", onResize);
      observer.disconnect();
      root.removeEventListener("pointerdown", onPointerDown);
      stopWindowDrag();
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", onPointerUp);
      root.removeEventListener("pointercancel", onPointerUp);
      root.removeEventListener("click", onClick);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onVisibility);
      apiRef.current = null;
    };
  }, [items, reducedMotion]);

  return (
    <div
      ref={rootRef}
      className="project-swap"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Project screenshots"
    >
      <div className="project-swap-stage">
        {items.map((item, index) => (
          <article
            key={item.slug}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            className="project-swap-card"
            data-swap-index={index}
            data-front={index === 0 ? "true" : "false"}
            aria-label={item.title}
          >
            <span className="project-swap-media">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(max-width: 767px) 84vw, (max-width: 1023px) 62vw, 500px"
                className="object-cover"
              />
            </span>
            <span
              ref={(node) => {
                shadeRefs.current[index] = node;
              }}
              className="project-swap-shade"
              aria-hidden="true"
            />
            <span className="project-swap-rim" aria-hidden="true" />
          </article>
        ))}
      </div>
      <div ref={demoRef} className="project-swap-demo" data-visible="false" aria-hidden="true">
        <span className="project-swap-hint">
          <span className="project-swap-hint-icon">
            <HandGrab size={14} strokeWidth={2} />
          </span>
          Drag to explore
        </span>
      </div>
      <div ref={tipRef} className="project-swap-tip" data-visible="false" aria-hidden="true">
        <span className="project-swap-hint">
          <span className="project-swap-hint-icon">
            <MoveHorizontal size={13} strokeWidth={2.2} />
          </span>
          Drag
        </span>
      </div>
    </div>
  );
});

export default ProjectCardSwap;
