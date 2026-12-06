const post = {
  order: 4,
  industry: "healthcare",
  series: "clinic-queue",
  cta: "queue",
  date: "2026-12-06",
  meta: {
    title: "Walk-ins and Appointments in One Clinic Queue, Without Fights | Hangoutech",
    description: "Simple, fair rules for mixing walk-in patients and booked appointments in one clinic queue. Stop the arguments at the front desk for good.",
    keywords: "walk-in and appointment queue clinic, clinic appointment system India, OPD queue rules, front desk patient management",
  },
  title: "Walk-ins and appointments in one queue, without fights at the desk",
  hook: "\"I had an appointment!\" \"I've been sitting here an hour!\" Every receptionist knows this argument.",
  faqs: [
    { q: "How do clinics handle walk-in patients and appointments together?", a: "Pick one clear rule, such as fixed appointment slots, a time window for booked patients, or separate sessions, and show it on a board and on the queue display." },
    { q: "What happens to an appointment slot if the patient doesn't show up?", a: "Give it to the next walk-in patient straight away instead of keeping it empty." },
    { q: "How do you stop arguments at the front desk about who came first?", a: "Make the rule visible. Use different token prefixes, like A for appointments and W for walk-ins, so patients can see the mix is planned, not favouritism." },
  ],
  body: `
Both patients are right. That's what makes it hard.

The appointment patient was promised a time. The walk-in patient came early and waited patiently. When the appointment patient goes in first, the walk-in feels cheated. When the walk-in goes first, the appointment feels pointless.

Your receptionist is stuck in the middle, making it up every evening.

The problem isn't your patients or your staff. **It's that the rule isn't written down, and patients can't see it.**

## Pick one rule and make it visible

There's no perfect rule. There is only a rule that everyone can see and understand. Here are three that work in Indian clinics. Pick the one that fits yours.

### Option 1: Fixed slots for appointments
Keep certain slots only for booked patients. For example, every third token is an appointment token. Walk-ins fill the rest.

**Good for:** clinics where about a third of patients book ahead.

**Watch out for:** if an appointment patient doesn't show, give the slot to the next walk-in right away. Don't keep it empty.

### Option 2: Appointments get a time window
Booked patients are seen within, say, 15 minutes of their time. If they arrive late, they join the walk-in line.

**Good for:** clinics where patients mostly book and walk-ins are fewer.

**Watch out for:** be strict about late arrivals, or the window means nothing.

### Option 3: Separate sessions
Morning for appointments, evening for walk-ins. Or the reverse.

**Good for:** busy single-doctor clinics where mixing causes constant trouble.

**Watch out for:** patients who don't fit either session. Keep a few emergency slots.

:::compare The three rules at a glance
|  | Fixed slots | Time window | Separate sessions |
| How it works | Every third token is for appointments | Booked patients seen within 15 minutes of their time | Mornings for bookings, evenings for walk-ins |
| Best when | About a third of patients book | Most patients book | Mixing causes trouble every day |
| Watch out for | Give no-show slots to walk-ins | Be strict about late arrivals | Keep a few emergency slots |
:::

## Show the rule to patients

Whichever rule you choose, put it on a board near the desk, in plain words:

> "Booked patients are seen within 15 minutes of their time. Walk-in patients are seen in order of arrival. Emergencies are seen first."

When patients can read the rule, they argue with the board, not with your receptionist. In practice, they mostly don't argue at all.

## Let the display do the explaining

A queue display that shows both types of tokens helps a lot. For example:

:::board A display that shows both lines
| Line | Now serving | Next |
| Appointments (A) | A-07 | A-08 |
| Walk-ins (W) | W-14 | W-15, W-16 |
:::

Different prefixes make the mix visible. The walk-in patient can see that an appointment patient going in is part of the plan, not favouritism.

## Handle the tricky cases ahead of time

Write down what happens when:

- **An appointment patient is late.** Do they lose their slot, or wait for the next gap?
- **A patient misses their call.** Back of the line, or after the current patient?
- **An emergency comes in.** Who decides, and how is it shown on the display?
- **A regular or elderly patient needs priority.** Is there a "priority" token, and who can issue it?
- **The doctor runs very late.** Who messages booked patients, and when?

Each of these is a five-second decision when it's already written down, and a five-minute argument when it isn't.

## Let the system follow your rule, not the other way round

Many ready-made token apps have one fixed way of mixing appointments and walk-ins. If it doesn't match your clinic, staff end up working around it, and the arguments come back.

The rule should come from how your clinic works. The software should just follow it. That's why we start every clinic queue by watching the desk on a busy evening before building anything.

## Quick recap

- The fight isn't about patients. It's about a rule nobody can see.
- Pick one of three rules: fixed slots, time windows, or separate sessions.
- Put the rule on a board and show token types on the display.
- Decide the tricky cases before they happen.

More on setting up the whole system in [the simple guide to a queue system for small clinics](/blog/clinic-queue-system-guide).
`,
};

export default post;
