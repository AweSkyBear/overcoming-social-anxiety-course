# Shy, introverted or socially anxious?

> After this lesson you can tell shyness, introversion and social anxiety apart, describe your own mix, and decide
> whether self-help is enough or professional support is the better next step.

## Why it matters

Three people leave the same party at nine o'clock. From the outside they look identical: quiet, early, a little tired.

Ines had a good time. She talked to two people, liked both, and is now full. Bram spent the first half hour stiff and
awkward, then relaxed once a friend introduced him. Leaving is a pity. Noor wanted to stay. She left because she was sure
everyone had noticed she wasn't talking, and she will be going over it until one in the morning.

Give all three the same advice and it will be wrong for at least two of them. Ines needs nothing. Bram needs a warm-up.
Noor needs a way to work with fear. Naming your own mix saves you from fixing things that are not broken.

## Three different things

| | Introversion | Shyness | Social anxiety |
| --- | --- | --- | --- |
| **What it is** | A preference for less stimulation | A temperament: slow to warm up | Fear of being judged, embarrassed or rejected |
| **Typical thought** | "That was nice. Now I'd like quiet." | "I don't know these people yet." | "They'll see something is wrong with me." |
| **Alone feels** | Good | Neutral | Safe, and often lonely |
| **After an event** | Tired | Glad it got easier | Replaying mistakes |
| **Needs changing?** | No | Only if you want to | Yes, if it limits your life |

These mix freely. Plenty of introverts have no social fear at all, and plenty of extraverts are socially anxious: they
crave people and dread them at the same time, which is an exhausting combination.

A useful test is this question: **if I were certain that nobody would judge me, would I want to be there?** If the answer
is a relaxed no, it is a preference. If the answer is yes, fear is making the decision.

## Social anxiety comes in shapes

Social anxiety is one fear, of negative judgement, with several favourite places to show up:

- **Performance:** speaking in meetings, presenting, being watched while eating, writing, working out or paying.
- **Interaction:** small talk, parties, dating, talking to people with authority.
- **Being noticed:** walking into a room late, being complimented, having a birthday sung at you.
- **Asserting:** disagreeing, complaining, asking, saying no.

Most people have two or three strong areas and some where they feel fine. A nurse may be calm in an emergency and unable
to join colleagues at lunch. A teacher may enjoy a class of thirty and freeze on a date. That unevenness is normal, and it
proves something important: you already have social skills. Fear blocks them in certain rooms.

## When it becomes a disorder

Everyone feels some of this. Clinicians speak of **social anxiety disorder** when the fear is strong, lasts for months,
is out of proportion to the real risk, and gets in the way of work, study, relationships or daily life.

It is common. According to the US National Institute of Mental Health, about 12% of American adults have it at some point
in their lives and about 7% in a given year. (The figures come from interviews in the early 2000s, and other surveys found
lower numbers.) It usually starts in childhood or the teenage years, so many adults assume it is their personality. It
often isn't. It is something that happened early and stayed.

It is also treatable. The British health guidelines recommend individual cognitive behavioural therapy designed for social
anxiety as the first choice for adults. This course uses many of the same ideas, but it cannot see you, assess you or
adjust to you.

### Signs that you should get professional help alongside this course

- You avoid so much that work, study, health or money is suffering.
- You drink, take drugs, or misuse medication to get through social situations.
- You have panic attacks, or are often low, numb or hopeless.
- The fear is tied to something that happened to you, such as bullying, abuse or assault.
- You have tried hard on your own and nothing is moving.

If you ever think about ending your life or hurting yourself, please don't wait for a later module. Go to the
[resources page](/reference/resources) now and contact one of the services there, or call your local emergency number.

## Look for what sits next to it

Social anxiety rarely travels alone, and what sits next to it changes the plan.

**Autism and ADHD** can make social life tiring for reasons that are not fear: noise, unclear rules, losing the thread,
hiding who you are. Many neurodivergent people also develop social anxiety after years of being corrected. If that is
you, the goal is not to act typical more convincingly. It is to have less fear and more choice, including the choice to do
things your way.

**Depression** says "what's the point?" where anxiety says "what if it goes wrong?" Having both is common, and low mood
often needs care first.

**Real mistreatment** also teaches caution. If you have met racism, homophobia, ableism or harassment, some of your
watchfulness is accurate information. This course never asks you to unlearn that.

::: tip 🌍 In real life
Finish this sentence, in writing: "I'm fine when ____, and I get anxious when ____." The first half matters as much as the
second. It is the list of places where your skills already work.
:::

## Whose fault is it?

Nobody's, most of the time. Temperament runs in families. Some children are born more watchful. Then life adds its part:
a mocking classmate, a critical parent, a move to a new school, a year of lockdown at the wrong age. None of that was your
decision.

You did not choose how it began, and you can still influence what happens next. Both are true, and you will need both: the
first to stop blaming yourself, the second to begin.

## ▶ Walkthrough

<SequencePlayer
  title="Three people, one party"
  :actors="[
    { id: 'ines', label: 'Ines', icon: '📚' },
    { id: 'bram', label: 'Bram', icon: '🌱' },
    { id: 'noor', label: 'Noor', icon: '🌧️' },
    { id: 'party', label: 'The party', icon: '🎈' },
  ]"
  :steps="[
    { label: 'Eight o\'clock, forty guests', say: 'Three guests arrive at the same party. All three are quiet. Watch what is happening underneath.' },
    { from: 'ines', to: 'party', label: 'one long chat', kind: 'res', say: 'Ines finds one person she likes and has a long conversation about gardens. She is relaxed.' },
    { from: 'bram', to: 'party', label: 'stiff hello', say: 'Bram is stiff at first. He does not know anyone, and he warms up slowly.' },
    { from: 'party', to: 'bram', label: 'a friend introduces him', kind: 'res', say: 'A friend introduces him to two others. Half an hour later he is laughing.' },
    { from: 'noor', to: 'noor', label: 'They can see I am alone', kind: 'error', say: 'Noor would love to talk to people. But she feels watched, and she is sure that everybody sees she is standing alone.' },
    { from: 'noor', to: 'party', label: 'phone out, near the door', kind: 'error', say: 'She takes out her phone and stands near the door. It feels safer, and it tells people she is busy.' },
    { label: 'Nine o\'clock: all three go home', say: 'At nine all three leave. From the outside, nobody could tell them apart.' },
    { from: 'ines', to: 'ines', label: 'full battery used, content', kind: 'self', say: 'Ines is tired and content. That is introversion. Nothing needs fixing.' },
    { from: 'bram', to: 'bram', label: 'wishes he had stayed', kind: 'self', say: 'Bram wishes he had stayed. That is shyness. Next time he can arrive early or bring a friend.' },
    { from: 'noor', to: 'noor', label: 'replays it until 1 a.m.', kind: 'error', say: 'Noor replays the evening until one in the morning. That is social anxiety. Fear made the decision for her, and fear is something she can work with.' },
  ]"
/>

## 🎬 Watch

<VideoEmbed id="c0KYU2j0TM4" title="The power of introverts" author="TED" />

## Common pitfalls

::: warning Using introversion as a hiding place
"I'm an introvert" is sometimes true and sometimes a comfortable name for fear. Ask the test question: would I want to go if
I were certain nobody would judge me?
:::

::: warning Trying to become an extravert
The goal is not to be loud, or to love parties. A good result might be three close friends, one honest conversation a week,
and the freedom to say yes or no for your own reasons.
:::

::: warning Diagnosing yourself from the internet
Lists of signs, including this one, can help you decide to talk to a professional. They can't tell you what you have.
:::

::: warning Making it your whole identity
"I have social anxiety" leaves more room than "I'm a socially anxious person". One is something you are dealing with. The
other sounds like a life sentence.
:::

## Quiz

<Quiz :questions="[
  { q: 'Theo turns down most invitations, enjoys his evenings, and feels fine when he does go out. What is the most likely picture?', options: ['Social anxiety that he is hiding from himself', 'Introversion, with nothing that needs fixing', 'Shyness that will grow if he ignores it', 'Early depression'], answer: 1, explain: 'He is choosing by preference, not by fear, and he is fine when he goes. Enjoying solitude is not a symptom.' },
  { q: 'Which question best separates preference from fear?', options: ['How many friends do I have?', 'Do I get tired after parties?', 'Would I want to be there if I were certain nobody would judge me?', 'Was I a quiet child?'], answer: 2, explain: 'It removes judgement from the picture. If you would then like to go, fear is what holds you back.' },
  { q: 'Lena gives confident talks to hundreds of people but dreads small talk afterwards. What does that suggest?', options: ['She cannot have social anxiety, because she speaks in public', 'Her social anxiety is about interaction, and her skills are fine', 'She is pretending in one of the two situations', 'She needs a course in public speaking'], answer: 1, explain: 'Social anxiety is often uneven. Being comfortable in one setting is evidence of skill, not evidence against the anxiety.' },
  { q: 'Who should look for professional help now, and not only use this course?', options: ['Someone who dislikes networking events', 'Someone who blushes when complimented', 'Someone who needs three drinks before any social event', 'Someone who prefers texting to calling'], answer: 2, explain: 'Needing alcohol to get through social life is a clear reason to talk to a doctor or therapist. The other three are common and can be worked on here.' },
]" />

## Key takeaways

- **Introversion** is a preference, **shyness** is a slow warm-up, **social anxiety** is fear of judgement. They can overlap.
- Ask: *would I want this if nobody could judge me?*
- Social anxiety is usually **uneven**. The places where you do well prove that the skills are there.
- It is **common and treatable**. If it is damaging your life, or you use alcohol or drugs to cope, get professional help too.
- You are not to blame for how it started, and you can influence what comes next.
