# Stopping the replay

> After this lesson you can recognise a replay while it's running, give the event a short and fair debrief, and decide
> whether anything needs to be repaired or whether you may go to sleep.

## Why it matters

It is ten to two. The bedroom is dark, and you're back in the office kitchen, where at 11 a.m. you said "you too" to
somebody who had wished you a happy birthday.

You've already looked at it from several angles. You've composed the witty answer that you could have given. You've
imagined what she told the others. Now your mind offers a related clip from 2017, in case you'd like to watch them together.

The kitchen moment lasted two seconds. So far you have given it fifty minutes. If you could sell this material, you'd be
rich. As it is, you'll be tired tomorrow, and a little more afraid of kitchens.

## What the replay is doing

Psychologists call this **post-event processing**. Clark and Wells described it as one of the parts that keep social anxiety
going. After an event you go over it in detail, looking for what went wrong. Since you're searching with anxious feelings and
with a memory full of self-monitoring, you find plenty.

It continues because it **feels useful**. It seems responsible:

- "If I work out what I did wrong, it won't happen again."
- "If I punish myself first, nobody else's opinion can hurt."
- "If I think about it for long enough, I'll be sure that it was all right."

Look at the results, though. When did hour two of a replay last give you something new? Replays rarely end in a conclusion.
They end in exhaustion, and they leave the event **worse in your memory than it was in the room**. Tomorrow's prediction is
then built on that darker version.

## Fact and film

Every memory of a social event contains two things.

**Facts** are what a camera would have recorded: words, actions, times. **Film** is everything your mind added: motives, tone,
other people's thoughts, a soundtrack.

| Fact | Film |
| --- | --- |
| "I said 'you too' when she said happy birthday." | "She thinks I'm an idiot." |
| "He looked at his watch once." | "He couldn't wait to get away from me." |
| "I talked for about three minutes." | "I went on and on, and everyone was suffering." |
| "Nobody answered my message this evening." | "They're discussing how strange it was." |

The film is always more dramatic, and you weren't given a true copy of it. You wrote it. This doesn't mean that the film is
always wrong. Perhaps he **was** in a hurry. It means that you don't know, so you can't convict yourself on it.

## The five-minute debrief

Your mind wants a review, so let it have one: a short one, on paper, with a fixed end. Set a timer for five minutes.

1. **Three facts.** Include at least one that is neutral or good.
2. **One thing that I'd do again.** Something small counts: I went, I asked a question, I stayed until nine.
3. **One thing that I'd try differently**, if there is one. Phrase it as an instruction for the future: "Next time I'll ask
   her name earlier." If you can't think of one in thirty seconds, there isn't one.
4. **Does anybody need something from me?** Usually no. More about that below.

When the timer rings, close the notebook and say, "File closed." It may feel silly to say it aloud. Do it anyway. A clear
ending is exactly what the replay lacks.

For the kitchen, that might be: "She wished me a happy birthday. I said 'you too'. She laughed and took her tea. I'd say good
morning to her again. Nothing to change. Nobody needs anything."

## When it starts again anyway

It will. A closed file is no lock. What matters is what you do when it opens by itself.

- **Label it.** "Replay." One word, in the tone you'd use for "rain". You aren't answering it, only saying what it is.
- **Do something physical.** Get up, drink some water, wash a cup, stretch, fold a towel. Rumination likes a body that lies
  still. In bed, turn over and feel the weight of the blanket, or get up for ten dull minutes and then go back.
- **Give it an appointment.** Choose a fixed **rumination window**, for example 6.15 to 6.30 p.m., in a chair and not in bed.
  When a replay turns up at midnight, say, "Tomorrow, quarter past six." Write one key word on paper if you're afraid of
  forgetting it. When the time comes, you may replay as much as you like until half past. Often you won't feel like it.
- **Don't outsource it.** Messaging three friends to ask "was I weird tonight?" is a replay with an audience. It calms you for
  an hour, and then the next question comes.

You are not trying to push the thought away. A thought that you push tends to push back. You're letting it play in a room that
you don't have to sit in.

If going over things keeps you awake most nights, or if the thoughts turn into hopelessness, please speak to a doctor or
therapist. This is something they can help with.

## When to apologise, and when not

Sometimes the replay has a point: you did hurt someone. The question is how to tell the difference.

| Ask | A repair is due | It can rest |
| --- | --- | --- |
| Was there an effect **on them**? | I was rude, broke a promise, or shared something private | I was awkward, quiet, or said a clumsy word |
| Did they show or say it? | They went silent, or told me it hurt | I'm only guessing |
| Who would the apology be for? | For them | To make my discomfort stop |

If a repair is due, make it **once, short and specific**: "I interrupted you twice yesterday, and that wasn't fair. I'm sorry.
I'd like to hear the rest." No speech about how terrible you feel. Otherwise they end up comforting you.

If it was only awkward, leave it. An apology for something the other person never noticed gives them a new problem to think
about. The kinder thing is a normal "good morning" the next day.

And if you truly can't tell, ask one direct question, once: "I made a joke about your presentation yesterday. Was that all
right with you?" Believe the answer.

::: tip 🌍 In real life
Tonight, write three camera facts about one conversation you had today, any conversation. It should take under two minutes.
Then write "file closed" underneath and put the paper somewhere other than your bedroom.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The 2 a.m. rerun"
  :actors="[
    { id: 'mind', label: 'Your mind', icon: '🎞️' },
    { id: 'you', label: 'You, in bed', icon: '🛏️' },
    { id: 'colleague', label: 'Colleague', icon: '☕' },
  ]"
  :steps="[
    { from: 'colleague', to: 'you', label: 'Happy birthday!', kind: 'event', say: 'Eleven in the morning, the office kitchen. A colleague says, happy birthday. You answer, you too. She laughs and takes her tea.' },
    { from: 'mind', to: 'you', label: 'And now, once more, in close-up', kind: 'error', say: 'Ten to two at night. Your mind has prepared a screening. You too. You said, you too.' },
    { from: 'mind', to: 'you', label: 'She told everyone', kind: 'error', say: 'The film gets longer. She told the others. They laughed. This is how they will remember you.' },
    { from: 'you', to: 'mind', label: 'Replay.', say: 'You give it a label. Replay. You do not argue, and you do not ask it to leave.' },
    { from: 'you', to: 'you', label: 'up, water, cold kitchen floor', kind: 'self', say: 'You get up and drink a glass of water. The kitchen floor is cold. For a moment you are back in your body.' },
    { from: 'you', to: 'mind', label: '3 facts. The rest is film.', kind: 'res', say: 'Three facts on a piece of paper. She congratulated me. I said, you too. She laughed and took her tea. The rest is film.' },
    { from: 'you', to: 'mind', label: 'Does she need anything? No.', kind: 'res', say: 'Did it hurt her? No. So there is nothing to repair. File closed. If you want more, come back tomorrow at quarter past six.' },
    { from: 'mind', to: 'you', label: 'What about 2017, though?', kind: 'error', say: 'Your mind makes one more offer. What about 2017? You say, replay, and turn the pillow over.' },
    { from: 'colleague', to: 'colleague', label: 'asleep since 11', kind: 'self', say: 'Somewhere across town your colleague has been asleep for three hours. The last thing on her mind was whether there was any milk left.' },
  ]"
/>

## 🎬 Watch

Guy Winch, a psychologist, argues that we should treat emotional injuries as readily as we treat a cut finger. He includes the
habit of going over upsetting events again and again.

<VideoEmbed id="F2hc2FLOdhI" title="How to practice emotional first aid" author="TED" />

## Common pitfalls

::: warning Turning the debrief into a longer replay
If your three facts have become two pages, you're back in the cinema. The limit is what makes this work. Five minutes, then
the timer wins.
:::

::: warning Trying to reach certainty
"I need to be sure that she wasn't offended" has no finish line, because nobody can be sure of that. Practise ending on
"I don't know, and I'm going to leave it there".
:::

::: warning Sending the late-night message
"Sorry if I was weird earlier!!" written at 1 a.m. is the replay typing. Leave it as a draft. If it still seems necessary
after breakfast, make it one sentence long.
:::

::: warning Replaying only the bad scenes
Your mind keeps an archive of failures and throws away ordinary successes. Give it some competition: when something goes
quietly well, write that down too.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which of these is a fact and not film?', options: ['She was relieved when I left', 'I bored them with my story', 'He checked his phone twice while I was talking', 'They all noticed that I was nervous'], answer: 2, explain: 'A camera could have recorded it. It cannot tell you why he checked, and that is where the film usually starts.' },
  { q: 'It is late, and you are on your third round of a conversation from this afternoon. What is the best next move?', options: ['Think it through properly so that it is settled for good', 'Label it, get up and do something physical for a few minutes', 'Message a friend and ask whether you came across badly', 'Tell yourself firmly to stop thinking'], answer: 1, explain: 'A label and a moving body break the rhythm. Settling it for good has no end, and thoughts that you forbid tend to come back.' },
  { q: 'At dinner you told a story about a friend, and it contained something she had told you in confidence. She went quiet. What does the lesson suggest?', options: ['One short, specific apology to her', 'Letting it rest, as it is probably only film', 'A long message about how guilty you feel', 'Waiting to see whether she brings it up'], answer: 0, explain: 'There was an effect on her, and she showed it. This is a real repair, and it works best short and about her.' },
  { q: 'Why does going over an event for hours feel useful, even though it seldom is?', options: ['Because the brain solves problems best at night', 'Because each round removes some of the fear', 'Because you usually find a new solution after a while', 'Because it feels like taking responsibility and preventing the next mistake'], answer: 3, explain: 'The motive is sensible, and that is why it is hard to stop. The result is mostly tiredness, and a darker memory than the event deserves.' },
]" />

## Key takeaways

- The replay feels like **learning**, and it mostly produces fear and a bad night.
- Separate **fact** (what a camera saw) from **film** (what your mind added).
- Give the event **five minutes on paper**, then say "file closed".
- When it returns, **label it, move your body**, or send it to its appointment.
- Apologise when someone was **affected**. Leave it when it was only **awkward**.
- It is possible to end on **"I don't know"** and still sleep.
