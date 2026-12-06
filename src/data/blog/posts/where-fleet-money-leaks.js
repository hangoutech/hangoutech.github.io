const post = {
  order: 31,
  industry: "logistics",
  cta: "learn",
  date: "2026-12-06",
  meta: {
    title: "Where Your Fleet Money Actually Leaks, and How to See It | Hangoutech",
    description: "Fuel, odometer readings, driver advances, missed renewals. The common places small fleet owners in India lose money, and simple ways to see and stop it.",
    keywords: "fleet cost control India, taxi fleet management, lorry owner expense tracking, driver hisab app",
  },
  title: "Where your fleet money actually leaks, and how to see it",
  hook: "Ask a fleet owner what one vehicle earned yesterday. Most need three phone calls to answer.",
  faqs: [
    { q: "Where do small fleet owners lose money?", a: "Commonly through odometer gaps, fuel that doesn't match distance, expenses without bills, forgotten driver advances, missed renewals, and vehicles that quietly lose money." },
    { q: "How can I track fuel and expenses for my taxis or lorries?", a: "Have drivers log fuel and expenses as they happen, with a photo of the bill, and check odometer readings automatically between shifts." },
    { q: "How do I calculate driver pay without arguments?", a: "Write the pay rule down once, let it calculate from logged shifts, and show drivers the same numbers you see." },
  ],
  body: `
If you own a few taxis, autos or lorries, you know the routine. The vehicles go out in the morning. In the evening, you call each driver. "How many trips? How much fuel? Any expense?" You write it down somewhere. At month end, you try to work out the driver's pay.

It works. But somewhere between the calls and the notebook, money slips away. Not in one big chunk. In small amounts, every day.

## The common leaks

### 1. Odometer readings that don't add up
The reading at the end of one shift should match the start of the next. When readings are reported by phone, it's easy for kilometres to go missing, or appear from nowhere.

### 2. Fuel you can't match to distance
₹2,000 of diesel should take a vehicle a certain distance. If fuel spend keeps rising but kilometres don't, something's off. You only notice if you track both.

### 3. Expenses with no proof
Tolls, parking, small repairs, "police case." Some are real, some get rounded up. Without a photo of the bill, you can't tell.

### 4. Driver advances you forget
A driver takes ₹500 on Tuesday, ₹1,000 the next week. At month end, nobody remembers the total. The advance never gets fully deducted.

### 5. Missed renewals
Insurance, permit, fitness certificate, road tax. Miss one date and you're paying a fine, or worse, the vehicle sits idle.

### 6. Vehicles that lose money quietly
One vehicle needs repairs every month. Another has a driver who takes fewer trips. Without numbers per vehicle, you keep running both, hoping it evens out.

## How to see the leaks

You don't need complicated software. You need three habits, made easy:

**Record at the source.** The driver logs the shift start, shift end, fuel and expenses as they happen, with a photo of the bill. Not at 9 pm over the phone.

**Check readings automatically.** Each shift's starting reading should be checked against the last one. If it's lower, or jumps too far, flag it.

**See every vehicle separately.** Earnings minus fuel minus expenses, per vehicle, per day. Then you can see which vehicles are working for you.

:::flow From a driver's shift to the owner's phone
Shift starts :: Odometer logged and checked against the last shift
On the road :: Fuel and expenses logged with a photo of the bill
Shift ends :: Final reading and trips logged
Owner's view :: Earnings minus fuel minus expenses, per vehicle
Month end :: Driver hisab calculated from the pay rule
:::

## Make driver pay a rule, not a debate

Most arguments with drivers happen at month end. "You said 30%." "No, I said 25% after fuel."

Write the pay rule down once: commission, fixed salary, or per trip, with how fuel and advances are handled. Let the numbers calculate themselves from the logged shifts. Show the driver the same numbers you see.

When the maths is visible to both sides, the arguments mostly stop.

## Set reminders, then forget about them

Enter every vehicle's renewal dates once. Get a reminder two weeks before each one. It's the cheapest money you'll ever save.

## Why we built Gaadi Tracker

We built [Gaadi Tracker](/products) for exactly this. It's an Android app for taxi, auto and lorry owners running 2 to 50 vehicles. Drivers log shifts, odometer readings, fuel and expenses. Readings can't go backwards. Set a pay rule once and the driver's hisab calculates itself. It reminds you about road tax and service, and works offline, syncing when the signal returns.

Owners see what each vehicle earned today without making a single call.

## Quick recap

- Money leaks in small amounts: odometer gaps, fuel, unproven expenses, forgotten advances.
- Record everything at the source, with photos of bills.
- Check odometer readings automatically between shifts.
- Write driver pay as a clear rule both sides can see.
- Look at profit per vehicle, not just total.

Thinking about GPS as well? Read [GPS hardware vs fleet software](/blog/gps-hardware-vs-saas-fleet).
`,
};

export default post;
