# The loop that keeps fear alive

> After this lesson you can describe the steps that keep social anxiety going, find them in a situation from your own
> life, and name three places to cut the loop.

## Why it matters

Here is a puzzle. You have been in hundreds of meetings, shops, classes and parties. Almost none ended in disaster. By
now your brain should have worked out that people are mostly fine. So why does the next one still feel dangerous?

Because of what you do in those situations to feel safe. You stay quiet, rehearse every sentence, look at your phone,
leave early. It works for the next ten minutes. The price is that your brain credits the trick, not the people: *nothing
bad happened because I kept my head down.* The fear never gets tested, so it never gets smaller.

This is good news. It means nothing is broken in you. You are stuck in a loop, and loops can be cut.

## The six steps

The psychologists David Clark and Adrian Wells described this pattern in 1995, and it is still the basis of the
treatment that the UK's health guidelines recommend first. In everyday words:

| Step | What happens | What it sounds like |
| --- | --- | --- |
| **1. Prediction** | A situation appears and your mind forecasts trouble | "I'll say something stupid and they'll notice." |
| **2. Alarm** | Your body gets ready for danger | Heart, heat, tight throat, shaky hands |
| **3. Self-focus** | Attention turns inward, to how you must look | "My face is red. My voice sounds odd." |
| **4. Safety behaviour** | You do something to prevent the disaster | Short answers, phone, rehearsing, avoiding eyes |
| **5. Relief** | You get through it, or get out | "Thank God that's over." |
| **6. Replay** | Later you review it, looking for mistakes | "Why did I say that? They must think I'm strange." |

The replay becomes the evidence for the next prediction, and round it goes.

### Self-focus is the quiet engine

Step 3 deserves extra attention, because most people never notice it. When you turn inward, two things go wrong at once.

First, you use your feelings as a camera. You *feel* very red, so you assume you *look* very red. You picture yourself
from the outside, and the picture is built out of anxiety, not out of what anyone can see.

Second, you stop collecting real information. While you monitor your hands, you miss the nod, the smile, the person who
was about to ask you something. You leave with no evidence that it went fine, because you were not looking.

### Safety behaviours are reasonable, and they backfire

A safety behaviour is anything you do to stop a feared thing from happening. They are easy to miss because they often
look polite or sensible:

- Preparing a sentence so long that the topic has moved on.
- Asking lots of questions so nobody asks about you.
- Holding a glass tightly so your hand does not shake, which makes it shake.
- Speaking quietly so you attract less attention, so people lean in and say "sorry?"

Notice the last two. Many safety behaviours cause the thing you fear, or make you seem cold when you are frightened.
[Module 04](/modules/04-courage/03-safety-behaviours) helps you drop them one at a time.

### Relief teaches the wrong lesson

When you cancel a plan, the drop in tension is real and quick. Your brain learns from it: *leaving is what made me safe.*
Next time the urge to leave comes sooner and stronger. This is why avoiding things makes your world smaller even though
each single decision felt like looking after yourself.

::: tip 🌍 In real life
Today, catch one safety behaviour as it happens. You don't have to stop it. Say to yourself, "There's one." Noticing
without judging is the first cut in the loop, and it takes two seconds.
:::

## Where to cut it

You can't argue yourself out of step 2. The alarm goes off faster than thought. But most of the other steps are choices
once you can see them:

| Cut here | By doing this | Where you learn it |
| --- | --- | --- |
| Prediction | Write it down as something testable, then check | [Catching & testing predictions](/modules/03-mind/01-catching-predictions) |
| Alarm | Let it ring and stay in the room | [Module 02](/modules/02-body/) |
| Self-focus | Put your attention on the other person or the task | [Turning your attention outward](/modules/03-mind/02-attention-outward) |
| Safety behaviour | Drop one, keep the rest for now | [Dropping the crutches](/modules/04-courage/03-safety-behaviours) |
| Replay | Three facts, then close the file | [Stopping the replay](/modules/03-mind/03-stop-the-replay) |

You only need one cut. The steps feed each other, so weakening one weakens the rest. If you put your phone away during a
coffee break, you see more faces, collect more friendly signals, and have less material for the replay that night.

## ▶ Walkthrough

<SequencePlayer
  title="Same meeting, two loops"
  :actors="[
    { id: 'mind', label: 'Your mind', icon: '🧠' },
    { id: 'you', label: 'You', icon: '🧍' },
    { id: 'room', label: 'The room', icon: '👥' },
  ]"
  :steps="[
    { from: 'room', to: 'you', label: 'Any thoughts on this?', say: 'You are in a small meeting. Someone asks whether anyone has thoughts. You do have one.' },
    { from: 'mind', to: 'you', label: 'Prediction: I will sound stupid', kind: 'error', say: 'Your mind sends a forecast. I will ramble, and they will wonder why I am here.' },
    { from: 'you', to: 'you', label: 'heart up, face hot', say: 'The alarm rings. Your heart speeds up and your face feels hot.' },
    { from: 'you', to: 'mind', label: 'How do I look right now?', kind: 'error', say: 'Attention turns inward. You check your face and your voice, and you stop hearing the discussion.' },
    { from: 'you', to: 'room', label: 'silence, eyes on laptop', kind: 'error', say: 'You use a safety behaviour. You look at your screen and wait for the moment to pass.' },
    { from: 'mind', to: 'you', label: 'Relief, then replay', kind: 'error', say: 'Relief arrives at once. That evening the replay starts. They must think I have nothing to say. The next meeting now looks more dangerous.' },
    { label: 'Same meeting, one cut', over: ['mind', 'you', 'room'], say: 'Now rewind. Everything is the same, including the fear. This time you cut the loop in one place.' },
    { from: 'you', to: 'room', label: 'eyes up, on the speaker', kind: 'res', say: 'The heart still races. But you put your eyes back on the person speaking and follow what they say.' },
    { from: 'you', to: 'room', label: 'I would test it with one team first.', kind: 'res', say: 'You say one plain sentence. It is not brilliant. It is out.' },
    { from: 'room', to: 'you', label: 'Good point. Which team?', kind: 'res', say: 'Because you are looking, you see somebody nod and hear a follow-up question.' },
    { from: 'you', to: 'mind', label: 'new evidence', kind: 'event', say: 'Your mind receives something it rarely gets. A real result, collected with your eyes open. The next prediction will be a little less certain.' },
  ]"
/>

## Common pitfalls

::: warning Waiting for the anxiety to go first
If you wait until step 2 is quiet, you wait for years. The alarm calms down after you have shown it, many times, that
these situations are survivable. Action comes first and calm follows.
:::

::: warning Turning the loop into another stick
"I'm doing self-focus again, I'm hopeless" is only a new kind of self-focus. Treat it like spotting a bird: there it is,
interesting, back to what you were doing.
:::

::: warning Counting a good outcome as luck
If something goes well and you think "they were being polite" or "it only worked because I prepared", the loop is
protecting itself. Write the good outcome down as a fact before you explain it away.
:::

::: warning Mapping real danger as anxiety
If somebody mocks, threatens or harasses you, your alarm is right. The work in that case is to get support and distance,
not to expose yourself to more of it.
:::

## Quiz

<Quiz :questions="[
  { q: 'Mara spends parties in the kitchen washing glasses. She goes to many parties, but her fear has not changed in years. What explains it best?', options: ['She has not been to enough parties yet', 'Washing glasses keeps her fear untested, so it never gets updated', 'She is an introvert, so parties will always frighten her', 'She needs to be calm before she goes'], answer: 1, explain: 'Being present is not enough if a safety behaviour does the work. Her brain credits the kitchen, not the people.' },
  { q: 'Why does it feel as if everyone can see how red you are?', options: ['You use your own feelings as a picture of how you look', 'Blushing is always very obvious to others', 'People are trained to look for nervousness', 'Anxiety improves your eyesight'], answer: 0, explain: 'Self-focus builds the picture from sensations. Feeling hot becomes looking scarlet, whatever others really see.' },
  { q: 'You cancel dinner and feel instantly better. What has your brain learned?', options: ['That you needed rest', 'That dinner with friends is dangerous and cancelling kept you safe', 'That your friends do not mind', 'Nothing, because nothing happened'], answer: 1, explain: 'Quick relief is a strong teacher. It makes the next urge to cancel come sooner. Sometimes you do need rest, and module 05 shows how to tell the difference.' },
  { q: 'Which first change follows the advice in this lesson?', options: ['Remove every safety behaviour before the next event', 'Stay at home until the physical symptoms improve', 'Keep your phone in your bag during one coffee break this week', 'Prepare more, so nothing can go wrong'], answer: 2, explain: 'One cut in one situation is enough to start. Dropping everything at once is usually too much, and more preparation is often a safety behaviour itself.' },
]" />

## Key takeaways

- Social anxiety is a **loop**: prediction, alarm, self-focus, safety behaviour, relief, replay.
- It survives because **safety behaviours stop your fears from being tested**, not because you are weak or broken.
- **Self-focus** makes you judge your looks by your feelings and miss the friendly signals in front of you.
- **Relief is a teacher.** Each escape makes the next escape more likely.
- You only need to **cut the loop in one place**, and you can do that while your heart is still racing.
