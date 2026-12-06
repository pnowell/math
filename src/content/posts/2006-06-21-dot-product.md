---
title: The Dot Product
date: 2006-06-21
summary: Definition of the vector dot product and algebraic proofs of its squared-length, commutativity, distributivity, and bilinearity properties.
tags:
  - linear-algebra
  - vectors
originalUrl: https://mathproofs.blogspot.com/2006/06/dot-product.html
---

This week I just want to go over the definition of the dot product, and a few of its properties.

The dot product of two vectors is the sum of the product of each of the components of two vectors:

$$
A \cdot B = \sum_{i=0}^{n} A_i B_i
$$

First, observe that for any vector $A$,

$$
\begin{aligned}
A \cdot A &= \sum_{i=0}^{n} A_i A_i \\
          &= |A|^2
\end{aligned}
$$

which is the squared length of $A$.

Also, the dot product is commutative...

$$
\begin{aligned}
A \cdot B &= \sum_{i=0}^{n} A_i B_i \\
          &= \sum_{i=0}^{n} B_i A_i \\
          &= B \cdot A
\end{aligned}
$$

...distributive (with respect to vector addition)...

$$
\begin{aligned}
A \cdot (B + C) &= \sum_{i=0}^{n} A_i \left( B_i + C_i \right) \\
                &= \sum_{i=0}^{n} A_i B_i + A_i C_i \\
                &= \sum_{i=0}^{n} A_i B_i + \sum_{i=0}^{n} A_i C_i \\
                &= A \cdot B + A \cdot C
\end{aligned}
$$

...and associative (with respect to scalar multiplication) — or perhaps bilinear, as suggested by a reader comment:

$$
\begin{aligned}
t (A \cdot B) &= t \sum_{i=0}^{n} A_i B_i \\
              &= \sum_{i=0}^{n} t A_i B_i \\
              &= (t A) \cdot B \\
              &= A \cdot (t B)
\end{aligned}
$$

[Next time](/math/posts/2006-07-01-dot-product-and-cosine/) I'll show some more interesting properties of the dot product.
