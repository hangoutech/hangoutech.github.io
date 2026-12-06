const post = {
  order: 14,
  industry: "healthcare",
  cta: "decide",
  date: "2026-12-06",
  meta: {
    title: "Starting Telemedicine in India: What You Actually Need | Hangoutech",
    description: "What a clinic really needs to start online consultations in India: booking, payments, video, digital prescriptions and records. And what you can skip at the start.",
    keywords: "start telemedicine India, online consultation platform clinic, telemedicine software India, virtual clinic setup",
  },
  title: "Starting telemedicine in India: what you actually need (and what you don't)",
  hook: "A Zoom link and a UPI QR isn't a telemedicine service. But you don't need a huge build either.",
  faqs: [
    { q: "What do I need to start telemedicine in India?", a: "Five things: slot booking, payment while booking, a reliable video call, digital prescriptions, and a record of every consultation. Follow the Telemedicine Practice Guidelines published in 2020." },
    { q: "Is WhatsApp video enough for online consultations?", a: "It works as a stopgap, but links get lost, payments get missed, prescriptions end up as photos, and patient messages sit on a personal phone." },
    { q: "Do I need a mobile app to offer telemedicine?", a: "Not at the start. A mobile-friendly website with WhatsApp links works for most clinics. Add an app later if patients ask for one." },
  ],
  body: `
Many doctors started online consultations during the pandemic with whatever was at hand. A WhatsApp video call. A Google Meet link. Payment by UPI before the call.

It worked as a stopgap. But it's messy to run long-term. Links get lost, payments get missed, prescriptions get sent as photos, and there's no record of who was seen when.

:::compare
|  | The stopgap | A proper setup |
| Booking | "Call me around 4" | A time slot with reminders |
| Payment | "Please pay now" at the start of the call | Paid while booking |
| Prescription | Photo of handwriting | Digital, with registration number |
| Records | Scattered across chats | Every consultation saved |
| Patient messages | On the doctor's personal phone | On a clinic account |
:::

If you want to offer online consultations properly, here's what you actually need, and what can wait.

## First, follow the rules

India has official **Telemedicine Practice Guidelines**, published in 2020 by the Ministry of Health and Family Welfare. Read them before you start. In short, they cover things like:

- Who can offer telemedicine and how the doctor identifies themselves
- Getting the patient's consent
- Which medicines can and can't be prescribed remotely
- Keeping records of the consultation

Any system you use should make it easy to follow these, not harder.

## What you actually need

### 1. Booking with a time slot
Patients pick a time. The doctor's calendar shows it. Both get a reminder. This replaces "call me around 4."

### 2. Payment before the call
Collect the fee when booking, through UPI or a card. No awkward "please pay now" at the start of the call. Clear refund rules if the doctor cancels.

### 3. A reliable video call
It should open in one tap from a link, with no app download for the patient. It should also handle weak networks by dropping to audio when video struggles. Many patients will join from a basic phone on mobile data.

### 4. Digital prescriptions
A proper prescription with the doctor's name and registration number, sent to the patient right after the call. Not a photo of handwriting.

### 5. A record of every consultation
Date, time, complaint, advice, prescription. This protects you and helps with follow-ups.

That's the core. Five things.

## What you can skip at the start

- **A custom mobile app.** A mobile-friendly website with WhatsApp links works for most clinics starting out. Add an app later if patients ask for it.
- **AI symptom checkers.** Nice to have, not need to have.
- **Integration with every lab and pharmacy.** Start by sending the prescription to the patient. Integrations can come later.
- **Group consultations and chat rooms.** Most consultations are one doctor, one patient.

## Common mistakes

- **Using personal WhatsApp numbers.** Patient messages then live on the doctor's personal phone, mixed with family chats. Use a clinic account.
- **No waiting room.** Patients join the call while the doctor is still with the previous patient. A virtual waiting room, like the [token queue in your physical clinic](/blog/let-patients-wait-at-home), fixes this.
- **No follow-up path.** After the call, the patient doesn't know how to book a follow-up or send test results. Make it one tap.

## Ready-made platform or your own?

Large consultation platforms bring you patients, but they also own the relationship and take a cut of each consultation.

Your own setup costs more to start, but the patients, the data and the brand stay yours. For clinics with an existing patient base who want to see them online, that usually makes more sense.

If you also need help with the clinic side, read [Patient portal or HMS: which does your clinic need first?](/blog/patient-portal-or-hms-first)

## Quick recap

- Read the Telemedicine Practice Guidelines before you start.
- You need five things: booking, payment, reliable video, digital prescriptions and records.
- Skip the custom app, AI and integrations at first.
- Use a clinic account, not personal WhatsApp.
- Your own setup keeps the patient relationship yours.
`,
};

export default post;
