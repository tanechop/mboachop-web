const PHASES = ["none", "capture", "target", "bubble"];

const describe = (el: Element) =>
  el.id
    ? `${el.localName}#${el.id}`
    : el.classList.length > 0
      ? `${el.localName}.${el.classList[0]}`
      : el.localName;

// Give every element two listeners that write to the log
export function traceClicks(root: Element, log: string[]): void {
  for (const el of [root, ...root.querySelectorAll("*")]) {
    const write = (how: string) => (event: Event) =>
      log.push(`${PHASES[event.eventPhase].padEnd(8)}${describe(el)} ${how}`);
    el.addEventListener("click", write("(capture listener)"), true);
    el.addEventListener("click", write("(bubble listener)"));
  }
}