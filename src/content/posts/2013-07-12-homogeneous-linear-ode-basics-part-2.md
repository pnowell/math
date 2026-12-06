---
title: Homogeneous Linear ODE Basics (Part 2)
date: 2013-07-12
summary: Extending homogeneous linear ODE solutions to distinct and repeated complex conjugate roots using Euler's formula.
tags:
  - differential-equations
  - calculus
pdf: homogeneous-linear-ode-basics-part-2.pdf
originalUrl: https://mathproofs.blogspot.com/2013/07/homogeneous-linear-ode-basics-part-2.html
---

[Last time](/math/posts/2013-07-08-homogeneous-linear-ode-basics-part-1/) we covered the steps necessary to get the general solution of a homogeneous linear ODE. This time we'll consider the case where some of the roots of the characteristic equation are complex.

## Complex Roots

In a polynomial like the characteristic equation of a homogeneous linear ODE, where the coefficients are real valued, any complex roots will come in conjugate pairs. So if $a + bi$ is a root then $a - bi$ is also a root. Therefore, for one complex conjugate pair of roots, the portion of the general solution will be

$$
\begin{aligned}
x &= c_0 e^{(a + bi)t} + c_1 e^{(a - bi)t} \\
  &= c_0 e^{at}\left( \cos(bt) + i \sin(bt) \right) +
     c_1 e^{at}\left( \cos(-bt) + i \sin(-bt) \right) \\
  &= c_0 e^{at}\left( \cos(bt) + i \sin(bt) \right) +
     c_1 e^{at}\left( \cos(bt) - i \sin(bt) \right)
\end{aligned}
$$

using Euler's formula for the first step (covered in [Trig Identities](https://mathproofs.blogspot.com/2005/04/trig-identities.html)) and for the second step using the fact that $\cos(-x) = \cos(x)$ and $\sin(-x) = -\sin(x)$.

If we want to keep our solutions limited to real valued functions, we can use this formula to generate two linearly independent real-valued solutions. If we let $c_0 = c_1 = \frac{1}{2}$, then it becomes

$$
\begin{aligned}
x &= e^{at} \left( \frac{1}{2} \left( \cos(bt) + i \sin(bt) \right) +
                   \frac{1}{2} \left( \cos(bt) - i \sin(bt) \right) \right) \\
  &= e^{at} \cos(bt)
\end{aligned}
$$

Then if we let $c_0 = \frac{-i}{2}$ and $c_1 = \frac{i}{2}$, then we get

$$
\begin{aligned}
x &= e^{at} \left( \frac{-i}{2} \left( \cos(bt) + i \sin(bt) \right) +
                   \frac{i}{2} \left( \cos(bt) - i \sin(bt) \right) \right) \\
  &= e^{at} \left( \frac{-i}{2} \cos(bt) + \frac{1}{2} \sin(bt) +
                   \frac{i}{2} \cos(bt) + \frac{1}{2} \sin(bt) \right) \\
  &= e^{at} \sin(bt)
\end{aligned}
$$

So using these two solutions, we can say the part of the general solution corresponding to this complex conjugate pair of roots is

$$
x = e^{at} \left( c_0 \cos(bt) + c_1 \sin(bt) \right)
$$

### Repeated Complex Roots

There's one last case we should look at in a bit more depth that most people gloss over: what happens when you have repeated complex roots. We've seen that if you have a repeated complex root with a multiplicity of $m$ (which implies that you have its complex conjugate as a root with multiplicity $m$ as well), then you get this part of the general solution:

$$
\begin{aligned}
x &= e^{(a+bi) t} \left( c_{0, 0} + c_{0, 1} t + \cdots + c_{0, m-1} t^{m - 1} \right) \\
  &\quad + e^{(a-bi) t} \left( c_{1, 0} + c_{1, 1} t + \cdots + c_{1, m-1} t^{m - 1} \right) \\
  &= e^{at} \left( \cos(bt) + i \sin(bt) \right)
     \left( c_{0, 0} + c_{0, 1} t + \cdots + c_{0, m-1} t^{m - 1} \right) \\
  &\quad + e^{at} \left( \cos(bt) - i \sin(bt) \right)
     \left( c_{1, 0} + c_{1, 1} t + \cdots + c_{1, m-1} t^{m - 1} \right)
\end{aligned}
$$

If we choose specific constants, similar to what we did before in the case of distinct complex roots, we can get a set of real-valued solutions. If for some $p$ in $[0, m-1]$ we let $c_{0, p} = c_{1, p} = \frac{1}{2}$ and let all other constants be zero, we get

$$
\begin{aligned}
x &= e^{at} \left( \frac{t^p}{2} \left( \cos(bt) + i \sin(bt) \right) +
                   \frac{t^p}{2} \left( \cos(bt) - i \sin(bt) \right) \right) \\
  &= t^p e^{at} \cos(bt)
\end{aligned}
$$

Then letting $c_{0, p} = \frac{-i}{2}$ and $c_{1, p} = \frac{i}{2}$, we get

$$
\begin{aligned}
x &= e^{at} \left( \frac{-i t^p}{2} \left( \cos(bt) + i \sin(bt) \right) +
                   \frac{i t^p}{2} \left( \cos(bt) - i \sin(bt) \right) \right) \\
  &= t^p e^{at} \sin(bt)
\end{aligned}
$$

So we can see that with a complex root with multiplicity $m$, the part of our general solution that corresponds to that root (and the matching complex conjugate root with multiplicity $m$) is

$$
\begin{aligned}
x &= e^{at} \Big( \cos(bt) \left( c_{0, 0} + c_{0, 1} t + \cdots + c_{0, m-1} t^{m-1} \right) \\
  &\qquad\quad + \sin(bt) \left( c_{1, 0} + c_{1, 1} t + \cdots + c_{1, m-1} t^{m-1} \right) \Big) \\
  &= e^{at} \left( \cos(bt) \sum_{i=0}^{m-1} c_{0, i} t^i +
                   \sin(bt) \sum_{i=0}^{m-1} c_{1, i} t^i \right)
\end{aligned}
$$

## Conclusion

So now accounting for both real and complex roots, repeated or not, we find that if you factor your characteristic equation, for each factor you have a new term to add in to your general solution.

For each real, distinct root $r$, add this term:

$$
c e^{r t}
$$

For each real, repeated root $r$ with a multiplicity of $m$, add this term:

$$
e^{r t} \left( c_0 + c_1 t + c_2 t^2 + \cdots + c_{m-1} t^{m-1} \right)
$$

For each distinct complex conjugate pair of roots $a + bi$ and $a - bi$, add this term:

$$
e^{a t} \left( c_0 \cos(bt) + c_1 \sin(bt) \right)
$$

And for each repeated complex conjugate pair $a + bi$ and $a - bi$, each of which is repeated $m$ times, add this term:

$$
\begin{aligned}
e^{a t} \Big( &( c_{0,0} + c_{0,1} t + c_{0,2} t^2 + \cdots + c_{0,m-1} t^{m-1} ) \cos(bt) + \\
              &( c_{1,0} + c_{1,1} t + c_{1,2} t^2 + \cdots + c_{1,m-1} t^{m-1} ) \sin(bt) \Big)
\end{aligned}
$$

or more compactly:

$$
e^{a t} \left( \cos(bt) \sum_{i=0}^{m-1} c_{0,i} t^i +
               \sin(bt) \sum_{i=0}^{m-1} c_{1,i} t^i \right)
$$

Keep in mind that all of the $c$ constants are completely unrelated. If two terms have $c_0$, for instance, those two constants should be given unique identifiers to keep from confusing the two.

### Example

Let's look at one more example just to see this in practice. Let's say we have the homogeneous linear eighth-order ODE

$$
0 = x^{(8)} - 7 x^{(7)} + 34 x^{(6)} - 62 x^{(5)} + 65 x^{(4)} + 169 x^{(3)}
$$

which gives us the characteristic equation

$$
\begin{aligned}
0 &= r^8 - 7 r^7 + 34 r^6 - 62 r^5 + 65 r^4 + 169 r^3 \\
  &= r^3\left(r + 1\right)\left(r - \left(2 + 3i\right)\right)^2
                          \left(r - \left(2 - 3i\right)\right)^2
\end{aligned}
$$

And so our general solution is

$$
\begin{aligned}
x &= (c_0 + c_1 t + c_2 t^2) + c_3 e^{-t} \\
  &\quad + e^{2t} \left(\left( c_4 + c_5 t \right) \cos(3t) +
                        \left( c_6 + c_7 t \right) \sin(3t) \right)
\end{aligned}
$$
