---
layout: research
research_id: behavior-consistent-rl
permalink: /research/behavior-consistent-rl/
title: Behavior-Consistent Deep Reinforcement Learning
description: Independently trained RL agents can earn similar rewards and behave differently. We study how QED makes their behavior more consistent across runs.
og_image: /assets/img/publication_preview/behavior-consistent-rl.png
sections:
  - id: question
    label: The question
  - id: entropy
    label: The intuition
  - id: qed
    label: How QED works
  - id: results
    label: Results and tradeoffs
  - id: use
    label: When it is useful
  - id: limitations
    label: Limitations
last_modified_at: "2026-11-03T00:00:00-05:00"
explanation_published_at: "2026-10-28T15:51:44-04:00"
---

<h2 id="question">Two successful agents can still behave differently</h2>

Train the same reinforcement learning algorithm several times, changing only the random seed. The resulting agents may earn similar rewards while choosing different actions and moving in different ways. How can we make their behavior more consistent across runs?

{% include research_figure.liquid
  image="/assets/research/behavior/paper-01-rollouts.png"
  width="1884"
  height="704"
  title="Same task, different movements"
  alt="Three cheetah_run rollouts with standard entropy tuning vary in posture and trajectory; the QED rollouts have more similar movements."
  caption="Each panel shows three independent training runs: standard entropy tuning on the left, QED on the right. Blue marks more similar states at a given timestep; red marks larger differences, measured by mean pairwise distance between state vectors."
  source="https://arxiv.org/html/2605.21214v3#S1.F1"
  number="1"
%}

In _Behavior-Consistent Deep Reinforcement Learning_, we study how to learn policies that perform well **and** behave similarly across independent training runs. We compare their action distributions, allowing each policy to remain stochastic.

<div class="research-metrics">
  <div class="research-metric"><strong>18 tasks</strong><span>continuous-control tasks in dm_control</span></div>
  <div class="research-metric"><strong>10 seeds</strong><span>independent runs per method</span></div>
  <div class="research-metric"><strong>About 100×</strong><span>lower policy divergence with comparable returns at suitable QED settings</span></div>
</div>

We evaluate both reward and behavioral similarity. The [main experiments](https://arxiv.org/html/2605.21214v3#S6) report how these outcomes change with the base algorithm and QED settings.

<h2 id="entropy">Why might maximum-entropy RL help?</h2>

Maximum-entropy reinforcement learning rewards both task performance and entropy, encouraging a broader distribution over actions. The temperature controls the balance. A higher temperature draws policies toward a shared uniform prior, which can make independent runs more alike.

For Boltzmann policies, we prove that setting temperature in proportion to disagreement between Q-functions bounds the KL divergence between policies. This result motivates QED; the practical method uses an estimate of disagreement available within a single run.

<section class="research-illustration" data-policy-illustration aria-labelledby="prior-title">
  <h3 id="prior-title">Try it: move two policies toward a shared prior</h3>
  <p>These toy policies prefer opposite actions. Move the slider to mix each with the same uniform distribution.</p>
  <label for="prior-weight">Weight on the shared uniform prior</label>
  <input id="prior-weight" type="range" min="0" max="100" value="0">
  <output for="prior-weight" aria-live="polite">At zero shared-prior weight, the toy policies choose action A with probabilities 90% and 10%.</output>
  <small>This illustration mixes probabilities linearly to show how a shared prior can reduce divergence. QED uses temperature tuning. The display reports one-way KL; the experiments use symmetric KL.</small>
  <noscript><p>As the shared-prior mixture weight reaches 100%, both toy policies become uniform and their KL divergence is zero.</p></noscript>
</section>

See [behavior-consistent RL](https://arxiv.org/html/2605.21214v3#S3) and [high-temperature maximum-entropy RL](https://arxiv.org/html/2605.21214v3#S4) for the formal definitions and assumptions.

<h2 id="qed">What is Q-value Expectile Disagreement?</h2>

**QED** adjusts the entropy temperature at each state using disagreement between two critics: networks that estimate the value of an action. Both critics belong to the same training run, so the method does not need to train and compare several agents at once.

QED samples actions from the current policy and summarizes the critics’ disagreement with an upper expectile, which puts more weight on larger differences. This raises temperature where value estimates disagree and lowers it as they converge, subject to temperature bounds.

There is a practical complication: high entropy can push the policy toward actions poorly covered by its training data, where value estimates are unreliable. The [algorithm section](https://arxiv.org/html/2605.21214v3#S5) explains how we estimate disagreement and address this instability.

<div class="research-flow" aria-label="QED at a conceptual level">
  <div><strong>Compare critics</strong>Measure how much two value estimates disagree within one run.</div>
  <div><strong>Adjust temperature</strong>Encourage more entropy where disagreement is higher.</div>
  <div><strong>Evaluate across runs</strong>Measure both reward and similarity between the learned policies.</div>
</div>

<h2 id="results">What improved, and what are the tradeoffs?</h2>

Across 18 continuous-control tasks in dm_control, QED reduced divergence between independently trained policies by about two orders of magnitude at suitable settings, while maintaining comparable returns. We evaluated it with two base algorithms, SAC-LN and MAD-SAC.

{% include research_figure.liquid
  image="/assets/research/behavior/paper-03-results.png"
  width="1884"
  height="616"
  title="Measure both return and consistency"
  alt="Normalized return versus pairwise symmetric pre-tanh KL across 18 tasks, plus the width of a bootstrapped return interval."
  caption="Panel (a) compares return with policy divergence: lower KL means more similar action distributions across runs. Panel (b) shows the width of 95% bootstrap intervals for interquartile-mean returns, a separate measure of performance variability."
  source="https://arxiv.org/html/2605.21214v3#S6.F3"
  number="3"
%}

Stronger consistency constraints can lower returns and slow learning. The tradeoff depends on the base algorithm and temperature schedule. Settings that work well for MAD-SAC may be too strong for a less stable learner, and reductions in return variance also vary by algorithm.

{% include research_figure.liquid
  image="/assets/research/behavior/paper-05-temperature.png"
  width="1396"
  height="552"
  title="Adapting temperature helps preserve performance"
  alt="Return-versus-KL plot comparing fixed entropy coefficients in green with adaptive QED settings in blue."
  caption="KL decreases from left to right. At comparable divergence, adaptive QED retains higher returns than the fixed-temperature settings tested here."
  source="https://arxiv.org/html/2605.21214v3#S6.F5"
  number="5"
%}

| Quantity                    | What to inspect                                                               |
| --------------------------- | ----------------------------------------------------------------------------- |
| Return                      | Does the agent still solve the control task well?                             |
| Inter-run policy divergence | Do independent training runs produce similar action distributions?            |
| Return variability          | How stable is performance across independent runs?                            |
| Sample efficiency           | How much interaction is needed to reach the desired behavior and performance? |

The [evaluation protocol](https://arxiv.org/html/2605.21214v3#A5) compares policies on states visited by each method. Comparisons between methods therefore reflect both their action distributions and the states they reach.

<h2 id="use">When is behavioral consistency useful?</h2>

Consistency matters when we want to understand what a training change actually did. If two runs behave differently before we change anything, it becomes harder to tell whether a new reward or algorithm caused an improvement.

We still need to evaluate performance: two agents can behave similarly and both fail. In other settings, we may want several different strategies. Our [RLVR mode-collapse work]({{ '/research/rlvr-mode-collapse/' | relative_url }}) studies diversity among one model’s correct solutions; this paper studies consistency across independent training runs.

<h2 id="limitations">Scope and limitations</h2>

The experiments cover continuous control with the tested algorithms. Disagreement between two critics is a proxy for differences across runs, and its usefulness depends on how well those critics represent that variation. The formal bound applies to Boltzmann policies under the stated assumptions; QED’s behavior is evaluated empirically.

See the [paper’s limitations](https://arxiv.org/html/2605.21214v3#S6.SS5) for the remaining challenges. The earlier [similar-behavior repository](https://github.com/liv-daliberti/similar-behavior) contains project experiments; the current QED method and settings are described in the paper.
