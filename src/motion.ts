import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
let cleanup = () => {};
let previous = "";
document.addEventListener("astro:before-swap", () => cleanup());
document.addEventListener("astro:page-load", () => {
  const controller = new AbortController();
  const { signal } = controller;
  const more = document.querySelector<HTMLDetailsElement>("#more");
  if (more) {
    const destination = previous || location.hash.slice(1);
    if (destination && more.contains(document.getElementById(destination)))
      more.open = true;
  }
  const clock = document.querySelector("time");
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Manila",
    hour: "2-digit",
    minute: "2-digit",
  });
  const tick = () => {
    if (clock) clock.textContent = fmt.format(new Date());
  };
  tick();
  const timer = setInterval(tick, 15000);
  const copy = document.querySelector<HTMLButtonElement>("#copy");
  if (copy) {
    copy.hidden = false;
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText("kur0gir1.dev@gmail.com");
        copy.textContent = "Copied";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(copy.previousElementSibling!);
        getSelection()?.removeAllRanges();
        getSelection()?.addRange(range);
        copy.textContent = "Select & copy";
      }
      setTimeout(() => (copy.textContent = "Copy email"), 2300);
    };
  }
  document
    .querySelectorAll<HTMLElement>(".feature, .archive[href^='/work/']")
    .forEach((a) =>
      a.addEventListener("click", () => (previous = a.dataset.id!), { signal }),
    );
  if (previous && clock) {
    document
      .querySelector<HTMLElement>('[data-id="' + previous + '"]')
      ?.focus({ preventScroll: true });
    previous = "";
  }
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const emblem = document.querySelector<HTMLElement>(".emblem");
    let dispose: (() => void) | undefined,
      dead = false;
    if (emblem) {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: emblem.parentElement,
          start: "top top",
          end: "bottom top",
          scrub: 0.45,
        },
      });
      timeline
        .to(emblem, { yPercent: 14, opacity: 0, ease: "none" }, 0)
        .to(".identity", { yPercent: -20, opacity: 0, ease: "power1.in" }, 0);
      gsap.from(".identity p", {
        y: 10,
        duration: 0.55,
        clearProps: "transform",
      });
      if (window.WebGL2RenderingContext)
        import("./artwork")
          .then(({ mount }) => {
            if (dead) return;
            const stopHero = mount(emblem);
            const contact =
              document.querySelector<HTMLElement>(".contactWaves");
            const stopContact = contact && mount(contact);
            dispose = () => {
              stopHero?.();
              stopContact?.();
            };
          })
          .catch(() => emblem.classList.remove("ready"));
    }
    const count = document.querySelector<HTMLElement>(".total b");
    const finalCount = count?.textContent;
    const expertise = document.querySelector<HTMLElement>("#expertise");
    let sizeObserver: ResizeObserver | undefined;
    let refreshTimer: number | undefined;
    if (count && finalCount && expertise) {
      const maximum = Number(finalCount);
      const renderCount = ({ progress }: ScrollTrigger) => {
        const value = String(Math.floor(progress * maximum));
        if (count.textContent !== value) count.textContent = value;
      };
      ScrollTrigger.create({
        trigger: expertise,
        start: () =>
          "top+=" + parseFloat(getComputedStyle(expertise).paddingTop) + " 85%",
        end: "bottom 55%",
        onUpdate: renderCount,
        onRefresh: renderCount,
      });
      // Both disclosure groups can change the scroll range.
      sizeObserver = new ResizeObserver(() => {
        clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 80);
      });
      sizeObserver.observe(expertise);
      if (more) sizeObserver.observe(more);
    }
    const statement = document.querySelector<HTMLElement>(".statement");
    if (statement) {
      statement.classList.add("reading");
      gsap.fromTo(
        statement,
        { "--read": "-2%" },
        {
          "--read": "102%",
          ease: "none",
          scrollTrigger: {
            trigger: statement,
            start: "top 85%",
            end: "bottom 42%",
            scrub: 0.32,
          },
        },
      );
    }
    gsap.utils.toArray<HTMLElement>("#work article,.story").forEach((el) => {
      gsap.from(el, {
        opacity: 0.45,
        y: 14,
        duration: 0.66,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 98%", once: true },
        clearProps: "opacity,transform",
      });
    });
    return () => {
      sizeObserver?.disconnect();
      clearTimeout(refreshTimer);
      if (count && finalCount) count.textContent = finalCount;
      statement?.classList.remove("reading");
      dead = true;
      dispose?.();
    };
  });
  media.add("(pointer:fine) and (prefers-reduced-motion:no-preference)", () => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.115,
      smoothWheel: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const local = new AbortController();
    const options = { signal: local.signal };
    // Intercept same-page hash links before Astro's ClientRouter jumps natively and desyncs Lenis.
    document.addEventListener(
      "click",
      (e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey
        )
          return;
        const link = (e.target as Element)?.closest<HTMLAnchorElement>(
          "a[href]",
        );
        if (!link || link.target) return;
        const url = new URL(link.href, location.href);
        if (
          url.origin !== location.origin ||
          url.pathname !== location.pathname ||
          !url.hash
        )
          return;
        const id = decodeURIComponent(url.hash.slice(1));
        const target = id === "top" ? 0 : document.getElementById(id);
        if (target === null) return;
        e.preventDefault();
        if (location.hash !== url.hash)
          history.replaceState(history.state, "", url.hash);
        lenis.scrollTo(target, {
          onComplete: () => {
            if (
              target instanceof HTMLElement &&
              target.hasAttribute("tabindex")
            )
              target.focus({ preventScroll: true });
          },
        });
      },
      { capture: true, signal: local.signal },
    );
    const dot = document.querySelector<HTMLElement>("#pointer")!;
    const ring = document.querySelector<HTMLElement>("#ring")!;
    // Keep the animated offset separate from CSS centering as the ring changes size.
    const offset = { x: 0, y: 0 };
    const renderRing = () => {
      ring.style.transform =
        "translate3d(" + offset.x + "px," + offset.y + "px,0)";
    };
    const settle = gsap.to(offset, {
      x: 0,
      y: 0,
      duration: 0.22,
      ease: "power2.out",
      paused: true,
      onUpdate: renderRing,
    });
    let mouseX = 0,
      mouseY = 0;
    window.addEventListener(
      "pointermove",
      (e) => {
        const target = e.target as Element;
        const visible = document.body.classList.contains("pointing");
        const dx = visible ? offset.x + mouseX - e.clientX : 0;
        const dy = visible ? offset.y + mouseY - e.clientY : 0;
        const limit = Math.max(1, Math.hypot(dx, dy) / 14);
        offset.x = dx / limit;
        offset.y = dy / limit;
        renderRing();
        settle.invalidate().restart();
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.transform =
          "translate3d(" + mouseX + "px," + mouseY + "px,0)";
        document.body.classList.add("pointing");
        document.body.classList.toggle("preview", !!target.closest(".feature"));
      },
      options,
    );
    // Re-evaluate the hover target when a page scrolls under a stationary mouse.
    const updateHover = () => {
      if (!document.body.classList.contains("pointing")) return;
      const hit = document.elementFromPoint(mouseX, mouseY);
      document.body.classList.toggle("preview", !!hit?.closest(".feature"));
    };
    window.addEventListener("scroll", updateHover, options);
    window.addEventListener(
      "blur",
      () => document.body.classList.remove("pointing", "preview"),
      options,
    );
    document.documentElement.addEventListener(
      "pointerleave",
      () => document.body.classList.remove("pointing"),
      options,
    );
    document.querySelectorAll<HTMLElement>(".cv,#copy").forEach((el) => {
      el.addEventListener(
        "pointermove",
        (e) => {
          const box = el.getBoundingClientRect();
          gsap.to(el, {
            x: (e.clientX - box.left - box.width / 2) * 0.18,
            y: (e.clientY - box.top - box.height / 2) * 0.18,
            duration: 0.2,
            overwrite: true,
          });
        },
        options,
      );
      el.addEventListener(
        "pointerleave",
        () => gsap.to(el, { x: 0, y: 0, overwrite: true }),
        options,
      );
    });
    return () => {
      settle.kill();
      lenis.destroy();
      local.abort();
      document.body.classList.remove("pointing", "preview");
    };
  });
  cleanup = () => {
    controller.abort();
    clearInterval(timer);
    media.revert();
  };
});
