---
title: The Law of Cosines
date: 2006-06-20
summary: Proving the Law of Cosines by dropping an altitude to split an arbitrary triangle into two right triangles.
tags:
  - trigonometry
  - geometry
  - proofs
originalUrl: https://mathproofs.blogspot.com/2006/06/law-of-cosines.html
---

This week I'd like to prove the Law of Cosines.

The Law of Cosines states that given any triangle with side lengths $a$, $b$, and $c$ and opposing angles $A$, $B$, and $C$:

$$
c^2 = a^2 + b^2 - 2ab \cos C
$$

First we'll divide the triangle into two right triangles by drawing the line that passes through $B$ and is perpendicular to $b$.

<figure>
  <img src="/math/images/law-of-cosines/triangle-altitude.png" alt="Triangle split by an altitude from B perpendicular to side b" />
</figure>

Now we have a right triangle with $c$ as the hypotenuse. And so according to the [Pythagorean Theorem](/math/posts/2006-06-11-pythagorean-theorem/):

$$
\begin{aligned}
c^2 &= (a \sin C)^2 + (b - a \cos C)^2 \\
    &= a^2 \sin^2 C + b^2 - 2ab \cos C + a^2 \cos^2 C \\
    &= a^2 \left( \sin^2 C + \cos^2 C \right) + b^2 - 2ab \cos C \\
    &= a^2 + b^2 - 2ab \cos C
\end{aligned}
$$

The last step uses the result shown in the [previous post](/math/posts/2006-06-18-definition-of-cosine-and-sine/), which was that

$$
\cos^2 \theta + \sin^2 \theta = 1
$$
