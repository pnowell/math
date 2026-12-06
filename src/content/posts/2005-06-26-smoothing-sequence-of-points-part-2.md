---
title: Smoothing a Sequence of Points (Part 2)
date: 2005-06-26
summary: Adding a zig-zag flattening constraint to solve for the exact 5-point smoothing kernel weights (-1/16, 4/16, 10/16, 4/16, -1/16).
tags:
  - game-math
  - smoothing
  - geometry
originalUrl: https://mathproofs.blogspot.com/2005/06/smoothing-sequence-of-points-part-2.html
---

This is the second part of a method to smooth out sequences of points such that they maintain their rough shape, but lose all the high-frequency noise. Refer to [Part 1](/math/posts/2005-06-12-smoothing-sequence-of-points-part-1/) for definitions and background.

The second special case we'll consider is a zig-zag pattern, where the angle between consecutive points is always the same, the distance is consistent, and all the points are coplanar.

<figure>
  <img src="/math/images/smoothing-sequence-of-points-part-2/zigzag-before.jpg" alt="Coplanar zig-zag sequence of points before applying the smoothing filter" />
</figure>

The desired result is that a sequence of points like this will get flattened out to a straight line in a single application of the filter.

<figure>
  <img src="/math/images/smoothing-sequence-of-points-part-2/zigzag-after.jpg" alt="Zig-zag points flattened onto a straight centerline after one filter pass" />
</figure>

This can be accomplished if

$$
\begin{aligned}
P_n + \frac{A_{-1} + A_1}{4} &= P'_n \\
\left(P_n + \frac{A_{-1} + A_1}{4}\right) \cdot \left(A_{-1} + A_1\right)
  &= P'_n \cdot \left(A_{-1} + A_1\right) \\
\left(P_n + \frac{A_{-1} + A_1}{4}\right) \cdot \left(A_{-1} + A_1\right)
  &= \left(P_n + \frac{1 - a}{2}\left(A_{-1} + A_1\right) - b\left(A_{-2} + A_2\right)\right) \cdot \left(A_{-1} + A_1\right) \\
\frac{1}{4}\left(A_{-1}^2 + 2 A_{-1} \cdot A_1 + A_1^2\right)
  &= \frac{1 - a}{2}\left(A_{-1}^2 + 2 A_{-1} \cdot A_1 + A_1^2\right) \\
  &\quad - b\left(A_{-2} \cdot A_{-1} + A_{-2} \cdot A_1 + A_2 \cdot A_{-1} + A_2 \cdot A_1\right) \\
\frac{2a - 1}{4}\left(A_{-1}^2 + 2 A_{-1} \cdot A_1 + A_1^2\right)
  &= -b\left(A_{-2} \cdot A_{-1} + A_{-2} \cdot A_1 + A_2 \cdot A_{-1} + A_2 \cdot A_1\right) \\
\frac{2a - 1}{4} L^2 (1 + 2\cos\theta + 1)
  &= -b L^2 (-\cos\theta - 1 - 1 - \cos\theta) \\
\frac{2a - 1}{2}(1 + \cos\theta)
  &= 2b(1 + \cos\theta) \\
\frac{2a - 1}{4} &= b
\end{aligned}
$$

Using this fact along with the constraint from Part 1 that

$$
b = \frac{1 - a}{6}
$$

gives us

$$
a = \frac{5}{8}, \qquad b = \frac{1}{16}
$$

Here's a couple of demos that show the effects of this filter over 30 iterations. Each point alternates in color from blue to red, so that you can see the concentration of points along the line list. The first is like the points generated from a character swinging a weapon around in a circle, with infrequent samples. If you lay down 4 or 5 points per sample (along the straight lines between the samples), and then apply the filter, you'll get results like this:

<figure>
  <img src="/math/images/smoothing-sequence-of-points-part-2/spin-demo.gif" alt="Smoothing filter applied to a coarsely sampled weapon swing arc" />
</figure>

The next example is more of a noisy data set, and you can see how the noise gets eliminated while the general shape is preserved:

<figure>
  <img src="/math/images/smoothing-sequence-of-points-part-2/noise-demo.gif" alt="Smoothing filter removing high-frequency noise while preserving overall curve shape" />
</figure>

So finally, the filter that accomplishes both of our goals is

$$
\begin{aligned}
P'_n &= P_n + \frac{1 - a}{2}\left(A_{-1} + A_1\right) - b\left(A_{-2} + A_2\right) \\
     &= a P_n + \frac{1 - a + 2b}{2}\left(P_{n-1} + P_{n+1}\right) - b\left(P_{n-2} + P_{n+2}\right) \\
     &= \frac{5}{8} P_n + \frac{1}{4}\left(P_{n-1} + P_{n+1}\right) - \frac{1}{16}\left(P_{n-2} + P_{n+2}\right) \\
     &= -\frac{1}{16} P_{n-2} + \frac{4}{16} P_{n-1} + \frac{10}{16} P_n + \frac{4}{16} P_{n+1} - \frac{1}{16} P_{n+2}
\end{aligned}
$$
