# Breathing & grounding that work in public

> After this lesson you can use three breathing patterns and several grounding moves in public, without anyone noticing
> and without turning them into a condition for going in.

## Why it matters

You are standing outside a colleague's flat with a bag of crisps. Through the door you can hear eight or nine people
laughing. Your thumb is above the bell and it isn't moving. If someone told you now to lie down, close your eyes and
picture a beach, it would be useless. You need something that takes fifteen seconds, works standing up, and looks like
nothing at all.

That is the standard for everything in this lesson: small, quick, and possible in a lift, at a till or halfway through a
sentence.

## The rule that comes first

Before the techniques, one agreement with yourself. **You are going in either way.**

The breath is there to keep you company on the way through the door. It isn't there to check whether you're calm enough to
be let in. Compare these two sentences:

- "I'll do three breaths **and then** ring the bell."
- "I'll do three breaths **until** I feel ready to ring the bell."

They look almost the same and lead to different lives. In the first, breathing is part of the action. In the second, the
feeling is in charge, and if it doesn't arrive you go home with the crisps. If you notice you are breathing *until*, count
to three and ring.

## Three ways to breathe

You can't tell your heart to slow down directly. You can influence it through your breath, because breathing is one of the
few automatic systems with a manual setting. Slow breathing, especially with a long out-breath, tends to lower your
breathing rate and take some of the edge off.

| Pattern | How | Good for |
| --- | --- | --- |
| **Long exhale** | In through the nose for about 4, out for about 6 | Almost anywhere. It is the easiest to hide |
| **Double-inhale sigh** | Breathe in, take one more short sip of air on top, then a long slow breath out. One to three times | A sudden spike. Do it round the corner, since it looks like a sigh |
| **Box** | In 4, hold 4, out 4, rest 4 | Waiting: a queue, a train, the minutes before a call |

The numbers are a guide. If 4 and 6 feel like too much, use 3 and 4. Keep it gentle, too. Huge, deep breaths can make you
light-headed, which feels like more anxiety. Aim for quiet and slow. If holding your breath is uncomfortable, or you have a
heart or lung condition, skip the box.

Try one now, while nothing is happening:

<BreathPacer />

### What the evidence says

It is honest and modest. Slow breathing with a long exhale does lower arousal in the moment. In a 2023 study by Balban and
colleagues, five minutes of breathing practice a day for a month improved people's mood. A small later study repeated it
and didn't find that effect on mood. So it is worth trying, it costs nothing, and it is not a cure. Some people also find
that watching their breath makes them more anxious. If you're one of them, go straight to the next section. You haven't
failed at breathing.

## Grounding: come back to the room

Anxiety lives in the next ten minutes. Grounding brings your attention to what is physically here now. It works through the
senses and doesn't require you to relax.

- **Feet.** Press both feet into the floor. Notice heel, ball, toes. Spread your toes inside your shoes.
- **Hands.** Feel the temperature of a cup, the edge of a table, the seam of your pocket.
- **Senses.** The classic version is five things you see, four you feel, three you hear, two you smell, one you taste. In
  public, shorten it: *one thing I see, one I hear, one I feel.*
- **Jaw and shoulders.** Let your teeth come apart and your tongue drop from the roof of your mouth. Lift your shoulders a
  centimetre, then let them fall. Most anxious people are holding both without knowing.
- **Cool water.** Run it over your wrists for half a minute, or sip it slowly. It is a strong, simple sensation, and a trip
  to the bathroom needs no explanation. Go back in when you have dried your hands.

Notice where most of these point: **outward**. The colour of a door, the hum of a fridge. If grounding turns into a careful
inspection of your own heartbeat, move your attention to something outside your skin.

## The invisible versions

| Where you are | What you can do, unseen |
| --- | --- |
| In a meeting | Feet flat, teeth apart, long exhale while someone else talks |
| At a till | Feel the card in your fingers, breathe out as you put it away |
| On a video call | Press your fingertips together below the camera |
| In a group chat at a party | Weight on both feet, feel the cold glass, listen for one word |
| On the phone | Stand up, one hand on a wall or table |
| About to speak | Breathe **out** first. The next breath comes in by itself, and your voice has something to stand on |

That last one is worth learning well. Nervous people take a big breath in, hold it, and then try to speak from the top of
it. Empty a little first.

::: tip 🌍 In real life
Attach one long exhale to something you already do today: every door you open. Handle, breathe out, go through. By this
evening you'll have practised a dozen times with no fear involved, and your body will know the move when there is some.
:::

## Practise when it's boring

People often try these skills for the first time in the worst moment of the month, and then decide that they don't work. You
wouldn't learn to swim during a shipwreck. A minute a day on the sofa or the bus is what makes a tool available under
pressure.

Expect a modest result. On a good day your anxiety might go from an 8 to a 6. A 6 is enough to say hello with.

## ▶ Walkthrough

<SequencePlayer
  title="Three breaths before a door"
  :actors="[
    { id: 'you', label: 'You', icon: '🧍' },
    { id: 'body', label: 'Your body', icon: '🫀' },
    { id: 'door', label: 'The door', icon: '🚪' },
  ]"
  :steps="[
    { from: 'door', to: 'you', label: 'laughter from inside', kind: 'event', say: 'You are outside a colleague\'s flat. Inside, people are laughing. You have a bag of crisps and an urge to go home.' },
    { from: 'body', to: 'you', label: 'heart fast, shoulders up', kind: 'error', say: 'Your heart is quick and your shoulders are somewhere near your ears.' },
    { from: 'you', to: 'you', label: 'Three breaths, and then I ring', say: 'You make the agreement first. Three breaths, and then I ring. Not until I feel ready. And then.' },
    { from: 'you', to: 'body', label: 'breath 1: feet on the mat', kind: 'res', say: 'First breath. In for four, out for six. You feel your feet on the doormat.' },
    { from: 'you', to: 'body', label: 'breath 2: jaw and shoulders drop', kind: 'res', say: 'Second breath. Your teeth come apart and your shoulders fall.' },
    { from: 'you', to: 'door', label: 'breath 3: green door, brass number', kind: 'res', say: 'Third breath. You look outward. A green door. A brass number seven, slightly crooked.' },
    { from: 'body', to: 'you', label: 'still nervous, maybe a 6', kind: 'note', say: 'You check in once. Still nervous. Perhaps a six instead of an eight. That was never the test.' },
    { from: 'you', to: 'door', label: 'rings the bell', kind: 'event', say: 'You ring the bell, with the nerves still there.' },
    { from: 'door', to: 'you', label: 'You came! Ooh, crisps.', kind: 'res', say: 'The door opens. You came, says your colleague. And you brought crisps. You are in.' },
  ]"
/>

## Common pitfalls

::: warning Breathing as an entry ticket
"I couldn't do my exercise, so I couldn't go" means the tool has become a crutch. Now and then, deliberately walk in without
doing anything first. It proves that you were the one who did it, not the breath.
:::

::: warning Trying hard to relax
Effort and relaxation pull against each other. Aim for "a slower breath out", which you can do, and leave "being calm" to
your body, which will get round to it.
:::

::: warning Hiding in the bathroom
Two minutes with cool water is a reset. Twenty minutes with your phone is leaving the party without your coat. Decide the
length before you close the door.
:::

::: warning Collecting techniques
You don't need fourteen methods. Pick one breath and one grounding move, and use them so often that they become dull.
:::

## Quiz

<Quiz :questions="[
  { q: 'Before a class, Aiko does breathing exercises on the stairs. After ten minutes she is still tense, so she goes home. What went wrong?', options: ['She used the wrong pattern for the situation', 'She stopped too early, and fifteen minutes would have worked', 'Feeling calm had become the condition for going in', 'Breathing exercises should only be done lying down'], answer: 2, explain: 'The breath was meant to go with her into the class. When calm is the entry ticket, a tense day means no class.' },
  { q: 'You are in a meeting and feel a spike of anxiety while someone else is speaking. Which move fits best?', options: ['A long exhale, with your feet pressed into the floor', 'Several very deep breaths, as big as you can manage', 'Closing your eyes and picturing a quiet place', 'Counting your heartbeats until they slow down'], answer: 0, explain: 'It is quick, invisible and gentle. Very big breaths can make you dizzy, and counting heartbeats keeps attention on the alarm.' },
  { q: 'Whenever Rob focuses on his breath, he feels more anxious. What is a sensible next step?', options: ['Push on, since the discomfort proves it is working', 'Hold each breath for longer', 'Conclude that nothing will work for him', 'Use his senses instead, such as sounds or the feel of a cup'], answer: 3, explain: 'Some people do better with attention outside the body. Grounding through the senses has the same purpose.' },
  { q: 'A friend asks whether breathing practice really works. Which answer is the most honest?', options: ['It cures anxiety if you do it every day', 'It can take the edge off in the moment, and longer-term results are mixed', 'It has been disproved and is a waste of time', 'It works only for people who meditate'], answer: 1, explain: 'Slow breathing lowers arousal. One study found better mood after a month, and a small later one did not. Worth trying, with modest hopes.' },
]" />

## Key takeaways

- Agree first: **"three breaths, and then I go"**, never "until I feel ready".
- **Long exhale** is the everyday pattern. The sigh is for spikes and the box is for waiting.
- **Grounding** uses feet, hands and senses to bring you back to the room. Point it outward.
- Teeth apart, shoulders down, and **breathe out before you speak**.
- The evidence supports a **modest, real effect**. An 8 that becomes a 6 is a good result.
- Practise on dull days, so it is there on difficult ones.
