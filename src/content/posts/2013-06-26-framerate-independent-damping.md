---
title: Framerate Independent Damping
date: 2013-06-26
summary: How to decay a value toward zero at a consistent rate per second regardless of variable frame durations.
tags:
  - game-math
  - damping
pdf: framerate-independent-damping.pdf
originalUrl: https://mathproofs.blogspot.com/2013/06/framerate-independent-damping.html
---

It's often the case that you find yourself wanting to take a value and decay it to zero over a short amount of time. The most obvious way to do this is to simply multiply the value by a fixed scalar every frame:

$$
V_{n+1} = V_{n} \cdot s
$$

The problem with this is that after one second, the amount of decay will depend on the number of frames that have occurred. If you only had 1 frame, then you will have decayed by $s$, but if you were running at a solid 60fps, then it will have decayed by $s^{60}$, which is quite different.

If we want to make the amount of decay over 1 second constant, we'll need to scale by a function of the frame duration every time instead of using a fixed scalar. Let's say that we want to decay by the scalar $d$ every second, so our per-frame scalar becomes a function of the change in time from the last frame, $s(\Delta t)$.

If we look at all the frames in a second (we'll call them frame $0$ through frame $n$), then the durations should add up to one:

$$
1 = \sum_{i=0}^{n} \Delta t_{i} \tag{1}
$$

and the product of all $s(\Delta t_{i})$ should be $d$, or:

$$
d = \prod_{i=0}^{n} s(\Delta t_{i}) \tag{2}
$$

Let's consider the case where we have 1 frame that lasts 1 second. Obviously in that case $s(1.0)$ should be $d$. And if we had two frames (both 0.5 seconds) then we can see that $s(0.5)$ should be $\sqrt{d}$. It's fairly intuitive to see for any fixed frame rate $n$ that:

$$
s\left(\frac{1}{n}\right) = \sqrt[n]{d} = d^{1/n}
$$

Then if we suppose that $s(\Delta t) = d^{\Delta t}$ in the general case with frames of arbitrary duration, and we plug it into $(2)$, we get:

$$
\begin{aligned}
\prod_{i=0}^{n} s(\Delta t_{i})
  &= \prod_{i=0}^{n} d^{\Delta t_{i}} \\
  &= d^{\sum_{i=0}^{n} \Delta t_{i}}
\end{aligned}
$$

And substituting $(1)$:

$$
\prod_{i=0}^{n} s(\Delta t_{i}) = d
$$

So we can see that the formula $s(\Delta t) = d^{\Delta t}$ has the desired effect of decaying our value by the scalar $d$ every second.

This approach is fairly limited in its usefulness, so next time we'll look at using a [critically damped spring model](/math/posts/2013-07-22-critically-damped-spring-smoothing/) to do something similar.
