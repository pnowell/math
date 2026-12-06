---
title: The Definition of Cosine and Sine
date: 2006-06-18
summary: Defining cosine and sine via similar right triangles and proving the fundamental Pythagorean trigonometric identity.
tags:
  - trigonometry
  - geometry
originalUrl: https://mathproofs.blogspot.com/2006/06/definition-of-cosine-and-sine.html
---

In this post I'd just like to briefly give the definition of cosine and sine, and also show a simple property involving both of them.

<figure>
  <img src="/math/images/definition-of-cosine-and-sine/triangles.png" alt="Similar right triangles with angle theta and scaled sides" />
</figure>

Consider a right triangle containing an angle $\theta$. All such triangles are just scalar multiples of each other. Therefore the ratio of the adjacent side to the hypotenuse is a fixed value:

$$
\frac{sa}{sc} = \frac{a}{c}
$$

We'll call this ratio the **cosine** of $\theta$. Similarly, we can define the **sine** of $\theta$ as the ratio of the opposite side to the hypotenuse.

Now, we can show that

$$
\cos^2 \theta + \sin^2 \theta = 1
$$

First we'll substitute:

$$
\begin{aligned}
\cos^2 \theta + \sin^2 \theta &= \left(\frac{a}{c}\right)^2 + \left(\frac{b}{c}\right)^2 \\
                              &= \frac{a^2 + b^2}{c^2}
\end{aligned}
$$

And by the [Pythagorean Theorem](/math/posts/2006-06-11-pythagorean-theorem/):

$$
\begin{aligned}
\frac{a^2 + b^2}{c^2} &= \frac{c^2}{c^2} \\
                      &= 1
\end{aligned}
$$

And so

$$
\cos^2 \theta + \sin^2 \theta = 1
$$
