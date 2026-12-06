---
title: Smooth Interpolation
date: 2005-08-13
summary: Deriving a piecewise quadratic-linear-quadratic easing curve with tunable acceleration duration a and deceleration duration b from a trapezoidal velocity profile.
tags:
  - interpolation
  - calculus
  - game-math
originalUrl: https://mathproofs.blogspot.com/2005/08/smooth-interpolation.html
---

It is often useful when interpolating to accelerate into the interpolation and/or decelerate out of the interpolation. For example, an object moving from one place to another looks a little better if it accelerates from its stationary state into the move, and then slows down before stopping again. Here I'll talk about how to smooth out a linear interpolation as much (or as little) as you want.

Without any smoothing, you just linearly increase the interpolation factor from zero to one. Instead of this linear movement, let's try increasing the interpolation factor as a function of time $f(t)$. Now let's say that the length in time of the interpolation is $1$ (you can easily scale this to any interpolation over any time length), and that the length of the acceleration is $a$, and the length of the deceleration is $b$. Then we want the derivative of $f(t)$ to look something like this:

<figure>
  <img src="/math/images/smooth-interpolation/derivative.jpg" alt="Trapezoidal velocity profile f'(t) with acceleration length a, deceleration length b, and peak height h" />
</figure>

Now we just need to determine the height of this trapezoid, such that the area under $f'(t)$ is $1$ so that $f(1) = 1$. The area under the curve is

$$
\begin{aligned}
1 &= h(1 - a - b) + \frac{ha}{2} + \frac{hb}{2} \\
1 &= h\left(1 - a - b + \frac{a + b}{2}\right) \\
1 &= h\left(\frac{2 - 2a - 2b + a + b}{2}\right) \\
h &= \frac{2}{2 - a - b}
\end{aligned}
$$

So for the acceleration ($0 \le t < a$):

$$
\begin{aligned}
f'(t) &= \frac{ht}{a} \\
f(t)  &= \frac{h}{2a} t^2
\end{aligned}
$$

And for the linear part ($a \le t < 1 - b$):

$$
\begin{aligned}
f'(t) &= h \\
f(t)  &= ht + C
\end{aligned}
$$

Our initial condition for this part is that $f$ is continuous at $f(a)$, so

$$
\begin{aligned}
\frac{h}{2a} a^2 &= ha + C \\
\frac{ha}{2}     &= ha + C \\
C                &= -\frac{ha}{2}
\end{aligned}
$$

So the linear segment is

$$
f(t) = ht - \frac{ha}{2}
$$

And finally, for the deceleration ($1 - b \le t \le 1$) we have

$$
\begin{aligned}
f'(t) &= h \frac{1 - t}{b} \\
f'(t) &= \frac{h}{b} - \frac{h}{b} t \\
f(t)  &= \frac{h}{2b}\left(2t - t^2\right) + C
\end{aligned}
$$

Again, to satisfy continuity at $f(1 - b)$, we need

$$
\begin{aligned}
h(1 - b) - \frac{ha}{2} &= \frac{h}{b}(1 - b) - \frac{h}{2b}(1 - b)^2 + C \\
h(1 - b) - \frac{ha}{2} &= \frac{h}{b} - h - \frac{h}{2b} + h - \frac{hb}{2} + C \\
C &= h - hb - \frac{ha}{2} - \frac{h}{b} + h + \frac{h}{2b} - h + \frac{hb}{2} \\
C &= h\left(1 - \frac{b}{2} - \frac{a}{2} - \frac{1}{2b}\right) \\
C &= h\left(\frac{2 - b - a}{2}\right) - \frac{h}{2b} \\
C &= 1 - \frac{h}{2b}
\end{aligned}
$$

So the deceleration segment is

$$
\begin{aligned}
f(t) &= \frac{h}{2b}\left(2t - t^2\right) + 1 - \frac{h}{2b} \\
     &= \frac{h}{2b}\left(2t - t^2 - 1\right) + 1 \\
     &= 1 - \frac{h}{2b}\left(1 - t\right)^2
\end{aligned}
$$

And the function with the desired acceleration and deceleration is

$$
f(t) =
\begin{cases}
  \dfrac{h}{2a} t^2, & \text{for } 0 \le t < a \\[8pt]
  ht - \dfrac{ha}{2}, & \text{for } a \le t < 1 - b \\[8pt]
  1 - \dfrac{h}{2b}(1 - t)^2, & \text{for } 1 - b \le t \le 1.
\end{cases}
$$

Here is a graph of $f(t)$ for various values of $a$ and $b$:

<figure>
  <img src="/math/images/smooth-interpolation/function.gif" alt="Graph of smooth interpolation curves f(t) for various acceleration and deceleration values a and b" />
</figure>
