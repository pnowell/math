---
title: Trig Identities
date: 2005-04-24
summary: Using Taylor series and Euler's formula to derive the angle-addition identities for cos(A + B) and sin(A + B) in one shot.
tags:
  - trigonometry
  - calculus
  - complex-numbers
originalUrl: https://mathproofs.blogspot.com/2005/04/trig-identities.html
---

This is a simple trick that helps me remember a number of useful trig identities in one derivation. We'll derive formulas for both $\cos(A + B)$ and $\sin(A + B)$ at the same time. First we'll derive a useful relationship between the exponential function, sine, and cosine. The Taylor (Maclaurin) expansion of a function around $0$ is

$$
f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(0)}{n!} x^n
$$

So the Taylor expansion of the exponential function is

$$
e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots + \frac{x^n}{n!} + \cdots
$$

And the Taylor expansions of sine and cosine are

$$
\sin(x) = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots + (-1)^n \frac{x^{2n+1}}{(2n+1)!} + \cdots
$$

and

$$
\cos(x) = 1 - \frac{x^2}{2} + \frac{x^4}{4!} - \cdots + (-1)^n \frac{x^{2n}}{(2n)!} + \cdots
$$

Now, expanding the exponential function of $i$ (a square root of $-1$) times a number $\theta$ gives

$$
\begin{aligned}
e^{i\theta} &= 1 + (i\theta) + \frac{(i\theta)^2}{2} + \frac{(i\theta)^3}{3!} + \cdots \\
            &= 1 + i\theta - \frac{\theta^2}{2} - i\frac{\theta^3}{3!} + \frac{\theta^4}{4!} + i\frac{\theta^5}{5!} - \cdots \\
            &= \left(1 - \frac{\theta^2}{2} + \frac{\theta^4}{4!} - \cdots\right) + i\left(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \cdots\right) \\
            &= \cos(\theta) + i\sin(\theta)
\end{aligned}
$$

So now we'll use the fact that the product of two exponentials is the exponential of the sum of their powers to give

$$
\begin{aligned}
e^{i(A + B)} &= e^{iA} e^{iB} \\
\cos(A + B) + i\sin(A + B)
  &= \left(\cos(A) + i\sin(A)\right) \cdot \left(\cos(B) + i\sin(B)\right) \\
  &= \cos(A)\cos(B) + i\cos(A)\sin(B) \\
  &\quad + i\sin(A)\cos(B) - \sin(A)\sin(B) \\
  &= \left(\cos(A)\cos(B) - \sin(A)\sin(B)\right) \\
  &\quad + i\left(\cos(A)\sin(B) + \sin(A)\cos(B)\right)
\end{aligned}
$$

Now given that the real parts of both sides must be equal, as well as the imaginary parts, this one equation yields the following two identities:

$$
\cos(A + B) = \cos(A)\cos(B) - \sin(A)\sin(B)
$$

and

$$
\sin(A + B) = \cos(A)\sin(B) + \sin(A)\cos(B)
$$

And that wraps her all up. Now you can easily derive $\cos(2A)$ and $\sin(2A)$ (the double angle identities) by plugging in $A$ for $B$ in the above equations. Similarly, you can derive $\sin(A - B)$ and $\cos(A - B)$ by substituting $-B$ for $B$, and remembering that $\sin(-x) = -\sin(x)$ and $\cos(-x) = \cos(x)$.
