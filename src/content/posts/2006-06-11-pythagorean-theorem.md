---
title: Pythagorean Theorem
date: 2006-06-11
summary: A step-by-step graphical presentation of Euclid's shearing proof of the Pythagorean Theorem.
tags:
  - geometry
  - proofs
originalUrl: https://mathproofs.blogspot.com/2006/06/pythagorean-theorem.html
---

After a long break from posting, I'm back with something a bit more fundamental. I'd like to offer a graphical version of [Euclid's proof](https://mathworld.wolfram.com/PythagoreanTheorem.html) of the Pythagorean Theorem (I'm just going to draw the shapes, rather than name them by their vertices).

First, though, we need to make sure that you're comfortable with the fact that shearing a shape doesn't change its area. In the following diagram, I've shown that shearing a rectangle doesn't change its area, because you can get the same shape by chopping off a triangle from one side of the rectangle and putting it on the other side.

<figure>
  <img src="/math/images/pythagorean-theorem/shearing.png" alt="Shearing a rectangle preserves its area" />
</figure>

So you can see that if shearing a parallelogram maintains its area, shearing any triangle (since a triangle is just half of a parallelogram) should maintain its area as well.

Now, we'll move on to the Pythagorean Theorem. We'll take an arbitrary right triangle and attach squares to each of the sides.

<figure>
  <img src="/math/images/pythagorean-theorem/proof-01.png" alt="Right triangle with squares attached to sides a, b, and c" />
</figure>

Now, we'll show that the **$c$** square has the area of both the **$a$** square and the **$b$** square. We'll accomplish this by showing that, in the following diagram, the two blue rectangles have the same area, and the two green rectangles have the same area as well.

<figure>
  <img src="/math/images/pythagorean-theorem/proof-02.png" alt="Squares color-coded into blue and green regions of matching area" />
</figure>

First, notice that these two triangles (in the following diagram) are identical, and so they have the same area.

<figure>
  <img src="/math/images/pythagorean-theorem/proof-03.png" alt="First pair of congruent brown triangles" />
</figure>

Now shear the first triangle so that it becomes half of the **$a$** square.

<figure>
  <img src="/math/images/pythagorean-theorem/proof-04.png" alt="Shearing the first triangle into half of the a square" />
</figure>

Then shear the second triangle so that it becomes half of the left portion of the **$c$** square.

<figure>
  <img src="/math/images/pythagorean-theorem/proof-05.png" alt="Shearing the second triangle into half of the left rectangle of the c square" />
</figure>

And since the two brown triangles have equal area, the two blue rectangles must have the same area as well (since they each have twice the area of one of the brown triangles).

<figure>
  <img src="/math/images/pythagorean-theorem/proof-06.png" alt="Equal-area blue rectangles" />
</figure>

Now, we will use the same logic on another pair of identical triangles.

<figure>
  <img src="/math/images/pythagorean-theorem/proof-07.png" alt="Second pair of congruent triangles" />
</figure>

Shear the first triangle so that it becomes half of the **$b$** square.

<figure>
  <img src="/math/images/pythagorean-theorem/proof-08.png" alt="Shearing the first triangle into half of the b square" />
</figure>

Shear the second triangle so that it becomes half of the right portion of the **$c$** square.

<figure>
  <img src="/math/images/pythagorean-theorem/proof-09.png" alt="Shearing the second triangle into half of the right rectangle of the c square" />
</figure>

And since these two triangles have equal area, the two green rectangles must have the same area as well.

<figure>
  <img src="/math/images/pythagorean-theorem/proof-10.png" alt="Equal-area green rectangles" />
</figure>

And so the **$c$** square has an area equal to the sum of the areas of the **$a$** square and the **$b$** square. In other words:

$$
c^2 = a^2 + b^2
$$

<figure>
  <img src="/math/images/pythagorean-theorem/proof-02.png" alt="Final visual summary showing a^2 + b^2 = c^2" />
</figure>
