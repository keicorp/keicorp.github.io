---
title: Keifilters Pack #01
description: KEI's first filter offering, this is the documentation and details.
lastUpdated: 2026-12-11
---

| Category | Detail |
| --- | --- |
| Release Date | December 11th, 2026 (SLT)|
| Current Version | 1.0.0 |
| Price | 150 L$ IW / 200 L$ MP |
| Contents | 1x Auto Installer<br>1x Help Notecard<br>1x Budget Add Gesture |

## Installing

Installation is incredibly easy, simply attach the `keifilters-1.0.0.ax.parc` object included in your product folder and then click install!

The filters will install automatically via that object. One click and ready to go.

**Note:**

- You must be wearing ARES of at least 0.5.7 or newer.
- You must have access to yourself.

## Understanding this documentation & Filters

A filter in ARES is a small helper that changes your text before it goes out (or comes in). ARES handles this with a command called `@vox`, and it works with **chains**:

- `output` is what the unit says.
- `input` is what the unit hears.

Most people want `output`. When you add a filter to a chain, everything passing through that chain goes through the filter first. You can have more than one filter on the same chain, and they run in a set order, which is explained at the bottom of each filter (like chain links!).

Another way to think about it is like a water filtration diagram, it has to go in a specific order and the water (words you say or hear) can change drastically depending on what is in there.

As for reading the instructions: anything inside < > below is a blank for you to fill in, it is **usually** required. For example, `@vox output limit <flags>` could become `@vox output limit 6`.

**For the programming nerds**: As with official chat filters, it is only appropriate to call keifilters directly when manually using a pipe to modify text. Most users should instead interface with it via the vox command or chat filtering menu, which manages automatic modification of chat.

## Included Filters

- third
- limit
- require
- budget

### Third

#### Introduction

A simple filter that turns text from:

```
I am good in my faculties.
```

to:

```
This unit is good in its faculties.
```

This is not your simple replace filter, but an actual earnest attempt at forcefully replacing your ARES speech into the third person. It fixes the verbs too, so "I think" becomes "This unit thinks", and it expands things like "I'm" and "don't" for you.

**Note:** Some words will not properly replace, but this is just due to the structure of LSL, as it is just one huge set of words. If you find words missing that you frequently use, please send a message to KEI Corp Representatives.

**Note:** If your message has a contraction like "I'd" or "he'd", the filter will not guess whether you meant "would" or "had". Instead it replaces your whole message with an error asking you to fix it. Just say it a different way and try again.

#### Usage

`@vox <chain> third <flags>`: Adds this filter to the vox pipeline <chain>, of which are usually input (what the unit hears) or output (what the unit says), with the specified <flags>. If it is already present, the current <flags> will overwrite the prior.

`@vox <chain> third remove`: Removes this filter from the specified vox pipeline <chain>, of which are usually input (what the unit hears) or output (what the unit says).

**Using the visual menu:** (chat filtering... > <chain> filters... > third > activate or configure). Values input here are passed to vox <chain> third.

**Flags**

For flag, this basically means ways to customize the filter, this should be the name you want to say instead of I. By default it chooses the first term in your mental gender if nothing is supplied. You can view this by running `@db id.gender.mental`. To adjust your gender, it is recommended to [read here](https://support.nanite-systems.com/?id=3512&topic=gender). Some examples of different flags and gender states.

- Not running — I am in my normal state.
- `@vox output third this unit` & `@id gender mental i` — This unit is in its normal state.
- `@vox output third Ren` & `@id gender mental m` — Ren is in his normal state.
- `@vox output third` & `@id gender mental i` — Inanimate is in its normal state.

**Note:** It is not necessary to run `@id gender` commands, this is just for the examples here.

**Order of Operations**

third is a layer 0 (semantic) filter. When used in a vox chain, it will be applied to the text before any filters of a higher layer. That means limit and require see your words after they have been changed to third person.

### Limit

#### Introduction

A simple filter that stops you from using long words. Pick a number of letters, and any word longer than that gets replaced with `[ERROR]`. A word of exactly that many letters is fine.

```
I am extremely happy to help.
```

with a limit of 6 becomes:

```
I am [ERROR] happy to help.
```

**Note:** Only letters count. Punctuation, numbers and apostrophes are not part of a word's length, so "don't" counts as 4.

#### Usage

`@vox <chain> limit <flags>`: Adds this filter to the vox pipeline <chain>, of which are usually input (what the unit hears) or output (what the unit says), with the specified <flags>. If it is already present, the current <flags> will overwrite the prior.

`@vox <chain> limit remove`: Removes this filter from the specified vox pipeline <chain>.

**Using the visual menu:** (chat filtering... > <chain> filters... > limit > activate or configure). Values input here are passed to vox <chain> limit.

**Flags**

The flag is just a number, the longest word you want to allow. Some examples:

- `@vox output limit 6` — words of up to 6 letters are fine, longer ones become [ERROR].
- `@vox output limit 3` — only very short words get through.

You can also save the number ahead of time with `@keifilters limit 6`, and `@keifilters limit 0` turns it off. If you give a number in the vox command, that number is used instead of the saved one.

**Order of Operations**

limit is a layer 1 (linguistic) filter. It will be applied to the text after layer 0 filters but before any filters of a higher layer.

### Require

#### Introduction

A filter that makes sure you say a particular word. If your message does not contain at least one word from your list, it is replaced with an error telling you what was missing. Say you require "yes" and "thank you":

```
Yes, thank you for asking.
```

goes through untouched, but:

```
Hello there.
```

becomes:

```
ERROR: missing required word of yes, thank you
```

**Note:** It does not care about capital letters or punctuation, so "YES!" and "yes" are the same. It matches whole words only, so "yesterday" does not count as "yes".

#### Usage

`@vox <chain> require <flags>`: Adds this filter to the vox pipeline <chain>, of which are usually input (what the unit hears) or output (what the unit says), with the specified <flags>. If it is already present, the current <flags> will overwrite the prior.

`@vox <chain> require remove`: Removes this filter from the specified vox pipeline <chain>.

**Using the visual menu:** (chat filtering... > <chain> filters... > require > activate or configure). Values input here are passed to vox <chain> require.

**Flags**

The flag is your list of allowed words, with a `;` between each one. Your message only needs to have **one** of them. A phrase with spaces is fine. Some examples:

- `@vox output require yes` — every message must contain "yes".
- `@vox output require yes;thank you;ma'am` — every message must contain "yes", "thank you" or "ma'am".

**Order of Operations**

require is a layer 1 (linguistic) filter. It will be applied to the text after layer 0 filters but before any filters of a higher layer.

### Budget

#### Introduction

A filter that gives you only so many words to speak. Every word you say costs one. When you run out, your mind powers off. If you try to say more than you have left, the message is cut short to fit.

Say you have 5 words left and you say:

```
Hello there, how are you today?
```

only this goes out:

```
Hello there, how are you
```

and your budget is now 0.

**Note:** A word here is anything between spaces, so it is counted differently from limit, which only counts letters. The budget is spent on your message **after** third has rewritten it.

#### Usage

`@vox <chain> budget`: Adds this filter to the vox pipeline <chain>, usually output. Budget has no flags.

`@vox <chain> budget remove`: Removes this filter from the specified vox pipeline <chain>.

**Using the visual menu:** (chat filtering... > <chain> filters... > budget > activate).

Budget does nothing until you give yourself some words. These commands are typed directly:

- `@keifilters set 50` — Gives you 50 words, and makes 50 your maximum. Also wakes your mind if it was off.
- `@keifilters add 20` — Adds 20 words, but never goes past your maximum.
- `@keifilters max 100` — Changes your maximum without refilling you.
- `@keifilters regen on` — Gives you back one word every minute. `@keifilters regen off` stops it.
- `@keifilters quiet on` — Stops set, add and max from telling you your budget every time. `@keifilters quiet off` brings it back.

**Note:** `set`, `add`, `max` and `regen` all change your budget, so they need the `local` permission (the one for sending commands in local chat). That includes you: if the rule does not include you, you cannot give yourself words. If your unit asks for consent on local commands, you will be asked first.

**Note:** If your mind was switched off by someone or something else before you ran out of words, adding words will not switch it back on.

**Adding words from an object or gesture**

You do not have to type `@keifilters add` yourself. Keifilters also listens on channel -100, so a refill can come from anyone (or anything) with the `local` permission saying `add 20` on channel -100 and you get 20 words, exactly as if you had typed `@keifilters add 20`. 

A few things to know:

- Whoever says it needs permission to send commands in local chat on your unit (ARES calls this the `local` permission, usually this applies to users and guests unless it was changed).
    - This applies to you too: if the rule does not include you, you cannot add words to yourself this way. (So if you’re banned, you’ll have to beg for those words).
    - Someone with that access can type `/-100 add 20` in local chat to add words to your budget, and an object saying that counts as whoever owns it (for the tinkerers out there). If your unit asks for consent on local commands, you will be asked first.
    - A gesture has been included for this, so feel free to hand it out.
    - **Note:** If you have multiple units with the budget filter in Say distance (20 meters) you will add to all of them if you have permission. In that case its recommended to run the commands directly, use the [alias command](https://support.nanite-systems.com/?id=3512&topic=alias), or use [triggers on your units](https://support.nanite-systems.com/?id=3512&topic=trigger).
- The number has to be above zero, and it won't overfill you past your current set max. So if you have 48 out of 50 and someone adds 20, you'll get only 2.
- If quiet is off, you will be notified of the budget increase.

**Order of Operations**

budget is a layer 6 (typographic) filter. It will be applied to the text after layer 0-5 filters but before any layer 7 filters. The reason for this is mainly so later product ideas can utilize budget and still function.

## Other commands

- `@keifilters status` — Shows your budget and the current settings for every filter.
- `@keifilters install` / `@keifilters remove` — Adds or removes the four filters from ARES. **USE REMOVE BEFORE DELETING THE SCRIPT FROM YOUR LINK 3 WHEN REMOVING THE SCRIPT.**

### Error mode

By default, when third, limit or require catch a problem, your message is not thrown away. The error goes out in its place so everyone around you can see what happened, whether your mind is on or off.

If you would rather the filter quietly tell only you and drop the message, you can switch to the older behavior:

- `@keifilters mode on` — Warns only you, drops the bad message, and the filters stop working while your mind is off.
- `@keifilters mode off` — Back to the default.
- `@keifilters mode toggle` — Flips between the two.

**Note:** Budget works the same either way.

**Note:** This method does not follow proper ARES conventions and will ESPECIALLY act weird when used as an input. Certain viewers WILL see that you spoke, but it will just be a blank message. There is nothing I can do about this, it is not proper ARES, sorry not sorry.

## Troubleshooting

#### None of my messages are going through!

- Run `@vox clear` , this usually happens when ARES vox gets stuck. All those messages that got stuck will spit out all at once, and you can then do `@vox output on` again.
- If it is still not going through, try an `=ddt reset`, this will restart all the scripts in ARES. `filter` (an onboard ARES script), is prone to stack heaping as of `0.5.8`, so if you have too many filters active, it could be crashing. Remember to remove any filters you don’t need.

## Changelog

#### v1.0.0 — December 13th, 2026

- Initial Release