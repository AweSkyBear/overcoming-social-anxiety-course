# Catching & testing predictions

> After this lesson you can catch an anxious thought, turn it into a prediction that real life can answer, and replace it
> with a sentence that is more useful, even if it isn't cheerful.

## Why it matters

Devon has to phone the letting agency about a broken boiler. The flat is cold. The number is on the screen. He has already
made tea, cleaned the sink and read about boilers for forty minutes.

If you asked him why he isn't calling, he'd say, "I hate phone calls." That sounds like a fact about Devon. Underneath is
something more specific, which went past so quickly that he didn't hear it: *They'll be annoyed, I'll stumble over my words,
and they'll say it's my own fault.*

That is a forecast. It has three parts, and each can be checked by one phone call. As long as it stays hidden behind "I hate
phone calls", it never gets checked, and he wears a coat in his kitchen.

## Thoughts arrive dressed as facts

A prediction doesn't introduce itself. It turns up as a feeling, a sudden need to tidy, or a sentence in the present tense:
*this is a bad idea.* To catch it, use the moment when you **don't** do something, or when your mood drops, and ask:

- "What am I afraid will happen?"
- "What would they do or say?"
- "And what would that mean about me?"

The third answer is often the one that hurts: *that I'm incompetent, that I don't belong.* You don't have to solve that
today. Seeing it explains why a call about a boiler weighs so much.

### Four common patterns

| Pattern | What it does | Sounds like |
| --- | --- | --- |
| **Mind reading** | Claims to know what others think | "She thinks I'm wasting her time." |
| **Fortune telling** | Claims to know what will happen | "I'll go blank and it'll be a mess." |
| **Catastrophising** | Goes straight to the worst end of the story | "If I get this wrong, I'll lose the job." |
| **"Should" rules** | Turns a wish into a law | "I should always have something interesting to say." |

Knowing the name gives you half a second of distance. "Ah, mind reading" is a different experience from "she thinks I'm
wasting her time", although nothing outside your head has changed.

## Make it testable

A vague prediction can never lose. "It'll be awful" will be judged by how you felt, and you felt anxious, so it wins every
time. Rewrite it until **somebody with a camera could say whether it happened.**

| Vague | Testable |
| --- | --- |
| "It'll be awkward." | "There'll be a silence of more than ten seconds and she'll leave." |
| "They won't want me there." | "Nobody will start a conversation with me in the first hour." |
| "I'll embarrass myself." | "My voice will shake and somebody will mention it." |
| "The agency will be horrible." | "The person will raise their voice or refuse to send anyone." |

Then add a number: **how sure am I, from 0 to 100%?** Devon might say 75. The number matters later. When a few 75% predictions
in a row haven't happened, you've learned something about your forecaster that no pep talk can give you.

## Four questions

Once the prediction is on paper, ask it these. Short answers are fine.

1. **What do I know, and what am I guessing?** "I know they've been slow to answer emails. I'm guessing that they'll be
   rude."
2. **What else could happen?** Give three possibilities, including a boring one. They're rude. They're friendly. They're
   tired, they take the address and they hang up.
3. **What would I say to a friend who thought this?** "They're an agency. Broken boilers are their Tuesday."
4. **If it did happen, and then what would I do?** This is the strongest of the four.

### "And then what would I do?"

Fear stops the film at the worst frame: the agent sighs, and you're frozen there for ever. Let the film run on. What
happens in the next minute, and the next day?

"They say it's my fault. Then I say, 'I'd like that in writing, please.' Then I hang up and feel bad for a while. Then I
email them, and ask Nadia what she did when it happened to her."

You haven't proved that all will be well. You've found out that you'd have a next move, and that is sturdier. Most of what
we dread is unpleasant **and** possible to handle.

## A more useful sentence

You may expect the next step to be a positive thought. "They'll love me! It'll be great!" Your mind won't believe it, and a
sentence that you don't believe tends to start an argument.

Look for one that is **true and helps you act**. A handy form is: *"It might ____, and I can ____."*

| Anxious sentence | Forced positive | More useful |
| --- | --- | --- |
| "I'll stumble over my words." | "I'll be brilliant!" | "I might stumble, and I can say it again." |
| "She'll think I'm odd." | "Everyone likes me!" | "I don't know what she'll think. I can be friendly." |
| "I should be over this by now." | "I'm totally fine!" | "This is hard for me, and I'm practising." |

Test your sentence by asking whether you could say it with a straight face to somebody who knows you well.

Then comes the important part. **Do the thing, or a small version of it, and compare.** Thinking makes a prediction looser.
Only the result can change it. What you're after is the gap between "75% sure they'd refuse" and "she asked for a time when
I'd be in".

If it does come true, that also counts as a result. Write down what happened **and how you handled it**. Quite
often the feared thing arrives and turns out smaller than advertised.

::: tip 🌍 In real life
Pick one thing you've put off that takes under five minutes: a call, a reply, a question. Write one line before it: "I
predict ____, and I'm ____% sure." Do it, and write one line after. That is a whole experiment.
:::

## ▶ Walkthrough

<SequencePlayer
  title="A thought put to the test"
  :actors="[
    { id: 'mind', label: 'Your mind', icon: '🧠' },
    { id: 'you', label: 'You', icon: '🧍' },
    { id: 'agency', label: 'The agency', icon: '📞' },
  ]"
  :steps="[
    { from: 'mind', to: 'you', label: 'I hate phone calls', kind: 'error', say: 'Your boiler is broken and you need to call the letting agency. Your mind says, I hate phone calls. You put the kettle on instead.' },
    { from: 'you', to: 'mind', label: 'What exactly are you afraid of?', say: 'You notice the delay and ask a question. What exactly are you afraid will happen?' },
    { from: 'mind', to: 'you', label: 'They will be rude and refuse', kind: 'error', say: 'Now it is specific. They will be rude, and they will refuse to send anybody.' },
    { from: 'you', to: 'you', label: 'written down: 75% sure', kind: 'note', say: 'You write it down with a number. Seventy-five per cent sure. A camera could check this one.' },
    { from: 'you', to: 'mind', label: 'And then what would I do?', say: 'Then the strongest question. If they do refuse, what would I do next? You would ask for it in writing and send an email. Unpleasant, and possible.' },
    { from: 'you', to: 'you', label: 'I might stumble. I can repeat it.', kind: 'res', say: 'You choose a useful sentence. I might stumble, and I can say it again.' },
    { from: 'you', to: 'agency', label: 'Hello, my boiler has stopped.', say: 'You call. You do stumble, over your own postcode. You say it again.' },
    { from: 'agency', to: 'you', label: 'Are you in tomorrow, 8 to 12?', kind: 'res', say: 'A tired voice says, are you in tomorrow between eight and twelve? No sigh, no blame. Two minutes.' },
    { from: 'you', to: 'mind', label: 'predicted 75%. Did not happen.', kind: 'event', say: 'You write down the result next to the forecast. Your mind has nothing to say for a moment. Then it starts on tomorrow, and you have one more result than you had this morning.' },
  ]"
/>

## Common pitfalls

::: warning Arguing with yourself for an hour
The four questions should take a few minutes. If you've been debating for longer, the thinking has become another way of not
calling. Stop at "good enough" and go and look.
:::

::: warning Moving the goalposts
You predicted that nobody would talk to you. Two people did. "Yes, but only because they were bored." Write your prediction
down **beforehand**, precisely so that it can't be edited later.
:::

::: warning Using it on real problems
If your manager shouts at people every week, "he'll shout" is good observation. Plan how to protect yourself and who can
help. There is no need to test it again.
:::

::: warning Only testing the ones you expect to win
Checking whether the bus driver will bite you teaches little. Over time, choose predictions you half believe. Those have
something to teach.
:::

## Quiz

<Quiz :questions="[
  { q: 'Which of these predictions can real life answer?', options: ['The book club will be uncomfortable', 'They will not really want me there', 'Nobody will ask me anything about the book', 'I will come across badly to the others'], answer: 2, explain: 'A camera in the room could settle it. The other three will be judged by how you felt, and anxious feelings always vote yes.' },
  { q: 'Hana thinks: my flatmate went to her room because I annoy her. Which pattern is this?', options: ['Mind reading', 'Catastrophising', 'A should rule', 'Ordinary observation'], answer: 0, explain: 'She saw a door close. The reason is a guess about somebody else\'s thoughts, and there are many other candidates.' },
  { q: 'You worry that you will be told no when you ask to swap a shift. Which sentence is the most useful?', options: ['They will definitely say yes, I am sure of it', 'They might say no, and then I can ask Sam or work it as planned', 'It does not matter to me at all', 'I should not have to ask in the first place'], answer: 1, explain: 'It is believable and it contains a next move. Forced certainty and pretended indifference both fall apart as soon as you pick up the phone.' },
  { q: 'Your prediction was that your voice would shake and somebody would mention it. It happened. What now?', options: ['Accept that your predictions are reliable', 'Delete the entry, since the test failed', 'Avoid that situation until your voice is steady', 'Note what happened next and how you handled it'], answer: 3, explain: 'A feared thing that happens and is survived is strong evidence. How big was it, how long did it last, and what did you do?' },
]" />

## Key takeaways

- Behind "I can't" there is usually a **specific forecast**. Ask, "What am I afraid will happen?"
- Name the pattern: **mind reading, fortune telling, catastrophising, "should".**
- Write it so that **a camera could check it**, and add how sure you are.
- Let the film run on: **"And then what would I do?"**
- Choose a sentence that is **true and useful**: "It might ____, and I can ____."
- Then **do it and compare**. Results change predictions, and arguments rarely do.
