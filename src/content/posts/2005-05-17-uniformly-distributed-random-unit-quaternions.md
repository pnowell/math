---
title: Uniformly Distributed Random Unit Quaternions
date: 2005-05-17
summary: Extending hypersphere surface-area sampling to 4D to generate uniformly distributed random unit quaternions via a weighted sum of uniform and arcsin random variables.
tags:
  - probability
  - geometry
  - quaternions
  - game-math
originalUrl: https://mathproofs.blogspot.com/2005/05/uniformly-distributed-random-unit.html
---

Okay, sorry it took me so long to get back to this problem, but I've been busy with getting ready for E3. So I finally have a solution for uniformly distributed unit quaternions (or 4-vectors, whatever you want to call them).

For background (and previous definitions) see [the previous post about random unit 3-vectors](/math/posts/2005-04-30-uniform-random-distribution-on-sphere/).

Now, we'll derive a way to randomly generate points on the surface of a 4-dimensional sphere. Again, we'll calculate a formula for $A$. The surface measure of a section swept out by

$$
\begin{aligned}
0 \le \theta_0 < t_0, &\quad 0 \le t_0 < 2\pi \\
0 \le \theta_1 < t_1, &\quad 0 \le t_1 < \pi \\
0 \le \theta_2 < t_2, &\quad 0 \le t_2 < \pi
\end{aligned}
$$

is

$$
\begin{aligned}
A(r, t_0, t_1, t_2)
  &= \int_0^{t_2} A(r \sin(\theta), t_0, t_1)\, r \, d\theta \\
  &= \int_0^{t_2} \left( (r \sin(\theta))^2 t_0 (1 - \cos(t_1)) \right) r \, d\theta \\
  &= r^3 t_0 (1 - \cos(t_1)) \int_0^{t_2} \sin^2(\theta) \, d\theta \\
  &= r^3 t_0 (1 - \cos(t_1)) \left[ \frac{\theta - \cos(\theta)\sin(\theta)}{2} \right]_0^{t_2} \\
  &= \frac{r^3}{2} t_0 (1 - \cos(t_1))(t_2 - \cos(t_2)\sin(t_2))
\end{aligned}
$$

So the probability of getting a point whose $\theta_2$ is between $0$ and $x$ is

$$
\begin{aligned}
P(\theta_2, x) &= \frac{A(r, 2\pi, \pi, x)}{A(r, 2\pi, \pi, \pi)} \\
               &= \frac{x - \cos(x)\sin(x)}{\pi - \cos(\pi)\sin(\pi)} \\
               &= \frac{x - \cos(x)\sin(x)}{\pi} \\
               &= \frac{1}{\pi} x - \frac{1}{2\pi} \sin(2x)
\end{aligned}
$$

This would be difficult to invert, so instead, we'll use the fact that we can make $\theta_2$ a function of multiple random numbers, as long as the probability comes out right. So let's guess that it would take the form

$$
\begin{aligned}
X &= \text{UnitRand}() \\
Y &= \text{UnitRand}() \\
\theta_2 &= c_0 \pi X + c_1 \left( \arcsin(Y) + \frac{\pi}{2} \right)
\end{aligned}
$$

We multiply $X$ by $\pi$, and add $\pi/2$ to $\arcsin(Y)$ to change the range of both expressions to $(0, \pi)$. If this guess is correct, the two coefficients will probably add up to $1$ (making this a weighted average of the two expressions). So the probability that $\theta_2$ is less than $x$ (for $x$ between $0$ and $\pi$) is the sum of all probabilities (for all possible $m$'s) that $X$ is less than $m$ and $\arcsin(Y) + \pi/2$ is less than $(x - m)$. Therefore

$$
\begin{aligned}
P(\theta_2, x)
  &= \int_0^x P(c_0 \pi X, m)\, P\!\left( c_1 \left( \arcsin(Y) + \frac{\pi}{2} \right), x - m \right) dm \\
  &= \int_0^x \left( \frac{m}{c_0 \pi} \right) \left( \sin\!\left(\frac{x - m}{c_1}\right) \right) dm \\
  &= \frac{1}{c_0 \pi} \int_0^x m \sin\!\left(\frac{x}{c_1} - \frac{m}{c_1}\right) dm \\
  &= \frac{1}{c_0 \pi} \int_0^x m \left( \sin\!\left(\frac{x}{c_1}\right)\cos\!\left(\frac{m}{c_1}\right) - \cos\!\left(\frac{x}{c_1}\right)\sin\!\left(\frac{m}{c_1}\right) \right) dm \\
  &= \frac{1}{c_0 \pi} \left[ \sin\!\left(\frac{x}{c_1}\right) \left[ \int_0^x m \cos\!\left(\frac{m}{c_1}\right) dm \right] - \cos\!\left(\frac{x}{c_1}\right) \left[ \int_0^x m \sin\!\left(\frac{m}{c_1}\right) dm \right] \right] \\
  &= \frac{c_1^2}{c_0 \pi} \left[ \sin\!\left(\frac{x}{c_1}\right) \left[ \frac{m}{c_1}\sin\!\left(\frac{m}{c_1}\right) + \cos\!\left(\frac{m}{c_1}\right) \right]_0^x - \cos\!\left(\frac{x}{c_1}\right) \left[ -\frac{m}{c_1}\cos\!\left(\frac{m}{c_1}\right) + \sin\!\left(\frac{m}{c_1}\right) \right]_0^x \right] \\
  &= \frac{c_1^2}{c_0 \pi} \left[ \sin\!\left(\frac{x}{c_1}\right) \left[ \frac{x}{c_1}\sin\!\left(\frac{x}{c_1}\right) + \cos\!\left(\frac{x}{c_1}\right) - 1 \right] - \cos\!\left(\frac{x}{c_1}\right) \left[ -\frac{x}{c_1}\cos\!\left(\frac{x}{c_1}\right) + \sin\!\left(\frac{x}{c_1}\right) \right] \right] \\
  &= \frac{c_1^2}{c_0 \pi} \left[ \left(\frac{x}{c_1}\right) \left( \sin^2\!\left(\frac{x}{c_1}\right) + \cos^2\!\left(\frac{x}{c_1}\right) \right) - \sin\!\left(\frac{x}{c_1}\right) \right] \\
  &= \frac{c_1^2}{c_0 \pi} \left[ \frac{x}{c_1} - \sin\!\left(\frac{x}{c_1}\right) \right] \\
  &= \frac{c_1}{c_0 \pi} x - \frac{c_1^2}{c_0 \pi} \sin\!\left(\frac{x}{c_1}\right)
\end{aligned}
$$

And setting these two equal gives

$$
\frac{1}{\pi} x - \frac{1}{2\pi} \sin(2x) = P(\theta_2, x) = \frac{c_1}{c_0 \pi} x - \frac{c_1^2}{c_0 \pi} \sin\!\left(\frac{x}{c_1}\right)
$$

so that means

$$
\frac{1}{\pi} = \frac{c_1}{c_0 \pi}, \quad \frac{1}{2\pi} = \frac{c_1^2}{c_0 \pi}, \quad 2 = \frac{1}{c_1}
$$

Which initially looks over-constrained (3 equations and 2 unknowns), but fortunately we guessed well, and it turns out that

$$
c_0 = \frac{1}{2}, \quad c_1 = \frac{1}{2}
$$

So, finally, we can say that to generate a uniformly random point on the surface of a 4-dimensional sphere:

$$
\begin{aligned}
\theta_0 &= 2\pi \cdot \text{UnitRand}() \\
\theta_1 &= \arccos\!\left(1 - 2 \cdot \text{UnitRand}()\right) \\
\theta_2 &= \frac{1}{2} \left( \pi \cdot \text{UnitRand}() + \arcsin\!\left(\text{UnitRand}()\right) + \frac{\pi}{2} \right) \\
x_0 &= r \sin(\theta_0) \sin(\theta_1) \sin(\theta_2) \\
x_1 &= r \cos(\theta_0) \sin(\theta_1) \sin(\theta_2) \\
x_2 &= r \cos(\theta_1) \sin(\theta_2) \\
x_3 &= r \cos(\theta_2)
\end{aligned}
$$

**Edit:** These equations were corrected according to a comment made on the previous post pointing out that some variables had been switched.

And it's pretty easy to see that (in terms of random number generation)

$$
\arcsin\!\left(\text{UnitRand}()\right) + \frac{\pi}{2}
$$

yields the same results as

$$
\arccos\!\left(\text{UnitRand}()\right)
$$

which looks a little nicer (you don't need to add the $\pi/2$). I'll leave it as an exercise for the reader to figure out that to generate a uniformly random point throughout the sphere (not just on the surface) you just need to pick a random radius by

$$
R = r \left(\text{UnitRand}()\right)^{1/n}
$$

where $n$ is the number of dimensions of the sphere.
