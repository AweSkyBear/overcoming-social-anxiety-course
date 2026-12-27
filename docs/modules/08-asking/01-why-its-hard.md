# Why asking feels so hard

> After this lesson you can name what stops you from asking for help, check it against what people really tend to do, and
> see what it costs you to stay silent.

## Why it matters

Femi has been ill for four days. There is no food left except rice and mustard. Three friends live within walking
distance. When one of them texts, "How are you feeling?", Femi writes back, "Getting there, thanks!"

If you asked Femi why, you would hear good manners: *I didn't want to bother anyone.* If one of those friends found out
later, you would hear something else. "Why didn't you say? I walked past your door twice."

Both of them are being kind, and somebody still ate mustard rice. This lesson looks at what happens in the gap between
those two people.

## Four fears

Most reluctance to ask comes from one of these. See which sounds like you.

| Fear | What it says | What it leaves out |
| --- | --- | --- |
| **Burden** | "They're busy. I'd be one more problem." | They can say no. You are deciding for them, without telling them. |
| **Debt** | "Then I'd owe them." | Between friends, help moves back and forth over years. Few people keep the books you imagine. |
| **Competence** | "They'll think I can't cope." | People ask *you* things. How often have you decided they were useless? |
| **Refusal** | "If they say no, I'll know what they think of me." | A no is mostly about time, money and energy. It gives you very little information about your worth. |

The fears can overlap, and they can take turns. You talk yourself out of one and another steps up. If you know your
usual one, you can recognise it sooner: *ah, the debt one again.*

## Where it comes from

Asking may have been hard for good reasons.

**You learned not to.** Perhaps the adults around you were overloaded, or got angry, or helped and then brought it up
for years. A child in that house learns to need very little. That was clever then. You may still be living by a rule
written for people you no longer live with.

**You were praised for it.** "She's so easy." "He never complains." When being low-maintenance is what earns you
affection, needing something feels like breaking the deal.

**Your surroundings had opinions.** Many men grow up hearing that needing help is failing. Many women are expected to be
the ones who give it. In some families, problems stay inside the family; in some workplaces, not knowing is treated as a
flaw. People who have moved country, live with a disability, or have been judged because of who they are may have asked
before and been treated badly. That caution was earned.

None of this is a defect in you. It does mean the feeling "I can't ask" may be old information.

## What people tend to do

Francis Flynn and Vanessa Lake (2008) had people make direct requests of others and guess beforehand how many would
agree. The askers underestimated how likely others were to say yes, by as much as 50%.

Xuan Zhao and Nicholas Epley (2022) looked at the other side of the exchange. Helpers felt better about helping than the
people asking them expected.

It makes sense when you think about where each person stands. When you are about to ask, you are thinking of the cost to
them. When someone asks *you*, you think of how awkward it would be to refuse, and how nice it is to be useful. The asker
can't see that part.

These are results about groups of people, and they don't promise anything about the friend you have in mind. They do
suggest that if your mind says "there's no way they'd say yes", the forecast is worth testing.

::: tip 🌍 In real life
Remember the last time somebody asked you for a small favour. How did you feel about them afterwards? Write one word.
Now consider that this may be how people feel when you ask.
:::

## Being asked can be a compliment

"Could you look at this? You're good at this sort of thing." Said to you, that sentence would probably make your
afternoon. Requests carry a message underneath: I trust your judgement, I thought of you, I'm comfortable enough to need
something in front of you.

When you never ask, that message is missing. Friends may feel that you don't need them, or that you keep them at a
polite distance. Some will stop telling you their own troubles, because it seems uneven. Letting someone water your
plants gives them a small place in your life.

## Depending on each other is part of being an adult

There is a popular picture of maturity as a person who handles everything alone. Look around that person, though. Someone
grew their food, fixed their boiler, taught them to read, answers when their computer breaks. Everyone leans. Some people
simply pay for it or don't mention it.

A more useful picture has three positions:

- **Helpless**: someone else has to do it all for me.
- **Self-reliant at any price**: nobody may know I need anything.
- **Interdependent**: I do my part, I ask for the rest, and I help when it is my turn.

The third is the one that strong teams, good partnerships and old friendships run on. Asking is a skill within it, and
like other skills it is awkward at first.

## What silence costs

The price of asking is easy to feel: one hot minute. The price of not asking arrives slowly, so it is easy to miss.

- **Time.** Three evenings on a form that a colleague fills in every month.
- **Health.** The symptom you meant to mention, and didn't, and then didn't again.
- **Money.** The fee you could have queried, the deposit you never asked for.
- **Closeness.** People who like you and have no idea that you are struggling.
- **Resentment.** The feeling that nobody helps, about people who were never told.

That last one is worth a moment. If you have ever thought, *they should have noticed*, you may have been right that it
would have been nice. Most people, though, are wrapped up in their own week and can't see it. A sentence gives them a chance.

Some of what you do alone, you will want to go on doing alone, because you enjoy it or prefer your own way. That is a
fine choice. The question to put to yourself is a small one: *am I choosing this, or am I afraid to say it?*

## ▶ Walkthrough

<SequencePlayer
  title="The same problem, asked and not asked"
  :actors="[
    { id: 'mind', label: 'Femi\'s mind', icon: '🧠' },
    { id: 'femi', label: 'Femi', icon: '🤒' },
    { id: 'jules', label: 'Jules', icon: '🧑' },
  ]"
  :steps="[
    { over: ['mind', 'femi', 'jules'], label: 'Day four of the flu', say: 'Femi has been ill for four days and the fridge is empty. A friend, Jules, lives five minutes away.' },
    { from: 'jules', to: 'femi', label: 'How are you feeling?', say: 'Jules sends a message, asking how Femi is feeling.' },
    { from: 'mind', to: 'femi', label: 'Do not be a burden', kind: 'error', say: 'Femi\'s mind answers first. Jules is busy. Do not be a burden.' },
    { from: 'femi', to: 'jules', label: 'Getting there, thanks!', kind: 'error', say: 'So Femi replies, getting there, thanks. Jules is glad to hear it, and walks home past the building.' },
    { from: 'femi', to: 'femi', label: 'rice and mustard', kind: 'error', say: 'Femi eats plain rice and feels a little forgotten. Nobody did anything wrong. Nobody knew.' },
    { over: ['mind', 'femi', 'jules'], label: 'The same message again', say: 'Now go back to that message. The flu is the same, and so is the worry.' },
    { from: 'mind', to: 'femi', label: 'You will owe Jules', kind: 'error', say: 'This time the mind tries another argument. You will owe Jules. Femi notices it, and keeps typing.' },
    { from: 'femi', to: 'jules', label: 'Could you drop off some soup?', kind: 'res', say: 'Femi writes, not great, honestly. If you are passing a shop today, could you drop off soup and bread? If not, no worries at all.' },
    { from: 'jules', to: 'femi', label: 'Of course. Six o\'clock?', kind: 'res', say: 'Jules replies in under a minute. Of course. Is six o\'clock all right?' },
    { from: 'jules', to: 'jules', label: 'glad to be useful', kind: 'event', say: 'Here is the part that Femi cannot see. Jules is pleased. It feels good to be asked.' },
    { from: 'femi', to: 'mind', label: 'one piece of evidence', kind: 'event', say: 'Femi eats soup, and the mind receives something new. I asked, and nothing bad happened. A friend came to the door.' },
  ]"
/>

## 🎬 Watch

Brené Brown on why letting yourself be seen is frightening, and what it makes possible.

<VideoEmbed id="iCvmsMzlF7o" title="The Power of Vulnerability" author="TED" />

## Common pitfalls

::: warning Waiting until you can't cope
If you only ask in an emergency, asking always feels like an emergency. Ask for small things while you are fine, and it
will be a familiar road when you need it.
:::

::: warning Testing people without telling them
"I'll see if anyone notices" sets an exam your friends don't know they are taking. Tell them what is going on, then see
what they do.
:::

::: warning Shaming yourself for being private
You are allowed to keep things to yourself. The aim is to have the choice, and to use it with people who have earned it.
:::

::: warning Blaming yourself for old refusals
If someone punished you for needing something, that says something about them and that time. It is a reason to
choose your next person carefully, and no reason to give up on everyone.
:::

## Quiz

<Quiz :questions="[
  { q: 'Hana does not ask a colleague about a form because, she says, he has enough on his plate. What has she overlooked?', options: ['He could decide for himself whether he has time', 'Colleagues are obliged to help each other', 'Busy people always enjoy being interrupted', 'He would certainly say yes'], answer: 0, explain: 'She has refused on his behalf. A polite request leaves the decision with the person whose time it is.' },
  { q: 'You are sure that a friend would say no to feeding your cat. What does the research on direct requests suggest?', options: ['Your friend will say yes', 'People often underestimate how likely others are to agree', 'Requests work best when they are hinted at', 'It is safer to offer money first'], answer: 1, explain: 'The findings are about averages, so your friend may still say no. They do suggest that your certainty is worth testing.' },
  { q: 'Leo never asks his friends for anything. Lately they tell him less about their own lives. What is a likely reason?', options: ['They have discovered that he is weak', 'They are punishing him for being generous', 'It feels uneven to share when he never does', 'They only wanted him for his help'], answer: 2, explain: 'Needing nothing can look like distance. Letting friends help tells them that the closeness goes both ways.' },
  { q: 'Which thought is the best sign that you are choosing to do something alone, and not avoiding an ask?', options: ['They would think I am useless', 'I enjoy working this out and I have the time', 'I would rather struggle than owe someone', 'They should offer without being told'], answer: 1, explain: 'It describes a preference with no fear in it. The others are competence, debt and silent testing.' },
]" />

## Key takeaways

- Four fears stop most asks: **burden, debt, competence, refusal.** Learn to recognise yours.
- The rule "don't need anything" may have protected you once. You can update it.
- Askers tend to **underestimate** both how often people agree and how good helping feels.
- Being asked often feels like **being trusted**.
- Silence has a cost too: time, health, money, closeness.
