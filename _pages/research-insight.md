---
layout: research
research_id: illusion-of-insight
permalink: /research/illusion-of-insight/
title: The Illusion of Insight in Reasoning Models
description: A model saying “wait” can look like self-correction. We followed over a million reasoning traces to see whether changing approach actually helped.
og_image: /assets/img/publication_preview/illusion-insight.png
sections:
  - id: question
    label: Why we looked
  - id: definition
    label: Defining an “aha” moment
  - id: results
    label: What the traces showed
  - id: uncertainty
    label: Prompting another attempt
  - id: use
    label: Evaluating self-correction
  - id: limitations
    label: What this leaves open
last_modified_at: "2026-12-25T00:00:00-05:00"
explanation_published_at: "2026-10-28T15:51:44-04:00"
---

<h2 id="question">Saying “wait” is a pretty low bar</h2>

A model starts down the wrong path, writes “wait, let me reconsider,” and eventually gets the answer right. It's easy to read that as a little moment of insight. I wanted to know how much credit we should give it.

If changing approach is helping, we should be able to see that across more than a few convincing examples. We should also be able to follow the behavior as the model learns. So we trained models, saved checkpoints along the way, and kept asking the same problems.

{% include research_figure.liquid
  image="/assets/research/insight/paper-01-aha.png"
  width="896"
  height="648"
  title="The “aha” story we wanted to test"
  alt="Schematic: two earlier checkpoints answer an age-ordering problem incorrectly; a later checkpoint says Wait and answers Alice correctly."
  caption="A model that previously failed changes approach and succeeds. One example like this is interesting, but it cannot tell us how often reconsidering helps."
  source="https://arxiv.org/html/2601.00514v2#S1.F1"
  number="1"
  compact=true
%}

We analyzed more than a million reasoning traces, primarily from Qwen2.5 and Llama models, across training checkpoints and decoding temperatures. The tasks were mathematics, cryptic crosswords, and Rush Hour puzzles. Each gives us a way to check the answer, and each allows a model to get stuck and try something else.

{% include research_figure.liquid
  image="/assets/research/insight/paper-03-domains.png"
  width="1828"
  height="628"
  title="Different ways to get stuck"
  alt="Example cryptic crossword, a polynomial solved by factoring, and a Rush Hour sliding-block puzzle."
  caption="A model might reinterpret a crossword clue, abandon a mathematical derivation, or change its plan for moving the cars. These are the three domains in our experiments."
  source="https://arxiv.org/html/2601.00514v2#S3.F3"
  number="3"
%}

<h2 id="definition">We needed a definition we could actually test</h2>

We call a change of approach within a response a **reasoning shift**. A phrase like “let's check” doesn't necessarily qualify: the model might just repeat the same calculation. We used an annotation pipeline, checked against human annotations, to look for changes in strategy.

For an **“aha” event**, we set a higher bar. On the same problem:

1. Earlier checkpoints had consistently failed.
2. Those checkpoints had rarely produced reasoning shifts.
3. At the new checkpoint, responses containing a shift were more accurate than responses overall.

That last condition matters. A new behavior that doesn't help solve the problem is a weak basis for calling something insight. We estimate these quantities from repeated responses; the formal event belongs to a problem–checkpoint pair, rather than to one impressive trace. The [definition](https://arxiv.org/html/2601.00514v2#S3) and [annotation details](https://arxiv.org/html/2601.00514v2#A2) are in the paper.

<h2 id="results">The shifts usually weren't helping</h2>

Spontaneous changes of approach were rare and seldom accompanied better answers. We also didn't find a reliable transition during training where they suddenly became useful. The pattern varied by task and temperature, but the broad story of a model learning to correct itself through these moments did not hold up in our experiments.

{% include research_figure.liquid
  image="/assets/research/insight/paper-04-prevalence.png"
  width="896"
  height="560"
  title="Very few cases cleared the “aha” bar"
  alt="Heatmap of formal aha-event prevalence for Qwen2.5-1.5B at temperature 0.7: values range from 0.57 percent to 2.99 percent as thresholds vary."
  caption="For Qwen2.5-1.5B at temperature 0.7, fewer than 3% of problem–checkpoint pairs qualify under any of the thresholds shown. We vary how much prior failure and prior stability the definition requires."
  source="https://arxiv.org/html/2601.00514v2#S6.F4"
  number="4"
  compact=true
%}

This is an association, so it doesn't mean that changing approach caused an answer to be wrong. A model might reconsider because it is already struggling. But it does mean we can't point to the presence of a shift and assume the model has found a useful way to self-correct.

<h2 id="uncertainty">Asking the model to reconsider was a different story</h2>

We also ran a separate experiment: generate an answer, then prompt a second attempt with a reconsideration cue. That improved accuracy by **8.41 percentage points on MATH-500**. The gains on crosswords were much smaller, and on Rush Hour they were negligible in absolute terms because baseline accuracy was so low.

The extra attempt was particularly useful when the model was uncertain. We measured uncertainty using token entropy: how spread out its probabilities were over possible next tokens. High entropy helped identify cases where another attempt had more value.

It did not uncover a hidden set of cases where spontaneous shifts reliably helped. Prompting another attempt and observing a model change approach on its own are different experiments. I think that distinction is easy to lose when both get described as “reflection.” The [intervention section](https://arxiv.org/html/2601.00514v2#S5.SS3) and [results](https://arxiv.org/html/2601.00514v2#S6) keep them separate.

<h2 id="use">What would convince us that self-correction works?</h2>

A good example is a reason to investigate. To establish that a behavior helps, we need repeated comparisons, a definition of the behavior, and a measure of whether it improves the answer. Our [code](https://github.com/liv-daliberti/Illusion-of-Reasoning) includes the training, inference, and analysis setup we used to do that here.

<h2 id="limitations">The limits of reading a reasoning trace</h2>

Our detector looks for changes expressed in the model's written response. It can miss changes the model never puts into words and can mistake language for a deeper change. We also study a limited set of model families and tasks with checkable answers; open-ended reasoning and multi-turn interaction may look different.

I wouldn't read this paper as “self-correction is impossible.” We tested a particular account of how it happens during RL training, and found little support for that account. A question we raise in the discussion is why RL improves performance if these spontaneous shifts do so little to explain the improvement. The paper discusses the [remaining limitations](https://arxiv.org/html/2601.00514v2#S8).
