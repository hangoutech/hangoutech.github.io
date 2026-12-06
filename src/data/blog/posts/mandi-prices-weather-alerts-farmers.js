const post = {
  order: 54,
  industry: "agriculture",
  cta: "learn",
  date: "2026-12-06",
  meta: {
    title: "Getting Mandi Prices and Weather Alerts to Farmers on Time | Hangoutech",
    description: "Price and weather information only helps if it reaches farmers in time, in their language, for their area. How agribusinesses and FPOs can deliver useful alerts that farmers trust.",
    keywords: "mandi price alerts for farmers, weather alerts farmers India, agri advisory app, farmer SMS WhatsApp alerts",
  },
  title: "Getting mandi prices and weather alerts to farmers on time",
  hook: "A price update that arrives after the sale is just news.",
  faqs: [
    { q: "How can farmers get mandi prices on time?", a: "Through morning alerts by WhatsApp, SMS or voice, for the markets they sell at and the crops they grow, before they decide whether to go to market." },
    { q: "What makes a weather alert useful for farmers?", a: "It's local, arrives a day or two ahead, is in their language, and says what to do, like \"avoid spraying today\"." },
    { q: "Which channel is best for alerts to farmers?", a: "Use more than one: WhatsApp for smartphone users, SMS for basic phones, and voice calls for farmers who prefer listening." },
  ],
  body: `
Two pieces of information can change a farmer's season: the price their crop will fetch, and what the weather will do next.

Both are available. Government sources publish market prices and weather forecasts every day. Plenty of apps share them.

Yet many farmers still sell on the trader's word and learn about the storm after it hits. The information exists. It just doesn't reach them in a form they can use, in time.

## Why alerts don't help today

- **Too general.** A district-level forecast doesn't tell a farmer about their own village.
- **Too late.** Prices arrive the next day, after they've already sold.
- **Wrong language.** English or formal language that's hard to read quickly.
- **Too many messages.** Farmers get so many forwards that the important one gets lost.
- **No advice.** "Heavy rain expected" without "so delay spraying" doesn't help much.

:::compare
| Alerts farmers ignore | Alerts farmers act on |
| A district-wide forecast | A forecast for their area |
| Prices the next day | Prices in the morning, before market |
| English or formal language | Short, in their language, or a voice note |
| Daily forwards | Only when it matters |
| Information only | Information plus what to do |
:::

## What useful alerts look like

### Local
For prices: the markets the farmer actually sells at, for the crops they actually grow.
For weather: their area, not the whole district.

### Timely
Prices in the morning, before the farmer decides whether to go to the market. Weather alerts a day or two ahead, enough time to act.

### In their language
Short, clear, in the local language. Voice messages work well for farmers who prefer listening to reading.

### With a clear action
:::chat Alerts with a clear action
out: Rain expected in your area tomorrow afternoon. Avoid spraying pesticide today. Cover harvested produce.
out: Tomato price at Kolar market today: higher than last week. Prices at nearby markets are in the app.
:::

Information plus what to do. That's what makes an alert worth reading.

## Pick the right channel

- **WhatsApp:** good for farmers with smartphones. Supports images, voice notes and links.
- **SMS:** reaches every phone, including basic ones. Keep it very short.
- **Voice calls:** automated calls in the local language reach farmers who don't read messages.
- **An app:** best for farmers who want more detail, like price history or nearby markets. (See [how to build a farmer app that farmers actually use](/blog/farmer-app-farmers-use).)

Most programs need at least two of these.

## Fewer, better messages

The biggest mistake is sending too much. If farmers get daily messages that don't matter to them, they stop reading. Then they miss the storm warning.

- Only send prices for crops the farmer grows
- Only send weather alerts when action is needed
- One message a day at most, unless it's urgent

## Build trust over time

Farmers will act on alerts once they've seen them be right. Start small, with one crop and one area, and be accurate. If a forecast was wrong, say so. Trust grows from honesty, not volume.

## How this fits a bigger system

Alerts work best as part of something farmers already use: an FPO's member messages, a marketplace app, or an advisory service. In the farmer app we built for Findicus, live market prices sit right next to listings and orders, so a farmer can check the price and decide when to sell in one place.

## Quick recap

- Price and weather data exists. The problem is getting it to farmers in time.
- Make alerts local, timely, in the local language, with a clear action.
- Use WhatsApp, SMS and voice together to reach everyone.
- Send fewer, better messages so the important ones get read.
- Start small and build trust by being accurate.
`,
};

export default post;
