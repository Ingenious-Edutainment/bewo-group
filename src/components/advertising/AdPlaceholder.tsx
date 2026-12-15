import {
  adsInventory,
  type AdSlotName,
} from "../../config/adsInventory";

export default function AdPlaceholder({
  slotName,
  className = "",
}: {
  slotName: AdSlotName;
  className?: string;
}) {
  const slot = adsInventory.slots.find((item) => item.id === slotName);
  if (!slot) {
    throw new Error(`Werbeplatz ${slotName} fehlt im Inventar.`);
  }
  if (process.env.NODE_ENV === "production" && !slot.enabled) {
    return null;
  }

  return (
    <aside
      aria-label={`Werbeplatz in Vorbereitung: ${slot.name}`}
      data-ad-slot-status="prepared"
      className={`mx-auto flex w-full max-w-7xl flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/70 px-5 text-center ${slot.format === "banner" ? "h-[100px] sm:h-[90px]" : "h-[250px]"} ${className}`}
    >
      <p className="text-sm font-bold uppercase tracking-[0.14em] text-blue-900">
        Werbeplatz in Vorbereitung
      </p>
      <p className="mt-2 text-xs font-medium text-slate-600">
        {slot.name} · noch nicht aktiv
      </p>
    </aside>
  );
}
