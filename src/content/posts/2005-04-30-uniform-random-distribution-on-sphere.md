---
title: Uniform Random Distribution on a Sphere
date: 2005-04-30
summary: Deriving a uniform random point generator on the surface of a 3D sphere using spherical surface-area integrals and inverse transform sampling.
tags:
  - probability
  - geometry
  - game-math
originalUrl: https://mathproofs.blogspot.com/2005/04/uniform-random-distribution-on-sphere.html
---

Today we'll derive how to pick a uniformly distributed random point on the surface of a sphere (as well as on the surface of a 4-dimensional sphere — useful for picking random orientations by generating [random quaternions](/math/posts/2005-05-17-uniformly-distributed-random-unit-quaternions/)).

> **Note:** When you refer to an $n$-sphere, the $n$ refers to the dimension of the manifold, but in this topic, I consider a sphere as a solid (rather than just a manifold), and refer to the manifold as its border. So a 3-dimensional sphere is a ball in $\mathbb{R}^3$, rather than the 3-dimensional border of a ball in $\mathbb{R}^4$. Sorry for the confusion to all the math majors out there, but I think the average person thinks of a "normal" sphere as a 3-dimensional solid (rather than a 2-dimensional manifold) — thanks, Andy.

First, let's say that we have a random number generator $\text{UnitRand}()$ that generates a uniformly distributed number on the interval $[0, 1)$. Given a generator of random points on the border of a circle, the probability of getting a point whose angle is between $0$ and $x$ is

$$
P(x) = \frac{x}{2\pi}
$$

So our random circle point generator needs to be

$$
\begin{aligned}
\theta_0 &= P^{-1}\!\left(\text{UnitRand}()\right) = 2\pi \cdot \text{UnitRand}() \\
x_0 &= r \cos(\theta_0) \\
x_1 &= r \sin(\theta_0)
\end{aligned}
$$

Now, to get a random point on a sphere, we'll need to derive the surface area of a part of a sphere defined by sweeping a certain angle in longitude and latitude. We'll use this to write a formula for the probability of generating a point in that section, which we'll use to derive a random sphere point generator.

Let's define a function $A(r, \theta_0, \ldots, \theta_{n-1})$ that is the surface "measure" of a portion of an $n$-dimensional sphere (1-dimensional sphere is a line segment, 2-dimensional sphere is a circle, etc.) subtended by $(n-1)$ ranges of angles (1 for a circle, 2 for a sphere — longitude and latitude, etc.). We know that $A(r, \theta) = r\theta$ is a formula for the arc length of a circular arc of $\theta$ radians and radius $r$. I'll propose that the formula for the surface area of a portion of a sphere is based off of it:

$$
A(r, t_0, t_1) = \int_0^{t_1} A(r \sin(\theta), t_0)\, r \, d\theta
$$

In fact, you can always find the next formula from the previous one by the relation

$$
A(r, t_0, \cdots, t_n) = \int_0^{t_n} A(r \sin(\theta), t_0, \cdots, t_{n-1})\, r \, d\theta
$$

I won't prove this part (this is going to be long enough already). So, the part of the surface of a sphere swept out by

$$
\begin{aligned}
0 \le \theta_0 < t_0, &\quad 0 \le t_0 < 2\pi \\
0 \le \theta_1 < t_1, &\quad 0 \le t_1 < \pi
\end{aligned}
$$

has the area

$$
\begin{aligned}
A(r, t_0, t_1) &= \int_0^{t_1} A(r \sin(\theta), t_0)\, r \, d\theta \\
               &= \int_0^{t_1} \left( t_0 r \sin(\theta) \right) r \, d\theta \\
               &= r^2 t_0 \int_0^{t_1} \sin(\theta) \, d\theta \\
               &= r^2 t_0 \left[ -\cos(\theta) \right]_0^{t_1} \\
               &= r^2 t_0 \left( 1 - \cos(t_1) \right)
\end{aligned}
$$

With a uniform distribution on the surface of a sphere, the probability of getting a point whose $\theta_1$ is between $0$ and $x$ is

$$
\begin{aligned}
P(\theta_1, x) &= \frac{A(r, 2\pi, x)}{A(r, 2\pi, \pi)} \\
               &= \frac{r^2 2\pi (1 - \cos(x))}{r^2 2\pi (1 - \cos(\pi))} \\
               &= \frac{1 - \cos(x)}{2}
\end{aligned}
$$

Therefore the formula for $\theta_1$ is

$$
\begin{aligned}
\frac{1 - \cos(\theta_1)}{2} &= \text{UnitRand}() \\
\cos(\theta_1) &= 1 - 2 \cdot \text{UnitRand}() \\
\theta_1 &= \arccos\!\left(1 - 2 \cdot \text{UnitRand}()\right)
\end{aligned}
$$

So, a formula for an evenly distributed random point on the surface of a sphere is

$$
\begin{aligned}
\theta_0 &= 2\pi \cdot \text{UnitRand}() \\
\theta_1 &= \arccos\!\left(1 - 2 \cdot \text{UnitRand}()\right) \\
x_0 &= r \sin(\theta_0) \sin(\theta_1) \\
x_1 &= r \cos(\theta_0) \sin(\theta_1) \\
x_2 &= r \cos(\theta_1)
\end{aligned}
$$

**Edit:** Revised these equations according to a comment pointing out that the original ones were incorrect.
