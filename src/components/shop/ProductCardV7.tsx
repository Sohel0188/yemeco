import { useEffect, useState } from "react";
import { useCart } from "@/components/shop/cart";
import { CalendarDays, Heart, Leaf, MapPin, ShoppingCart, Star } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { NUTRITIONISTS, VENDORS, type Product } from "@/lib/shop-data";

type Props = {
  product: Product;
  initialColor?: string;
  onOpenNutritionist: (product: Product) => void;
};

function isLight(hex: string) {
  const n = Number.parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

export function ProductCardV7({ product, initialColor, onOpenNutritionist }: Props) {
  const vendor = VENDORS[product.vendorId];
  const nutritionist = NUTRITIONISTS[product.nutritionistId];
  const { add, lines } = useCart();
  const qty = lines.find((line) => line.product.id === product.id)?.qty ?? 0;
  const [wished, setWished] = useState(false);
  const [color, setColor] = useState(initialColor ?? "#ffffff");
  const [cartColor, setCartColor] = useState("#1f9d4a");
  const [textColor, setTextColor] = useState("#ffffff");
  const [radius, setRadius] = useState(26);
  const colored = Boolean(initialColor);
  useEffect(() => {
    if (initialColor) setColor(initialColor);
  }, [initialColor]);
  const lightText = colored && !isLight(color);
  const textStyle = colored ? { color: textColor } : undefined;
  const mutedStyle = colored ? { color: `${textColor}99` } : undefined;
  const discount =
    product.price > product.sellPrice
      ? Math.max(1, Math.round(((product.price - product.sellPrice) / product.price) * 100))
      : 0;
  return (
    <div className="flex h-full flex-col">
      {colored && (
        <div className="mb-2 flex flex-wrap items-center justify-center gap-1.5">
          <Swatch label="Bg" value={color} onChange={setColor} name={product.name} />
          <Swatch label="Cart" value={cartColor} onChange={setCartColor} name={product.name} />
          <Swatch label="Text" value={textColor} onChange={setTextColor} name={product.name} />
          <label className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-1.5 py-1 shadow-sm">
            <span className="text-[0.62rem] font-semibold uppercase tracking-wide text-ink/50">Radius</span>
            <input
              type="range"
              min={0}
              max={48}
              value={radius}
              onChange={(event) => setRadius(Number(event.target.value))}
              aria-label={`${product.name} border radius`}
              className="h-1 w-16 cursor-pointer accent-[#1f9d4a]"
            />
            <span className="w-7 font-mono text-[0.62rem] font-semibold text-ink/55">{radius}px</span>
          </label>
        </div>
      )}
    <article
      className={`flex h-full flex-1 flex-col bg-white p-3 shadow-sm ring-1 ring-black/5 ${colored ? "" : "rounded-[1.6rem]"}`}
      style={colored ? { backgroundColor: color, borderRadius: radius } : undefined}
    >
      <header className="flex items-start gap-2.5 px-1 pt-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              aria-label={`${vendor.role}: ${vendor.name}`}
              className="size-12 shrink-0 overflow-hidden rounded-full bg-leaf-soft ring-2 ring-white outline-none focus-visible:ring-4 focus-visible:ring-leaf"
            >
              <img src={vendor.photo} alt={vendor.name} loading="lazy" width={48} height={48} className="size-full object-cover" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="rounded-xl bg-ink px-3 py-2 text-ink-foreground">
            <p className="text-[0.65rem] uppercase tracking-wider opacity-70">{vendor.role}</p>
            <p className="text-sm font-semibold">{vendor.name}</p>
            <p className="text-xs opacity-80">{vendor.place}</p>
          </TooltipContent>
        </Tooltip>

        <div className="min-w-0 flex-1">
          <h3 className={`truncate text-[1.05rem] font-extrabold leading-tight ${colored ? "" : lightText ? "text-white" : "text-ink"}`} style={textStyle}>{product.name}</h3>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className={`font-display text-xl font-extrabold ${colored ? "" : lightText ? "text-white" : "text-[#1f9d4a]"}`} style={textStyle}>৳{product.sellPrice}</span>
            {discount > 0 && (
              <span className={`text-xs font-semibold line-through ${colored ? "" : lightText ? "text-white/60" : "text-ink/40"}`} style={mutedStyle}>৳{product.price}</span>
            )}
            <span className={`text-xs ${colored ? "" : lightText ? "text-white/75" : "text-ink/55"}`} style={mutedStyle}>Min order: {product.minOrder}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenNutritionist(product)}
          className={`flex shrink-0 items-center gap-1.5 rounded-xl px-1 py-0.5 outline-none transition focus-visible:ring-4 focus-visible:ring-leaf ${lightText ? "hover:bg-white/15" : "hover:bg-leaf-soft"}`}
          aria-label={`${nutritionist.name}, nutritionist review ${product.rating.toFixed(1)}`}
        >
          <img
            src={nutritionist.photo}
            alt=""
            width={36}
            height={36}
            className="size-9 rounded-full object-cover ring-2 ring-white"
          />
          <span className="flex flex-col items-start">
            <span className={`text-[0.62rem] font-medium leading-none ${colored ? "" : lightText ? "text-white/70" : "text-ink/45"}`} style={mutedStyle}>Nutritionist Review</span>
            <span className={`mt-0.5 flex items-center gap-1 font-display text-lg font-extrabold leading-none ${colored ? "" : lightText ? "text-white" : "text-ink"}`} style={textStyle}>
              <Star className="size-4 fill-sun text-sun" />
              {product.rating.toFixed(1)}
            </span>
          </span>
        </button>
      </header>

      <div
        className={`relative mt-2 flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-b from-[#e7f8ea] to-[#f4fbf5] px-6 py-4 ${colored ? "" : "rounded-[1.35rem]"}`}
        style={colored ? { borderRadius: Math.max(0, radius - 8) } : undefined}
      >
        <Leaf aria-hidden className="absolute left-3 top-4 size-7 -rotate-12 text-[#b7e7c2]" />
        <Leaf aria-hidden className="absolute right-4 top-6 size-8 rotate-45 text-[#c6edcf]" />
        <Leaf aria-hidden className="absolute bottom-3 left-6 size-6 rotate-12 text-[#c6edcf]" />
        <Leaf aria-hidden className="absolute bottom-4 right-5 size-7 -rotate-6 text-[#b7e7c2]" />
        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-[#1f9d4a] px-2 py-0.5 text-[0.7rem] font-extrabold text-white shadow-sm">
            {discount}% off
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={640}
          height={480}
          className="relative z-10 h-36 w-full object-contain drop-shadow-md"
        />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
        <Meta icon={CalendarDays} value={product.date} label={product.dateLabel} tone="bg-[#e7f8ea] text-[#178a3e]" radius={colored ? radius : undefined} />
        <Meta icon={MapPin} value={product.from} label="From" tone="bg-[#e7f3ff] text-[#2b7fd4]" radius={colored ? radius : undefined} />
        <Meta icon={Leaf} value={product.organic ? "Organic" : "Tested"} label="Type" tone="bg-[#fff4d6] text-[#c47d12]" radius={colored ? radius : undefined} />
      </div>

      <div className="mt-3 grid grid-cols-[1.4fr_1fr] gap-2">
        <button
          type="button"
          onClick={() => add(product)}
          className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-bold transition hover:brightness-110 ${colored ? "" : "rounded-full bg-[#1f9d4a] text-white"}`}
          style={colored ? { backgroundColor: cartColor, color: isLight(cartColor) ? "#172033" : "#ffffff", borderRadius: radius } : undefined}
        >
          <ShoppingCart className="size-4" />
          {qty > 0 ? `Added · ${qty}` : "Add to Cart"}
        </button>
        <button
          type="button"
          aria-pressed={wished}
          onClick={() => setWished((on) => !on)}
          className={`inline-flex items-center justify-center gap-1.5 border border-[#cfe8d6] bg-white px-3 py-2.5 text-sm font-semibold text-ink transition hover:bg-[#f3fbf5] ${colored ? "" : "rounded-full"}`}
          style={colored ? { borderRadius: radius } : undefined}
        >
          <Heart className={wished ? "size-4 fill-[#1f9d4a] text-[#1f9d4a]" : "size-4 text-ink/70"} />
          Wishlist
        </button>
      </div>
    </article>
    </div>
  );
}

function Swatch({ label, value, onChange, name }: { label: string; value: string; onChange: (value: string) => void; name: string }) {
  return (
    <label className="flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-1.5 py-1 shadow-sm">
      <span className="text-[0.62rem] font-semibold uppercase tracking-wide text-ink/50">{label}</span>
      <input
        type="color"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={`${name} ${label} color`}
        className="h-6 w-9 cursor-pointer appearance-none overflow-hidden rounded-md border border-black/10 bg-transparent p-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-[0.2rem] [&::-webkit-color-swatch]:border-none"
      />
      <span className="font-mono text-[0.62rem] font-semibold uppercase text-ink/55">{value}</span>
    </label>
  );
}

function Meta({ icon: Icon, value, label, tone, radius }: { icon: typeof Leaf; value: string; label: string; tone: string; radius?: number }) {
  return (
    <div className={`min-w-0 px-1.5 py-2 ${tone} ${radius === undefined ? "rounded-2xl" : ""}`} style={radius === undefined ? undefined : { borderRadius: radius }}>
      <p className="flex items-center justify-center gap-1 truncate text-[0.78rem] font-semibold text-ink">
        <Icon className="size-3.5 shrink-0" />
        <span className="truncate">{value}</span>
      </p>
      <p className="text-[0.68rem] text-ink/50">{label}</p>
    </div>
  );
}
