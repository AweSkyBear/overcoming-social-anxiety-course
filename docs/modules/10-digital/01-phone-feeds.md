# Phones, feeds & comparison

> After this lesson you can tell when you are using your phone to hide, change its settings so that it interrupts you less,
> and look at feeds without coming away smaller.

## Why it matters

Look around the next waiting room. Nine people, nine lowered heads. One of them is reading about a sick parent, one is
winning at chess, one is scared of the other eight. From outside there is no difference.

That is what makes the phone such a perfect hiding place: nobody will ever ask you to come out. A person who stared at the
wall for ten minutes to avoid talking would notice it. A person who scrolls feels busy.

The cost is quiet. A thousand small chances a year to exchange a sentence with somebody go by unused, and practice in small
moments is what makes the large ones easier.

## The phone as a hiding place

A safety behaviour is something you do to stop a feared thing from happening.
[Module 01](/modules/01-understanding/02-anxiety-loop) explains why these keep fear alive. The phone may be the most
portable one there is.

To find out whether you are using it that way, ask one question at the moment you reach for it: **what was I feeling half a
second ago?**

| You reach for it because | It is probably | Try |
| --- | --- | --- |
| You need a map, a ticket, an answer | A tool | Use it, put it away |
| You want to talk to someone who isn't here | Contact | Enjoy it |
| You are bored | A habit | Leave it for two minutes and see what turns up |
| Somebody walked in, or looked at you | **A shield** | Phone down, eyes up, let ten seconds pass |
| You feel bad and want to feel nothing | Numbing | Ask what you need: food, sleep, a person? |

You don't have to give up the shield everywhere. Choose one place per week where the phone stays in a pocket. The kitchen
at work is a good one, and so is the first five minutes at any event.

### Headphones

Headphones are a closed door that you wear. Sometimes that is exactly right: on a loud train, with sensory overload, or when
a stranger won't leave you alone. If they are on from your front door to your desk every single day, open the door a little.
Take one out at the till. Walk the last street without them.

## Feeds: comparing backstage with the stage

Someone you went to school with is on a terrace in Lisbon. You are eating crackers over the sink. Your mind makes a
calculation in half a second, and the result is that you have failed.

What the photo leaves out: the argument about the hotel, the credit card, the forty other pictures. You know your own life
from backstage, with the cables and the dust. You know theirs from the front row, for one second, with lighting.

Knowing this helps less than you would hope, because the comparison is faster than the thought. So change what comes in.

**Weed the feed.** For one week, ask after each account: *do I feel more alive or less?* Unfollow or mute the "less" pile.
Muting is silent and nobody is told. This includes people you like in person.

**Move from passive to active.** Drifting past people's lives tends to leave you with the feeling of having been at a party
where nobody spoke to you. So speak. The easiest exercise: whenever you catch yourself looking at a friend's post for more
than a few seconds, write to *them* instead of clicking a heart. "That lake! Is it the one near your parents?" Research on
reaching out suggests that people appreciate it more than the sender expects.

**Look with a purpose and leave.** "I'm checking whether Zoe has posted the address" has an end. "I'll have a quick look"
doesn't.

::: tip 🌍 In real life
Open the app you use most, find one person whose post you would normally scroll past, and send a private message with one
real question in it. Then close the app. The whole thing takes two minutes.
:::

## Set it up once

Willpower is a poor match for a device designed by large teams to hold your attention. Settings are stronger. Take twenty
minutes:

1. **Notifications: people yes, products no.** Keep calls and messages from humans. Turn off likes, news, shops, games and
   "someone you may know".
2. **Home screen:** only tools on the first page, such as maps, camera, calendar, notes. Feeds go into a folder on the
   last page, or off the phone and onto a computer.
3. **Bedroom:** the charger moves to the hall or kitchen. Buy a simple alarm clock.
4. **Three phone-free places:** the table, the toilet and the first five minutes at any gathering. Change the list to suit
   you.
5. **A home for it at home.** A shelf by the door. If you want to look something up, you walk there.
6. **Greyscale or app timers,** if they help you. If you override them every time, drop them. They aren't a moral test.
7. **Favourites can always reach you.** Allow three people through "do not disturb". It calms the worry about emergencies.

Tell the people affected: "I've put my phone in the kitchen at night. If it's urgent, ring me twice." Then nobody has to
guess why you are slower.

## News and outrage

Bad news has always existed. It didn't use to vibrate. Being informed is part of being a citizen, but being alarmed forty
times a day helps nobody in the news, and it keeps your body on alert before you have met a single person.

- Pick **one or two times** a day and **one or two sources**, with an end: a bulletin, a newsletter, a paper.
- No news in bed, at either end of the night.
- Turn some of it into action: donate, vote, volunteer, write to a representative, help one person. A meeting about your
  cause also puts you in a room with people who care about the same thing.
- Leave arguments with strangers. Ask yourself, "Would I cross a street for this conversation?"
- Remember that comment sections collect the loudest few. If you form your picture of humanity there, the person next to
  you on the bus will start to look like an enemy. Most are thinking about dinner.

## Online life is real life

Some advice about phones sounds as if everyone had a village square and simply preferred TikTok. For many people, the
screen *is* the square. If you are disabled or ill and can't often leave the house, live an hour from the nearest town, are
the only openly queer person you know, think and talk differently from the people around you, or have family on another
continent, online contact can be the warmest and most honest contact you have.

Those friendships count. Nobody needs to "graduate" from them.

So hours are the wrong measure. Ask instead: **after using it, am I closer to anyone? Is it opening my world or
replacing it?** An evening in a voice channel with four friends passes that test. An evening of watching strangers have
friends does not.

## ▶ Walkthrough

<SequencePlayer
  title="Waiting for a friend, two ways"
  :actors="[
    { id: 'phone', label: 'Your phone', icon: '📱' },
    { id: 'you', label: 'You', icon: '🧍' },
    { id: 'cafe', label: 'The café', icon: '☕' },
  ]"
  :steps="[
    { from: 'cafe', to: 'you', label: 'Milo is ten minutes late', say: 'You are alone at a table for two. Milo has written that he is ten minutes late. You feel as if a lamp were pointing at you.' },
    { from: 'you', to: 'phone', label: 'out comes the shield', kind: 'error', say: 'The phone is in your hand before you have decided anything. Now you look busy.' },
    { from: 'phone', to: 'you', label: 'a wedding, a promotion, a flood', kind: 'error', say: 'In four minutes you see a wedding, a promotion and a flood. You feel plainer, poorer and more alarmed than when you sat down.' },
    { from: 'cafe', to: 'you', label: 'waiter smiles, you miss it', kind: 'error', say: 'The waiter comes over with a joke about the weather. You say, a water, without looking up. When Milo arrives, you are far away.' },
    { label: 'The same ten minutes again', over: ['phone', 'you', 'cafe'], say: 'Go back to the message. Same table, same lamp feeling.' },
    { from: 'you', to: 'phone', label: 'No rush! Into the bag', kind: 'res', say: 'You write, no rush, and put the phone in your bag. Your hand looks for it twice more. That is only habit.' },
    { from: 'you', to: 'cafe', label: 'look around: what is here?', kind: 'event', say: 'You feel awkward for about a minute. Then you start to see things. An old man is doing a crossword in pen. Somebody has knitted a jacket for the teapot.' },
    { from: 'cafe', to: 'you', label: 'Waiting for someone?', say: 'The waiter asks, waiting for someone? This time you are looking up.' },
    { from: 'you', to: 'cafe', label: 'Yes. Who knitted the teapot?', kind: 'res', say: 'You say, yes, he is always late. And who knitted the teapot jacket? It turns out to be the owner, who has made eleven of them.' },
    { from: 'cafe', to: 'you', label: 'Milo arrives, you are here', kind: 'res', say: 'Milo comes in, out of breath. You are already warmed up and you have a story about a teapot. Ten empty minutes became practice.' },
  ]"
/>

## Common pitfalls

::: warning Deleting everything on Sunday night
A dramatic detox often ends on Wednesday with a reinstall and some shame. Change the settings, keep what connects you, and
adjust once a week.
:::

::: warning Counting minutes instead of meaning
Two hours of video call with your sister and two hours of strangers' kitchens show up as the same number. Judge by what it
gives you.
:::

::: warning Making your phone the villain
If you take it away and nothing else is there, the emptiness will send you back. Put something in the gap: a book in your
bag, a walk, a person to ring.
:::

::: warning Policing other people's phones
Your friend looks at a screen during dinner. A friendly "Shall we both put them away for a bit?" works. A speech about
society doesn't.
:::

## Quiz

<Quiz :questions="[
  { q: 'Joana takes out her phone whenever somebody enters the staff kitchen, and puts it away when they leave. What does this show?', options: ['She is addicted and should give up her smartphone', 'The phone is working as a shield, so the kitchen never gets easier', 'She has many important messages at work', 'She is an introvert and needs the quiet'], answer: 1, explain: 'The timing gives it away. It appears together with people. One phone-free kitchen visit is a good first experiment.' },
  { q: 'Seb uses a wheelchair, lives in a village and spends most evenings gaming and talking with the same four friends online. What fits this lesson?', options: ['He should cut his screen time in half', 'It is a substitute until he finds real friends', 'It is contact that opens his world, and it counts', 'He should at least turn the voice chat off'], answer: 2, explain: 'He is active, known and in good company. Hours alone say little about whether screen use is good for someone.' },
  { q: 'An old classmate posts wonderful holidays and you feel worse each time. You like them in person. What could you do?', options: ['Mute the account and message them directly now and then', 'Post better holidays yourself', 'Look at every picture until it stops hurting', 'Tell them that their photos upset people'], answer: 0, explain: 'Muting stops the comparison without any drama, and a direct message keeps what you value, which is the person.' },
  { q: 'You want to stop scrolling in bed. Which change is likely to last longest?', options: ['A firm decision each evening', 'A rule that you may only read serious things', 'Feeling guilty enough to stop', 'Charging the phone in the kitchen and using an alarm clock'], answer: 3, explain: 'A setting works when you are tired. Decisions made at midnight usually lose.' },
]" />

## Key takeaways

- The phone can be a **tool, contact, habit, shield or anaesthetic**. Ask what you felt half a second before.
- You see your life from **backstage** and theirs from the **front row**. Mute what makes you smaller.
- **Turn looking into talking:** one message to one person beats fifty hearts.
- **Settings beat willpower.** People may interrupt you, products may not.
- Take news **in portions**, and turn some of it into action.
- Online contact is real. Measure it by **whether you end up closer to someone**.
