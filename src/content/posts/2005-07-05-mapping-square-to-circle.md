---
title: Mapping a Square to a Circle
date: 2005-07-05
summary: Deriving the elliptical grid mapping from the unit square [-1, 1]² to the unit disk by mapping grid lines to ellipses.
tags:
  - geometry
  - game-math
  - mappings
originalUrl: https://mathproofs.blogspot.com/2005/07/mapping-square-to-circle.html
---

I wanted to come up with a nice way to map all the points in the square

$$
\begin{aligned}
-1 &\le x \le 1 \\
-1 &\le y \le 1
\end{aligned}
$$

to the points in the unit circle, such that the points along the axes are unchanged, and the corners get normalized. The way I went about this was to think of a line of constant $x$ (as well as a line of constant $y$) getting mapped to an ellipse in the circle. So for our first requirement to hold true, the ellipse for some constant $x$ has the equation

$$
1 = \frac{x'^2}{x^2} + \frac{y'^2}{b^2}
$$

Now we want to make sure that points along the curve at the top of the circle (from $45^\circ$ to $135^\circ$) are all accounted for. So for $x$ between $-1$ and $1$, we want the ellipse to pass through the point

$$
\begin{bmatrix} x' \\ y' \end{bmatrix} =
\begin{bmatrix}
  \dfrac{x}{\sqrt{2}} \\[10pt]
  \sqrt{1 - \dfrac{x^2}{2}}
\end{bmatrix}
$$

So we'll plug that in, and that should give us the $b$ coefficient for our ellipse:

$$
\begin{aligned}
1 &= \frac{\frac{x^2}{2}}{x^2} + \frac{1 - \frac{x^2}{2}}{b^2} \\
\frac{b^2}{2} &= 1 - \frac{x^2}{2} \\
b &= \sqrt{2 - x^2}
\end{aligned}
$$

So the ellipse for constant $x$ is

$$
1 = \frac{x'^2}{x^2} + \frac{y'^2}{2 - x^2}
$$

Similarly, for a line of constant $y$, we get the ellipse

$$
1 = \frac{x'^2}{2 - y^2} + \frac{y'^2}{y^2}
$$

Solving the first for $x'$, we get

$$
\begin{aligned}
1 - \frac{y'^2}{2 - x^2} &= \frac{x'^2}{x^2} \\
x'^2 &= x^2 \left( 1 - \frac{y'^2}{2 - x^2} \right)
\end{aligned}
$$

Plugging this into the second equation gives

$$
\begin{aligned}
1 &= \frac{x^2 \left( 1 - \frac{y'^2}{2 - x^2} \right)}{2 - y^2} + \frac{y'^2}{y^2} \\
y^2 \left( 2 - y^2 \right) \left( 2 - x^2 \right) &= x^2 y^2 \left( 2 - x^2 - y'^2 \right) + y'^2 \left( 2 - y^2 \right) \left( 2 - x^2 \right) \\
y'^2 &= y^2 \frac{\left( 2 - x^2 \right) \left( 2 - y^2 - x^2 \right)}{\left( 2 - x^2 \right) \left( 2 - y^2 \right) - x^2 y^2} \\
y'^2 &= y^2 \frac{\left( 2 - x^2 \right) \left( 2 - y^2 - x^2 \right)}{4 - 2x^2 - 2y^2} \\
y'^2 &= y^2 \left( 1 - \frac{x^2}{2} \right) \\
y' &= y \sqrt{1 - \frac{x^2}{2}}
\end{aligned}
$$

and by symmetry we can see that the mapping

$$
\begin{bmatrix} x' \\ y' \end{bmatrix} =
\begin{bmatrix}
  x \sqrt{1 - \dfrac{y^2}{2}} \\[10pt]
  y \sqrt{1 - \dfrac{x^2}{2}}
\end{bmatrix}
$$

takes the square from $-1$ to $1$ on the $x$ and $y$ axes to the unit circle. Here's a demonstration of that mapping, which shows its effect on various grid lines.

<figure>
  <img src="/math/images/mapping-square-to-circle/slices.gif" alt="Demonstration of the elliptical grid mapping from a square to the unit circle" />
</figure>

I'd like to find a way to map a cube to the unit sphere. Hopefully I can get that ready for the [next post](/math/posts/2005-07-06-mapping-cube-to-sphere/).
