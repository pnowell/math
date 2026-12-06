---
title: Homogeneous Linear ODE Basics (Part 1)
date: 2013-07-08
summary: Characteristic equations, operator factorization, and general solutions for homogeneous linear ODEs with distinct and repeated real roots.
tags:
  - differential-equations
  - calculus
pdf: homogeneous-linear-ode-basics-part-1.pdf
originalUrl: https://mathproofs.blogspot.com/2013/07/homogeneous-linear-ode-basics-part-1.html
---

## Introduction and Definitions

In order to prepare for a later article about [critically damped springs](/math/posts/2013-07-22-critically-damped-spring-smoothing/), let's first go over the basics of what are called ordinary differential equations, or ODEs for short. We're going to talk specifically about homogeneous linear ODEs.

When you think of solving equations, you may think of things like $0 = x^2 + x$, where you have an equation that involves a linear combination of powers of a particular variable (linear meaning that they're multiplied by simple scalars and added together). Let's consider another type of equation where we consider $x(t)$ to be a function of another variable $t$. In this case we call $x$ a dependent variable and $t$ is an independent variable. Let's take a linear combination of derivatives of $x$ with respect to $t$, e.g.

$$
0 = x'' + 3x' - 10x
$$

This is an example of a homogeneous linear ordinary differential equation. "Homogeneous" means that there are only terms that involve $x$ or one of its derivatives; there is nothing that involves the independent variable $t$ directly, or any constant terms, etc. "Linear" means that it's a linear combination of derivatives of $x$. "Ordinary" refers to the fact that there are no partial derivatives (since there's only one independent variable). In general it takes the form

$$
\begin{aligned}
0 = L(x) &= a_0 x + a_1 x' + a_2 x'' + \cdots + a_n x^{(n)} \\
         &= \sum_{i = 0}^{n} a_i x^{(i)}
\end{aligned} \tag{1}
$$

where $L(x)$ is an operator we define on the dependent variable $x$.

We should note that the sum of two solutions is also a solution. Let's say we have two different solutions to $(1)$ that we'll call $x_0$ and $x_1$. If we substitute $x_0 + x_1$ into $(1)$:

$$
\begin{aligned}
L(x_0 + x_1)
    &= \sum_{i = 0}^{n} a_i \frac{d^i}{dt^i} \left( x_0 + x_1 \right) \\
    &= \sum_{i = 0}^{n} a_i \left( \frac{d^i x_0}{dt^i} + \frac{d^i x_1}{dt^i} \right) \\
    &= \sum_{i = 0}^{n} a_i \frac{d^i x_0}{dt^i} +
       \sum_{i = 0}^{n} a_i \frac{d^i x_1}{dt^i} \\
    &= L(x_0) + L(x_1) \\
    &= 0
\end{aligned}
$$

The last step is due to the fact that $x_0$ and $x_1$ satisfy $L(x) = 0$, and so $x_0 + x_1$ is a solution.

## Building Solutions

Before we try to find a general solution to this, let's look at a specific case:

$$
\begin{aligned}
0 &= x' - x \\
x &= x'
\end{aligned} \tag{2}
$$

We know of one function that is equal to its derivative, which is $x = e^t$. We can introduce a scalar to make it $x = c e^t$ and this is still a solution of $(2)$. If we were to scale the exponent by a constant $r$, we would have

$$
\begin{aligned}
x &= c e^{rt} \\
x' &= c r e^{rt}
\end{aligned}
$$

which isn't a solution to $(2)$, but it is a solution to

$$
0 = F_r(x) = x' - r x \tag{3}
$$

where we define this as an operator $F_r(x)$ (we'll refer back to this later on).

Now let's go back to the general equation $(1)$ and assume that it has solutions of the form $x = c e^{rt}$. Substituting into $(1)$ we get:

$$
\begin{aligned}
0 &= a_0 c e^{rt} + a_1 c r e^{rt} + \cdots + a_n c r^n e^{rt} \\
  &= \sum_{i = 0}^{n} a_i c r^i e^{rt} \\
  &= c e^{rt} \sum_{i = 0}^{n} a_i r^i
\end{aligned}
$$

We can divide out $c e^{rt}$ to give us what's called the characteristic equation of our original ODE:

$$
\begin{aligned}
0 &= a_0 + a_1 r + a_2 r^2 + \cdots + a_n r^n \\
  &= \sum_{i = 0}^{n} a_i r^i
\end{aligned} \tag{4}
$$

which is just a polynomial in $r$ for which we need to find the roots.

### Distinct Roots

First let's assume that all the roots are distinct. If we factor the characteristic equation we would have

$$
0 = (r - r_0)(r - r_1) \cdots (r - r_n) \tag{5}
$$

Since each of these distinct roots yields a solution of the form $x = c_i e^{r_i t}$ and using the fact that a sum of these solutions is a solution itself, we have the general solution

$$
\begin{aligned}
x &= c_0 e^{r_0 t} + c_1 e^{r_1 t} + \cdots + c_n e^{r_n t} \\
  &= \sum_{i = 0}^{n} c_i e^{r_i t}
\end{aligned} \tag{6}
$$

### Repeated Roots

It's important to note that if we have some repeated roots, the factored characteristic equation will not look like it does in $(5)$. For example, $0 = r^2 - 4r + 4$ would be $0 = (r - 2)(r - 2)$ or $0 = (r - 2)^2$. Since $2$ is the only root of this equation, we only end up with one term in our general solution $(6)$, so we need to examine repeated roots a bit more thoroughly. Let's rewrite our factorization to account for repeated roots:

$$
\begin{aligned}
0 &= (r - r_0)^{m_0} (r - r_1)^{m_1} \cdots (r - r_k)^{m_k} \\
  &= \prod_{i = 0}^{k} (r - r_i)^{m_i}
\end{aligned} \tag{7}
$$

where there are $k$ distinct roots and the $i^{\text{th}}$ root has a multiplicity of $m_i$ (i.e. it's repeated $m_i$ times).

Here we'll come up with a way of "factoring" our general ODE form $(1)$ similar to how we can factor the characteristic equation in $(7)$.

If we compose the operators $F_a$ and $F_b$ (defined in $(3)$), we get:

$$
\begin{aligned}
F_a(F_b(x)) &= F_b'(x) - a F_b(x) \\
            &= \frac{d}{dt}(x' - b x) - a (x' - b x) \\
            &= x'' - bx' - ax' + abx \\
            &= x'' - (a + b) x' + abx
\end{aligned} \tag{8}
$$

And if we multiply the two terms $(r - a)(r - b)$ we get:

$$
\begin{aligned}
(r - a)(r - b) &= (r - a)r + (r - a)(-b) \\
               &= r^2 - ar - br + ab \\
               &= r^2 - (a + b) r + ab
\end{aligned}
$$

which is the characteristic equation for $(8)$, so we can see that we can build the operator $L(x)$ by composing the operators $F_{r_i}$ as follows:

$$
L(x) = \left( F_{r_0}^{m_0} \circ F_{r_1}^{m_1} \circ \cdots \circ F_{r_k}^{m_k} \right)(x)
$$

So the "factor" of our general equation $(1)$ that corresponds to $(r - r_i)^{m_i}$ is $F_{r_i}^{m_i}(x)$, which is the operator $F_{r_i}$ composed on itself $m_i$ times.

The nice thing about this "factorization" is that if you have a solution $x$ that satisfies some of the terms, it's also a solution to the general equation. If we assume $x$ satisfies

$$
0 = \left( F_a \circ F_b \right)(x)
$$

then continuing to compose other factors will give

$$
\begin{aligned}
F_c \left( \left( F_a \circ F_b \right)(x) \right)
    &= F_c(0) \\
    &= \frac{d}{dt} 0 - c \cdot 0 \\
    &= 0
\end{aligned}
$$

And so that particular $x$ will continue to be a solution for the rest of the compositions, and so of course for the general equation itself.

Now we make a guess that the solution for a repeated root will take the form $u_i(t) e^{r_i t}$, where we've replaced the constant $c_i$ with a function of $t$ that we call $u_i(t)$. We already know that $u_i(t)$ is a constant when $m_i = 1$, i.e. when that root isn't repeated. If we expand the operator $F_{r_i}^{m_i}$, we get:

$$
\begin{aligned}
F_{r_i} \left( u_i(t) e^{r_i t} \right)
    &= \frac{d}{dt} \left( u_i(t) e^{r_i t} \right) - r_i u_i(t) e^{r_i t} \\
    &= u_i'(t) e^{r_i t} + u_i(t) r_i e^{r_i t} - r_i u_i(t) e^{r_i t} \\
    &= u_i'(t) e^{r_i t} \\[6pt]
F_{r_i}^2 \left( u_i(t) e^{r_i t} \right)
    &= F_{r_i} \left( F_{r_i} \left( u_i(t) e^{r_i t} \right) \right) \\
    &= F_{r_i} \left( u_i'(t) e^{r_i t} \right) \\
    &= \frac{d}{dt} \left( u_i'(t) e^{r_i t} \right) - r_i u_i'(t) e^{r_i t} \\
    &= u_i''(t) e^{r_i t} + u_i'(t) r_i e^{r_i t} - r_i u_i'(t) e^{r_i t} \\
    &= u_i''(t) e^{r_i t}
\end{aligned}
$$

and in general:

$$
F_{r_i}^{m_i} \left( u_i(t) e^{r_i t} \right) = u_i^{(m_i)}(t) e^{r_i t}
$$

Then if we set this part of the general equation $(1)$ to zero, we can divide out the exponential to get

$$
\begin{aligned}
0 &= u_i^{(m_i)}(t) e^{r_i t} \\
  &= u_i^{(m_i)}(t)
\end{aligned}
$$

which is only true if $u_i(t)$ is a polynomial in $t$ of degree $m_i - 1$, namely

$$
u_i(t) = c_{i, 0} + c_{i, 1} t + c_{i, 2} t^2 + \cdots + c_{i, m_i - 1} t^{m_i - 1}
$$

And we can see if $m_i = 1$ then $u_i(t)$ is a constant, which is consistent with our general solution with distinct roots $(6)$.

## Conclusion

Accounting for both distinct and repeated roots, we can see that the general solution to $(1)$ is

$$
x = \sum_{i = 0}^{k} \left( e^{r_i t} \sum_{j = 0}^{m_i - 1} c_{i, j} t^j \right)
$$

where there are $k$ distinct roots, and the root $r_i$ has multiplicity $m_i$.

We'll close with an example, and [next time](/math/posts/2013-07-12-homogeneous-linear-ode-basics-part-2/) we'll look more in depth at the cases where the characteristic equation has complex roots.

### Example

To find the general solution to $0 = x''' - 5x'' + 3x' + 9x$, we first compute the characteristic equation $0 = r^3 - 5r^2 + 3r + 9$ and then factor it into $0 = (r + 1)(r - 3)(r - 3)$ with roots $-1$ (multiplicity 1) and $3$ (multiplicity 2). So the general solution is

$$
x = c_0 e^{-t} + (c_1 + c_2 t)e^{3t}
$$
