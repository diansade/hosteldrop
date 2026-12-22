import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Copy,
  CreditCard,
  Filter,
  Gift,
  Home as HomeIcon,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  QrCode,
  Search as SearchIcon,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  Ticket,
  Trash2,
  UserRound,
  Users,
  Wallet,
  X,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";

type Screen =
  | "home"
  | "explore"
  | "pool-details"
  | "menu"
  | "cart"
  | "checkout"
  | "live-pool"
  | "tracking"
  | "orders"
  | "profile"
  | "search"
  | "create-pool";
type MealWindow = "Lunch" | "Dinner" | "Late Night";
type PaymentMethod = "upi" | "wallet" | "card";
type PoolMode = "closing" | "qualified" | "missed";

type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: string;
  prep: string;
  image: string;
  tag: string;
};

type Dish = {
  id: string;
  restaurantId: string;
  name: string;
  price: number;
  description: string;
  veg: boolean;
  image: string;
};

type Pool = {
  id: string;
  restaurantId: string;
  meal: MealWindow;
  dropTime: string;
  dropPoint: string;
  paid: number;
  target: number;
  minutesLeft: number;
  createdBy?: string;
};

type Participant = { name: string; room: string; time: string };
type CartItem = { dishId: string; quantity: number };
type Order = {
  id: string;
  otp: string;
  restaurantId: string;
  total: number;
  status: "active" | "delivered";
  date: string;
  saved: number;
};
type Toast = { id: number; message: string };

type AppState = {
  wallet: number;
  cashbackEarned: number;
  livePoolPaid: number;
  pools: Pool[];
  participants: Record<string, Participant[]>;
  cart: CartItem[];
  activeOrder: Order | null;
  pastOrders: Order[];
  poolMode: PoolMode;
  trackingStep: number;
};

const images = {
  spread:
    "https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  dosa: "https://images.pexels.com/photos/20422123/pexels-photo-20422123.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  biryani:
    "https://images.pexels.com/photos/6686367/pexels-photo-6686367.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  table:
    "https://images.pexels.com/photos/32083370/pexels-photo-32083370.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
  momos:
    "https://images.pexels.com/photos/28445587/pexels-photo-28445587.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
};

const restaurants: Restaurant[] = [
  {
    id: "campus-bites",
    name: "Campus Bites",
    cuisine: "North Indian, Kathi Rolls, Biryani",
    rating: "4.4",
    prep: "20–25 mins",
    image: images.spread,
    tag: "Route compatible",
  },
  {
    id: "silchar-spice",
    name: "Silchar Spice Hub",
    cuisine: "Hyderabadi Biryani, Kebabs",
    rating: "4.6",
    prep: "25–30 mins",
    image: images.biryani,
    tag: "Best seller",
  },
  {
    id: "dosa-plaza",
    name: "Dosa Plaza Campus",
    cuisine: "South Indian, Filter Coffee",
    rating: "4.3",
    prep: "15–20 mins",
    image: images.dosa,
    tag: "Quick prep",
  },
  {
    id: "night-owl",
    name: "Night Owl Chai & Snacks",
    cuisine: "Chai, Samosas, Momos",
    rating: "4.5",
    prep: "15–18 mins",
    image: images.momos,
    tag: "Late-night favorite",
  },
];

const dishes: Dish[] = [
  {
    id: "paneer-roll",
    restaurantId: "campus-bites",
    name: "Paneer Tikka Kathi Roll",
    price: 140,
    description:
      "Charred paneer cubes, mint chutney and pickled onions wrapped in flaky paratha.",
    veg: true,
    image: images.spread,
  },
  {
    id: "chicken-biryani",
    restaurantId: "campus-bites",
    name: "Chicken Dum Biryani",
    price: 210,
    description:
      "Slow-cooked basmati rice, spiced chicken and fried onions sealed for aroma.",
    veg: false,
    image: images.biryani,
  },
  {
    id: "veg-momos",
    restaurantId: "campus-bites",
    name: "Veg Steamed Momos (8 pcs)",
    price: 95,
    description:
      "Hand-folded Himalayan dumplings served with fiery red garlic chutney.",
    veg: true,
    image: images.momos,
  },
  {
    id: "chai-bun",
    restaurantId: "campus-bites",
    name: "Masala Chai & Bun Maska",
    price: 65,
    description: "Cardamom ginger tea paired with warm buttered sweet bun.",
    veg: true,
    image: images.table,
  },
  {
    id: "butter-chicken",
    restaurantId: "campus-bites",
    name: "Smoky Butter Chicken",
    price: 185,
    description:
      "Tandoor-smoked chicken in a silky tomato and kasuri methi gravy.",
    veg: false,
    image: images.biryani,
  },
  {
    id: "veg-biryani",
    restaurantId: "silchar-spice",
    name: "Hyderabadi Veg Biryani",
    price: 190,
    description:
      "Fragrant basmati, seasonal vegetables and crisp fried onions.",
    veg: true,
    image: images.biryani,
  },
  {
    id: "seekh-kebab",
    restaurantId: "silchar-spice",
    name: "Chicken Seekh Kebab",
    price: 220,
    description: "Charred minced chicken skewers with lemon and green chutney.",
    veg: false,
    image: images.spread,
  },
  {
    id: "masala-dosa",
    restaurantId: "dosa-plaza",
    name: "Crispy Masala Dosa",
    price: 120,
    description:
      "Golden rice crepe with potato masala, sambar and three chutneys.",
    veg: true,
    image: images.dosa,
  },
  {
    id: "paneer-dosa",
    restaurantId: "dosa-plaza",
    name: "Paneer Schezwan Dosa",
    price: 155,
    description:
      "South Indian crunch with spicy paneer filling and fresh spring onion.",
    veg: true,
    image: images.dosa,
  },
  {
    id: "filter-coffee",
    restaurantId: "dosa-plaza",
    name: "Filter Coffee",
    price: 55,
    description: "Bold South Indian filter coffee with a creamy froth.",
    veg: true,
    image: images.table,
  },
  {
    id: "momo-platter",
    restaurantId: "night-owl",
    name: "Tandoori Momo Platter",
    price: 150,
    description: "Smoky, spicy momos tossed in a creamy tandoori marinade.",
    veg: true,
    image: images.momos,
  },
  {
    id: "chicken-roll",
    restaurantId: "night-owl",
    name: "Chicken Frankie Roll",
    price: 130,
    description:
      "Juicy chicken, egg and onion masala wrapped for a midnight bite.",
    veg: false,
    image: images.spread,
  },
  {
    id: "chai-samosa",
    restaurantId: "night-owl",
    name: "Cutting Chai & Samosa",
    price: 70,
    description: "Strong ginger chai with two crisp potato samosas.",
    veg: true,
    image: images.table,
  },
];

const initialState: AppState = {
  wallet: 520,
  cashbackEarned: 40,
  livePoolPaid: 5,
  pools: [
    {
      id: "pool-campus",
      restaurantId: "campus-bites",
      meal: "Dinner",
      dropTime: "8:30 PM",
      dropPoint: "Hall A Main Gate Security Desk",
      paid: 4,
      target: 6,
      minutesLeft: 24,
    },
    {
      id: "pool-spice",
      restaurantId: "silchar-spice",
      meal: "Dinner",
      dropTime: "8:30 PM",
      dropPoint: "Hall A Main Gate Security Desk",
      paid: 6,
      target: 6,
      minutesLeft: 18,
    },
    {
      id: "pool-dosa",
      restaurantId: "dosa-plaza",
      meal: "Dinner",
      dropTime: "8:30 PM",
      dropPoint: "Hall A Main Gate Security Desk",
      paid: 3,
      target: 5,
      minutesLeft: 22,
    },
    {
      id: "pool-night",
      restaurantId: "night-owl",
      meal: "Late Night",
      dropTime: "11:15 PM",
      dropPoint: "Hall A Main Gate Security Desk",
      paid: 5,
      target: 8,
      minutesLeft: 42,
    },
  ],
  participants: {
    "pool-campus": [
      { name: "Rohan K.", room: "Room 214", time: "6m ago" },
      { name: "Ananya S.", room: "Room 108", time: "9m ago" },
      { name: "Pranav D.", room: "Room 312", time: "14m ago" },
      { name: "Vikram M.", room: "Room 209", time: "19m ago" },
    ],
    "pool-spice": [
      { name: "Meera P.", room: "Room 119", time: "3m ago" },
      { name: "Rohan K.", room: "Room 214", time: "7m ago" },
      { name: "Ananya S.", room: "Room 108", time: "11m ago" },
      { name: "Kabir J.", room: "Room 201", time: "15m ago" },
      { name: "Vikram M.", room: "Room 209", time: "18m ago" },
      { name: "Ishita R.", room: "Room 110", time: "20m ago" },
    ],
    "pool-dosa": [],
    "pool-night": [],
  },
  cart: [],
  activeOrder: {
    id: "HD-8842",
    otp: "4829",
    restaurantId: "campus-bites",
    total: 340,
    status: "active",
    date: "Today, 7:48 PM",
    saved: 20,
  },
  pastOrders: [
    {
      id: "HD-8410",
      otp: "1192",
      restaurantId: "silchar-spice",
      total: 210,
      status: "delivered",
      date: "Dec 18, 8:12 PM",
      saved: 20,
    },
    {
      id: "HD-8202",
      otp: "6304",
      restaurantId: "dosa-plaza",
      total: 185,
      status: "delivered",
      date: "Dec 15, 7:40 PM",
      saved: 20,
    },
  ],
  poolMode: "closing",
  trackingStep: 2,
};

function loadState(): AppState {
  try {
    const saved = localStorage.getItem("hosteldrop-state");
    return saved ? { ...initialState, ...JSON.parse(saved) } : initialState;
  } catch {
    return initialState;
  }
}

function money(value: number): string {
  return `₹${value.toLocaleString("en-IN")}`;
}

const BASE_DELIVERY_FEE = 25;
const REFUND_TIERS = [0, 0, 5, 9, 13, 17, 20]; // index = paid count (0..6)

function getPoolFeeBreakdown(paid: number, target = 6) {
  const clamped = Math.max(1, Math.min(target, paid));
  const idx = Math.min(
    REFUND_TIERS.length - 1,
    Math.round((clamped / target) * (REFUND_TIERS.length - 1)),
  );
  const refund = paid <= 1 ? 0 : REFUND_TIERS[idx];
  const effectiveFee = Math.max(0, BASE_DELIVERY_FEE - refund);
  const refundPct = Math.round((refund / BASE_DELIVERY_FEE) * 100);
  const maxRefund = REFUND_TIERS[REFUND_TIERS.length - 1];
  const maxPct = Math.round((maxRefund / BASE_DELIVERY_FEE) * 100);
  return { refund, effectiveFee, refundPct, maxRefund, maxPct };
}

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

function FoodImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div
      className={cn(
        "overflow-hidden bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100",
        className,
      )}
    >
      {!failed && (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function Badge({
  children,
  tone = "orange",
}: {
  children: ReactNode;
  tone?: "orange" | "green" | "slate" | "amber";
}) {
  const styles = {
    orange: "bg-[#FFF0E2] text-[#C85B00]",
    green: "bg-[#E8F7F0] text-[#138456]",
    slate: "bg-[#F2F3F5] text-[#5E6470]",
    amber: "bg-[#FFF4D8] text-[#A86600]",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold",
        styles[tone],
      )}
    >
      {children}
    </span>
  );
}

function ProgressBar({ value, target }: { value: number; target: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F1E5D9]">
      <div
        className="h-full rounded-full bg-[#FC8019] transition-all duration-500"
        style={{ width: `${Math.min(100, (value / target) * 100)}%` }}
      />
    </div>
  );
}

function SectionTitle({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-[15px] font-extrabold tracking-[-0.02em] text-[#1C1C1C]">
        {title}
      </h2>
      {action && (
        <button
          onClick={onAction}
          className="text-[11px] font-bold text-[#FC8019]"
        >
          {action}
        </button>
      )}
    </div>
  );
}

function TopBar({
  title,
  subtitle,
  onBack,
  right,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 pb-5">
      <button
        onClick={onBack}
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#ECEAE4] bg-white text-[#525762] shadow-sm",
          !onBack && "invisible",
        )}
      >
        <ArrowLeft size={16} />
      </button>
      <div className="min-w-0 flex-1">
        <h1 className="truncate text-[18px] font-extrabold tracking-[-0.04em] text-[#1C1C1C]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-0.5 truncate text-[10px] font-medium text-[#8A8D96]">
            {subtitle}
          </p>
        )}
      </div>
      {right}
    </div>
  );
}

function PoolCard({
  pool,
  restaurant,
  compact = false,
  onDetails,
  onJoin,
}: {
  pool: Pool;
  restaurant: Restaurant;
  compact?: boolean;
  onDetails: () => void;
  onJoin: () => void;
}) {
  const qualified = pool.paid >= pool.target;
  const tier = getPoolFeeBreakdown(pool.paid, pool.target);
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-[#ECEAE4] bg-white shadow-[0_8px_24px_rgba(42,30,16,0.06)]",
        compact ? "w-[285px] shrink-0" : "",
      )}
    >
      <div className="relative">
        <FoodImage
          src={restaurant.image}
          alt={restaurant.name}
          className={cn("w-full", compact ? "h-32" : "h-36")}
        />
        <div className="absolute left-3 top-3">
          <Badge tone={qualified ? "green" : "amber"}>
            <Clock3 size={11} />
            {qualified ? "Qualified" : `${pool.minutesLeft}m left`}
          </Badge>
        </div>
        <div className="absolute bottom-3 right-3">
          <Badge tone="orange">
            <Gift size={11} />
            {tier.refund > 0
              ? `${tier.refundPct}% (${money(tier.refund)})`
              : "Up to 80%"}
          </Badge>
        </div>
      </div>
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-[15px] font-extrabold text-[#1C1C1C]">
              {restaurant.name}
            </h3>
            <p className="mt-1 line-clamp-1 text-[10px] font-medium text-[#7C7F89]">
              {restaurant.cuisine}
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-md bg-[#EAF7F0] px-1.5 py-1 text-[10px] font-extrabold text-[#148457]">
            <Star size={10} fill="currentColor" />
            {restaurant.rating}
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px] font-bold">
          <span className="text-[#50545C]">
            {pool.paid}/{pool.target} paid orders
          </span>
          <span className={qualified ? "text-[#1BA672]" : "text-[#C85B00]"}>
            {qualified
              ? "Target met"
              : `${pool.target - pool.paid} spots to qualify`}
          </span>
        </div>
        <div className="mt-2">
          <ProgressBar value={pool.paid} target={pool.target} />
        </div>
        <div className="mt-2 flex items-center gap-1 text-[10px] font-medium text-[#777A83]">
          <MapPin size={11} className="text-[#FC8019]" />
          {pool.dropTime} Drop • Hall A Security Desk
        </div>
        <div className="mt-3 flex gap-2">
          <button
            onClick={onDetails}
            className="flex-1 rounded-xl border border-[#E5E2DB] py-2 text-[11px] font-bold text-[#555962] transition hover:border-[#FC8019] hover:text-[#FC8019]"
          >
            Details
          </button>
          <button
            onClick={onJoin}
            className="flex-1 rounded-xl bg-[#FC8019] py-2 text-[11px] font-bold text-white shadow-[0_6px_14px_rgba(252,128,25,0.2)] transition hover:bg-[#E86E0A]"
          >
            Join Pool
          </button>
        </div>
      </div>
    </div>
  );
}

function NavBar({
  screen,
  navigate,
}: {
  screen: Screen;
  navigate: (screen: Screen) => void;
}) {
  const tabs: Array<{ screen: Screen; label: string; icon: typeof HomeIcon }> =
    [
      { screen: "home", label: "Home", icon: HomeIcon },
      { screen: "explore", label: "Explore", icon: SearchIcon },
      { screen: "live-pool", label: "My Pools", icon: Users },
      { screen: "orders", label: "My Orders", icon: ShoppingBag },
      { screen: "profile", label: "Profile", icon: UserRound },
    ];
  return (
    <nav className="fixed bottom-0 z-40 flex w-full max-w-[430px] items-center justify-around border-t border-[#ECEAE4] bg-white/95 px-2 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md">
      {tabs.map(({ screen: tabScreen, label, icon: Icon }) => (
        <button
          key={label}
          onClick={() => navigate(tabScreen)}
          className={cn(
            "flex min-w-[54px] flex-col items-center gap-1 text-[10px] font-bold transition",
            screen === tabScreen ? "text-[#FC8019]" : "text-[#8B8D94]",
          )}
        >
          <Icon size={17} strokeWidth={screen === tabScreen ? 2.6 : 2} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function HomeScreen({
  state,
  navigate,
  setSelectedPool,
}: {
  state: AppState;
  navigate: (s: Screen) => void;
  setSelectedPool: (id: string) => void;
}) {
  const [meal, setMeal] = useState<MealWindow>("Dinner");
  const pools = state.pools.filter(
    (pool) =>
      pool.meal === meal || (meal === "Dinner" && pool.meal === "Late Night"),
  );
  return (
    <div className="space-y-6">
      <header>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[#FC8019] text-white shadow-[0_6px_14px_rgba(252,128,25,0.25)]">
              <Zap size={18} fill="currentColor" />
            </div>
            <span className="text-[19px] font-black tracking-[-0.06em] text-[#FC8019]">
              Hostel<span className="text-[#FF5200]">Drop</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate("profile")}
              className="relative grid h-9 w-9 place-items-center rounded-full border border-[#ECEAE4] bg-white text-[#656871]"
            >
              <Bell size={17} />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#FC8019]" />
            </button>
            <button
              onClick={() => navigate("profile")}
              className="flex items-center gap-1.5 rounded-full border border-[#F3D5BC] bg-[#FFF4EA] px-2.5 py-2 text-[11px] font-extrabold text-[#BE590C]"
            >
              <Wallet size={13} />
              {money(state.wallet)}
            </button>
          </div>
        </div>
        <button className="mt-5 flex items-center gap-1 text-[10px] font-bold text-[#767983]">
          <MapPin size={12} className="text-[#FC8019]" />
          NIT Silchar • Hall A<ChevronDown size={12} />
        </button>
        <h1 className="mt-3 text-[25px] font-black tracking-[-0.055em] text-[#1C1C1C]">
          Hungry, Abhijnyan?
        </h1>
        <button
          onClick={() => navigate("search")}
          className="mt-4 flex w-full items-center gap-2 rounded-2xl border border-[#ECEAE4] bg-white px-4 py-3.5 text-left text-[11px] font-medium text-[#989AA0] shadow-[0_6px_20px_rgba(42,30,16,0.04)]"
        >
          <SearchIcon size={16} className="text-[#FC8019]" />
          Search dishes, restaurants, or open pools...
        </button>
      </header>
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[13px] font-extrabold text-[#1C1C1C]">
            Meal Window
          </h2>
          <span className="text-[10px] font-bold text-[#8A8D96]">
            Hall A Drop Point
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F3F0EA] p-1.5">
          {(["Lunch", "Dinner", "Late Night"] as MealWindow[]).map((item) => (
            <button
              key={item}
              onClick={() => setMeal(item)}
              className={cn(
                "rounded-xl px-2 py-2.5 text-[10px] font-extrabold transition",
                meal === item
                  ? "bg-white text-[#FC8019] shadow-sm"
                  : "text-[#81838A]",
              )}
            >
              {item}
              <span className="mt-1 block text-[9px] font-semibold opacity-70">
                {item === "Lunch"
                  ? "1:00 PM"
                  : item === "Dinner"
                    ? "8:30 PM"
                    : "11:15 PM"}
              </span>
            </button>
          ))}
        </div>
      </div>
      <section>
        <SectionTitle
          title="Active Hostel Pools"
          action="See all"
          onAction={() => navigate("explore")}
        />
        <div className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none]">
          {pools.length ? (
            pools.map((pool) => {
              const restaurant = restaurants.find(
                (item) => item.id === pool.restaurantId,
              )!;
              return (
                <PoolCard
                  key={pool.id}
                  pool={pool}
                  restaurant={restaurant}
                  compact
                  onDetails={() => {
                    setSelectedPool(pool.id);
                    navigate("pool-details");
                  }}
                  onJoin={() => {
                    setSelectedPool(pool.id);
                    navigate("menu");
                  }}
                />
              );
            })
          ) : (
            <div className="w-full rounded-2xl border border-dashed border-[#E0D8CE] bg-white p-6 text-center text-xs text-[#777A83]">
              No open pools for this meal yet.
            </div>
          )}
        </div>
      </section>
      <section>
        <SectionTitle
          title="Popular Near Campus"
          action="Explore"
          onAction={() => navigate("explore")}
        />
        <div className="space-y-2.5">
          {restaurants.map((restaurant) => (
            <button
              key={restaurant.id}
              onClick={() => {
                const pool = state.pools.find(
                  (item) => item.restaurantId === restaurant.id,
                );
                if (pool) setSelectedPool(pool.id);
                navigate(pool ? "menu" : "explore");
              }}
              className="flex w-full items-center gap-3 rounded-2xl border border-[#ECEAE4] bg-white p-2.5 text-left shadow-[0_5px_18px_rgba(42,30,16,0.04)]"
            >
              <FoodImage
                src={restaurant.image}
                alt={restaurant.name}
                className="h-14 w-14 shrink-0 rounded-xl"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[12px] font-extrabold text-[#1C1C1C]">
                    {restaurant.name}
                  </p>
                  <span className="flex items-center gap-0.5 text-[10px] font-extrabold text-[#178557]">
                    <Star size={10} fill="currentColor" />
                    {restaurant.rating}
                  </span>
                </div>
                <p className="mt-1 truncate text-[10px] text-[#777A83]">
                  {restaurant.cuisine}
                </p>
                <p className="mt-1 text-[9px] font-bold text-[#FC8019]">
                  {restaurant.prep} prep • {restaurant.tag}
                </p>
              </div>
              <ChevronRight size={15} className="text-[#B0B1B5]" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function ExploreScreen({
  state,
  navigate,
  setSelectedPool,
}: {
  state: AppState;
  navigate: (s: Screen) => void;
  setSelectedPool: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [cuisine, setCuisine] = useState("All");
  const cuisines = [
    "All",
    "North Indian",
    "Biryani",
    "South Indian",
    "Momos & Rolls",
    "Chai & Snacks",
  ];
  const filtered = state.pools.filter((pool) => {
    const restaurant = restaurants.find(
      (item) => item.id === pool.restaurantId,
    )!;
    const matchesQuery = `${restaurant.name} ${restaurant.cuisine}`
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchesCuisine =
      cuisine === "All" ||
      restaurant.cuisine.includes(cuisine) ||
      (cuisine === "Momos & Rolls" && restaurant.cuisine.includes("Momos")) ||
      (cuisine === "Chai & Snacks" && restaurant.cuisine.includes("Chai"));
    return matchesQuery && matchesCuisine;
  });
  return (
    <div>
      <TopBar
        title="Explore Hall A Pools"
        subtitle="Join a group delivery and unlock wallet credit"
        right={
          <button
            onClick={() => navigate("create-pool")}
            className="flex items-center gap-1.5 rounded-xl bg-[#FC8019] px-3 py-2 text-[10px] font-extrabold text-white"
          >
            <Plus size={14} />
            Create
          </button>
        }
      />
      <div className="flex items-center gap-2 rounded-2xl border border-[#ECEAE4] bg-white px-3.5 py-3">
        <SearchIcon size={15} className="text-[#FC8019]" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search pools by restaurant or cuisine..."
          className="w-full bg-transparent text-xs text-[#1C1C1C] outline-none placeholder:text-[#A1A3AA]"
        />
        <Filter size={14} className="text-[#90929A]" />
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none]">
        {cuisines.map((item) => (
          <button
            key={item}
            onClick={() => setCuisine(item)}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-2 text-[10px] font-bold",
              cuisine === item
                ? "bg-[#FC8019] text-white"
                : "bg-white text-[#777A83] ring-1 ring-[#ECEAE4]",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-3 space-y-3">
        {filtered.map((pool) => {
          const restaurant = restaurants.find(
            (item) => item.id === pool.restaurantId,
          )!;
          return (
            <PoolCard
              key={pool.id}
              pool={pool}
              restaurant={restaurant}
              onDetails={() => {
                setSelectedPool(pool.id);
                navigate("pool-details");
              }}
              onJoin={() => {
                setSelectedPool(pool.id);
                navigate("menu");
              }}
            />
          );
        })}
      </div>
      {filtered.length === 0 && (
        <EmptyState
          title="No matching pools"
          text="Try another cuisine or create a new pool for your hall."
          action="Create a pool"
          onAction={() => navigate("create-pool")}
        />
      )}
    </div>
  );
}

function PoolDetailsScreen({
  state,
  selectedPool,
  setState,
  navigate,
  setSelectedPool,
}: {
  state: AppState;
  selectedPool: string;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  navigate: (s: Screen) => void;
  setSelectedPool: (id: string) => void;
}) {
  const pool =
    state.pools.find((item) => item.id === selectedPool) || state.pools[0];
  const restaurant = restaurants.find((item) => item.id === pool.restaurantId)!;
  const people = state.participants[pool.id] || [];
  return (
    <div className="pb-16">
      <div className="relative -mx-4 -mt-4">
        <FoodImage
          src={restaurant.image}
          alt={restaurant.name}
          className="h-52 w-full"
        />
        <button
          onClick={() => navigate("explore")}
          className="absolute left-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#3C3F46] shadow-sm"
        >
          <ArrowLeft size={16} />
        </button>
        <div className="absolute bottom-3 left-4">
          <Badge tone="green">
            <Check size={11} />
            {restaurant.tag}
          </Badge>
        </div>
      </div>
      <div className="pt-5">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-[24px] font-black tracking-[-0.05em] text-[#1C1C1C]">
              {restaurant.name}
            </h1>
            <p className="mt-1 text-[11px] font-medium text-[#777A83]">
              {restaurant.cuisine}
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-lg bg-[#EAF7F0] px-2 py-1 text-[11px] font-extrabold text-[#148457]">
            <Star size={11} fill="currentColor" />
            {restaurant.rating}
          </span>
        </div>
        <div className="mt-4 flex gap-2">
          <Badge>
            <Clock3 size={11} />
            Drop at {pool.dropTime}
          </Badge>
          <Badge tone="slate">
            <MapPin size={11} />
            Hall A Security Desk
          </Badge>
        </div>
        <section className="mt-5 rounded-2xl border border-[#ECEAE4] bg-white p-4 shadow-[0_6px_20px_rgba(42,30,16,0.04)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#92949A]">
                Pool qualification
              </p>
              <p className="mt-2 text-[19px] font-black text-[#1C1C1C]">
                {pool.paid}/{pool.target}{" "}
                <span className="text-[12px] font-bold text-[#73767E]">
                  paid orders
                </span>
              </p>
            </div>
            <Badge tone={pool.paid >= pool.target ? "green" : "amber"}>
              {pool.paid >= pool.target ? "QUALIFIED" : "OPEN"}
            </Badge>
          </div>
          <div className="mt-3">
            <ProgressBar value={pool.paid} target={pool.target} />
          </div>
          <div className="mt-2 flex items-center justify-between text-[10px] font-bold">
            <span className="text-[#777A83]">Cutoff at 7:30 PM</span>
            <span className="text-[#C85B00]">{pool.minutesLeft}m left</span>
          </div>
          <button
            disabled={pool.paid >= pool.target}
            onClick={() =>
              setState((current) => {
                const latest = current.pools.find(
                  (item) => item.id === pool.id,
                );
                if (!latest || latest.paid >= latest.target) return current;
                const nextPaid = latest.paid + 1;
                const prevTier = getPoolFeeBreakdown(
                  latest.paid,
                  latest.target,
                );
                const nextTier = getPoolFeeBreakdown(
                  nextPaid,
                  latest.target,
                );
                const delta = Math.max(0, nextTier.refund - prevTier.refund);
                const friendIndex = nextPaid;
                return {
                  ...current,
                  wallet: current.wallet + delta,
                  cashbackEarned: (current.cashbackEarned ?? 0) + delta,
                  livePoolPaid: nextPaid,
                  pools: current.pools.map((item) =>
                    item.id === pool.id
                      ? { ...item, paid: nextPaid }
                      : item,
                  ),
                  participants: {
                    ...current.participants,
                    [pool.id]: [
                      ...(current.participants[pool.id] || []),
                      {
                        name: `Friend ${friendIndex}`,
                        room: `Room ${300 + friendIndex}`,
                        time: "just now",
                      },
                    ],
                  },
                };
              })
            }
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#FC8019] bg-[#FFF8F2] py-2.5 text-[10px] font-extrabold text-[#C85B00] transition hover:bg-[#FFF0E2] disabled:cursor-not-allowed disabled:border-[#D9D5CE] disabled:bg-[#F4F2EE] disabled:text-[#92949A]"
          >
            <Users size={13} />
            {pool.paid >= pool.target
              ? "Pool target reached"
              : "+ Simulate Friend Join"}
          </button>
        </section>
        <section className="mt-3 rounded-2xl border border-[#EAD6C4] bg-[#FFF7EF] p-4">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-[#FFE5CE] text-[#D8670D]">
              <Gift size={16} />
            </div>
            <h2 className="text-[14px] font-extrabold text-[#1C1C1C]">
              How pooling credit works
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            {[
              [
                "1",
                "Shop separately",
                "Keep your own cart and checkout private.",
              ],
              ["2", "Pay standard fee", "A ₹25 delivery fee is held upfront."],
              [
                "3",
                "Tiered pool refund",
                "2→₹5, 3→₹9, 4→₹13, 5→₹17, 6→₹20 MAX.",
              ],
            ].map(([number, title, text]) => (
              <div key={number} className="flex gap-3">
                <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[10px] font-black text-[#FC8019] ring-1 ring-[#F3D2B6]">
                  {number}
                </div>
                <div>
                  <p className="text-[11px] font-extrabold text-[#34363B]">
                    {title}
                  </p>
                  <p className="mt-0.5 text-[10px] leading-relaxed text-[#7B7D84]">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="mt-5">
          <SectionTitle
            title={`Confirmed Hall A Participants (${people.length})`}
          />
          <div className="rounded-2xl border border-[#ECEAE4] bg-white px-4">
            {people.length ? (
              people.map((person, index) => (
                <div
                  key={`${person.name}-${index}`}
                  className="flex items-center gap-3 border-b border-[#F0EEE9] py-3 last:border-0"
                >
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-[#FFF0E2] text-[10px] font-black text-[#C85B00]">
                    {person.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold text-[#34363B]">
                      {person.name}{" "}
                      <span className="font-medium text-[#898B92]">
                        • {person.room}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[9px] text-[#A0A2A8]">
                      Joined {person.time}
                    </p>
                  </div>
                  <span className="text-[9px] font-bold text-[#1BA672]">
                    Paid
                  </span>
                </div>
              ))
            ) : (
              <p className="py-5 text-center text-[11px] text-[#8B8D94]">
                Be the first to join this delivery.
              </p>
            )}
          </div>
        </section>
      </div>
      <div className="fixed bottom-[62px] left-1/2 z-30 w-[calc(100%-32px)] max-w-[398px] -translate-x-1/2">
        <button
          onClick={() => {
            setSelectedPool(pool.id);
            navigate("menu");
          }}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FC8019] py-3.5 text-[12px] font-extrabold text-white shadow-[0_10px_24px_rgba(252,128,25,0.3)]"
        >
          Join Pool & Browse Menu <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}

function MenuScreen({
  state,
  selectedPool,
  setState,
  navigate,
}: {
  state: AppState;
  selectedPool: string;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  navigate: (s: Screen) => void;
}) {
  const pool =
    state.pools.find((item) => item.id === selectedPool) || state.pools[0];
  const restaurant = restaurants.find((item) => item.id === pool.restaurantId)!;
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const restaurantDishes = dishes.filter(
    (dish) =>
      dish.restaurantId === restaurant.id &&
      (!vegOnly || dish.veg) &&
      dish.name.toLowerCase().includes(query.toLowerCase()),
  );
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => {
    const dish = dishes.find((entry) => entry.id === item.dishId);
    return sum + (dish ? dish.price * item.quantity : 0);
  }, 0);
  const changeQuantity = (dishId: string, delta: number) =>
    setState((current) => {
      const existing = current.cart.find((item) => item.dishId === dishId);
      if (!existing && delta > 0)
        return { ...current, cart: [...current.cart, { dishId, quantity: 1 }] };
      const cart = current.cart
        .map((item) =>
          item.dishId === dishId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0);
      return { ...current, cart };
    });
  return (
    <div className="pb-28">
      <TopBar
        title={restaurant.name}
        subtitle={`${restaurant.cuisine} • ${restaurant.prep} prep`}
        onBack={() => navigate("pool-details")}
        right={
          <span className="flex items-center gap-1 text-[10px] font-bold text-[#1BA672]">
            <Star size={11} fill="currentColor" />
            {restaurant.rating}
          </span>
        }
      />
      <div className="rounded-2xl bg-[#FFF2E7] p-3.5">
        <div className="flex items-center gap-2">
          <Zap size={15} className="text-[#FC8019]" fill="currentColor" />
          <p className="text-[11px] font-extrabold text-[#A34C0A]">
            Pool active • {pool.paid}/{pool.target} orders paid
          </p>
        </div>
        <p className="mt-1 text-[10px] font-medium text-[#8D6548]">
          Order together, save on delivery at {pool.dropTime}.
        </p>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#ECEAE4] bg-white px-3 py-2.5">
          <SearchIcon size={14} className="text-[#FC8019]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search this menu"
            className="w-full bg-transparent text-[11px] outline-none placeholder:text-[#A1A3AA]"
          />
        </div>
        <button
          onClick={() => setVegOnly((value) => !value)}
          className={cn(
            "flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-[10px] font-bold",
            vegOnly
              ? "border-[#1BA672] bg-[#E8F7F0] text-[#168456]"
              : "border-[#ECEAE4] bg-white text-[#777A83]",
          )}
        >
          <span className="h-2 w-2 rounded-full bg-[#1BA672]" />
          Veg
        </button>
      </div>
      <div className="mt-5 space-y-3">
        {restaurantDishes.map((dish) => {
          const item = state.cart.find((entry) => entry.dishId === dish.id);
          return (
            <div
              key={dish.id}
              className="flex gap-3 rounded-2xl border border-[#ECEAE4] bg-white p-3 shadow-[0_4px_16px_rgba(42,30,16,0.03)]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full border-2",
                      dish.veg ? "border-[#1BA672]" : "border-[#D54E3E]",
                    )}
                  />
                  <span className="text-[9px] font-bold text-[#8A8D96]">
                    {dish.veg ? "VEG" : "NON-VEG"}
                  </span>
                </div>
                <h3 className="mt-1.5 text-[13px] font-extrabold text-[#282A2E]">
                  {dish.name}
                </h3>
                <p className="mt-1 text-[10px] leading-relaxed text-[#85878E]">
                  {dish.description}
                </p>
                <p className="mt-2 text-[12px] font-black text-[#1C1C1C]">
                  {money(dish.price)}
                </p>
              </div>
              <div className="flex w-[104px] shrink-0 flex-col items-end justify-between">
                <FoodImage
                  src={dish.image}
                  alt={dish.name}
                  className="h-20 w-full rounded-xl"
                />
                {item ? (
                  <div className="mt-2 flex items-center overflow-hidden rounded-lg border border-[#FC8019] text-[#FC8019]">
                    <button
                      onClick={() => changeQuantity(dish.id, -1)}
                      className="grid h-7 w-7 place-items-center bg-[#FFF0E2]"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-7 text-center text-[11px] font-black">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => changeQuantity(dish.id, 1)}
                      className="grid h-7 w-7 place-items-center bg-[#FFF0E2]"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => changeQuantity(dish.id, 1)}
                    className="mt-2 rounded-lg border border-[#FC8019] px-4 py-1.5 text-[10px] font-black text-[#FC8019]"
                  >
                    ADD
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="fixed bottom-[62px] left-1/2 z-30 w-[calc(100%-32px)] max-w-[398px] -translate-x-1/2">
        <button
          onClick={() => navigate("cart")}
          disabled={count === 0}
          className="flex w-full items-center justify-between rounded-2xl bg-[#1C1C1C] px-4 py-3.5 text-white shadow-[0_10px_22px_rgba(28,28,28,0.2)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span className="text-[11px] font-extrabold">
            {count} {count === 1 ? "item" : "items"} • {money(subtotal)}
          </span>
          <span className="flex items-center gap-1 text-[11px] font-extrabold">
            View Cart <ArrowRight size={14} />
          </span>
        </button>
      </div>
    </div>
  );
}

function CartScreen({
  state,
  setState,
  navigate,
  selectedPool,
}: {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  navigate: (s: Screen) => void;
  selectedPool: string;
}) {
  const pool =
    state.pools.find((item) => item.id === selectedPool) || state.pools[0];
  const tier = getPoolFeeBreakdown(pool.paid, pool.target);
  const subtotal = state.cart.reduce((sum, item) => {
    const dish = dishes.find((entry) => entry.id === item.dishId);
    return sum + (dish ? dish.price * item.quantity : 0);
  }, 0);
  const total = subtotal + 18 + 25;
  const change = (dishId: string, delta: number) =>
    setState((current) => ({
      ...current,
      cart: current.cart
        .map((item) =>
          item.dishId === dishId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    }));
  return (
    <div className="pb-20">
      <TopBar
        title="Your Personal Cart"
        subtitle="Individual checkout • Hall A Drop"
        onBack={() => navigate("menu")}
      />
      <div className="flex gap-2 rounded-xl border border-[#F3D5BC] bg-[#FFF4EA] p-3 text-[10px] font-semibold leading-relaxed text-[#9E5C2E]">
        <Sparkles size={14} className="mt-0.5 shrink-0 text-[#FC8019]" />
        This is your own separate cart. You pay only for your items and receive
        your own wallet credit.
      </div>
      <section className="mt-4 rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-[13px] font-extrabold">Selected Items</h2>
          <button
            onClick={() => navigate("menu")}
            className="text-[10px] font-bold text-[#FC8019]"
          >
            + Add more
          </button>
        </div>
        {state.cart.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            text="Browse the menu to add your first dish."
            action="Browse menu"
            onAction={() => navigate("menu")}
          />
        ) : (
          state.cart.map((item) => {
            const dish = dishes.find((entry) => entry.id === item.dishId)!;
            return (
              <div
                key={item.dishId}
                className="flex items-center gap-3 border-t border-[#F0EEE9] py-3"
              >
                <div
                  className={cn(
                    "h-2 w-2 rounded-full border-2",
                    dish.veg ? "border-[#1BA672]" : "border-[#D54E3E]",
                  )}
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-bold text-[#34363B]">
                    {dish.name}
                  </p>
                  <p className="text-[9px] text-[#9799A0]">
                    {money(dish.price)} each
                  </p>
                </div>
                <div className="flex items-center overflow-hidden rounded-lg border border-[#ECEAE4]">
                  <button
                    onClick={() => change(dish.id, -1)}
                    className="grid h-7 w-7 place-items-center text-[#73767E]"
                  >
                    <Minus size={11} />
                  </button>
                  <span className="w-6 text-center text-[10px] font-black">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => change(dish.id, 1)}
                    className="grid h-7 w-7 place-items-center text-[#FC8019]"
                  >
                    <Plus size={11} />
                  </button>
                </div>
                <span className="w-12 text-right text-[11px] font-extrabold">
                  {money(dish.price * item.quantity)}
                </span>
                <button
                  onClick={() => change(dish.id, -item.quantity)}
                  className="text-[#A8A9AE]"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })
        )}
      </section>
      {state.cart.length > 0 && (
        <section className="mt-3 rounded-2xl border border-[#ECEAE4] bg-white p-4">
          <h2 className="text-[13px] font-extrabold">Bill Summary</h2>
          <div className="mt-3 space-y-3 text-[11px]">
            <div className="flex justify-between text-[#686B78]">
              <span>Item Subtotal</span>
              <span className="font-bold text-[#34363B]">
                {money(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#686B78]">
              <span>Taxes & Packing</span>
              <span className="font-bold text-[#34363B]">₹18</span>
            </div>
            <div className="flex justify-between text-[#686B78]">
              <span>Standard Delivery Fee</span>
              <span className="font-bold text-[#34363B]">₹25</span>
            </div>
            <div className="flex items-start justify-between gap-3 rounded-xl bg-[#E8F7F0] p-2.5 text-[#168456]">
              <span>
                Estimated Pool Refund{" "}
                <span className="block text-[9px] font-medium">
                  Right now; grows up to ₹20 (80%) as more students join before
                  cutoff.
                </span>
              </span>
              <span className="font-black">
                -₹{tier.refund} ({tier.refundPct}%)
              </span>
            </div>
            <div className="flex justify-between border-t border-[#F0EEE9] pt-3 text-[13px] font-black">
              <span>To Pay Now</span>
              <span>{money(total)}</span>
            </div>
          </div>
        </section>
      )}
      <div className="fixed bottom-[62px] left-1/2 z-30 w-[calc(100%-32px)] max-w-[398px] -translate-x-1/2">
        <button
          onClick={() => navigate("checkout")}
          disabled={!state.cart.length}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FC8019] py-3.5 text-[12px] font-extrabold text-white shadow-[0_10px_24px_rgba(252,128,25,0.3)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Continue to Checkout <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}

function CheckoutScreen({
  state,
  setState,
  navigate,
  selectedPool,
  setToast,
}: {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  navigate: (s: Screen) => void;
  selectedPool: string;
  setToast: (message: string) => void;
}) {
  const [payment, setPayment] = useState<PaymentMethod>("wallet");
  const [confirmed, setConfirmed] = useState(false);
  const pool =
    state.pools.find((item) => item.id === selectedPool) || state.pools[0];
  const tier = getPoolFeeBreakdown(pool.paid, pool.target);
  const restaurant = restaurants.find((item) => item.id === pool.restaurantId)!;
  const subtotal = state.cart.reduce((sum, item) => {
    const dish = dishes.find((entry) => entry.id === item.dishId);
    return sum + (dish ? dish.price * item.quantity : 0);
  }, 0);
  const total = subtotal + 18 + 25;
  const confirmOrder = () => {
    if (confirmed) return;
    const otp = String(Math.floor(1000 + Math.random() * 9000));
    setState((current) => {
      const updatedPool = current.pools.map((item) =>
        item.id === pool.id
          ? { ...item, paid: Math.min(item.target, item.paid + 1) }
          : item,
      );
      const nextOrder: Order = {
        id: `HD-${Math.floor(8000 + Math.random() * 999)}`,
        otp,
        restaurantId: restaurant.id,
        total,
        status: "active",
        date: "Today, 7:48 PM",
        saved: tier.refund,
      };
      return {
        ...current,
        wallet: payment === "wallet" ? current.wallet - total : current.wallet,
        pools: updatedPool,
        participants: {
          ...current.participants,
          [pool.id]: [
            ...(current.participants[pool.id] || []),
            { name: "Abhijnyan Das", room: "Room 204", time: "just now" },
          ],
        },
        activeOrder: nextOrder,
        cart: [],
        trackingStep: 2,
      };
    });
    setConfirmed(true);
    setToast("Order confirmed. Your handoff OTP is ready.");
    navigate("live-pool");
  };
  return (
    <div className="pb-20">
      <TopBar
        title="Individual Checkout"
        subtitle={`Abhijnyan's order • ${state.activeOrder?.id || "New order"}`}
        onBack={() => navigate("cart")}
        right={<Badge tone="amber">{pool.dropTime} Drop</Badge>}
      />
      <section className="rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-extrabold">Hostel Drop Details</h2>
          <span className="text-[10px] font-bold text-[#C85B00]">
            NIT Silchar
          </span>
        </div>
        <div className="mt-3 flex gap-2">
          <MapPin size={15} className="shrink-0 text-[#FC8019]" />
          <div>
            <p className="text-[11px] font-bold text-[#34363B]">
              Hall A • Main Gate Security Desk
            </p>
            <p className="mt-1 text-[9px] leading-relaxed text-[#888B92]">
              Scheduled Window: Today, {pool.dropTime} (Pool closes at 7:30 PM)
            </p>
          </div>
        </div>
      </section>
      <section className="mt-3 rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-extrabold">
            {restaurant.name} (Your Order)
          </h2>
          <span className="text-[10px] font-bold text-[#9A9CA2]">
            {state.cart.reduce((sum, item) => sum + item.quantity, 0)} items
          </span>
        </div>
        {state.cart.map((item) => {
          const dish = dishes.find((entry) => entry.id === item.dishId)!;
          return (
            <div
              key={item.dishId}
              className="mt-3 flex justify-between border-t border-[#F0EEE9] pt-3 text-[10px] text-[#575A62]"
            >
              <span>
                {item.quantity}× {dish.name}
              </span>
              <b className="text-[#34363B]">
                {money(item.quantity * dish.price)}
              </b>
            </div>
          );
        })}
      </section>
      <section className="mt-3 rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <h2 className="text-[13px] font-extrabold">Payment Breakdown</h2>
        <div className="mt-3 space-y-2.5 text-[11px]">
          <div className="flex justify-between text-[#686B78]">
            <span>Item Subtotal</span>
            <b>{money(subtotal)}</b>
          </div>
          <div className="flex justify-between text-[#686B78]">
            <span>Taxes & Packing</span>
            <b>₹18</b>
          </div>
          <div className="flex justify-between text-[#686B78]">
            <span>Standard Delivery Fee</span>
            <b>₹25</b>
          </div>
          <div className="flex justify-between gap-3 rounded-lg bg-[#E8F7F0] p-2 text-[#168456]">
            <span>
              Estimated Pool Refund
              <span className="mt-1 block text-[9px] font-medium">
                Right now; grows up to ₹20 (80%) as more students join before
                cutoff.
              </span>
            </span>
            <b className="shrink-0">
              -₹{tier.refund} ({tier.refundPct}%)
            </b>
          </div>
          <div className="flex justify-between border-t border-[#F0EEE9] pt-3 text-[13px] font-black">
            <span>Total Payable Now</span>
            <span>{money(total)}</span>
          </div>
        </div>
      </section>
      <section className="mt-3">
        <h2 className="mb-2 px-1 text-[13px] font-extrabold">
          Select Payment Method
        </h2>
        <div className="space-y-2">
          {(
            [
              [
                "upi",
                "UPI (GPay / PhonePe)",
                "Tiered pool refund up to ₹20 (80%) as students join",
                Ticket,
              ],
              [
                "wallet",
                "HostelDrop Campus Wallet",
                `Balance: ${money(state.wallet)} • Refundable commitment hold`,
                Wallet,
              ],
              [
                "card",
                "Debit / Credit Card",
                "Visa, Mastercard, RuPay",
                CreditCard,
              ],
            ] as Array<[PaymentMethod, string, string, typeof Wallet]>
          ).map(([value, label, text, Icon]) => (
            <button
              key={value}
              onClick={() => setPayment(value)}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border bg-white p-3 text-left transition",
                payment === value
                  ? "border-[#FC8019] bg-[#FFF8F2]"
                  : "border-[#ECEAE4]",
              )}
            >
              <span
                className={cn(
                  "grid h-5 w-5 place-items-center rounded-full border",
                  payment === value ? "border-[#FC8019]" : "border-[#C8C9CD]",
                )}
              >
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    payment === value ? "bg-[#FC8019]" : "bg-transparent",
                  )}
                />
              </span>
              <Icon
                size={16}
                className={
                  payment === value ? "text-[#FC8019]" : "text-[#7E8188"
                }
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold text-[#34363B]">
                  {label}
                </span>
                <span className="mt-1 block text-[9px] text-[#8B8D94]">
                  {text}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>
      <div className="fixed bottom-[62px] left-1/2 z-30 w-[calc(100%-32px)] max-w-[398px] -translate-x-1/2">
        <button
          onClick={confirmOrder}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FC8019] py-3.5 text-[12px] font-extrabold text-white shadow-[0_10px_24px_rgba(252,128,25,0.3)]"
        >
          Confirm Individual Order • {money(total)} <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}

function LivePoolScreen({
  state,
  setState,
  navigate,
  setToast,
  selectedPool,
}: {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  navigate: (s: Screen) => void;
  setToast: (message: string) => void;
  selectedPool: string;
}) {
  const pool =
    state.pools.find((item) => item.id === selectedPool) || state.pools[0];
  const restaurant = restaurants.find((item) => item.id === pool.restaurantId)!;
  const liveCount =
    state.poolMode === "qualified"
      ? 6
      : state.poolMode === "missed"
        ? 4
        : Math.max(1, Math.min(6, state.livePoolPaid ?? pool.paid));
  const tier = getPoolFeeBreakdown(liveCount, 6);

  const simulate = () => {
    const prevCount = liveCount;
    if (prevCount >= 6) {
      setState((current) => ({
        ...current,
        poolMode: "qualified",
        livePoolPaid: 6,
      }));
      setToast("Pool is already full at MAX 80% refund (₹20).");
      return;
    }

    const nextCount = prevCount + 1;
    const prevTier = getPoolFeeBreakdown(prevCount, 6);
    const nextTier = getPoolFeeBreakdown(nextCount, 6);
    const delta = Math.max(0, nextTier.refund - prevTier.refund);
    const friendNames = ["Riya S.", "Arjun M.", "Sneha K.", "Dev R.", "Neha P."];
    const friendName = friendNames[(nextCount - 1) % friendNames.length];
    const toastMsg =
      nextCount === 6
        ? `Pool full (6/6)! Fee dropped to ₹${nextTier.effectiveFee}, +₹${delta} refund (80% MAX).`
        : `${friendName} joined (${nextCount}/6)! Fee now ₹${nextTier.effectiveFee} (+₹${delta} refund, ${nextTier.refundPct}%).`;

    setState((current) => ({
      ...current,
      livePoolPaid: nextCount,
      poolMode: nextCount === 6 ? "qualified" : "closing",
      wallet: current.wallet + delta,
      cashbackEarned: (current.cashbackEarned ?? 0) + delta,
      pools: current.pools.map((item) =>
        item.id === pool.id ? { ...item, paid: nextCount } : item,
      ),
      participants: {
        ...current.participants,
        [pool.id]: [
          {
            name: friendName,
            room: `Room ${200 + nextCount * 11}`,
            time: "just now",
          },
          ...(current.participants[pool.id] || []),
        ],
      },
    }));
    setToast(toastMsg);
  };

  const resetToTwo = () => {
    setState((current) => ({
      ...current,
      livePoolPaid: 2,
      poolMode: "closing",
      pools: current.pools.map((item) =>
        item.id === pool.id ? { ...item, paid: 2 } : item,
      ),
    }));
    setToast("Reset pool to 2/6 (20% refund / ₹5 cashback).");
  };

  const invite = async () => {
    try {
      await navigator.clipboard.writeText(
        "Join my Hall A HostelDrop pool before 7:30 PM to lower everyone's delivery fee up to 80%.",
      );
    } catch {
      /* clipboard can be unavailable in preview */
    }
    setToast("Invite link copied for Hall A friends.");
  };

  return (
    <div>
      <TopBar
        title="My Live Pool"
        subtitle={`${restaurant.name} • Hall A • ${pool.dropTime} Drop`}
        right={
          <Badge
            tone={
              state.poolMode === "qualified"
                ? "green"
                : state.poolMode === "missed"
                  ? "amber"
                  : "amber"
            }
          >
            {state.poolMode === "qualified"
              ? "QUALIFIED"
              : state.poolMode === "missed"
                ? "MISSED"
                : "CLOSING"}
          </Badge>
        }
      />
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#F1EEE8] p-1">
        {(
          [
            ["closing", `Closing (${state.livePoolPaid ?? 5}/6)`],
            ["qualified", "Qualified (6/6)"],
            ["missed", "Missed (4/6)"],
          ] as Array<[PoolMode, string]>
        ).map(([mode, label]) => (
          <button
            key={mode}
            onClick={() =>
              setState((current) => ({
                ...current,
                poolMode: mode,
                livePoolPaid:
                  mode === "qualified"
                    ? 6
                    : mode === "missed"
                      ? 4
                      : Math.min(5, current.livePoolPaid || 5),
              }))
            }
            className={cn(
              "rounded-lg px-1 py-2 text-[9px] font-extrabold transition",
              state.poolMode === mode
                ? "bg-white text-[#FC8019] shadow-sm"
                : "text-[#85878E]",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <section className="mt-3 rounded-2xl border border-[#ECEAE4] bg-white p-4 text-center shadow-[0_6px_20px_rgba(42,30,16,0.04)]">
        <div
          className="mx-auto grid h-32 w-32 place-items-center rounded-full"
          style={{
            background: `conic-gradient(#FC8019 ${(liveCount / 6) * 100}%, #F6E7D7 0)`,
          }}
        >
          <div className="grid h-24 w-24 place-items-center rounded-full bg-white">
            <div>
              <p className="text-[22px] font-black text-[#1C1C1C]">
                {liveCount} / 6
              </p>
              <p className="text-[9px] font-bold text-[#85878E]">paid orders</p>
            </div>
          </div>
        </div>

        {/* Live Fee & Cashback Stats */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[#FAF9F6] p-2.5 text-center">
          <div>
            <p className="text-[9px] font-semibold text-[#85878E]">Fee Now</p>
            <p className="text-[13px] font-black text-[#1C1C1C]">
              {money(tier.effectiveFee)}
            </p>
            <p className="text-[8px] text-[#989AA0] line-through">₹25</p>
          </div>
          <div className="border-x border-[#ECEAE4]">
            <p className="text-[9px] font-semibold text-[#85878E]">Refund</p>
            <p className="text-[13px] font-black text-[#168456]">
              {money(tier.refund)}
            </p>
            <p className="text-[8px] font-bold text-[#168456]">
              {tier.refundPct}% back
            </p>
          </div>
          <div>
            <p className="text-[9px] font-semibold text-[#85878E]">Max Cap</p>
            <p className="text-[13px] font-black text-[#C85B00]">
              {money(tier.maxRefund)}
            </p>
            <p className="text-[8px] font-bold text-[#C85B00]">
              {tier.maxPct}% at 6/6
            </p>
          </div>
        </div>

        {/* Dynamic % Refund Bar & 6-Step Graph */}
        <div className="mt-3 rounded-xl border border-[#F0EEE9] bg-[#FAF9F6] p-3 text-left">
          <div className="flex items-center justify-between text-[10px] font-extrabold">
            <span className="text-[#1C1C1C]">Dynamic Fee Refund Meter</span>
            <span className="text-[#168456]">
              {tier.refundPct}% refunded ({money(tier.refund)})
            </span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#E8E4DC]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FC8019] to-[#1BA672] transition-all duration-500"
              style={{ width: `${(tier.refundPct / tier.maxPct) * 100}%` }}
            />
          </div>
          <div className="mt-3 grid grid-cols-6 gap-1 text-center">
            {[1, 2, 3, 4, 5, 6].map((n) => {
              const stepTier = getPoolFeeBreakdown(n, 6);
              const reached = n <= liveCount;
              const isCurrent = n === liveCount;
              return (
                <div key={n} className="flex flex-col items-center gap-1">
                  <div className="flex h-10 w-full items-end rounded-md bg-[#EFECE6] p-0.5">
                    <div
                      className={cn(
                        "w-full rounded-sm transition-all duration-300",
                        isCurrent
                          ? "bg-[#1BA672]"
                          : reached
                            ? "bg-[#FC8019]"
                            : "bg-[#D5D1C8]",
                      )}
                      style={{
                        height: `${Math.max(12, (stepTier.refundPct / tier.maxPct) * 100)}%`,
                      }}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-[8px] font-bold",
                      isCurrent ? "text-[#168456]" : "text-[#686B78]",
                    )}
                  >
                    {stepTier.refundPct}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {state.poolMode === "closing" && (
          <div className="mt-3 rounded-xl bg-[#FFF4D8] px-3 py-2.5 text-[11px] font-extrabold text-[#A86600]">
            {liveCount}/6 confirmed • {6 - liveCount} more for MAX {tier.maxPct}
            % refund!
          </div>
        )}
        {state.poolMode === "qualified" && (
          <div className="mt-3 rounded-xl bg-[#E8F7F0] px-3 py-2.5 text-[11px] font-extrabold text-[#168456]">
            Pool Full! Max ₹20 (80%) Swiggy Money Refund Unlocked
          </div>
        )}
        {state.poolMode === "missed" && (
          <div className="mt-3 rounded-xl bg-[#FFF4D8] px-3 py-2.5 text-[11px] font-extrabold text-[#A86600]">
            Cutoff Reached at 4/6 • {money(tier.refund)} ({tier.refundPct}%)
            Partial Cashback Kept
          </div>
        )}

        <p className="mt-2.5 text-[10px] text-[#7F8188]">
          {state.poolMode === "qualified"
            ? "Maximum tier refund credited to your Swiggy Money wallet."
            : state.poolMode === "missed"
              ? "Your partial refund is protected, or choose a fallback below."
              : "09:42 remaining • Every join lowers everyone's fee"}
        </p>

        {liveCount < 6 && (
          <button
            onClick={simulate}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FC8019] py-3 text-[11px] font-extrabold text-white"
          >
            <Users size={14} />+ Simulate Friend Join
          </button>
        )}
        {liveCount > 2 && (
          <button
            onClick={resetToTwo}
            className="mt-2 w-full rounded-xl border border-[#E6E2DB] py-2 text-[10px] font-bold text-[#686B78]"
          >
            Reset Pool to 2/6 (Replay 20% → 80% Meter)
          </button>
        )}

        {state.poolMode === "missed" && (
          <div className="mt-4 grid gap-2">
            <button
              onClick={() => {
                setState((current) => ({ ...current, poolMode: "closing" }));
                setToast("Your order switched to solo delivery.");
              }}
              className="rounded-xl bg-[#FC8019] py-3 text-[11px] font-extrabold text-white"
            >
              Switch to Solo Order (Standard Fee)
            </button>
            <button
              onClick={() => {
                setState((current) => ({ ...current, activeOrder: null }));
                setToast(
                  "Pool exited. Your commitment hold is fully refunded.",
                );
                navigate("orders");
              }}
              className="rounded-xl border border-[#E6E2DB] py-3 text-[11px] font-extrabold text-[#555962]"
            >
              Exit Pool Free (Full Refund)
            </button>
          </div>
        )}
      </section>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          onClick={invite}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FFF0E2] py-3 text-[10px] font-extrabold text-[#C85B00]"
        >
          <Copy size={13} />
          Invite Hall A Friends
        </button>
        <button
          onClick={() => navigate("tracking")}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-[#ECEAE4] bg-white py-3 text-[10px] font-extrabold text-[#555962]"
        >
          <PackageCheck size={13} />
          Track My Order
        </button>
      </div>

      <section className="mt-4 rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <SectionTitle title="Live Pool Activity" />
        <div className="space-y-3">
          {[
            {
              name: "You (Abhijnyan D.)",
              action: "joined & paid",
              time: "just now",
            },
            ...(state.participants[pool.id] || [])
              .slice(0, 4)
              .map((person) => ({
                name: `${person.name} (${person.room.replace("Room ", "R")})`,
                action: "paid",
                time: person.time,
              })),
          ].map((event, index) => (
            <div
              key={`${event.name}-${index}`}
              className="flex items-center justify-between border-b border-[#F0EEE9] pb-2.5 text-[10px] last:border-0 last:pb-0"
            >
              <span className="font-bold text-[#4C4F56]">
                {event.name}{" "}
                <span className="font-medium text-[#8B8D94]">
                  {event.action}
                </span>
              </span>
              <span
                className={
                  index === 0 ? "font-bold text-[#1BA672]" : "text-[#989AA0]"
                }
              >
                {event.time}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function TrackingScreen({
  state,
  setState,
  navigate,
}: {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  navigate: (s: Screen) => void;
}) {
  const order = state.activeOrder || initialState.activeOrder!;
  const restaurant = restaurants.find(
    (item) => item.id === order.restaurantId,
  )!;
  const steps = [
    {
      title: "Pool Qualified (6/6)",
      text: "Individual payment verified",
      time: "7:48 PM",
    },
    {
      title: "Restaurant Preparing",
      text: `${restaurant.name} is preparing your order`,
      time: "8:01 PM",
    },
    {
      title: "Batch Dispatched (Route Run)",
      text: "6 separate Hall A bags being grouped for dispatch",
      time: "In Progress",
    },
    {
      title: "Arrived at Hall A Security Desk",
      text: "Scheduled 8:30 PM",
      time: "Upcoming",
    },
    {
      title: "Delivered via OTP / QR",
      text: `Verify with OTP ${order.otp}`,
      time: "Upcoming",
    },
  ];
  return (
    <div>
      <TopBar
        title={`Order #${order.id}`}
        subtitle={`${restaurant.name} • 8:30 PM Hall A Drop`}
        onBack={() => navigate("orders")}
        right={<Badge tone="green">On Time</Badge>}
      />
      <section className="rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.08em] text-[#D7680D]">
              Individual handoff OTP
            </p>
            <p className="mt-1 text-[29px] font-black tracking-[0.18em] text-[#1C1C1C]">
              {order.otp}
            </p>
            <p className="mt-1 max-w-[190px] text-[9px] leading-relaxed text-[#878A91]">
              Show at Hall A Main Gate Security Desk to collect your sealed bag.
            </p>
          </div>
          <div className="grid h-20 w-20 place-items-center rounded-xl bg-[#F7F7F5] text-[#1C1C1C]">
            <QrCode size={55} strokeWidth={1.3} />
          </div>
        </div>
      </section>
      <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#ECEAE4] bg-white p-3.5">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-[#FFF0E2] text-[#FC8019]">
          <MapPin size={18} />
        </div>
        <div className="flex-1">
          <p className="text-[11px] font-extrabold text-[#34363B]">
            Hall A Main Gate Security Desk
          </p>
          <p className="mt-1 text-[9px] text-[#8C8E95]">
            ETA: 8:28 PM • Rider: Bikash Das
          </p>
        </div>
        <ChevronRight size={15} className="text-[#B0B1B5]" />
      </div>
      <section className="mt-3 rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[13px] font-extrabold">Batch & Order Status</h2>
          <button
            onClick={() =>
              setState((current) => ({
                ...current,
                trackingStep: Math.min(4, current.trackingStep + 1),
              }))
            }
            className="rounded-lg bg-[#FFF0E2] px-2.5 py-1.5 text-[10px] font-extrabold text-[#C85B00]"
          >
            Advance Status
          </button>
        </div>
        <div className="space-y-0">
          {steps.map((step, index) => {
            const done = index < state.trackingStep;
            const current = index === state.trackingStep;
            return (
              <div
                key={step.title}
                className="relative flex gap-3 pb-5 last:pb-0"
              >
                <div
                  className={cn(
                    "relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full",
                    done
                      ? "bg-[#1BA672] text-white"
                      : current
                        ? "bg-[#FC8019] text-white"
                        : "bg-[#F0F0ED] text-[#A5A7AC]",
                  )}
                >
                  {done ? (
                    <Check size={13} />
                  ) : current ? (
                    <Clock3 size={12} />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "absolute left-3 top-6 h-[calc(100%-12px)] w-px",
                      done ? "bg-[#75C8A8]" : "bg-[#ECEAE4]",
                    )}
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={cn(
                        "text-[11px] font-extrabold",
                        done
                          ? "text-[#168456]"
                          : current
                            ? "text-[#C85B00]"
                            : "text-[#5E6169]",
                      )}
                    >
                      {step.title}
                    </p>
                    <span className="text-[9px] font-bold text-[#989AA0]">
                      {step.time}
                    </span>
                  </div>
                  <p className="mt-1 text-[9px] leading-relaxed text-[#96989F]">
                    {step.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <button
        onClick={() => navigate("orders")}
        className="mt-3 w-full rounded-xl border border-[#ECEAE4] bg-white py-3 text-[11px] font-extrabold text-[#555962]"
      >
        View All My Orders
      </button>
    </div>
  );
}

function OrdersScreen({
  state,
  navigate,
  setToast,
}: {
  state: AppState;
  navigate: (s: Screen) => void;
  setToast: (message: string) => void;
}) {
  const [receipt, setReceipt] = useState<Order | null>(null);
  const active = state.activeOrder;
  const restaurantFor = (order: Order) =>
    restaurants.find((item) => item.id === order.restaurantId)!;
  return (
    <div>
      <TopBar title="My Orders" subtitle="Individual receipts & pool status" />
      <SectionTitle title="Active Order" />
      {active ? (
        <div className="rounded-2xl border border-[#ECEAE4] bg-white p-4 shadow-[0_6px_20px_rgba(42,30,16,0.04)]">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[15px] font-extrabold text-[#1C1C1C]">
                {restaurantFor(active).name}
              </p>
              <p className="mt-1 text-[9px] text-[#8B8D94]">
                Order #{active.id} • 8:30 PM Hall A Drop
              </p>
            </div>
            <Badge tone="amber">Preparing</Badge>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-xl bg-[#FAF9F6] p-3">
            <span className="text-[10px] font-bold text-[#70737B]">
              Paid: {money(active.total)}
            </span>
            <span className="text-[10px] font-extrabold text-[#1BA672]">
              {money(active.saved)} refund pending
            </span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              onClick={() => setReceipt(active)}
              className="rounded-xl border border-[#ECEAE4] py-2.5 text-[10px] font-extrabold text-[#555962]"
            >
              View Receipt
            </button>
            <button
              onClick={() => navigate("tracking")}
              className="rounded-xl bg-[#FC8019] py-2.5 text-[10px] font-extrabold text-white"
            >
              Track Order
            </button>
          </div>
        </div>
      ) : (
        <EmptyState
          title="No active orders"
          text="Join a pool and place your next meal order."
          action="Explore pools"
          onAction={() => navigate("explore")}
        />
      )}
      <div className="mt-6">
        <SectionTitle title="Previous Orders" />
        {state.pastOrders.map((order) => (
          <div
            key={order.id}
            className="mb-3 rounded-2xl border border-[#ECEAE4] bg-white p-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[13px] font-extrabold">
                  {restaurantFor(order).name}
                </p>
                <p className="mt-1 text-[9px] text-[#898B92]">
                  {order.date} • #{order.id}
                </p>
              </div>
              <Badge tone="green">Delivered</Badge>
            </div>
            <div className="mt-3 flex justify-between text-[10px] font-medium text-[#6E7179]">
              <span>Net paid: {money(order.total)}</span>
              <span className="font-extrabold text-[#1BA672]">
                ₹{order.saved} saved
              </span>
            </div>
            <button
              onClick={() =>
                setToast(
                  `Reorder from ${restaurantFor(order).name} is ready to browse.`,
                )
              }
              className="mt-3 w-full rounded-xl border border-[#ECEAE4] py-2 text-[10px] font-extrabold text-[#FC8019]"
            >
              Reorder
            </button>
          </div>
        ))}
      </div>
      {receipt && (
        <Modal title="Order Receipt" onClose={() => setReceipt(null)}>
          <div className="rounded-xl bg-[#FAF9F6] p-3">
            <p className="text-[13px] font-extrabold">
              {restaurantFor(receipt).name}
            </p>
            <p className="mt-1 text-[10px] text-[#898B92]">
              Order #{receipt.id} • {receipt.date}
            </p>
          </div>
          <div className="mt-4 space-y-3 text-[11px]">
            <div className="flex justify-between">
              <span>Meal subtotal</span>
              <b>{money(receipt.total - 43)}</b>
            </div>
            <div className="flex justify-between">
              <span>Taxes & delivery</span>
              <b>₹43</b>
            </div>
            <div className="flex justify-between border-t border-[#ECEAE4] pt-3 font-black">
              <span>Total paid</span>
              <span>{money(receipt.total)}</span>
            </div>
            <div className="rounded-xl bg-[#E8F7F0] p-3 text-[10px] font-bold text-[#168456]">
              Pooling credit: ₹{receipt.saved} returned to wallet after
              qualification.
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function ProfileScreen({
  state,
  setState,
  setToast,
}: {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  setToast: (message: string) => void;
}) {
  return (
    <div>
      <TopBar
        title="Profile"
        subtitle="NIT Silchar student account"
        right={
          <button
            onClick={() =>
              setToast("Settings are already saved for this demo.")
            }
            className="grid h-9 w-9 place-items-center rounded-full border border-[#ECEAE4] bg-white text-[#6B6E76]"
          >
            <Settings size={16} />
          </button>
        }
      />
      <section className="flex items-center gap-3 rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-[#FFE5CE] text-[#C85B00]">
          <UserRound size={23} />
        </div>
        <div>
          <h2 className="text-[15px] font-extrabold">Abhijnyan Das</h2>
          <p className="mt-1 text-[10px] text-[#777A83]">
            B.Tech CSE • NIT Silchar
          </p>
          <Badge tone="orange">Hall A • Room 204</Badge>
        </div>
      </section>
      <section className="mt-3 rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <h2 className="text-[13px] font-extrabold">
          Hostel & Saved Drop Point
        </h2>
        <div className="mt-3 flex gap-2">
          <MapPin size={15} className="text-[#FC8019]" />
          <div>
            <p className="text-[11px] font-bold">Hall A (Boys Hostel 1)</p>
            <p className="mt-1 text-[9px] text-[#898B92]">
              Saved Drop Point: Main Gate Security Desk
            </p>
          </div>
        </div>
      </section>
      <section className="mt-3 rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <h2 className="text-[13px] font-extrabold">Payment Preferences</h2>
        <div className="mt-3 flex items-center justify-between border-b border-[#F0EEE9] pb-3">
          <div className="flex items-center gap-2">
            <Wallet size={15} className="text-[#FC8019]" />
            <div>
              <p className="text-[11px] font-bold">Campus Wallet</p>
              <p className="mt-1 text-[9px] text-[#8D9097]">
                Refundable commitment holds
              </p>
              <p className="mt-1 text-[9px] text-[#A0A2A8]">
                Total pool cashback earned: {money(state.cashbackEarned ?? 0)}
              </p>
            </div>
          </div>
          <span className="text-[13px] font-black text-[#1C1C1C]">
            {money(state.wallet)}
          </span>
        </div>
        <button
          onClick={() => {
            setState((current) => ({
              ...current,
              wallet: current.wallet + 100,
            }));
            setToast("₹100 added to your Campus Wallet.");
          }}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FFF0E2] py-2.5 text-[10px] font-extrabold text-[#C85B00]"
        >
          <Plus size={13} />
          Add ₹100
        </button>
      </section>
      <section className="mt-3 rounded-2xl border border-[#ECEAE4] bg-white p-4">
        <h2 className="text-[13px] font-extrabold">Support & Settings</h2>
        {[
          ["Pool Qualification Alerts", Bell],
          ["8:30 PM Drop Reminders", Clock3],
          ["Campus Support Desk", CircleHelp],
        ].map(([label, Icon]) => (
          <button
            key={String(label)}
            onClick={() => setToast(`${String(label)} preferences are on.`)}
            className="flex w-full items-center justify-between border-b border-[#F0EEE9] py-3 last:border-0"
          >
            <span className="flex items-center gap-2 text-[10px] font-bold text-[#5E6169]">
              <Icon size={14} className="text-[#8D9097]" />
              {String(label)}
            </span>
            <span className="text-[10px] font-extrabold text-[#FC8019]">
              {label === "Campus Support Desk" ? "Help & FAQs" : "On"}
            </span>
          </button>
        ))}
      </section>
    </div>
  );
}

function SearchScreen({
  state,
  navigate,
  setSelectedPool,
}: {
  state: AppState;
  navigate: (s: Screen) => void;
  setSelectedPool: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const normalized = query.toLowerCase().trim();
  const matchingRestaurants = restaurants.filter((restaurant) =>
    `${restaurant.name} ${restaurant.cuisine}`
      .toLowerCase()
      .includes(normalized),
  );
  const matchingDishes = dishes.filter((dish) =>
    `${dish.name} ${dish.description}`.toLowerCase().includes(normalized),
  );
  const matchingPools = state.pools.filter((pool) => {
    const restaurant = restaurants.find(
      (item) => item.id === pool.restaurantId,
    )!;
    return `${restaurant.name} ${restaurant.cuisine} ${pool.meal}`
      .toLowerCase()
      .includes(normalized);
  });
  return (
    <div>
      <TopBar
        title="Search"
        subtitle="Find food and open pools near Hall A"
        onBack={() => navigate("home")}
      />
      <div className="flex items-center gap-2 rounded-2xl border border-[#FC8019] bg-white px-4 py-3">
        <SearchIcon size={16} className="text-[#FC8019]" />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search for food or restaurants"
          className="w-full bg-transparent text-xs outline-none placeholder:text-[#A1A3AA]"
        />
        {query && (
          <button onClick={() => setQuery("")}>
            <X size={15} className="text-[#9A9CA2]" />
          </button>
        )}
      </div>
      {!query && (
        <div className="mt-5">
          <SectionTitle title="Recent Searches" action="Clear" />
          <div className="flex flex-wrap gap-2">
            {["Biryani", "Campus Bites", "Paneer Roll", "Momos"].map((item) => (
              <button
                key={item}
                onClick={() => setQuery(item)}
                className="rounded-full bg-white px-3 py-2 text-[10px] font-bold text-[#686B78] ring-1 ring-[#ECEAE4]"
              >
                {item}
              </button>
            ))}
          </div>
          <SectionTitle title="Trending in Hall A" />
          <div className="flex flex-wrap gap-2">
            {[
              "Chicken Dum Biryani",
              "Late Night Chai",
              "Cheese Burst Pizza",
              "Masala Dosa",
            ].map((item) => (
              <button
                key={item}
                onClick={() => setQuery(item)}
                className="rounded-full bg-[#FFF0E2] px-3 py-2 text-[10px] font-bold text-[#C85B00]"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
      {query && (
        <div className="mt-5 space-y-5">
          <section>
            <SectionTitle
              title="Open Hall A Pools"
              action={`${matchingPools.length} found`}
            />
            {matchingPools.map((pool) => {
              const restaurant = restaurants.find(
                (item) => item.id === pool.restaurantId,
              )!;
              const tier = getPoolFeeBreakdown(pool.paid, pool.target);
              return (
                <button
                  key={pool.id}
                  onClick={() => {
                    setSelectedPool(pool.id);
                    navigate("pool-details");
                  }}
                  className="mb-2 flex w-full items-center gap-3 rounded-2xl border border-[#ECEAE4] bg-white p-2.5 text-left"
                >
                  <FoodImage
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="h-14 w-14 rounded-xl"
                  />
                  <div className="flex-1">
                    <p className="text-[11px] font-extrabold">
                      {restaurant.name}
                    </p>
                    <p className="mt-1 text-[9px] text-[#85878E]">
                      {pool.paid}/{pool.target} paid • {pool.dropTime} Drop
                    </p>
                    <p className="mt-1 text-[9px] font-bold text-[#FC8019]">
                      Now {tier.refundPct}% ({money(tier.refund)}) • Up to 80%
                    </p>
                  </div>
                  <ChevronRight size={14} className="text-[#9A9CA2]" />
                </button>
              );
            })}
          </section>
          <section>
            <SectionTitle title="Matching Dishes" />
            {matchingDishes.slice(0, 5).map((dish) => {
              const restaurant = restaurants.find(
                (item) => item.id === dish.restaurantId,
              )!;
              return (
                <button
                  key={dish.id}
                  onClick={() => {
                    const pool = state.pools.find(
                      (item) => item.restaurantId === dish.restaurantId,
                    );
                    if (pool) setSelectedPool(pool.id);
                    navigate("menu");
                  }}
                  className="flex w-full items-center gap-3 border-b border-[#ECEAE4] py-3 text-left"
                >
                  <FoodImage
                    src={dish.image}
                    alt={dish.name}
                    className="h-12 w-12 rounded-xl"
                  />
                  <div className="flex-1">
                    <p className="text-[11px] font-extrabold">{dish.name}</p>
                    <p className="mt-1 text-[9px] text-[#85878E]">
                      {restaurant.name} • {money(dish.price)}
                    </p>
                  </div>
                  <ChevronRight size={14} className="text-[#9A9CA2]" />
                </button>
              );
            })}
          </section>
          <section>
            <SectionTitle title="Restaurants" />
            {matchingRestaurants.map((restaurant) => (
              <button
                key={restaurant.id}
                onClick={() => {
                  const pool = state.pools.find(
                    (item) => item.restaurantId === restaurant.id,
                  );
                  if (pool) setSelectedPool(pool.id);
                  navigate(pool ? "menu" : "explore");
                }}
                className="flex w-full items-center gap-3 border-b border-[#ECEAE4] py-3 text-left"
              >
                <FoodImage
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="h-12 w-12 rounded-xl"
                />
                <div className="flex-1">
                  <p className="text-[11px] font-extrabold">
                    {restaurant.name}
                  </p>
                  <p className="mt-1 text-[9px] text-[#85878E]">
                    {restaurant.cuisine}
                  </p>
                </div>
                <ChevronRight size={14} className="text-[#9A9CA2]" />
              </button>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}

function CreatePoolScreen({
  setState,
  navigate,
  setSelectedPool,
  setToast,
}: {
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  navigate: (s: Screen) => void;
  setSelectedPool: (id: string) => void;
  setToast: (message: string) => void;
}) {
  const [hall, setHall] = useState("Hall A");
  const [restaurantId, setRestaurantId] = useState("night-owl");
  const [meal, setMeal] = useState<MealWindow>("Dinner");
  const [dropPoint, setDropPoint] = useState("Main Gate Security Desk");
  const [advancePool, setAdvancePool] = useState(false);
  const restaurant = restaurants.find((item) => item.id === restaurantId)!;
  const create = () => {
    const id = `pool-${Date.now()}`;
    const pool: Pool = {
      id,
      restaurantId,
      meal,
      dropTime:
        meal === "Lunch"
          ? "1:00 PM"
          : meal === "Dinner"
            ? "8:30 PM"
            : "11:15 PM",
      dropPoint: `Hall A ${dropPoint}`,
      paid: 1,
      target: 6,
      minutesLeft: advancePool ? 1440 : 90,
      createdBy: "Abhijnyan Das",
    };
    setState((current) => ({
      ...current,
      pools: [pool, ...current.pools],
      participants: {
        ...current.participants,
        [id]: [{ name: "Abhijnyan Das", room: "Room 204", time: "just now" }],
      },
    }));
    setSelectedPool(id);
    setToast("Your delivery pool is live.");
    navigate("pool-details");
  };
  return (
    <div className="pb-4">
      <TopBar
        title="Create Delivery Pool"
        subtitle="Start a shared Hall A delivery"
        onBack={() => navigate("explore")}
        right={<Badge>Hostel Pool</Badge>}
      />
      <section className="flex items-center gap-3 rounded-2xl border border-[#ECEAE4] bg-white p-3">
        <FoodImage
          src={restaurant.image}
          alt={restaurant.name}
          className="h-16 w-16 rounded-xl"
        />
        <div>
          <p className="text-[10px] font-bold text-[#C85B00]">
            Selected Restaurant
          </p>
          <h2 className="mt-1 text-[14px] font-extrabold">{restaurant.name}</h2>
          <p className="mt-1 text-[9px] text-[#85878E]">{restaurant.cuisine}</p>
        </div>
      </section>
      <FormSection title="Hostel / Block">
        <div className="grid grid-cols-4 gap-2">
          {["Hall A", "BH-1", "BH-2", "GH-1"].map((item) => (
            <button
              key={item}
              onClick={() => setHall(item)}
              className={cn(
                "rounded-xl border px-2 py-2.5 text-[10px] font-bold",
                hall === item
                  ? "border-[#FC8019] bg-[#FFF0E2] text-[#C85B00]"
                  : "border-[#ECEAE4] bg-white text-[#777A83]",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </FormSection>
      <FormSection title="Restaurant">
        <div className="relative">
          <select
            value={restaurantId}
            onChange={(event) => setRestaurantId(event.target.value)}
            className="w-full appearance-none rounded-xl border border-[#ECEAE4] bg-white px-3 py-3 text-[11px] font-bold text-[#34363B] outline-none"
          >
            {restaurants.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
          <ChevronDown
            size={15}
            className="pointer-events-none absolute right-3 top-3.5 text-[#8D9097]"
          />
        </div>
      </FormSection>
      <FormSection title="Scheduled Drop Window">
        <div className="grid grid-cols-3 gap-2">
          {(["Lunch", "Dinner", "Late Night"] as MealWindow[]).map((item) => (
            <button
              key={item}
              onClick={() => setMeal(item)}
              className={cn(
                "rounded-xl border px-2 py-2.5 text-[10px] font-bold",
                meal === item
                  ? "border-[#FC8019] bg-[#FFF0E2] text-[#C85B00]"
                  : "border-[#ECEAE4] bg-white text-[#777A83]",
              )}
            >
              {item}
              <span className="mt-1 block text-[9px] font-medium">
                {item === "Lunch"
                  ? "1:00 PM"
                  : item === "Dinner"
                    ? "8:30 PM"
                    : "11:15 PM"}
              </span>
            </button>
          ))}
        </div>
        <button
          onClick={() => {
            setAdvancePool((current) => !current);
            setMeal("Dinner");
          }}
          className={cn(
            "mt-3 flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left",
            advancePool
              ? "border-[#FC8019] bg-[#FFF8F2]"
              : "border-[#ECEAE4] bg-white",
          )}
        >
          <span>
            <span className="block text-[10px] font-extrabold text-[#34363B]">
              Tomorrow Dinner (Advance Pool)
            </span>
            <span className="mt-1 block text-[9px] text-[#8B8D94]">
              Create more than 90 minutes ahead and lock dinner early.
            </span>
          </span>
          {advancePool && <Check size={14} className="text-[#FC8019]" />}
        </button>
        <p className="mt-2 text-[9px] leading-relaxed text-[#8B8D94]">
          Pools lock at T-60 mins. Standard windows are available when scheduled
          at least 90 minutes ahead.
        </p>
      </FormSection>
      <FormSection title="Hostel Drop Point">
        <div className="space-y-2">
          {["Main Gate Security Desk", "Hostel Lobby Reception"].map((item) => (
            <button
              key={item}
              onClick={() => setDropPoint(item)}
              className={cn(
                "flex w-full items-center gap-2 rounded-xl border px-3 py-3 text-left",
                dropPoint === item
                  ? "border-[#FC8019] bg-[#FFF8F2]"
                  : "border-[#ECEAE4] bg-white",
              )}
            >
              <MapPin
                size={14}
                className={
                  dropPoint === item ? "text-[#FC8019]" : "text-[#898B92"
                }
              />
              <span>
                <span className="block text-[10px] font-bold text-[#34363B]">
                  {item}
                </span>
                <span className="mt-1 block text-[9px] text-[#8B8D94]">
                  {item === "Main Gate Security Desk"
                    ? "Designated rider handoff point"
                    : "Ground floor common entrance"}
                </span>
              </span>
              {dropPoint === item && (
                <Check size={14} className="ml-auto text-[#FC8019]" />
              )}
            </button>
          ))}
        </div>
      </FormSection>
      <section className="mt-4 rounded-2xl border border-[#F3D5BC] bg-[#FFF6EC] p-4">
        <div className="flex items-center gap-2">
          <Gift size={16} className="text-[#FC8019]" />
          <h2 className="text-[13px] font-extrabold">Pool Rules & Cutoff</h2>
        </div>
        <p className="mt-3 text-[10px] leading-relaxed text-[#775F4D]">
          Target: 6 paid orders from {hall} before cutoff. Standard ₹25 fee is
          held at checkout; each order receives a tiered Swiggy Money refund up
          to ₹20 (80%) as more students join.
        </p>
      </section>
      <button
        onClick={create}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FC8019] py-3.5 text-[12px] font-extrabold text-white shadow-[0_10px_24px_rgba(252,128,25,0.25)]"
      >
        Create Pool <Plus size={15} />
      </button>
    </div>
  );
}

function FormSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-4">
      <h2 className="mb-2 px-1 text-[12px] font-extrabold text-[#34363B]">
        {title}
      </h2>
      {children}
    </section>
  );
}
function EmptyState({
  title,
  text,
  action,
  onAction,
}: {
  title: string;
  text: string;
  action: string;
  onAction: () => void;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-[#E1D9CF] bg-white p-5 text-center">
      <div className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[#FFF0E2] text-[#FC8019]">
        <ShoppingBag size={16} />
      </div>
      <p className="mt-3 text-[12px] font-extrabold text-[#34363B]">{title}</p>
      <p className="mt-1 text-[10px] text-[#8B8D94]">{text}</p>
      <button
        onClick={onAction}
        className="mt-3 rounded-lg bg-[#FFF0E2] px-3 py-2 text-[10px] font-extrabold text-[#C85B00]"
      >
        {action}
      </button>
    </div>
  );
}
function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#1C1C1C]/30 px-4 pb-4">
      <div className="w-full max-w-[398px] rounded-3xl bg-white p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[16px] font-extrabold">{title}</h2>
          <button
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-full bg-[#F5F4F1] text-[#777A83]"
          >
            <X size={15} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function App() {
  const [state, setState] = useState<AppState>(loadState);
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedPool, setSelectedPool] = useState("pool-campus");
  const [toasts, setToasts] = useState<Toast[]>([]);
  useEffect(() => {
    localStorage.setItem("hosteldrop-state", JSON.stringify(state));
  }, [state]);
  const navigate = (next: Screen) => setScreen(next);
  const setToast = (message: string) => {
    const id = Date.now();
    setToasts((current) => [...current, { id, message }]);
    window.setTimeout(
      () => setToasts((current) => current.filter((toast) => toast.id !== id)),
      2800,
    );
  };
  const content = useMemo(() => {
    const props = { state, navigate, setSelectedPool };
    switch (screen) {
      case "home":
        return <HomeScreen {...props} />;
      case "explore":
        return <ExploreScreen {...props} />;
      case "pool-details":
        return (
          <PoolDetailsScreen
            state={state}
            selectedPool={selectedPool}
            setState={setState}
            navigate={navigate}
            setSelectedPool={setSelectedPool}
          />
        );
      case "menu":
        return (
          <MenuScreen
            state={state}
            selectedPool={selectedPool}
            setState={setState}
            navigate={navigate}
          />
        );
      case "cart":
        return (
          <CartScreen
            state={state}
            setState={setState}
            navigate={navigate}
            selectedPool={selectedPool}
          />
        );
      case "checkout":
        return (
          <CheckoutScreen
            state={state}
            setState={setState}
            navigate={navigate}
            selectedPool={selectedPool}
            setToast={setToast}
          />
        );
      case "live-pool":
        return (
          <LivePoolScreen
            state={state}
            setState={setState}
            navigate={navigate}
            setToast={setToast}
            selectedPool={selectedPool}
          />
        );
      case "tracking":
        return (
          <TrackingScreen
            state={state}
            setState={setState}
            navigate={navigate}
          />
        );
      case "orders":
        return (
          <OrdersScreen state={state} navigate={navigate} setToast={setToast} />
        );
      case "profile":
        return (
          <ProfileScreen
            state={state}
            setState={setState}
            setToast={setToast}
          />
        );
      case "search":
        return (
          <SearchScreen
            state={state}
            navigate={navigate}
            setSelectedPool={setSelectedPool}
          />
        );
      case "create-pool":
        return (
          <CreatePoolScreen
            setState={setState}
            navigate={navigate}
            setSelectedPool={setSelectedPool}
            setToast={setToast}
          />
        );
      default:
        return <HomeScreen {...props} />;
    }
  }, [screen, state, selectedPool]);
  return (
    <main className="min-h-screen bg-[#262629] px-0 text-[#1C1C1C] md:flex md:justify-center md:px-4">
      <div className="relative min-h-screen w-full max-w-[430px] bg-[#FAF9F6] pb-20 shadow-2xl">
        <div className="px-4 pb-6 pt-5">{content}</div>
        <NavBar screen={screen} navigate={navigate} />
        {toasts.length > 0 && (
          <div className="fixed bottom-[118px] left-1/2 z-50 w-[calc(100%-32px)] max-w-[398px] -translate-x-1/2 space-y-2">
            {toasts.map((toast) => (
              <div
                key={toast.id}
                className="flex items-center gap-2 rounded-xl bg-[#1C1C1C] px-4 py-3 text-[11px] font-bold text-white shadow-xl"
              >
                <Check size={15} className="text-[#67D8A8]" />
                {toast.message}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
