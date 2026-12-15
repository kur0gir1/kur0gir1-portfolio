import { useRef } from "react";
type Row = {
  title: string;
  meta: string;
  detail: string;
  links?: { slug: string; name: string }[];
};
export default function Accordion({ rows }: { rows: Row[] }) {
  const group = useRef<HTMLDivElement>(null);
  const opened = useRef<HTMLDetailsElement | null>(null);
  function move(panel: HTMLDetailsElement, expand: boolean) {
    const summary = panel.querySelector("summary")!;
    const body = panel.querySelector<HTMLElement>(".skillBody")!;
    const from = panel.getBoundingClientRect().height;
    const opacity = panel.open ? getComputedStyle(body).opacity : "0";
    panel
      .getAnimations({ subtree: true })
      .filter((a) => a.id === "disclosure")
      .forEach((a) => a.cancel());
    panel.open = true;
    const to = summary.offsetHeight + (expand ? body.offsetHeight : 0);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      panel.open = expand;
      return;
    }
    const opts = {
      duration: 420,
      easing: "cubic-bezier(.22,.78,.25,1)",
      id: "disclosure",
    };
    const animation = panel.animate(
      [{ height: from + "px" }, { height: to + "px" }],
      opts,
    );
    body.animate([{ opacity }, { opacity: expand ? 1 : 0 }], opts);
    animation.onfinish = () => {
      panel.open = expand;
    };
  }
  return (
    <div ref={group}>
      {rows.map(({ title, meta, detail, links }) => (
        <details key={title + meta}>
          <summary
            onClick={(e) => {
              e.preventDefault();
              const panel = e.currentTarget.parentElement as HTMLDetailsElement;
              const expand = opened.current !== panel;
              group.current
                ?.querySelectorAll<HTMLDetailsElement>("details[open]")
                .forEach((item) => {
                  if (item !== panel) move(item, false);
                });
              opened.current = expand ? panel : null;
              move(panel, expand);
            }}
          >
            <span>
              {title}
              <small>{meta}</small>
            </span>
          </summary>
          <div className="skillBody">
            <p>{detail}</p>
            {links && (
              <div className="links">
                {links.map((x) => (
                  <a key={x.slug} href={"/work/" + x.slug + "/"}>
                    {x.name} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
