---
title: The Dot Product and Cosine
date: 2006-07-01
summary: Proving the geometric dot product identity A · B = |A||B| cos(θ) using algebraic dot product properties and the Law of Cosines.
tags:
  - linear-algebra
  - vectors
  - trigonometry
  - proofs
originalUrl: https://mathproofs.blogspot.com/2006/07/dot-product-and-cosine.html
---

Next, we'll show that the dot product of two vectors is the product of their lengths and the cosine of the angle between them:

$$
A \cdot B = |A|\,|B| \cos \theta
$$

First consider two arbitrary vectors $A$ and $B$. We'll form a triangle with these two sides and a third side connecting the ends of $A$ and $B$, which we'll call $C$. Also, let $\theta$ be the angle between sides $A$ and $B$.

<figure>
  <img src="/math/images/dot-product-and-cosine/vector-triangle.png" alt="Triangle formed by vectors A, B, and C = A - B with angle theta between A and B" />
</figure>

Notice that $C = A - B$, and so

$$
\begin{aligned}
C \cdot C &= (A - B) \cdot (A - B) \\
          &= A \cdot (A - B) - B \cdot (A - B) \\
          &= A \cdot A - A \cdot B - B \cdot A + B \cdot B \\
          &= A \cdot A + B \cdot B - 2 A \cdot B
\end{aligned}
$$

These simplifications rely on properties of the dot product that I worked out [last week](/math/posts/2006-06-21-dot-product/). Also, since the dot product of a vector with itself is equal to its squared length, we have

$$
\begin{aligned}
C \cdot C &= A \cdot A + B \cdot B - 2 A \cdot B \\
|C|^2     &= |A|^2 + |B|^2 - 2 A \cdot B
\end{aligned}
$$

and according to the [Law of Cosines](/math/posts/2006-06-20-law-of-cosines/):

$$
|C|^2 = |A|^2 + |B|^2 - 2 |A|\,|B| \cos \theta
$$

Combining these two, we can see that

$$
A \cdot B = |A|\,|B| \cos \theta
$$
