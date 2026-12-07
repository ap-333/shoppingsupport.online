import { ShoppingBag, ClipboardList, Package, CreditCard, Navigation, Headset } from "lucide-react";

const topics = [
  { i: ShoppingBag, t: "Online shopping guidance" },
  { i: ClipboardList, t: "Order information" },
  { i: Package, t: "Delivery resources" },
  { i: CreditCard, t: "Purchase process" },
  { i: Navigation, t: "Marketplace navigation" },
  { i: Headset, t: "General shopping inquiries" },
];

function Row({ dup = false }: { dup?: boolean }) {
  return (
    <ul className={`flex shrink-0 items-center ${dup ? "ticker-dup" : ""}`} aria-hidden={dup || undefined}>
      {topics.map(({ i: Icon, t }) => (
        <li key={t} className="flex items-center gap-3 px-8 text-sm font-medium text-fg-2">
          <Icon aria-hidden className="size-4 text-accent" strokeWidth={1.75} />
          {t}
          <span aria-hidden className="ml-8 size-1 rounded-full bg-line" />
        </li>
      ))}
    </ul>
  );
}

export default function Ticker() {
  return (
    <div role="region" aria-label="Topics we provide guidance on" className="overflow-hidden border-b border-line bg-bg-2 py-4">
      <div className="ticker-track"><Row /><Row dup /><Row dup /><Row dup /></div>
    </div>
  );
}
