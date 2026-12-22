import React, { useState, useEffect, useMemo } from 'react';
import {
  Plane,
  Building2,
  Train,
  Moon,
  Sun,
  Calendar,
  MapPin,
  Wallet,
  ShoppingBag,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Sparkles,
  Clock,
  Utensils,
  Compass,
  Ship,
  Camera,
  Printer,
  RotateCcw,
  TrendingUp,
  Info,
} from 'lucide-react';

// --- DATA DEFINITIONS ---

const TRIP_DAYS = [
  {
    id: 'thu',
    date: 'Thu 11 Feb',
    shortLabel: 'Thu 11',
    title: 'Arrive in Dubai',
    subtitle: 'Official airport taxi & late dinner near Barsha Heights',
    badge: 'Arrival Day',
    accent: 'from-amber-500/20 to-slate-900',
    blocks: [
      {
        id: 'thu-1',
        time: '20:15 Local',
        title: 'Land at Dubai International (DXB)',
        location: 'DXB Airport',
        cost: 'Included',
        type: 'flight',
        details:
          'Outbound flight departs Johannesburg at 10:10 and lands in Dubai at ~20:15 local time (Dubai is 2 hours ahead of South Africa). Clear immigration and head to the official airport taxi rank.',
        tip: 'Skip the hotel airport car (AED 250 one way) and pre-booked transfers. The official rank taxi is metered.',
      },
      {
        id: 'thu-2',
        time: '20:45 – 21:30',
        title: 'Official Airport Taxi to Hotel',
        location: 'DXB Terminal 3 → Barsha Heights',
        cost: '~AED 110 for two',
        type: 'transit',
        details:
          'Take a metered taxi from the official airport rank (AED 20 start + AED 2.62/km, ~32 km to Barsha Heights, plus Salik tolls). Budget AED 110 all-in — a net +AED 95 over the AED 15 metro fare for two it replaces. No navigating the metro with luggage on your first night back together.',
        tip: 'Buy Nol Silver cards (~AED 25 each) at Dubai Internet City station on Friday instead.',
      },
      {
        id: 'thu-3',
        time: '21:30+',
        title: 'Hotel Check-In & Late Dinner',
        location: 'Barsha Heights (Tecom)',
        cost: 'Fast-food budget',
        type: 'food',
        details:
          'Check in to Golden Tulip Media Hotel (check-in from 14:00, breakfast included). Grab a casual late dinner nearby—Barsha Heights stays lively into the evening during Ramadan.',
        tip: 'Fast-food combos run about AED 28–35 per person.',
      },
    ],
  },
  {
    id: 'fri',
    date: 'Fri 12 Feb',
    shortLabel: 'Fri 12',
    title: 'Dubai Mall & Fountain Show',
    subtitle: 'Free exterior Burj Khalifa views, mall exploring & after-dark fountains',
    badge: 'Low Spend Day',
    accent: 'from-amber-400/20 to-slate-900',
    blocks: [
      {
        id: 'fri-1',
        time: 'Late Morning',
        title: 'Hotel Breakfast & Red Line to Downtown',
        location: 'Dubai Internet City → Burj Khalifa/Dubai Mall',
        cost: 'Metro fare',
        type: 'transit',
        details:
          'Enjoy your included breakfast at the hotel. Take the Red Line direct to the Burj Khalifa / Dubai Mall station (roughly 30 minutes).',
        tip: 'No paid Burj Khalifa tickets needed—we are skipping the interior climb (saving AED 350 / R1,575 for two).',
      },
      {
        id: 'fri-2',
        time: 'Afternoon',
        title: 'Explore Dubai Mall & Exterior Burj Khalifa Views',
        location: 'Downtown Dubai',
        cost: 'Free',
        type: 'sight',
        details:
          'Walk through Dubai Mall, check out the indoor waterfall and aquarium viewing window, and step out onto the promenade for iconic Burj Khalifa exterior photos.',
        tip: 'Dress modestly and stay discreet if eating/drinking outside during daytime Ramadan hours.',
      },
      {
        id: 'fri-3',
        time: 'After Dark',
        title: 'The Dubai Fountain Show',
        location: 'Dubai Mall Promenade',
        cost: 'Free',
        type: 'sight',
        details:
          'Watch the free choreographed fountain show right outside Dubai Mall. Grab a casual dinner in or near Downtown before heading back on the Red Line.',
        tip: 'Fountain shows run repeatedly in the evening, so you can catch multiple songs from different angles.',
      },
    ],
  },
  {
    id: 'sat',
    date: 'Sat 13 Feb',
    shortLabel: 'Sat 13',
    title: 'Slow Morning & Desert Safari',
    subtitle: 'Relaxed morning after moving Dubai Frame to Monday',
    badge: 'Desert Safari',
    accent: 'from-orange-500/20 to-slate-900',
    blocks: [
      {
        id: 'sat-1',
        time: 'Morning (Unhurried)',
        title: 'Sleep In & Hotel Breakfast',
        location: 'Golden Tulip Media Hotel',
        cost: 'Included',
        type: 'relax',
        details:
          'With Dubai Frame moved to Monday, enjoy a calm, unhurried morning. Have breakfast at the hotel and take an easy stroll or relax near Barsha Heights—no rushing back from Zabeel Park.',
        tip: 'Confirm the hotel’s free shuttle timetable to Mall of the Emirates if you want a quick indoor browse.',
      },
      {
        id: 'sat-2',
        time: 'By 13:30',
        title: 'Prep at Hotel for Safari Pickup',
        location: 'Hotel Lobby',
        cost: 'Free',
        type: 'prep',
        details:
          'Be back at the hotel by 13:30 to freshen up, charge phones/cameras, and pack light layers for cooler desert evening temperatures.',
        tip: 'Pickup is around 14:00—having a 30-minute buffer prevents stress.',
      },
      {
        id: 'sat-3',
        time: '14:00 – Evening',
        title: 'Shared Desert Safari with Dune Drive & BBQ Dinner',
        location: 'Dubai Desert Conservation Area',
        cost: 'AED 300 (for two)',
        type: 'activity',
        details:
          'Includes hotel pickup, dune bashing, sunset photo stops, camp access, and a BBQ dinner for both of you (already factored into your food plan).',
        tip: 'Ramadan check: Ask the operator ahead of time what camp entertainment/shows are included during Ramadan.',
      },
    ],
  },
  {
    id: 'sun',
    date: 'Sun 14 Feb',
    shortLabel: 'Sun 14',
    title: 'Miracle Garden, Marina & Yacht Dinner',
    subtitle: 'Floral gardens, JBR Beach, Package B sunset sailing & flowers waiting at the hotel',
    badge: 'Book First!',
    accent: 'from-amber-500/25 to-slate-900',
    blocks: [
      {
        id: 'sun-1',
        time: '09:30 – 10:00',
        title: 'Dubai Miracle Garden (Check Ramadan Hours)',
        location: 'Al Barsha South',
        cost: 'AED 210 (for two)',
        type: 'activity',
        details:
          'Take a short taxi from the hotel to Miracle Garden. Regular hours are 09:00–21:00, though Ramadan schedules often shift opening to ~10:00 AM. Spend 1.5–2 hours enjoying the displays before midday heat.',
        tip: 'Check exact Ramadan opening times the week before you fly.',
      },
      {
        id: 'sun-2',
        time: 'Early Afternoon',
        title: 'JBR Beach & Dubai Marina Walk',
        location: 'JBR / Dubai Marina',
        cost: 'Free',
        type: 'sight',
        details:
          'Use the hotel’s free shuttle to JBR Beach (or metro/taxi) and stroll along Marina Walk. Grab a casual lunch/snack with plenty of breathing room before sailing.',
        tip: 'Keep shoulders/knees covered when transitioning away from the beach area.',
      },
      {
        id: 'sun-3',
        time: 'Late Afternoon (45–60m early)',
        title: 'Package B: Sunset Shared Yacht Tour with Dinner',
        location: 'Dubai Marina Pier',
        cost: 'AED 398 (for two)',
        type: 'yacht',
        details:
          'Arrive at Dubai Marina 45–60 minutes before boarding. Upgrade Package B (AED 199/person) includes dinner onboard—which offsets one fast-food dinner (~AED 64 for two, already applied in the budget below).',
        tip: 'Book this first! Sunday 14 Feb sunset slots fill up fastest. Confirm exact boarding and iftar/dinner timing.',
      },
      {
        id: 'sun-4',
        time: 'Evening (while you sail)',
        title: 'Valentine’s Flowers Waiting at the Hotel',
        location: 'Golden Tulip Media Hotel reception',
        cost: 'AED 185',
        type: 'activity',
        details:
          'Order 12 red roses (AED 185, free Dubai delivery and message card, no Valentine’s surcharge) for Sunday-evening delivery to the hotel while you are out on the yacht, so the flowers are waiting when you get back.',
        tip: 'Order early for a 14 Feb slot, and confirm with the hotel beforehand that reception will hold the bouquet or place it in your room.',
      },
    ],
  },
  {
    id: 'mon',
    date: 'Mon 15 Feb',
    shortLabel: 'Mon 15',
    title: 'Dubai Frame, Al Fahidi & Deira',
    subtitle: 'Smart corridor route: Frame → Old Dubai → Creek Abra → Souks',
    badge: 'Cheapest Food Day',
    accent: 'from-emerald-500/20 to-slate-900',
    blocks: [
      {
        id: 'mon-1',
        time: 'Mid-Afternoon',
        title: 'Dubai Frame (Zabeel Park)',
        location: 'Zabeel Park',
        cost: 'AED 106 (for two)',
        type: 'activity',
        details:
          'Moved from Saturday! Dubai Frame sits right on the way from Barsha Heights toward Old Dubai and Deira. Check Ramadan hours (often shifts later morning) and enjoy panoramic views of old and new Dubai.',
        tip: 'Consider a short taxi from the metro to Zabeel Park to save energy for the evening souks.',
      },
      {
        id: 'mon-2',
        time: 'Late Afternoon',
        title: 'Al Fahidi Historical Lanes & Creek Abra',
        location: 'Al Fahidi → Dubai Creek',
        cost: 'AED 1–2 each (abra)',
        type: 'sight',
        details:
          'Wander the wind-tower lanes of Al Fahidi, then cross Dubai Creek on a traditional wooden abra boat for just AED 1–2 per person.',
        tip: 'Cover shoulders and knees in Old Dubai and the souks. Watch for pre-sunset iftar traffic.',
      },
      {
        id: 'mon-3',
        time: 'Evening',
        title: 'Gold Souk, Spice Souk & Dinner in Deira',
        location: 'Deira',
        cost: 'Shopping + Dinner',
        type: 'food',
        details:
          'Explore the Gold and Spice Souks when they come alive in the evening. Have dinner at a local cafeteria in Deira or Karama—usually much cheaper than mall food courts.',
        tip: 'Great evening to spend part of your separate shopping budget on oud, spices, scarves, or delicate gold.',
      },
      {
        id: 'mon-4',
        time: 'Late Evening (Optional)',
        title: 'Optional: Global Village Add-On',
        location: 'Sheikh Mohammed Bin Zayed Rd',
        cost: '+AED 50 tickets + ~AED 60 taxi',
        type: 'optional',
        details:
          'If you still have energy after Deira, grab a taxi to Global Village (weekday tickets AED 25 per person). Toggle it in the Budget Stress-Tester above to see the impact.',
        tip: 'Open late during Ramadan—best as a spontaneous add-on if you feel up for it.',
      },
    ],
  },
  {
    id: 'tue',
    date: 'Tue 16 Feb',
    shortLabel: 'Tue 16',
    title: 'Fly Home',
    subtitle: 'Final breakfast, check-out & Red Line to DXB',
    badge: 'Departure',
    accent: 'from-slate-600/30 to-slate-900',
    blocks: [
      {
        id: 'tue-1',
        time: 'Morning',
        title: 'Hotel Breakfast & Check-Out',
        location: 'Golden Tulip Media Hotel',
        cost: 'Included',
        type: 'prep',
        details:
          'Enjoy your final included breakfast and double-check rooms, passports, and any Tax Free VAT refund receipts/tags from shopping over AED 250. Check-out is by 12:00.',
        tip: 'Remember to bring your original passport and tagged items to claim the 5% VAT refund (minus small admin fee) at DXB.',
      },
      {
        id: 'tue-2',
        time: '10:15 – 11:30',
        title: 'Depart Hotel for Dubai Airport',
        location: 'Dubai Internet City → DXB',
        cost: 'Metro fare',
        type: 'transit',
        details:
          'Leave the hotel by about 10:15 to reach Dubai International Airport by 11:30 for your 14:20 flight.',
        tip: '14:20 is the Dubai departure time — arrive at DXB by 11:30.',
      },
    ],
  },
];

const INITIAL_CHECKLIST = [
  {
    id: 'chk-yacht',
    label: 'Book Package B Sunset Shared Yacht Dinner (Sun 14 Feb)',
    tag: 'Priority #1',
    note: 'Sunday sunset slot fills earliest. Confirm boarding & iftar/dinner timing.',
    done: false,
  },
  {
    id: 'chk-flowers',
    label: 'Order Valentine’s flowers for hotel delivery (Sun 14 Feb evening)',
    tag: 'Priority #2',
    note: '12 red roses, AED 185 with free Dubai delivery. Confirm the hotel will hold them or place them in the room.',
    done: false,
  },
  {
    id: 'chk-safari',
    label: 'Book Desert Safari with hotel pickup (Sat 13 Feb)',
    tag: 'Booking',
    note: 'Ask what the camp show/entertainment includes during Ramadan.',
    done: false,
  },
  {
    id: 'chk-miracle',
    label: 'Book Dubai Miracle Garden tickets (Sun 14 Feb)',
    tag: 'Booking',
    note: 'Verify Ramadan opening time (often 10:00 AM instead of 09:00 AM).',
    done: false,
  },
  {
    id: 'chk-frame',
    label: 'Book Dubai Frame tickets (Mon 15 Feb)',
    tag: 'Booking',
    note: 'Moved from Saturday morning to Monday afternoon route.',
    done: false,
  },
  {
    id: 'chk-flight-confirmed',
    label: 'Return flight confirmed: departs Dubai 14:20 Tue 16 Feb',
    tag: 'Confirmed',
    note: 'Leave the hotel by 10:15 to reach DXB by 11:30.',
    done: true,
  },
  {
    id: 'chk-visa',
    label: 'Check visa requirements for each passport',
    tag: 'Action',
    note: 'Ensure entry requirements and passport validity (6+ months) are met.',
    done: false,
  },
  {
    id: 'chk-shuttle',
    label: 'Request hotel free shuttle timetable (JBR & Mall of the Emirates)',
    tag: 'Hotel',
    note: 'Ask Golden Tulip Media Hotel reception upon arrival or via email.',
    done: false,
  },
  {
    id: 'chk-ramadan',
    label: 'Check Ramadan opening hours for each attraction (1 week before)',
    tag: 'Ramadan',
    note: 'Estimated start Mon 8 Feb 2027, subject to moon sighting.',
    done: false,
  },
];

// Helper to get block icon
function BlockIcon({ type }) {
  switch (type) {
    case 'flight':
      return <Plane className="w-4 h-4 text-amber-400" />;
    case 'transit':
      return <Train className="w-4 h-4 text-sky-400" />;
    case 'food':
      return <Utensils className="w-4 h-4 text-orange-300" />;
    case 'sight':
      return <Camera className="w-4 h-4 text-amber-300" />;
    case 'activity':
      return <Sparkles className="w-4 h-4 text-amber-400" />;
    case 'yacht':
      return <Ship className="w-4 h-4 text-cyan-300" />;
    case 'optional':
      return <Compass className="w-4 h-4 text-emerald-300" />;
    default:
      return <Clock className="w-4 h-4 text-slate-300" />;
  }
}

export default function App() {
  // Exchange rate & budget stress-test state
  const [exchangeRate, setExchangeRate] = useState(4.82);
  const [includeYachtPackageB, setIncludeYachtPackageB] = useState(true);
  const [offsetOneDinner, setOffsetOneDinner] = useState(true);
  const [includeArrivalTaxi, setIncludeArrivalTaxi] = useState(true);
  const [includeValentineFlowers, setIncludeValentineFlowers] = useState(true);
  const [includeGlobalVillage, setIncludeGlobalVillage] = useState(false);
  const [higherSpendMode, setHigherSpendMode] = useState(false);

  // Itinerary filter & expanded blocks
  const [selectedDay, setSelectedDay] = useState('all');
  const [expandedBlocks, setExpandedBlocks] = useState({
    'sun-3': true,
    'mon-1': true,
    'sat-3': true,
  });

  // Checklist persisted in localStorage
  const [checklist, setChecklist] = useState(() => {
    try {
      const saved = localStorage.getItem('dubai_2027_checklist');
      if (!saved) return INITIAL_CHECKLIST;
      // Merge so newly added checklist items appear for returning visitors,
      // while keeping their saved done/undone state for existing items.
      const savedById = new Map(JSON.parse(saved).map((item) => [item.id, item]));
      return INITIAL_CHECKLIST.map((item) => ({
        ...item,
        done: savedById.get(item.id)?.done ?? item.done,
      }));
    } catch {
      return INITIAL_CHECKLIST;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('dubai_2027_checklist', JSON.stringify(checklist));
    } catch {
      // Ignore storage quota errors
    }
  }, [checklist]);

  const toggleChecklistItem = (id) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const resetChecklist = () => {
    setChecklist(INITIAL_CHECKLIST);
  };

  const toggleBlock = (id) => {
    setExpandedBlocks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // --- BUDGET CALCULATIONS ---
  const budget = useMemo(() => {
    const burjKhalifa = 0; // Exterior / mall & fountain only
    const desertSafari = 300;
    const yacht = includeYachtPackageB ? 398 : 260; // Package B vs original planner
    const miracleGarden = 210;
    const dubaiFrame = 106;
    const baseTransit = 290;
    const baseFood = 530;
    const dinnerOffset = includeYachtPackageB && offsetOneDinner ? 64 : 0;
    // Official airport taxi ~AED 110 all-in, replacing the AED 15 metro fare for two
    const arrivalTaxiNet = includeArrivalTaxi ? 95 : 0;
    const valentineFlowers = includeValentineFlowers ? 185 : 0;
    const globalVillageTickets = includeGlobalVillage ? 50 : 0;
    const globalVillageTaxi = includeGlobalVillage ? 60 : 0;
    // Higher spend mode simulates sit-down meals & extra late-night taxis
    const extraSitDownAndCabs = higherSpendMode ? 366 : 0;

    const eventsTotalAED =
      burjKhalifa +
      desertSafari +
      yacht +
      miracleGarden +
      dubaiFrame +
      valentineFlowers +
      globalVillageTickets;
    const transitTotalAED =
      baseTransit + arrivalTaxiNet + globalVillageTaxi + (higherSpendMode ? 120 : 0);
    const foodTotalAED = baseFood - dinnerOffset + (higherSpendMode ? 246 : 0);

    const totalAED = eventsTotalAED + transitTotalAED + foodTotalAED;
    const totalZAR = Math.round(totalAED * exchangeRate);
    const capZAR = 10000;
    const headroomZAR = capZAR - totalZAR;

    const shoppingAED = 3000;
    const shoppingZAR = Math.round(shoppingAED * exchangeRate);

    return {
      burjKhalifa,
      desertSafari,
      yacht,
      miracleGarden,
      dubaiFrame,
      valentineFlowers,
      arrivalTaxiNet,
      baseTransit,
      globalVillageTickets,
      globalVillageTaxi,
      foodNetAED: foodTotalAED,
      transitNetAED: transitTotalAED,
      dinnerOffset,
      extraSitDownAndCabs,
      eventsTotalAED,
      totalAED,
      totalZAR,
      capZAR,
      headroomZAR,
      shoppingAED,
      shoppingZAR,
    };
  }, [
    exchangeRate,
    includeYachtPackageB,
    offsetOneDinner,
    includeArrivalTaxi,
    includeValentineFlowers,
    includeGlobalVillage,
    higherSpendMode,
  ]);

  const completedCount = checklist.filter((i) => i.done).length;
  const progressPct = Math.round((completedCount / checklist.length) * 100);

  const visibleDays =
    selectedDay === 'all' ? TRIP_DAYS : TRIP_DAYS.filter((d) => d.id === selectedDay);

  const formatZAR = (val) =>
    `R${Math.abs(Math.round(val)).toLocaleString('en-ZA')}`;

  return (
    <div className="min-h-screen bg-[#0c1017] text-slate-100 font-sans selection:bg-amber-400/30 selection:text-amber-100">
      {/* Subtle luxury background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-[420px] h-[420px] rounded-full bg-amber-700/10 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
        {/* ==================== HEADER & TRIP OVERVIEW ==================== */}
        <header className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-medium tracking-wider uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                6 Days • For Two People • Dubai 2027
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                Dubai Trip Planner:{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-orange-300">
                  11–16 Feb 2027
                </span>
              </h1>
              <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-2xl">
                Interactive itinerary, live exchange-rate budget stress-tester, and Ramadan prep guide
                built around your R10,000 activities, transit & food target.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-center print:hidden">
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 text-sm font-medium transition cursor-pointer"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                Print / PDF
              </button>
            </div>
          </div>

          {/* Trip Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Hotel Card */}
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 hover:border-amber-500/30 transition">
              <div className="flex items-center gap-2.5 text-amber-300 font-semibold text-sm mb-2.5">
                <Building2 className="w-4 h-4" />
                Base Hotel
              </div>
              <h2 className="text-white font-semibold text-base">
                Golden Tulip Media Hotel
              </h2>
              <p className="text-slate-400 text-xs mt-0.5">Barsha Heights (Tecom)</p>
              <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Board</span>
                  <span className="text-emerald-300 font-medium">Breakfast included</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Check-in / Out</span>
                  <span>14:00 / 12:00</span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-slate-400">Nearest Metro</span>
                  <span className="text-right">Dubai Internet City (~10 min)</span>
                </div>
              </div>
            </div>

            {/* Flights Card */}
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 hover:border-amber-500/30 transition">
              <div className="flex items-center gap-2.5 text-amber-300 font-semibold text-sm mb-2.5">
                <Plane className="w-4 h-4" />
                Flights & Time
              </div>
              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                    Outbound • Thu 11 Feb
                  </span>
                  <p className="text-slate-100 mt-0.5">
                    Depart JNB <span className="font-semibold text-amber-200">10:10</span> → Land DXB{' '}
                    <span className="font-semibold text-amber-200">~20:15</span> local
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-800/80">
                  <span className="text-slate-400 uppercase tracking-wider text-[10px] font-semibold">
                    Return • Tue 16 Feb
                  </span>
                  <p className="text-slate-100 mt-0.5">
                    Departs DXB <span className="font-semibold text-amber-200">14:20</span>{' '}
                    <span className="text-slate-400">Dubai time</span>
                  </p>
                </div>
                <p className="text-slate-400 text-[11px]">
                  Time difference: Dubai is <strong className="text-slate-200">+2 hours</strong> ahead of SA.
                </p>
              </div>
            </div>

            {/* Transit Snapshot Card */}
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 hover:border-amber-500/30 transition">
              <div className="flex items-center gap-2.5 text-amber-300 font-semibold text-sm mb-2.5">
                <Train className="w-4 h-4" />
                Transit Strategy
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>
                    <strong className="text-white">Arrival taxi</strong> from the official DXB rank (~AED 110), then{' '}
                    <strong className="text-white">Nol Silver cards</strong> (~AED 25 each) at Dubai Internet City on Friday for Red & Green Line metro.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>
                    <strong className="text-white">Free hotel shuttle</strong> to JBR Beach & Mall of the Emirates.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>
                    Keep <strong className="text-white">taxis</strong> for Miracle Garden, Dubai Frame leg, and late nights.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Ramadan Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-amber-500/15 via-slate-900/90 to-slate-900/90 border border-amber-400/30 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start">
            <div className="p-2.5 rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300 shrink-0">
              <Moon className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm sm:text-base font-semibold text-amber-200">
                  Ramadan 2027 Notice (Est. start ~8 Feb 2027, subject to moon sighting)
                </h3>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/20">
                  Entire trip inside Ramadan
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Attractions remain open but <strong className="text-white">hours shift later</strong> into the evening.
                Be <strong className="text-white">discreet eating or drinking</strong> in public during the day around those fasting.
                Wear <strong className="text-white">modest dress</strong> (shoulders & knees covered) in Old Dubai and the souks.
                Confirm desert safari <strong className="text-white">camp entertainment</strong> and sunset yacht <strong className="text-white">iftar/dinner timings</strong> when booking.
              </p>
            </div>
          </div>
        </header>

        {/* ==================== BUDGET STRESS-TESTER ==================== */}
        <section className="rounded-3xl bg-slate-900/75 border border-slate-800 p-5 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1">
                <Wallet className="w-4 h-4" />
                Live Budget Stress-Tester
              </div>
              <h2 className="text-2xl font-bold text-white">
                Two-Person Budget & Exchange Rate Check
              </h2>
            </div>

            {/* Quick FX Preset Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setExchangeRate(4.5)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                  Math.abs(exchangeRate - 4.5) < 0.01
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-amber-400/40'
                }`}
              >
                R4.50 Planner
              </button>
              <button
                onClick={() => setExchangeRate(4.82)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                  Math.abs(exchangeRate - 4.82) < 0.01
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-amber-400/40'
                }`}
              >
                R4.82 Live Rate
              </button>
            </div>
          </div>

          {/* Exchange Rate Slider */}
          <div className="rounded-2xl bg-slate-950/60 border border-slate-800 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <label htmlFor="fx-slider" className="text-sm font-medium text-slate-200">
                Exchange Rate Slider: <span className="text-amber-300 font-bold">1 AED = R{exchangeRate.toFixed(2)}</span>
              </label>
              <span className="text-xs text-slate-400">Range: R4.50 – R5.20</span>
            </div>
            <input
              id="fx-slider"
              type="range"
              min="4.50"
              max="5.20"
              step="0.01"
              value={exchangeRate}
              onChange={(e) => setExchangeRate(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1.5">
              <span>R4.50 (Planner PDF)</span>
              <span>R4.82 (Mid-Dec 2026)</span>
              <span>R5.20 (Weak Rand stress)</span>
            </div>
          </div>

          {/* Summary KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Total (AED)</span>
              <div className="text-2xl sm:text-3xl font-bold text-white mt-1">
                AED {budget.totalAED.toLocaleString()}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Events: AED {budget.eventsTotalAED} • Transit/Food: AED {budget.transitNetAED + budget.foodNetAED}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Total (ZAR)</span>
              <div className="text-2xl sm:text-3xl font-bold text-amber-300 mt-1">
                {formatZAR(budget.totalZAR)}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                At R{exchangeRate.toFixed(2)} per AED
              </p>
            </div>

            <div
              className={`rounded-2xl border p-4 ${
                budget.headroomZAR >= 0
                  ? 'bg-emerald-950/30 border-emerald-500/30'
                  : 'bg-rose-950/30 border-rose-500/40'
              }`}
            >
              <span className="text-xs text-slate-300 uppercase tracking-wider font-medium">
                Vs. R10,000 Cap
              </span>
              <div
                className={`text-2xl sm:text-3xl font-bold mt-1 ${
                  budget.headroomZAR >= 0 ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {budget.headroomZAR >= 0
                  ? `${formatZAR(budget.headroomZAR)} under`
                  : `${formatZAR(budget.headroomZAR)} over`}
              </div>
              <p className="text-xs text-slate-300/80 mt-1">
                {budget.headroomZAR >= 0
                  ? 'Comfortably inside target'
                  : 'Covered by separate buffer'}
              </p>
            </div>

            <div className="rounded-2xl bg-amber-950/20 border border-amber-500/25 p-4">
              <span className="text-xs text-amber-200/80 uppercase tracking-wider font-medium">
                Separate Buffer
              </span>
              <div className="text-xl sm:text-2xl font-bold text-amber-200 mt-1.5">
                R1,500 – R2,000
              </div>
              <p className="text-xs text-slate-400 mt-1">
                For unplanned taxis, snacks, or FX drift.
              </p>
            </div>
          </div>

          {/* Interactive Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition">
              <input
                type="checkbox"
                checked={includeYachtPackageB}
                onChange={(e) => {
                  setIncludeYachtPackageB(e.target.checked);
                  if (!e.target.checked) setOffsetOneDinner(false);
                }}
                className="mt-1 w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
              <div>
                <div className="text-sm font-semibold text-white">
                  Package B Sharing Yacht w/ Dinner{' '}
                  <span className="text-amber-300 font-normal">(AED 398)</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  ON by default. Uncheck to compare against original planner yacht (AED 260).
                </p>
              </div>
            </label>

            <label
              className={`flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 transition ${
                includeYachtPackageB ? 'hover:border-amber-500/40 cursor-pointer' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <input
                type="checkbox"
                checked={offsetOneDinner}
                disabled={!includeYachtPackageB}
                onChange={(e) => setOffsetOneDinner(e.target.checked)}
                className="mt-1 w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
              <div>
                <div className="text-sm font-semibold text-white">
                  Offset 1 fast-food dinner w/ Yacht Dinner{' '}
                  <span className="text-emerald-300 font-normal">(-AED 64)</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  ON by default. Removes ~AED 32 per person from your 7-meal food count.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition">
              <input
                type="checkbox"
                checked={includeArrivalTaxi}
                onChange={(e) => setIncludeArrivalTaxi(e.target.checked)}
                className="mt-1 w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
              <div>
                <div className="text-sm font-semibold text-white">
                  Arrival Airport Taxi{' '}
                  <span className="text-amber-300 font-normal">(+AED 95 net)</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  ON by default. Official DXB rank taxi ~AED 110, replacing the AED 15 metro fare for two on arrival night.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition">
              <input
                type="checkbox"
                checked={includeValentineFlowers}
                onChange={(e) => setIncludeValentineFlowers(e.target.checked)}
                className="mt-1 w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
              <div>
                <div className="text-sm font-semibold text-white">
                  Valentine’s Flowers at Hotel{' '}
                  <span className="text-amber-300 font-normal">(+AED 185)</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  ON by default. 12 red roses delivered to the hotel Sunday evening, free Dubai delivery and message card.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition">
              <input
                type="checkbox"
                checked={includeGlobalVillage}
                onChange={(e) => setIncludeGlobalVillage(e.target.checked)}
                className="mt-1 w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
              <div>
                <div className="text-sm font-semibold text-white">
                  Global Village Weekday Add-On{' '}
                  <span className="text-amber-300 font-normal">(+AED 110)</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Adds AED 50 tickets for two + ~AED 60 return taxi estimate.
                </p>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-950/50 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition">
              <input
                type="checkbox"
                checked={higherSpendMode}
                onChange={(e) => setHigherSpendMode(e.target.checked)}
                className="mt-1 w-4 h-4 accent-amber-400 rounded cursor-pointer"
              />
              <div>
                <div className="text-sm font-semibold text-white">
                  Higher Spend Mode{' '}
                  <span className="text-orange-300 font-normal">(+AED 366)</span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Stress-tests sit-down meals & extra late-night taxis on top of the current plan.
                </p>
              </div>
            </label>
          </div>

          {/* Events Breakdown Table */}
          <div className="overflow-x-auto rounded-2xl border border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-950/80 text-slate-400 text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4 font-semibold">Line Item (For Two)</th>
                  <th className="py-3 px-4 font-semibold text-right">AED</th>
                  <th className="py-3 px-4 font-semibold text-right">ZAR (@ R{exchangeRate.toFixed(2)})</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 bg-slate-900/40">
                <tr>
                  <td className="py-3 px-4 text-slate-200">
                    Burj Khalifa <span className="text-xs text-slate-400">(Exterior / Dubai Mall & Fountain only)</span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-emerald-300">0</td>
                  <td className="py-3 px-4 text-right font-mono text-emerald-300">R0</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-200">Desert Safari w/ BBQ Dinner</td>
                  <td className="py-3 px-4 text-right font-mono">300</td>
                  <td className="py-3 px-4 text-right font-mono">{formatZAR(300 * exchangeRate)}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-200">
                    Sunset Shared Yacht{' '}
                    <span className="text-xs text-amber-300/90">
                      ({includeYachtPackageB ? 'Package B w/ Dinner' : 'Standard'})
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono">{budget.yacht}</td>
                  <td className="py-3 px-4 text-right font-mono">{formatZAR(budget.yacht * exchangeRate)}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-200">Dubai Miracle Garden</td>
                  <td className="py-3 px-4 text-right font-mono">210</td>
                  <td className="py-3 px-4 text-right font-mono">{formatZAR(210 * exchangeRate)}</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-200">
                    Dubai Frame <span className="text-xs text-slate-400">(Moved to Monday)</span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono">106</td>
                  <td className="py-3 px-4 text-right font-mono">{formatZAR(106 * exchangeRate)}</td>
                </tr>
                {includeValentineFlowers && (
                  <tr>
                    <td className="py-3 px-4 text-slate-200">
                      Valentine’s Flowers{' '}
                      <span className="text-xs text-slate-400">(12 red roses, hotel delivery Sun evening)</span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono">{budget.valentineFlowers}</td>
                    <td className="py-3 px-4 text-right font-mono">
                      {formatZAR(budget.valentineFlowers * exchangeRate)}
                    </td>
                  </tr>
                )}
                {includeGlobalVillage && (
                  <tr className="bg-amber-500/5">
                    <td className="py-3 px-4 text-amber-200">Global Village Tickets (Weekday Add-On)</td>
                    <td className="py-3 px-4 text-right font-mono text-amber-200">50</td>
                    <td className="py-3 px-4 text-right font-mono text-amber-200">
                      {formatZAR(50 * exchangeRate)}
                    </td>
                  </tr>
                )}
                <tr>
                  <td className="py-3 px-4 text-slate-200">
                    Metro, Taxis & Abra{' '}
                    <span className="text-xs text-slate-400">
                      {[
                        includeArrivalTaxi && 'incl. +AED 95 net arrival taxi',
                        includeGlobalVillage && 'incl. ~AED 60 Global Village taxi',
                      ]
                        .filter(Boolean)
                        .join(', ') || '(base estimate)'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono">{budget.transitNetAED}</td>
                  <td className="py-3 px-4 text-right font-mono">
                    {formatZAR(budget.transitNetAED * exchangeRate)}
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-slate-200">
                    Lunches, Dinners & Snacks{' '}
                    <span className="text-xs text-slate-400">
                      {offsetOneDinner && includeYachtPackageB
                        ? '(offset -AED 64 for yacht dinner)'
                        : '(7 fast-food meals each; breakfast covered)'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono">{budget.foodNetAED}</td>
                  <td className="py-3 px-4 text-right font-mono">
                    {formatZAR(budget.foodNetAED * exchangeRate)}
                  </td>
                </tr>
                <tr className="bg-slate-950/90 font-bold text-white">
                  <td className="py-3.5 px-4">Total Planned Spend</td>
                  <td className="py-3.5 px-4 text-right font-mono text-amber-300">
                    AED {budget.totalAED.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-amber-300">
                    {formatZAR(budget.totalZAR)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 shrink-0 text-slate-500" />
            Not included in the R10,000 plan: flights, hotel, visas, shopping, and the hotel&apos;s nightly tourism fee.
          </p>
        </section>

        {/* ==================== DEDICATED SHOPPING GUIDE ==================== */}
        <section className="rounded-3xl bg-gradient-to-br from-amber-500/10 via-slate-900/80 to-slate-900/90 border border-amber-400/25 p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1">
                <ShoppingBag className="w-4 h-4" />
                Separate Shopping Guide
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                How to Split AED 3,000 (~{formatZAR(budget.shoppingZAR)})
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium self-start">
              <TrendingUp className="w-3.5 h-3.5" />
              5% VAT refund over AED 250
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-950/60 border border-slate-800 p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-white">Deira (Gold & Spice Souks)</h3>
                <span className="text-xs font-mono text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full">
                  AED 500 – 1,200
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                <li>• Arabian perfumes, oud oils & bakhoor (AED 50–250)</li>
                <li>• Spices, saffron & dates for gifts (AED 50–200)</li>
                <li>• Scarves, pashminas & textiles (bargain gently)</li>
                <li>• Delicate gold jewelry (bargain on making charge, not gold weight)</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-slate-950/60 border border-slate-800 p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-white">Mall of the Emirates</h3>
                <span className="text-xs font-mono text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full">
                  AED 1,800 – 2,500
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                <li>• Use the <strong className="text-white">free hotel shuttle</strong> to get there</li>
                <li>• High-street fashion, sneakers & mid-luxury accessories</li>
                <li>• Beauty, skincare & designer fragrances (Sephora, department stores)</li>
                <li>• Bring passport/copy for Tax Free tags on AED 250+ receipts</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ==================== DAY-BY-DAY ITINERARY ==================== */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1">
                <Calendar className="w-4 h-4" />
                Optimized Schedule
              </div>
              <h2 className="text-2xl font-bold text-white">Day-by-Day Itinerary</h2>
            </div>

            {/* Day Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 print:hidden">
              <button
                onClick={() => setSelectedDay('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  selectedDay === 'all'
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                }`}
              >
                All Days
              </button>
              {TRIP_DAYS.map((day) => (
                <button
                  key={day.id}
                  onClick={() => setSelectedDay(day.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                    selectedDay === day.id
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {day.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visibleDays.map((day) => (
              <div
                key={day.id}
                className="rounded-3xl bg-slate-900/75 border border-slate-800 overflow-hidden"
              >
                <div className={`px-5 py-4 bg-gradient-to-r ${day.accent} border-b border-slate-800 flex flex-wrap items-center justify-between gap-2`}>
                  <div>
                    <span className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                      {day.date}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {day.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">{day.subtitle}</p>
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-950/60 border border-slate-700 text-amber-200">
                    {day.badge}
                  </span>
                </div>

                <div className="divide-y divide-slate-800/80">
                  {day.blocks.map((block) => {
                    const isOpen = !!expandedBlocks[block.id];
                    return (
                      <div key={block.id} className="bg-slate-900/30">
                        <button
                          onClick={() => toggleBlock(block.id)}
                          className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-800/30 transition cursor-pointer"
                        >
                          <div className="flex items-start gap-3.5">
                            <div className="mt-0.5 p-2 rounded-xl bg-slate-950/80 border border-slate-800 shrink-0">
                              <BlockIcon type={block.type} />
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                <span className="text-xs font-mono text-amber-300">
                                  {block.time}
                                </span>
                                <span className="text-slate-600">•</span>
                                <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {block.location}
                                </span>
                              </div>
                              <div className="text-sm sm:text-base font-semibold text-white mt-0.5">
                                {block.title}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <span className="hidden sm:inline-block text-xs font-medium text-slate-300 bg-slate-800/80 px-2.5 py-1 rounded-lg">
                              {block.cost}
                            </span>
                            {isOpen ? (
                              <ChevronUp className="w-4 h-4 text-slate-400" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-400" />
                            )}
                          </div>
                        </button>

                        {isOpen && (
                          <div className="px-5 pb-4 pl-[4.25rem] space-y-2 text-xs sm:text-sm text-slate-300">
                            <p className="leading-relaxed">{block.details}</p>
                            <div className="inline-flex items-start gap-2 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-400/20 text-amber-200/90 text-xs">
                              <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                              <span>{block.tip}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== BOOKING & RAMADAN CHECKLIST ==================== */}
        <section className="rounded-3xl bg-slate-900/75 border border-slate-800 p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1">
                <CheckCircle2 className="w-4 h-4" />
                Saved Automatically
              </div>
              <h2 className="text-2xl font-bold text-white">
                Booking & Ramadan Prep Checklist
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-300">
                <span className="text-amber-300 font-bold">{completedCount}</span> / {checklist.length} done ({progressPct}%)
              </span>
              <button
                onClick={resetChecklist}
                title="Reset checklist"
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition cursor-pointer print:hidden"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Checklist Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {checklist.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleChecklistItem(item.id)}
                className={`flex items-start gap-3 p-3.5 rounded-2xl border text-left transition cursor-pointer ${
                  item.done
                    ? 'bg-emerald-950/20 border-emerald-500/30'
                    : 'bg-slate-950/50 border-slate-800 hover:border-amber-400/40'
                }`}
              >
                {item.done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                )}
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-sm font-medium ${
                        item.done ? 'line-through text-slate-400' : 'text-white'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-amber-300 border border-slate-700">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{item.note}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-500 pb-6 space-y-1">
          <p>Dubai Trip Planner: 11–16 Feb 2027 • Ready for Vercel deployment</p>
          <p>Confirm Ramadan 2027 opening hours and ticket prices before booking.</p>
        </footer>
      </div>
    </div>
  );
}