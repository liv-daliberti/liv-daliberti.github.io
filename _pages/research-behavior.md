---
layout: research
research_id: behavior-consistent-rl
permalink: /research/behavior-consistent-rl/
title: Behavior-Consistent Deep Reinforcement Learning
description: Change the random seed and you can get a very different RL agent. We study how to make independent runs learn more similar behavior.
og_image: /assets/img/publication_preview/behavior-consistent-rl.png
sections:
  - id: question
    label: The random-seed problem
  - id: entropy
    label: Why entropy can help
  - id: qed
    label: Building QED
  - id: results
    label: What worked, and at what cost
  - id: use
    label: When we want consistency
  - id: limitations
    label: The remaining problems
last_modified_at: "2026-12-25T00:00:00-05:00"
explanation_published_at: "2026-10-28T15:51:44-04:00"
---

<h2 id="question">How much did that random seed change?</h2>

Run the same RL algorithm again, with the same task and a different random seed, and you can end up with a noticeably different agent. Sometimes the rewards look about the same. Watch the agents move, though, and they may have learned quite different ways to do the task.

That makes improving an RL system frustrating. If I change a reward function and the agent starts behaving differently, I'd like to know whether my change did anything. It's hard to tell when retraining alone can give me a different behavior.

{% include research_figure.liquid
  image="/assets/research/behavior/paper-01-rollouts.png"
  width="1884"
  height="704"
  title="The difference is visible in the rollouts"
  alt="Three cheetah_run rollouts with standard entropy tuning vary in posture and trajectory; the QED rollouts have more similar movements."
  caption="Three independent runs of cheetah_run under standard entropy tuning, on the left, and QED, on the right. Blue means the agents are in more similar states at that timestep; red means they are farther apart."
  source="https://arxiv.org/html/2605.21214v3#S1.F1"
  number="1"
%}

We wanted to make this something we could optimize for. In **behavior-consistent RL**, we ask for policies that perform well and have similar action distributions across independent runs. They can still be stochastic. We're trying to control how much retraining changes the behavior.

<h2 id="entropy">More randomness can make runs more alike</h2>

Maximum-entropy RL rewards an agent for task performance and for keeping some spread in its action distribution. The temperature controls the balance. Increasing it pulls policies toward a common uniform prior, so differences in their value estimates have less influence on which actions they choose.

We prove a bound on the KL divergence between Boltzmann policies when their shared temperature scales with disagreement between their Q-values. That result uses a finite action space and access to both sets of Q-values. It gives us a reason to try adaptive temperature tuning; the practical continuous-control algorithm still needs its own evaluation.

<section class="research-illustration" data-policy-illustration aria-labelledby="prior-title">
  <h3 id="prior-title">A small example with two actions</h3>
  <p>One policy strongly prefers action A; the other prefers B. Mix both with the same uniform distribution and watch their disagreement shrink.</p>
  <label for="prior-weight">Weight on the shared uniform prior</label>
  <input id="prior-weight" type="range" min="0" max="100" value="0">
  <output for="prior-weight" aria-live="polite">Before mixing, the policies choose action A with probabilities 90% and 10%.</output>
  <small>This is a linear mixture to illustrate the idea. QED adjusts temperature instead. The display uses one-way KL; our experiments use symmetric KL.</small>
  <noscript><p>At 100% weight, both policies are uniform and their KL divergence is zero.</p></noscript>
</section>

We could make every run agree by giving every agent the same useless policy. Keeping performance is part of the problem. Simply turning entropy up can make training unstable, because the critic gets queried on actions its data don't cover well. We study that failure in [Section 5.2](https://arxiv.org/html/2605.21214v3#S5.SS2).

<h2 id="qed">A disagreement signal we can get from one run</h2>

Training several agents just to decide how to update one would be expensive. **Q-value Expectile Disagreement (QED)** uses the two critics already available within a single run. These networks estimate action values, and we use their disagreement as a proxy for how much value estimates might differ across runs.

At each state, QED samples actions from the current policy and compares the critics' estimates. It summarizes the differences with an upper expectile, which weights larger discrepancies more heavily. That signal sets the entropy temperature, subject to lower and upper bounds.

Sampling from the current policy matters here. Searching over every possible action for the largest disagreement can lead us straight to actions where both critics are extrapolating badly. We want a useful disagreement estimate, rather than one extreme error dictating the update. The [algorithm section](https://arxiv.org/html/2605.21214v3#S5) gives the details.

<h2 id="results">We could reduce divergence without giving up the reward</h2>

We tested QED on **18 continuous-control tasks**, with **10 random seeds** per method, using SAC-LN and MAD-SAC as base algorithms. With suitable settings, policy divergence fell by about **two orders of magnitude**, with comparable returns.

{% include research_figure.liquid
  image="/assets/research/behavior/paper-03-results.png"
  width="1884"
  height="616"
  title="How similar were the policies, and how well did they perform?"
  alt="Normalized return versus pairwise symmetric pre-tanh KL across 18 tasks, plus the width of a bootstrapped return interval."
  caption="Panel (a) compares return with policy divergence. Lower KL means more similar action distributions. Panel (b) shows the width of 95% bootstrap intervals for interquartile-mean returns, which measures a different kind of variability."
  source="https://arxiv.org/html/2605.21214v3#S6.F3"
  number="3"
%}

There is a cost to pushing this too far. Stronger consistency constraints can lower returns and slow learning. The base algorithm matters too: MAD-SAC handled stronger constraints better than SAC-LN in our experiments. Reduced variation in return was also algorithm-dependent.

{% include research_figure.liquid
  image="/assets/research/behavior/paper-05-temperature.png"
  width="1396"
  height="552"
  title="Adapting temperature worked better than fixing it"
  alt="Return-versus-KL plot comparing fixed entropy coefficients in green with adaptive QED settings in blue."
  caption="KL decreases from left to right. At comparable divergence, QED retains higher returns than the fixed-temperature settings tested here. A large constant temperature can buy similarity at a substantial performance cost."
  source="https://arxiv.org/html/2605.21214v3#S6.F5"
  number="5"
%}

We measure divergence on states visited by each method's policies. Different methods can therefore be compared on different state distributions. The [evaluation protocol](https://arxiv.org/html/2605.21214v3#A5) explains that choice and what it means for interpreting these plots.

<h2 id="use">Making reward changes easier to interpret</h2>

I care about consistency here because it makes it easier to reason about an algorithm change, debug an agent, or tune a reward. Similar final scores don't tell us whether the same behavior was learned.

That doesn't make diversity undesirable everywhere. Our [mode-collapse paper]({{ '/research/rlvr-mode-collapse/' | relative_url }}) asks whether one model can retain several correct solutions. Here, we're asking how much independent runs of a training procedure differ. Those are different things to control.

<h2 id="limitations">Where the disagreement estimate falls short</h2>

Two critics in one run don't give us direct access to every other run. QED depends on their disagreement being informative, and that disagreement can take a long time to disappear. Higher-dimensional tasks also make the performance–consistency tradeoff harder. We haven't solved consistency over arbitrarily long behavior sequences.

The [limitations section](https://arxiv.org/html/2605.21214v3#S6.SS5) discusses these issues. The earlier [similar-behavior repository](https://github.com/liv-daliberti/similar-behavior) contains project experiments; the QED method and settings are described in the paper.
