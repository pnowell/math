---
title: Smoothing a Sequence of Points (Part 1)
date: 2005-06-12
summary: Designing a 5-point smoothing filter for jagged 3D ribbon trails that eliminates sharp corners without shrinking constant-curvature arcs.
tags:
  - game-math
  - smoothing
  - geometry
originalUrl: https://mathproofs.blogspot.com/2005/06/smoothing-sequence-of-points-part-1.html
---

The problem came up of rendering a ribbon and making sure that the points used for the ribbon are nice and smooth. This list of points is generated from an animated object that moves and rotates quickly, and sampling the animation tends to give really jagged results. One solution is to evaluate the animation multiple times per frame to get extra samples to smooth the ribbon out. This seems a little costly, so I wanted to figure out if there was some way to smooth out the ribbon without having to do extra animation updates.

Let's call the $n$th point in the point sequence $P_n$. Also (for convenience) let's define

$$
\begin{aligned}
A_{-2} &= P_{n-2} - P_n \\
A_{-1} &= P_{n-1} - P_n \\
A_{1}  &= P_{n+1} - P_n \\
A_{2}  &= P_{n+2} - P_n
\end{aligned}
$$

<figure>
  <img src="/math/images/smoothing-sequence-of-points-part-1/point-vectors.jpg" alt="Sequence of points P_{n-2} through P_{n+2} with relative offset vectors A_i from P_n" />
</figure>

We'll try to smooth out this point sequence by applying a filter to each point in the sequence that adds in bits of nearby points to try to smooth out the sequence.

Note that specifying a filter as the sum of coefficients on the points $P_{n-2}$ through $P_{n+2}$ requires that all the coefficients add up to $1$ (otherwise the filter will yield different results depending on where $P_n$ is relative to the origin). Using coefficients on the $A_i$ vectors and the $P_n$ point, the requirement is that the coefficient on $P_n$ is $1$ and the coefficients on the $A_i$ vectors can be whatever we want.

The first idea that came to mind to shave off sharp corners was to calculate the filtered $P_n$ (call it $P'_n$) as a weighted average of $P_n$ and the midpoint between $P_{n-1}$ and $P_{n+1}$.

<figure>
  <img src="/math/images/smoothing-sequence-of-points-part-1/midpoint-average.jpg" alt="Weighted average of P_n and the midpoint between P_{n-1} and P_{n+1}" />
</figure>

Not only would this flatten out sharp corners, but it also takes a non-uniformly distributed sequence of collinear points and (after a number of iterations) distributes them evenly along the line. In terms of the $A_i$ we get

$$
\begin{aligned}
P'_n &= a P_n + \frac{1 - a}{2}\left(P_{n-1} + P_{n+1}\right) \\
     &= a P_n + \frac{1 - a}{2}\left(P_n + A_{-1} + P_n + A_1\right) \\
     &= \left(a + 2\frac{1 - a}{2}\right) P_n + \frac{1 - a}{2}\left(A_{-1} + A_1\right) \\
     &= \frac{1 - a}{2} A_{-1} + P_n + \frac{1 - a}{2} A_1
\end{aligned}
$$

This filter, however, tends to either flatten out curves quickly (for values of $a$ close to zero), or not have much effect (for values of $a$ close to one). So I thought it might be worthwhile to introduce $A_{-2}$ and $A_2$ multiplied by a coefficient $b$, and then subtract that sum from the previous filter. The idea is to try to push out points on a smooth curve that would otherwise get flattened, while still allowing more high-frequency noise to get flattened out.

Over the next few weeks we'll consider two uniform cases, and try to find coefficients $a$ and $b$ that will accomplish these goals. The case that we'll consider this week is one of constant curvature, where the distance between each pair of consecutive points is the same, the angles formed between $P_{n-1}$, $P_n$, and $P_{n+1}$ are consistent, and all the points are coplanar.

<figure>
  <img src="/math/images/smoothing-sequence-of-points-part-1/constant-curvature.jpg" alt="Coplanar sequence of evenly spaced points along a circle of constant curvature" />
</figure>

It's easy to see that these points fall on a circle, and a vector toward the center of the circle (from $P_n$) is $(A_{-1} + A_1)$. So to measure whether a filter will shrink or grow one of these point sequences, we just need to check the sign of

$$
\begin{aligned}
\left(P_n - P'_n\right) \cdot \left(A_{-1} + A_1\right)
  &= -\frac{1 - a}{2}\left(A_{-1} + A_1\right) \cdot \left(A_{-1} + A_1\right) + b\left(A_{-2} + A_2\right) \cdot \left(A_{-1} + A_1\right) \\
  &= -\frac{1 - a}{2}\left(2L^2 + 2L^2 \cos\theta\right) + b\left(-2L^2 \cos\theta + 2L^2 \cos(2\theta - \pi)\right) \\
  &= -L^2(1 - a)(1 + \cos\theta) - 2L^2 b\left(\cos\theta + \cos 2\theta\right)
\end{aligned} \tag{1}
$$

Setting this to zero and solving for $b$ gives

$$
\begin{aligned}
0 &= -L^2(1 - a)(1 + \cos\theta) - 2L^2 b\left(\cos\theta + \cos 2\theta\right) \\
b &= \frac{(a - 1)(1 + \cos\theta)}{2(\cos\theta + \cos 2\theta)} \\
b &= \frac{(a - 1)(1 + \cos\theta)}{2(\cos\theta + 2\cos^2\theta - 1)} \\
b &= \frac{(a - 1)(1 + \cos\theta)}{2(2\cos\theta - 1)(\cos\theta + 1)} \\
b &= \frac{a - 1}{4\cos\theta - 2}
\end{aligned} \tag{2}
$$

Given a particular $\theta$ and a particular $a$, this tells us what $b$ will provide a root of Equation $(1)$. Also, we can see that for any $\theta$ from $\pi/3$ to $\pi$, $\cos\theta + \cos 2\theta < 0$. So in this range $(1)$ increases as $b$ **increases**. For $\theta$ from $0$ to $\pi/3$, $\cos\theta + \cos 2\theta > 0$, so Equation $(1)$ increases as $b$ **decreases**.

<figure>
  <img src="/math/images/smoothing-sequence-of-points-part-1/equation-2-graph.jpg" alt="Graph of Equation (2) for a = 0.5 with extrema at 0 and pi" />
  <figcaption>Graph of Equation (2) for <em>a</em> = 0.5 with extrema at 0 and &pi;.</figcaption>
</figure>

Therefore the allowable range of values for $b$ is bounded below by the maximum for $(2)$ with $\theta$ in the range $0$ to $\pi/3$, and above by the minimum of $(2)$ with $\theta$ in the range $\pi/3$ to $\pi$. So to find these extrema of $(2)$, we'll take its derivative and set it equal to zero:

$$
\begin{aligned}
\frac{d}{d\theta}\frac{a - 1}{4\cos\theta - 2}
  &= \frac{-(a - 1)(-4\sin\theta)}{(4\cos\theta - 2)^2} \\
  &= \frac{4(a - 1)\sin\theta}{(4\cos\theta - 2)^2}
\end{aligned}
$$

This equals zero where $\sin\theta = 0$. And so the extrema are at $\theta = 0$ and $\pi$. These extrema give the range

$$
\begin{aligned}
\frac{a - 1}{4\cos 0 - 2} &\le b \le \frac{a - 1}{4\cos\pi - 2} \\
-\frac{1 - a}{2} &\le b \le \frac{1 - a}{6}
\end{aligned}
$$

This maximum $\left(\frac{1 - a}{6}\right)$ turns out to work very well. We haven't really proven anything about filtering general 3D point sequences, but this line of reasoning can be used on the 2D projections of 3D curves, and it's pretty easy to see that the 2D projection of a filtered sequence is the same as filtering the 2D projection of the original sequence. We'll leave it for [next week](/math/posts/2005-06-26-smoothing-sequence-of-points-part-2/) to pursue this subject further and come up with another constraint in order to decide on a pair of values for $a$ and $b$ that will accomplish another desirable effect.
