const post = {
  order: 20,
  industry: "edtech",
  cta: "fix",
  date: "2026-12-06",
  meta: {
    title: "Live Classes for 500+ Students: The Decisions That Matter | Hangoutech",
    description: "What it takes for a live-class platform to hold up when hundreds of students join at once: video, weak networks, recordings, tests and payments. Lessons from a coaching platform we built.",
    keywords: "live class platform India, coaching centre live class app, LMS for coaching institute, online class platform 500 students",
  },
  title: "Live classes for 500+ students: the decisions that matter",
  hook: "Class starts at 7. At 7:02, half your students are stuck on a loading screen.",
  faqs: [
    { q: "How many students can join a live class on a custom platform?", a: "It depends on how it's built. The coaching platform we built handles 500 students in one live class." },
    { q: "How do you make live classes work on weak mobile networks?", a: "Put clear audio first, keep the board or slides sharp, and reconnect students automatically when their network drops." },
    { q: "What helps coaching centres keep their students?", a: "One-tap class access, recordings of every class, auto-graded tests, built-in fee payments, a parent view and a mobile app. For the centre we worked with, retention rose from 68% to 89%." },
  ],
  body: `
Running a live class for 30 students is easy. Any video tool works. Running one for 500, at the same minute, every evening, is a different job.

We built an online learning platform for an IIT-JEE and NEET coaching centre in Bengaluru with over 2,000 students. Before, classes ran on Zoom links shared over WhatsApp, fees came in by bank transfer, and marks lived in Excel. The new platform handles 500 students in a live class at once.

:::compare The coaching centre, before and after
|  | Before | After |
| Classes | Zoom links on WhatsApp | One tap in the app |
| Fees | Bank transfers, chased by phone | Paid online, fully automated |
| Marks | Excel sheets | Auto-graded tests, instant scores |
| Parents | Called the office | Parent portal |
:::

Here are the decisions that matter most when you plan for that kind of scale.

## Decision 1: Plan for the first five minutes

Most platforms don't fail in the middle of a class. They fail at the start, when everyone joins at once.

That means:

- **Students should open class with one tap.** No hunting for links in a WhatsApp group.
- **Login should be quick and remembered.** A student typing a password at 6:59 pm is a student who joins late.
- **The system should be tested with a crowd before launch.** Not with five people in the office.

## Decision 2: Design for weak networks, not office Wi-Fi

Many students join from home on mobile data, often on budget phones. The class must keep working when the network dips.

- **Audio matters more than video.** If the network is weak, students should still hear the teacher clearly, even if the video drops in quality.
- **The board or slides should stay sharp.** For maths and physics, a blurry board is useless.
- **Reconnect automatically.** When a student's network drops, they should rejoin without doing anything.

## Decision 3: Every live class becomes a recorded class

Students miss classes. Networks fail. Some students want to watch a hard topic twice.

Recording every live session into a course library, organised by subject and chapter, turns one class into something students use for months. It also helps students who join the course late.

## Decision 4: Tests should mark themselves

A coaching centre lives on its test series. If teachers have to mark every test and type marks into Excel, tests become rare.

Auto-graded tests change that. On the platform we built, 400+ students take online tests every week, and they see their scores and weak topics right away.

## Decision 5: Fees inside the platform

When fees live outside the platform, in bank transfers and reminders, two problems appear: money gets missed, and staff spend hours chasing it. Putting online payments inside the platform meant fee collection became automatic, with no manual follow-ups. More on this in [How coaching centres can stop chasing fees](/blog/stop-chasing-coaching-fees).

## Decision 6: Give parents a view

Parents pay the fees. They want to know if their child is attending and improving. A parent portal with attendance and test scores answers their questions before they call. We cover what to include in [What parents really want to see in a school app](/blog/what-parents-want-school-app).

## Decision 7: A mobile app, not just a website

Most students study on their phones. A companion Android app made it easier to join class, watch recordings and take tests on the move.

## What changed

For this coaching centre, student retention went from 68% to 89% year on year. Students were leaving for competitors with better platforms. Now they had one of their own.

:::bars Student retention at the coaching centre, year on year
Before the platform :: 68 :: 68%
After the platform :: 89 :: 89%
:::

The platform didn't make the teaching better. The teachers were already good. It removed the friction that was making students leave.

## Quick recap

- Plan for everyone joining at once, not the middle of class.
- Design for weak mobile networks: clear audio and a sharp board first.
- Record every class into a library.
- Auto-graded tests, built-in payments and a parent view do the heavy lifting.
- Students study on phones, so give them an app.
`,
};

export default post;
