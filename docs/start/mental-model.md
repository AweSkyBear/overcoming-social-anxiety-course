# The open-door mental model

> One picture that explains the whole course: a room, a door, a guard, and a compass.

## The room

Picture yourself in a room. It is warm enough, everything is familiar, and nobody can judge you here. The room is the part of
life you can live without much fear. It might include your family, your online friends, one colleague, the shop where they
know you.

Outside is everything else: people, work, love, help, adventure, and some embarrassment.

There is a door, and it isn't locked.

## The guard

Beside the door stands a guard. The guard's job is to protect you, and it takes the job seriously. Whenever you reach for the
handle, it raises the alarm: *They'll laugh. You'll freeze. Remember 2014.*

The guard isn't your enemy. It learned its job at some point, probably from something that hurt. It simply hasn't been told
that you've grown up, and it uses the same siren for a tiger and a team lunch.

People usually try one of two things. They **obey** the guard and stay in, and the room gets smaller each year. Or they **fight**
it and wait for the siren to stop before they go out, which never quite happens.

There is a third way. You nod at the guard, and you open the door with the siren on.

## Evidence retrains the guard

You can't lecture the guard. It doesn't speak that language. It only learns from **evidence**: you went out, stayed a while,
looked around, and came back in one piece. After one trip it shrugs. After ten different trips, it starts to turn the volume
down.

This explains why so much good advice fails, and what the course does about it:

| Common advice | Why it fails | What we do |
| --- | --- | --- |
| "Think positive" | The guard ignores slogans | Collect real results ([03](/modules/03-mind/)) |
| "Calm down first" | You wait forever | Go with the siren on ([02](/modules/02-body/)) |
| "Throw yourself in" | One terrible trip confirms the fear | Small steps, repeated ([04](/modules/04-courage/)) |
| "Nobody is looking at you" | You are the one looking at you | Attention outward ([03](/modules/03-mind/02-attention-outward)) |

## The compass

The door tells you *how*. It doesn't tell you *where*. For that you need a compass: what you care about. Kindness, fun, love,
good work, learning, faith, family, adventure, fairness.

Fear asks, "What could go wrong?" The compass asks, "What matters here?" Going to a colleague's farewell because you'd like to
be someone who says goodbye properly is a different trip from going because you "should be more social". The first has fuel
in it.

And sometimes the compass points inward, to the sofa. Rest is part of an open life. The difference is who decided. If you
stay in because you're tired and it's good for you, the door is still open. If you stay in because the guard shouted, it
closed a little.

## Look after the house

You can't travel well from a neglected house. Sleep, food, clean clothes, a body that moves, a kind inner voice, some quiet:
these don't earn you the right to go out. You have that already. They make each trip cheaper.

## ▶ Walkthrough

<SequencePlayer
  title="Opening the door with the siren on"
  :actors="[
    { id: 'you', label: 'You', icon: '🧍' },
    { id: 'guard', label: 'The guard', icon: '💂' },
    { id: 'world', label: 'Outside', icon: '🌍' },
  ]"
  :steps="[
    { from: 'world', to: 'you', label: 'neighbours having tea outside', kind: 'event', say: 'You are about to take the rubbish out. Two neighbours are sitting outside with a pot of tea.' },
    { from: 'guard', to: 'you', label: 'Wait until they are gone!', kind: 'error', say: 'The guard sounds the alarm. Wait until they are gone. You will not know what to say.' },
    { label: 'Obey, fight, or go with the siren on', over: ['you', 'guard'], say: 'You could obey and wait inside. You could argue until you feel calm. Or you could go with the siren on.' },
    { from: 'you', to: 'you', label: 'What matters? Knowing my neighbours', say: 'You check the compass. You would like to live in a place where people know each other.' },
    { from: 'you', to: 'guard', label: 'Thanks. I am going anyway.', say: 'You thank the guard, and you go anyway. Your heart is beating fast. That is allowed.' },
    { from: 'you', to: 'world', label: 'Hi. That looks nice.', kind: 'res', say: 'You say, hi, that looks nice. Four words. Your voice is a bit flat.' },
    { from: 'world', to: 'you', label: 'Want a cup?', kind: 'res', say: 'One of them asks whether you want a cup. You say, not today, but thank you, another time.' },
    { from: 'you', to: 'guard', label: 'evidence: 40 seconds, survived', kind: 'event', say: 'You go back inside with something new for the guard. Forty seconds, friendly, nothing broken.' },
    { from: 'guard', to: 'guard', label: 'turns the volume down by one', say: 'The guard writes it down and turns the volume down by one notch. That is all that happens in one trip, and it is enough.' },
  ]"
/>

## What progress looks like

It rarely looks like confidence at first. Early signs are small, and easy to miss:

- You notice the fear a second earlier.
- You do the thing and *then* realise you didn't rehearse it.
- You go over a conversation for ten minutes instead of all evening.
- You cancel less often, and when you cancel, you say so honestly.

Write these down when they happen. The guard has an excellent memory for disasters and a poor one for ordinary good days.

## Key takeaways

- Fear is a **guard**, not an enemy and not a fortune-teller.
- **Obeying** shrinks your world and **fighting** wastes your energy. Go with the siren on.
- Only **evidence from real life** turns the volume down, a little at a time.
- Let **what matters to you** choose the direction, not fear and not "should".
- Rest and self-care keep the house in order, so every trip costs less.

Next: [Module 01: Understanding Social Anxiety](/modules/01-understanding/).
