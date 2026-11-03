---
layout: post
title: Learning to write better analysis
date: 2025-01-07 10:05:00
description: My first semester back in school, through cryptography and advanced algorithm design.
tags: Ph.D, Cryptography, Math, Analysis
categories: life-posts
---

As an applied researcher for a defense contractor, I worked with cryptographic protocols and implemented algorithms for government applications. But I often struggled with the analysis sections of my papers. Reviewers regularly asked for more rigorous analysis, and I knew I needed to improve. After nearly six years away from full-time study, I wanted my first semester back to help me build that foundation.

I enrolled in [COS 533: Cryptography](https://sites.google.com/view/alex-lombardi/home/cos-433533-fall-2024-princeton) with Professor Alex Lombardi and [COS 521: Advanced Algorithm Design](https://www.cs.princeton.edu/courses/archive/fall24/cos521/) with Professor Pravesh Kothari. Both courses pushed me to explain and defend my arguments more carefully.

Cryptography was a lot of fun, and I felt comfortable for most of the semester. My favorite technique was proof by reduction, beautifully explained by [Florian Weber](https://www.hyperelliptic.org/tanja/teaching/crypto20/20200920-reductions.pdf). I hadn’t used it before, and I expect to keep using it beyond cryptography.

Advanced Algorithm Design was much harder for me. I hadn’t taken an introductory algorithms course, and I was trying to catch up on background that many of my classmates already had. My first homework set was a disaster: I got a deserved 68%. Looking back at my solutions is still embarrassing. Every week from early October to late November, I wondered whether I was ready to give up. With a lot of help from my TA and a serious amount of banging my head against a desk, I made it through.

My days as a Ph.D. student look different from my days in industry. I spend less time convincing people to use an algorithm and more time working through its mathematics. Last semester, I sometimes spent an entire day on one homework problem. Some days I made no progress. My partner calls this kind of work “skull-dragging,” and I do feel like I’m dragging my oozing brain along the pathway of knowledge.

Algorithm design and analysis are exactly the skills I came here to develop. I want to use them to build better decision-making algorithms, so I’m glad I took these courses, even when the homework made me question that choice.

Here are my final projects from the fall:

For **COS 533: Cryptography**, I wrote up [a privacy-preserving biometric authentication protocol](https://liv-daliberti.github.io/assets/pdf/crypto_final.pdf). I had started this work before my Ph.D., and the course gave me a chance to return to it and write the protocol description and security analysis.

For **COS 521: Advanced Algorithm Design**, my classmate and I [reformulated a multiplicative weights update (MWU) solver for linear programs as an adversarial bandit](https://liv-daliberti.github.io/assets/pdf/algo_final.pdf). We showed an equivalence between optimality under the static whack-a-mole MWU method for packing-covering linear programs in [Bhattacharya et al., 2022](https://arxiv.org/pdf/2207.07519) and the optimal policy of an n-armed adversarial bandit, as described in [Bandit Algorithms, Chapter 11](https://tor-lattimore.com/downloads/book/book.pdf).
