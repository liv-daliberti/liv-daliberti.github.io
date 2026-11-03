---
layout: research
research_id: illusion-of-insight
permalink: /research/illusion-of-insight/
title: The Illusion of Insight in Reasoning Models
description: We study over a million reasoning traces to ask whether models’ “aha” moments improve accuracy, and when prompting reconsideration helps.
og_image: /assets/img/publication_preview/illusion-insight.png
sections:
  - id: question
    label: The question
  - id: definition
    label: What counts as insight?
  - id: results
    label: The results
  - id: uncertainty
    label: Why uncertainty matters
  - id: use
    label: Using the findings
  - id: limitations
    label: Limitations
last_modified_at: "2026-11-03T00:00:00-05:00"
explanation_published_at: "2026-10-28T15:51:44-04:00"
---

<h2 id="question">Does changing approach help a model get the answer right?</h2>

A model starts solving a problem, says “wait, let me reconsider,” and tries another approach. If it then gives the right answer, it is tempting to call this an “aha” moment. But does changing approach actually improve its chances of solving the problem?

In _The Illusion of Insight in Reasoning Models_, we study this question throughout reinforcement learning. We track changes in reasoning across training checkpoints and test whether they are associated with better answers.

{% include research_figure.liquid
  image="/assets/research/insight/paper-01-aha.png"
  width="896"
  height="648"
  title="The idea of an “aha” moment"
  alt="Schematic: two earlier checkpoints answer an age-ordering problem incorrectly; a later checkpoint says Wait and answers Alice correctly."
  caption="Earlier checkpoints fail; a later checkpoint changes approach and succeeds. This schematic illustrates the claim we test. A successful example alone cannot tell us whether reconsideration helped."
  source="https://arxiv.org/html/2601.00514v2#S1.F1"
  number="1"
  compact=true
%}

<div class="research-metrics">
  <div class="research-metric"><strong>1M+</strong><span>reasoning traces in the analysis</span></div>
  <div class="research-metric"><strong>3 domains</strong><span>mathematics, cryptic crosswords, and Rush Hour puzzles</span></div>
  <div class="research-metric"><strong>Across training</strong><span>evaluations at intermediate checkpoints</span></div>
</div>

{% include research_figure.liquid
  image="/assets/research/insight/paper-03-domains.png"
  width="1828"
  height="628"
  title="Three tasks, three kinds of reasoning"
  alt="Example cryptic crossword, a polynomial solved by factoring, and a Rush Hour sliding-block puzzle."
  caption="A shift can involve reinterpreting a crossword clue, changing a mathematical approach, or revising a plan in a sliding-block puzzle. We study these three domains to compare different kinds of reasoning."
  source="https://arxiv.org/html/2601.00514v2#S3.F3"
  number="3"
%}

We analyze more than a million traces from Qwen2.5 and Llama models, varying the task, training checkpoint, and decoding temperature. The [data and methods sections](https://arxiv.org/html/2601.00514v2#S4) describe the evaluation.

<h2 id="definition">What would count as an “aha” moment?</h2>

We call a change of approach within a response a **reasoning shift**. For an **“aha” event**, we require three things:

1. Earlier checkpoints consistently failed on the problem.
2. Earlier checkpoints rarely produced traces with shifts on that problem.
3. At the new checkpoint, traces with a shift have higher accuracy than traces overall.

We estimate these quantities from repeated responses to the same problem. The definition lets us test whether a new behavior is useful, rather than infer insight from a single convincing example.

<div class="research-flow" aria-label="Three distinct questions in the study">
  <div><strong>Detect a shift</strong>Does the model change how it approaches the problem?</div>
  <div><strong>Measure accuracy</strong>Are responses with a shift more likely to be correct?</div>
  <div><strong>Trigger reconsideration</strong>Can an external prompt help when the model is uncertain?</div>
</div>

A phrase such as “let’s check” might introduce a new approach or simply repeat a calculation. Our annotation pipeline checks for a change in strategy, with validation against human annotations. See the [formal definition](https://arxiv.org/html/2601.00514v2#S3) and [annotation details](https://arxiv.org/html/2601.00514v2#A2).

<h2 id="results">What did the study find?</h2>

**Spontaneous shifts were rare and seldom improved accuracy.** They did not become more frequent with training, and their effect varied with decoding temperature and uncertainty. We found little support for the idea that these shifts develop into a reliable mechanism for self-correction.

**Prompting reconsideration helped, especially under high uncertainty.** In paired experiments, we compared a baseline response with a second pass prompted to reconsider. The second pass improved accuracy by 8.41 percentage points on MATH-500, with smaller gains in the other domains. Gains were larger on high-entropy instances.

{% include research_figure.liquid
  image="/assets/research/insight/paper-04-prevalence.png"
  width="896"
  height="560"
  title="Few events meet the “aha” criteria"
  alt="Heatmap of formal aha-event prevalence for Qwen2.5-1.5B at temperature 0.7: values range from 0.57 percent to 2.99 percent as thresholds vary."
  caption="Each cell uses different thresholds for prior failure and prior stability. For Qwen2.5-1.5B at temperature 0.7, fewer than 3% of problem–checkpoint pairs qualify under any of the settings shown."
  source="https://arxiv.org/html/2601.00514v2#S6.F4"
  number="4"
  compact=true
%}

The [results section](https://arxiv.org/html/2601.00514v2#S6) reports spontaneous shifts and externally triggered reconsideration separately.

<h2 id="uncertainty">When should a model reconsider?</h2>

Token entropy measures how spread out a model’s next-token probabilities are. At higher entropy, probability is less concentrated on a few continuations. We use this signal to decide when to prompt reconsideration.

The timing matters. Spontaneous shifts did not become reliably helpful under high uncertainty, but externally triggered shifts did. Entropy helps us select an intervention; it does not tell us directly whether an answer is wrong. The [intervention protocol](https://arxiv.org/html/2601.00514v2#S5.SS3) gives the details.

<h2 id="use">How can researchers use this result?</h2>

To evaluate self-correction, we need to measure whether a revision improves accuracy across repeated attempts. Examples of a model saying “wait” and then succeeding are a starting point, but they do not establish how often the behavior helps.

Our results suggest testing when to intervene during inference, using uncertainty to guide that choice. The [code repository](https://github.com/liv-daliberti/Illusion-of-Reasoning) includes the training, inference, and analysis code.

<h2 id="limitations">Scope and limitations</h2>

We study two model families and three reasoning domains. The results depend on how we detect shifts, define “aha” events, and measure uncertainty. Written traces also give us only a partial view of a model’s computation.

The study tests a specific claim about spontaneous changes of approach during reinforcement learning. Other forms of self-correction, including methods with external feedback, require their own evaluation. See the paper’s [limitations](https://arxiv.org/html/2601.00514v2#S8).
