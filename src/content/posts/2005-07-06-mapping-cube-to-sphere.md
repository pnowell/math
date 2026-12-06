---
title: Mapping a Cube to a Sphere
date: 2005-07-06
summary: Generalizing the elliptical square-to-circle mapping into 3D to smoothly map the cube [-1, 1]³ onto the unit sphere.
tags:
  - geometry
  - game-math
  - mappings
originalUrl: https://mathproofs.blogspot.com/2005/07/mapping-cube-to-sphere.html
---

After the [last post](/math/posts/2005-07-05-mapping-square-to-circle/), I got to thinking about how to come up with a mapping from the cube

$$
\begin{aligned}
-1 &\le x \le 1 \\
-1 &\le y \le 1 \\
-1 &\le z \le 1
\end{aligned}
$$

to the points in the unit sphere. In the last post I used the mapping

$$
\begin{bmatrix} x' \\ y' \end{bmatrix} =
\begin{bmatrix}
  x \sqrt{1 - \dfrac{y^2}{2}} \\[10pt]
  y \sqrt{1 - \dfrac{x^2}{2}}
\end{bmatrix}
$$

Taking the length of the new point gives

$$
\begin{aligned}
x'^2 + y'^2 &= x^2 \left( 1 - \frac{y^2}{2} \right) + y^2 \left( 1 - \frac{x^2}{2} \right) \\
            &= x^2 - \frac{x^2 y^2}{2} + y^2 - \frac{x^2 y^2}{2} \\
            &= x^2 + y^2 - x^2 y^2
\end{aligned}
$$

So you can see that if $x$ or $y$ are either $-1$ or $+1$, this yields a vector with unit length. Beginning with this, I decided that I'd work backward from the guess that if I had a mapping from the cube to the unit sphere, the squared length of a generated point would need to be

$$
\begin{aligned}
x'^2 + y'^2 + z'^2
  &= x^2 + y^2 + z^2 - x^2 y^2 - y^2 z^2 - z^2 x^2 + x^2 y^2 z^2 \\
  &= x^2 - \frac{x^2 y^2}{2} - \frac{z^2 x^2}{2} + \frac{x^2 y^2 z^2}{3} \\
  &\quad + y^2 - \frac{y^2 z^2}{2} - \frac{x^2 y^2}{2} + \frac{x^2 y^2 z^2}{3} \\
  &\quad + z^2 - \frac{z^2 x^2}{2} - \frac{y^2 z^2}{2} + \frac{x^2 y^2 z^2}{3} \\
  &= x^2 \left( 1 - \frac{y^2}{2} - \frac{z^2}{2} + \frac{y^2 z^2}{3} \right) \\
  &\quad + y^2 \left( 1 - \frac{z^2}{2} - \frac{x^2}{2} + \frac{z^2 x^2}{3} \right) \\
  &\quad + z^2 \left( 1 - \frac{x^2}{2} - \frac{y^2}{2} + \frac{x^2 y^2}{3} \right)
\end{aligned}
$$

Which leads to the mapping

$$
\begin{bmatrix} x' \\ y' \\ z' \end{bmatrix} =
\begin{bmatrix}
  x \sqrt{1 - \dfrac{y^2}{2} - \dfrac{z^2}{2} + \dfrac{y^2 z^2}{3}} \\[12pt]
  y \sqrt{1 - \dfrac{z^2}{2} - \dfrac{x^2}{2} + \dfrac{z^2 x^2}{3}} \\[12pt]
  z \sqrt{1 - \dfrac{x^2}{2} - \dfrac{y^2}{2} + \dfrac{x^2 y^2}{3}}
\end{bmatrix}
$$

Trying this out yields some pretty nice results. This is the cube and its mapping onto the unit sphere. The thick lines are lines where at least two of the components are $-1$ or $+1$.

<figure>
  <img src="/math/images/mapping-cube-to-sphere/cubesphere.gif" alt="Cube grid mapped onto the unit sphere" />
</figure>

And here's another view from inside the sphere:

<figure>
  <img src="/math/images/mapping-cube-to-sphere/sphere-inside.jpg" alt="View from inside the mapped unit sphere" />
</figure>

Sorry this post is a little light on justification. I might try to explain this by looking at the level curves defined by constant $x$, $y$, and $z$, but I'll save that for another day (maybe).
