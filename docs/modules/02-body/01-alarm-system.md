# Your alarm system, explained

> After this lesson you can explain what each anxious symptom is for, tell a false alarm from a real one, and know which
> symptoms belong with a doctor.

## Why it matters

The dentist's waiting room has six chairs, and five are taken. You sit down in the last one. Nobody speaks. Then your
stomach gurgles, loudly, and within two seconds your heart is thumping, your ears are hot and you are studying a poster
about gums as if there will be an exam.

Nothing dangerous has happened. Your body has reacted as though something had. If you don't know why, the reaction itself
becomes frightening: *what is wrong with me, and can they see it?* Now you are afraid of the room **and** of your own
pulse.

Understanding the machinery won't switch it off. It does remove that second layer of fear, and the second layer is often
the heavier one.

## A smoke detector, not a judge

Your body has a fast system for danger. It acts before you have finished thinking, because in real danger thinking is too
slow. When it goes off, adrenaline and other stress chemicals reach your heart, lungs, muscles and skin within seconds.

It works like a smoke detector. A good detector goes off for a house fire, and also for toast. It is built to be too
sensitive, because a missed fire costs more than ten false alarms. For people with social anxiety, the detector has been
installed right above the toaster. A pause in a conversation, a raised eyebrow, or your name called out in a meeting is
enough.

The alarm has four well-known settings:

| Setting | What it does | How it looks around people |
| --- | --- | --- |
| **Fight** | Pushes back | Irritation, a sharp tone, arguing about something small |
| **Flight** | Gets you out | Leaving early, looking for the door, suddenly needing the toilet |
| **Freeze** | Goes still and quiet | Blank mind, stiff face, "I couldn't get a word out" |
| **Please** | Keeps the other person happy | Agreeing, laughing at things that aren't funny, saying yes and regretting it |

People tend to know the first two. If you have always wondered why you go silent, or why you hear yourself volunteering for
things you don't want, you may be looking at the last two. They are automatic protection and not weak character.

## What each symptom is for

Every sensation has a job. The job is just wrong for a waiting room.

| What you feel | What it is for |
| --- | --- |
| Racing, pounding heart | Sending more blood to your muscles |
| Fast breathing, tight chest | Taking in extra oxygen for effort |
| Dizziness, tingling fingers | A side effect of breathing faster than you need to |
| Sweating | Cooling a body that expects to run |
| Shaking hands or voice | Tense muscles, ready to move and with nothing to do |
| Dry mouth, churning stomach | Digestion on pause |
| Hot face | Blood flow to the skin increasing |
| Tunnel vision, blank mind | Attention narrowing to the threat |

Read down the right-hand column. That is a body preparing you to sprint away from something. It is working hard on your
behalf, with bad information.

## Up, over and down

An alarm feels as if it will climb for ever until you either escape or break. It doesn't. Your body can't keep up that
level of effort. Anxiety **rises, peaks and comes down**, usually unevenly, with a few bumps on the way.

If you always leave on the way up, you never find that out. You only learn that leaving stopped it. Staying a little
longer, even while uncomfortable, lets you discover the other side of the hill. Some days it comes down quickly. Some days
it is still humming when you go home, and you managed anyway. Both count.

### Panic attacks

A panic attack is the alarm at full volume. It can bring a pounding heart, chest tightness, trembling, shortness of breath,
a feeling of unreality, and the thought *I'm dying* or *I'm losing control*. It is one of the most frightening things a
healthy body can do. It usually passes within minutes, although you may feel drained and shaky for a good while after.

If you know from a doctor that this is what you have, some plain sentences can help while it passes:

- "This is a panic attack. I've had one before and it ended."
- "I don't have to fix it. I have to wait."
- To someone nearby: "I'm having a panic attack. It'll pass. Could you stay with me for a few minutes?"

If attacks keep coming, or you have begun arranging your life around avoiding them, please talk to a doctor or therapist.
There are good treatments, and you don't need to work through this part alone.

::: danger When it is not a job for this course
New or unexplained **chest pain, fainting, or serious trouble breathing** needs medical help. Call your local emergency
number if it is severe, or if pain spreads to your arm, jaw or back. Don't talk yourself out of it because "it's probably
anxiety". Doctors would much rather check and send you home. A racing or uneven heartbeat that shows up when you are
relaxed is also worth an appointment.
:::

## False alarm or real danger?

The siren sounds the same for both, so you have to check the facts and not the volume. Ask:

1. **What could actually happen here?** Embarrassment, or harm?
2. **Is this person doing something**, or am I predicting something? Someone standing too close, ignoring your no, or
   insulting you is doing something.
3. **Would I tell a friend to stay?**

If a stranger follows you, a date won't accept a refusal, or a colleague humiliates people, then the detector has found
smoke. Leave, get to other people, call someone. You owe nobody an explanation, and staying would not be brave practice.
Everything in this course about staying put is for **false alarms**: safe situations that feel unsafe.

## Give the energy another name

Telling a racing body to calm down is a tall order. It is ready for action, and you're asking for a nap. There is another
option, which keeps the energy and changes the label.

In a set of studies published in 2014, Alison Wood Brooks asked people to say "I am excited" before stressful tasks such as
singing or public speaking. They did better than people who tried to calm themselves. Fear and excitement feel nearly the
same in the body. The story attached to them differs.

Use wording you can believe:

- "My body's getting ready."
- "This is energy. I can use it."
- "I'm nervous because I care how this goes."
- "I'm excited, and I'd also like to run away." (Honest, and often funny enough to loosen something.)

::: tip 🌍 In real life
Climb a flight of stairs quickly, or do anything that raises your pulse in a way your body is happy with. Then stand still
for one minute and notice your heart, breath and warm face. Say, "Same sensations, no danger." Watch them come down
without your help.
:::

## ▶ Walkthrough

<SequencePlayer
  title="The alarm in a waiting room"
  :actors="[
    { id: 'body', label: 'Your body', icon: '🫀' },
    { id: 'you', label: 'You', icon: '🧍' },
    { id: 'room', label: 'Waiting room', icon: '🪑' },
  ]"
  :steps="[
    { from: 'room', to: 'you', label: 'silence, then your stomach gurgles', kind: 'event', say: 'You are in a full, quiet waiting room. Your stomach makes a long, loud noise.' },
    { from: 'body', to: 'you', label: 'adrenaline: heart, heat, sweat', kind: 'error', say: 'The smoke detector goes off. Your heart speeds up and your ears get hot. Your body is ready to run from five people with magazines.' },
    { from: 'you', to: 'you', label: 'I have to get out of here', kind: 'error', say: 'You think about waiting outside. If you leave now, your body will learn that leaving is what saved you.' },
    { from: 'you', to: 'room', label: 'What could happen here?', say: 'You check the facts instead of the volume. The worst thing on offer is a moment of embarrassment. This is toast, not fire.' },
    { from: 'you', to: 'body', label: 'Thanks. False alarm. I am staying.', say: 'You do not order your body to calm down. You name what is happening and let your feet rest on the floor.' },
    { from: 'body', to: 'body', label: 'still climbing', kind: 'self', say: 'It climbs a bit more. That is normal. The top of the hill comes after you decide to stay, not before.' },
    { from: 'you', to: 'room', label: 'Skipped breakfast. Sorry, everyone.', kind: 'res', say: 'You could say nothing, and that would be fine. Today you say, skipped breakfast, sorry everyone.' },
    { from: 'room', to: 'you', label: 'a smile, a page turns', kind: 'res', say: 'A man with a newspaper smiles. Somebody turns a page. The moment is already over for them.' },
    { from: 'body', to: 'you', label: 'slowly coming down', kind: 'res', say: 'Your pulse begins to settle, in its own time. You did not make that happen. You gave it room to happen.' },
  ]"
/>

## 🎬 Watch

Kelly McGonigal talks about seeing a pounding heart as your body getting ready to help you. Take it as a useful way of
looking at things, and not as medical advice.

<VideoEmbed id="RcGyVTAoXEU" title="How to Make Stress Your Friend" author="TED" />

## Common pitfalls

::: warning Checking whether it has gone yet
Measuring your pulse every thirty seconds keeps the alarm interested. Check in once, then give your attention something else
to do, such as the poster, the music or the person talking.
:::

::: warning Treating a loud alarm as strong evidence
"I feel this frightened, so it must be bad" sounds logical. The siren tells you the detector is sensitive. It says very
little about the size of the fire.
:::

::: warning Blaming every symptom on anxiety
Thyroid problems, low iron, some medicines, a lot of caffeine and many other things can also make a heart race. Get new or
changing symptoms looked at once, properly. Then stop searching for them online at night.
:::

::: warning Getting angry with yourself for freezing
Freezing happens before you get a say. Afterwards, talk to yourself as you would to someone who had been startled: "That
was a lot. I'm all right now."
:::

## Quiz

<Quiz :questions="[
  { q: 'Tomas goes silent whenever his boss asks him a direct question, and later calls himself a coward. What is a more accurate description?', options: ['His alarm has a freeze setting, and it switched on by itself', 'He has nothing to contribute and his body knows it', 'He is choosing silence in order to avoid work', 'He is having a panic attack each time'], answer: 0, explain: 'Freezing is one of the automatic protective reactions. He can work with it, but it is no verdict on his courage.' },
  { q: 'You are at a school parents evening and your heart is pounding. You feel an urge to leave and nothing threatening is going on. What gives your body the most useful information?', options: ['Leaving now, so that it can recover', 'Waiting in the car until your pulse is normal', 'Staying a bit longer and seeing what the alarm does', 'Checking your pulse until it drops'], answer: 2, explain: 'Alarms rise, peak and fall. If you always go on the way up, you never see the rest of the curve.' },
  { q: 'A man you have just met at a bar keeps blocking your way after you have said no. Your heart is racing. What does this lesson suggest?', options: ['Stay, because anxiety always passes', 'Say you are excited and carry on talking', 'Use the long exhale until you feel calm', 'Leave and get to other people, because this is a real alarm'], answer: 3, explain: 'He is doing something, and it ignores your no. Staying with discomfort is only for safe situations.' },
  { q: 'Leila has had chest pain on three mornings this week. She has always been anxious. What is the best next step?', options: ['Practise staying with it, since it is probably anxiety', 'Get medical help now, even though anxiety is possible', 'Wait a month and see whether it settles', 'Look up the symptoms and compare them'], answer: 1, explain: 'New chest pain is a medical question first. Being an anxious person does not protect anyone from other causes.' },
]" />

## Key takeaways

- Your symptoms are **preparation for action**, aimed at the wrong target.
- The alarm has four settings: **fight, flight, freeze and please**. None of them is a character flaw.
- Anxiety **rises, peaks and falls**. Staying in a safe situation lets you see the whole curve.
- Check the **facts, not the volume**. If someone is harming or pressuring you, leave.
- **"I'm excited"** or "my body's getting ready" is often easier to believe than "calm down".
- New chest pain, fainting or serious trouble breathing goes to a **doctor**, straight away.
