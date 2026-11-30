// ============================================================
//  V12 TEAM - Gold Arc AI landing page settings
//  Edit the values below, save, and reload the page.
// ============================================================
window.V12 = {
  // When the deal ends. Format: YYYY-MM-DDTHH:MM:SS+offset
  // +01:00 = Algeria time. Change this to move the countdown.
  // After this date (or if you leave it empty "") the page switches to the regular price:
  // no top bar, no countdown, calm "one payment" copy.
  dealEnds: "2026-12-31T23:59:59+01:00",

  // Name shown on the countdown bar and the offer block
  dealName: "Black Friday Deal",

  // Prices in USD
  price: {
    deal: 49,      // price while the deal runs
    regular: 99,   // crossed-out price (also shown after the deal ends)
    final: 299,    // the planned later price. Set to null to stop mentioning it anywhere
    signalMonthly: 30
  },

  // Links
  links: {
    ea: "https://www.mql5.com/en/market/product/206626?source=Site+Profile+Seller",
    signal: "https://www.mql5.com/en/signals/2395993?source=Site+Profile+Seller",
    telegram: "https://t.me/thev12diamond",
    // MQL5's official live widget (updates by itself)
    signalWidget: "https://www.mql5.com/en/signals/widget/signal/7f8b?t=dark&fw=html"
  },

  // Signal stats used for the big animated numbers.
  // The live MQL5 widget on the page always shows the current numbers;
  // update these from the signal page when you want the headline to catch up.
  statsAsOf: "29 Nov 2026",
  stats: {
    growth: 258.74,        // %
    winRate: 78.57,        // %
    profitFactor: 5.15,
    trades: 126,
    avgHoldMin: 8,
    weeksLive: 6,
    maxDrawdown: 55.53,    // % by balance
    broker: "Tickmill-Live",
    monthly: [             // monthly growth bars
      { label: "Oct", value: 28.55 },
      { label: "Nov", value: 179.06 }
    ]
  }
};
