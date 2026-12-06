const post = {
  order: 5,
  industry: "healthcare",
  series: "clinic-queue",
  cta: "queue",
  date: "2026-12-06",
  meta: {
    title: "Queue System for Multi-Doctor Clinics, Dental Practices and Labs | Hangoutech",
    description: "Why one shared queue breaks in multi-doctor clinics, dental practices and diagnostic labs, and how to set up separate lines that still work together.",
    keywords: "multi doctor clinic queue system, dental clinic token system, diagnostic lab queue management, polyclinic OPD queue",
  },
  title: "Three doctors, one queue? Where it breaks, and how to fix it",
  hook: "One shared queue for three doctors is how you get three waiting rooms full of complaints.",
  faqs: [
    { q: "Should a multi-doctor clinic use one queue or several?", a: "Several. Give each doctor, chair or counter its own token series, and show all of them on one display." },
    { q: "How should a dental clinic manage its queue?", a: "Queue by chair as well as by dentist, book long procedures with their real duration, and keep a few gaps for emergencies." },
    { q: "How can a diagnostic lab reduce waiting?", a: "Queue each step separately (registration, sample collection, imaging), move patients to the next step automatically, and collect fasting patients first." },
  ],
  body: `
A single-doctor clinic has a simple queue. Patients come in, take a number, and wait for one door.

Add a second doctor and things get messy. Add a lab counter, a procedure room or a pharmacy, and a single token number stops making sense.

This post is for polyclinics, dental practices and diagnostic labs: places where patients move through more than one line.

## Why one shared queue breaks

Picture this. Token 18 is for the skin doctor. Token 19 is for the general physician. The physician is free, but the display says "Now serving: 18." Patient 19 doesn't know they can go in. The physician sits idle. Patient 19 gets annoyed.

Or the reverse. One doctor is fast and one is slow. The shared line makes the fast doctor's patients wait for the slow one.

**One line works for one door.** More doors need more lines.

## The fix: one line per door, one view for everyone

The setup that works:

- **Each doctor or counter gets its own queue.** Its own token series, like D1-05, D2-12, LAB-08.
- **The display shows all of them.** One row per doctor or counter: "Dr. Priya: now D1-05, next D1-06."
- **The desk sees everything on one screen.** They can move a patient from one queue to another if needed.

Patients only follow their own line. The desk sees the whole picture.

:::board One screen, one row per door
| Doctor or counter | Now serving | Next |
| Dr. Priya · General | D1-05 | D1-06 |
| Dr. Arun · Skin | D2-12 | D2-13 |
| Lab · Sample collection | LAB-08 | LAB-09 |
:::

## Multi-doctor clinics

A few things to plan for:

- **Patients who see two doctors.** For example, general physician then a specialist. When the first visit ends, the patient joins the second queue automatically, near the front, not at the back.
- **Doctors who arrive at different times.** Each queue starts when that doctor starts. Patients for a late doctor can wait at home with live updates (see [Let patients wait at home](/blog/let-patients-wait-at-home)).
- **Moving patients when a doctor is overloaded.** The desk should be able to shift a patient, with their consent, to a free doctor of the same speciality.

## Dental clinics

Dental work is different because appointments vary a lot in length. A check-up takes 10 minutes. A root canal sitting takes much longer.

- **Queue by chair, not just by doctor.** If you have two chairs and one dentist, the dentist moves between them. The queue should show which chair is ready.
- **Use appointment lengths.** Book long procedures with their real duration so the following patients aren't promised a time that can't be met.
- **Keep a few gaps for walk-ins and emergencies.** A toothache can't wait till next week.

## Diagnostic labs

Labs often have several steps: registration and billing, sample collection, then sometimes an X-ray or ECG.

- **Queue each step separately.** Registration, collection, imaging.
- **Move patients forward automatically.** Once billing is done, the patient joins the collection queue without going back to the desk.
- **Separate fasting patients.** Patients who came fasting for blood sugar tests should be collected first. Most labs already do this informally. Make it a visible rule.
- **Tell patients when reports are ready.** The same WhatsApp channel that sent their token can send the report link later.

:::flow A lab visit, step by step
Registration and billing :: Patient joins the collection queue automatically
Sample collection :: Fasting patients go first
X-ray or ECG, if needed :: Its own queue, same patient token
Report ready :: Link sent on the same WhatsApp chat
:::

## What to watch out for

- **Too many screens.** One big display with clear rows is better than four small ones.
- **Confusing token codes.** Keep prefixes short and obvious. "D1" and "LAB" are fine. "OPD-GEN-A" is not.
- **Staff not moving patients between queues.** If moving a patient takes more than one or two taps, staff will skip it and send patients back to the desk.

## Quick recap

- One line works for one door. More doors need more lines.
- Give each doctor, chair or counter its own queue, shown on one display.
- Dental clinics should queue by chair and use real appointment lengths.
- Labs should queue each step and move patients forward automatically.

New to clinic queues? Read [the simple guide to a queue system for small clinics](/blog/clinic-queue-system-guide) first.
`,
};

export default post;
