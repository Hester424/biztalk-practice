// ══════════════════════════════════════════════════════
// 📦 DIALOGUES DATA
// ══════════════════════════════════════════════════════
// To add new content, just push new objects to this array.
// 
// Three types supported:
//   "fill"  — select the correct option to fill blanks
//   "type"  — type the missing word (with hint)
//   "order" — drag to reorder conversation lines
//
// Categories: "smalltalk" | "meeting" | "email"
// ══════════════════════════════════════════════════════

const DIALOGUES = [

  // ────────────────────────────────────────────────────
  // 💬 SMALL TALK
  // ────────────────────────────────────────────────────

  {
    id: "st1",
    category: "smalltalk",
    type: "fill",
    context: "Monday morning, meeting a colleague at the coffee machine.",
    speakers: { a: "You", b: "Tom" },
    lines: [
      { speaker: "b", text: "Hey! How was your weekend?" },
      { speaker: "a", text: "Pretty good, thanks! I finally got around to {0}.", options: ["catching up on some rest", "catch up some rest", "caught up on resting", "to catch up resting"], answer: 0 },
      { speaker: "b", text: "Nice! You definitely deserved it after last week's crunch." },
      { speaker: "a", text: "Yeah. How about you? Did you {1} anything fun?", options: ["get up to", "get on to", "get in to", "get down to"], answer: 0 }
    ],
    explanation: "<strong>\"catch up on\"</strong> means to do something you've been behind on. <strong>\"get up to\"</strong> is a casual way to ask what someone did."
  },

  {
    id: "st2",
    category: "smalltalk",
    type: "type",
    context: "Introducing yourself to a new team member on their first day.",
    speakers: { a: "You", b: "Lisa" },
    lines: [
      { speaker: "a", text: "Hi there! You must be Lisa. I'm [name] from the OPX team." },
      { speaker: "b", text: "Yes! Nice to meet you. I just joined the quality team." },
      { speaker: "a", text: "Welcome aboard! If you need anything, don't {0} to reach out.", answer: "hesitate", hint: "h_s_t_te" },
      { speaker: "b", text: "That's so kind, thank you!" },
      { speaker: "a", text: "Let me know if you'd like me to {1} you around the office later.", answer: "show", hint: "sh__" }
    ],
    explanation: "<strong>\"Don't hesitate to...\"</strong> is a warm, professional way to offer help. <strong>\"Show someone around\"</strong> means to give a tour."
  },

  {
    id: "st3",
    category: "smalltalk",
    type: "order",
    context: "Wrapping up a casual hallway conversation before heading to a meeting.",
    correctOrder: [
      "Well, it was great catching up with you!",
      "Yeah, likewise! We should grab coffee sometime.",
      "Definitely. How about Thursday afternoon?",
      "Sounds good. I'll send you a calendar invite.",
      "Perfect, see you then!"
    ],
    explanation: "Natural conversation closings follow a pattern: <strong>signal ending → agree → suggest next step → confirm → final goodbye</strong>."
  },

  // ────────────────────────────────────────────────────
  // 📊 MEETINGS & PRESENTATIONS
  // ────────────────────────────────────────────────────

  {
    id: "mt1",
    category: "meeting",
    type: "fill",
    context: "Leading a weekly team sync — opening the meeting and setting the agenda.",
    speakers: { a: "You", b: "Team" },
    lines: [
      { speaker: "a", text: "Alright, let's {0}. We have a few items on the agenda today.", options: ["get started", "get starting", "start to get", "begin starting"], answer: 0 },
      { speaker: "a", text: "First, I'd like to {1} the progress on the Q2 targets.", options: ["go over", "go through on", "go into at", "go about"], answer: 0 },
      { speaker: "b", text: "Sure. Should we also cover the client feedback from last week?" },
      { speaker: "a", text: "Good point. Let's {2} that for the end if we have time.", options: ["table", "desk", "shelf", "bench"], answer: 0 }
    ],
    explanation: "<strong>\"Get started\"</strong> opens a meeting. <strong>\"Go over\"</strong> means to review. <strong>\"Table (something)\"</strong> means to postpone discussion — note: in US English this means delay; in UK English it can mean the opposite!"
  },

  {
    id: "mt2",
    category: "meeting",
    type: "type",
    context: "Presenting quarterly results to leadership and handling a question.",
    speakers: { a: "You", b: "Manager" },
    lines: [
      { speaker: "a", text: "As you can see from the chart, we've exceeded our target by 12%." },
      { speaker: "b", text: "That's impressive. What do you attribute this improvement to?" },
      { speaker: "a", text: "I'd say it mainly {0} down to the process changes we implemented in February.", answer: "comes", hint: "c_m_s" },
      { speaker: "b", text: "Can you elaborate on that?" },
      { speaker: "a", text: "Sure. To put it {1}, we automated the bottleneck steps and cut turnaround time by 40%.", answer: "simply", hint: "s_mpl_" }
    ],
    explanation: "<strong>\"Comes down to\"</strong> means the main reason is. <strong>\"To put it simply\"</strong> is a professional way to simplify your explanation."
  },

  {
    id: "mt3",
    category: "meeting",
    type: "order",
    context: "Politely disagreeing with a proposal during a brainstorming session.",
    correctOrder: [
      "That's an interesting approach, and I see where you're coming from.",
      "However, I have some concerns about the timeline.",
      "Based on our past experience, this type of rollout usually takes longer than expected.",
      "What if we piloted it with one team first to test the waters?",
      "That way we can gather data before committing to a full launch."
    ],
    explanation: "Professional disagreement follows: <strong>acknowledge → state concern → provide evidence → suggest alternative → explain benefit</strong>."
  },

  // ────────────────────────────────────────────────────
  // ✉️ EMAIL & SLACK
  // ────────────────────────────────────────────────────

  {
    id: "em1",
    category: "email",
    type: "fill",
    context: "Writing a Slack message to follow up on an overdue deliverable from another team.",
    speakers: { a: "You (Slack)", b: "" },
    lines: [
      { speaker: "a", text: "Hi team, just wanted to {0} on the status of the vendor report.", options: ["follow up", "follow down", "follow through", "follow in"], answer: 0 },
      { speaker: "a", text: "It was originally {1} last Friday, and I want to make sure we're still on track.", options: ["due", "owed", "expected on", "timed for"], answer: 0 },
      { speaker: "a", text: "Could you give me a quick {2} when you get a chance?", options: ["update", "upgrade", "upload", "upkeep"], answer: 0 }
    ],
    explanation: "<strong>\"Follow up on\"</strong> = check progress. <strong>\"Due\"</strong> = the deadline date. <strong>\"Give an update\"</strong> = share current status. This tone is polite but clear about urgency."
  },

  {
    id: "em2",
    category: "email",
    type: "type",
    context: "Sending an email to schedule a cross-functional alignment meeting.",
    speakers: { a: "You (Email)", b: "" },
    lines: [
      { speaker: "a", text: "Subject: Alignment Meeting — Project Falcon" },
      { speaker: "a", text: "Hi all, I'd like to {0} a meeting to align on the next steps for Project Falcon.", answer: "propose", hint: "pr_p_se" },
      { speaker: "a", text: "Please find the agenda {1}.", answer: "attached", hint: "_tt_ch_d" },
      { speaker: "a", text: "Let me know your {2} this week and I'll send out an invite.", answer: "availability", hint: "av__lab_l_ty" }
    ],
    explanation: "<strong>\"Propose a meeting\"</strong> is more professional than \"set up\". <strong>\"Attached\"</strong> for email attachments. <strong>\"Availability\"</strong> is the standard way to ask about free time."
  },

  {
    id: "em3",
    category: "email",
    type: "order",
    context: "Structuring a professional email to decline a meeting invitation politely.",
    correctOrder: [
      "Thank you for the invitation to the workshop next Tuesday.",
      "Unfortunately, I have a conflicting commitment that I'm unable to reschedule.",
      "Would it be possible to get a summary of the key takeaways afterward?",
      "I'd also be happy to provide my input asynchronously if that would be helpful.",
      "Thanks for understanding, and sorry I can't make it."
    ],
    explanation: "Declining an invitation professionally: <strong>thank → explain briefly → request follow-up → offer alternative contribution → close warmly</strong>."
  }

];
