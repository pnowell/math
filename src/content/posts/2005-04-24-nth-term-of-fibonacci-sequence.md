---
title: Nth Term of the Fibonacci Sequence
date: 2005-04-24
summary: Deriving Binet's closed-form formula for the nth Fibonacci number using matrix diagonalization, eigenvalues, and eigenvectors.
tags:
  - linear-algebra
  - number-theory
  - proofs
originalUrl: https://mathproofs.blogspot.com/2005/04/nth-term-of-fibonacci-sequence.html
---

I can't remember how I first found this proof — I think it might have been a homework assignment. Regardless, it's been one of my favorite proofs ever since, so I figured I should probably include it here. The object is to come up with a closed-form solution for the $n$th term of the Fibonacci sequence $f = \{0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \ldots\}$ (I start with zero for the zeroth Fibonacci number, and one for the first, but you'll see that this method allows you to easily compute a Fibonacci-like sequence with any two initial values).

Now let's write an iterative formula for the $n$th and $(n+1)$th term, and then we'll solve for a closed-form solution:

$$
\begin{bmatrix} f_2 \\ f_1 \end{bmatrix}
= \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}
  \begin{bmatrix} f_1 \\ f_0 \end{bmatrix}
= \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}
  \begin{bmatrix} 1 \\ 0 \end{bmatrix}
$$

So you can see, by multiplying this matrix repeatedly, it yields the $n$th and $(n+1)$th term:

$$
\begin{bmatrix} f_{n+1} \\ f_n \end{bmatrix}
= \begin{bmatrix} 1 & 1 \\ 1 & 0 \end{bmatrix}^n
  \begin{bmatrix} 1 \\ 0 \end{bmatrix}
= A^n x
$$

Now to simplify that nasty $n$th power of $A$, we'll use a trick known as diagonalization. If we can write $A$ as a product of 3 matrices $P$, $D$, and $P^{-1}$, where $D$ is a diagonal matrix, it gives us an easy way to write the $n$th power of $A$:

$$
\begin{aligned}
A &= P D P^{-1} \\
D &= \begin{bmatrix} \lambda_0 & 0 \\ 0 & \lambda_1 \end{bmatrix} \\
A^2 &= P D P^{-1} P D P^{-1} \\
    &= P D I D P^{-1} \\
    &= P D^2 P^{-1} \\
A^n &= P D^n P^{-1} \\
D^n &= \begin{bmatrix} \lambda_0^n & 0 \\ 0 & \lambda_1^n \end{bmatrix}
\end{aligned}
$$

Now, I won't get into proving that this method of diagonalization works. If you want that much detail you can go [here](https://mathworld.wolfram.com/MatrixDiagonalization.html). The next step is to find the eigenvectors and eigenvalues of $A$. So first we'll solve the characteristic equation of $A$:

$$
\begin{aligned}
0 &= \det(A - \lambda I) \\
  &= \begin{vmatrix} 1 - \lambda & 1 \\ 1 & -\lambda \end{vmatrix} \\
  &= \lambda^2 - \lambda - 1 \\[6pt]
\lambda &= \frac{1 \pm \sqrt{5}}{2}
\end{aligned}
$$

So now we find the eigenvectors for the two eigenvalues. For the eigenvalue

$$
\lambda_0 = \frac{1 + \sqrt{5}}{2}
$$

we find

$$
\begin{aligned}
\begin{bmatrix} 0 \\ 0 \end{bmatrix}
  &= \begin{bmatrix} 1 - \dfrac{1 + \sqrt{5}}{2} & 1 \\[10pt] 1 & -\dfrac{1 + \sqrt{5}}{2} \end{bmatrix}
     \begin{bmatrix} x \\ y \end{bmatrix} \\[8pt]
  &= \begin{bmatrix} \dfrac{1 - \sqrt{5}}{2} x + y \\[10pt] x - \dfrac{1 + \sqrt{5}}{2} y \end{bmatrix} \\[8pt]
-y &= \frac{1 - \sqrt{5}}{2} x \\
 x &= \frac{1 + \sqrt{5}}{2} y
\end{aligned}
$$

So our first eigenvalue–eigenvector pair is

$$
\lambda_0 = \frac{1 + \sqrt{5}}{2}, \qquad
x_0 = \begin{bmatrix} \dfrac{1 + \sqrt{5}}{2} \\[10pt] 1 \end{bmatrix}
$$

Now, for the second eigenvalue

$$
\lambda_1 = \frac{1 - \sqrt{5}}{2}
$$

we find

$$
\begin{aligned}
\begin{bmatrix} 0 \\ 0 \end{bmatrix}
  &= \begin{bmatrix} 1 - \dfrac{1 - \sqrt{5}}{2} & 1 \\[10pt] 1 & -\dfrac{1 - \sqrt{5}}{2} \end{bmatrix}
     \begin{bmatrix} x \\ y \end{bmatrix} \\[8pt]
  &= \begin{bmatrix} \dfrac{1 + \sqrt{5}}{2} x + y \\[10pt] x - \dfrac{1 - \sqrt{5}}{2} y \end{bmatrix} \\[8pt]
-y &= \frac{1 + \sqrt{5}}{2} x \\
 x &= \frac{1 - \sqrt{5}}{2} y
\end{aligned}
$$

So our second eigenvalue–eigenvector pair is

$$
\lambda_1 = \frac{1 - \sqrt{5}}{2}, \qquad
x_1 = \begin{bmatrix} \dfrac{1 - \sqrt{5}}{2} \\[10pt] 1 \end{bmatrix}
$$

Now we can construct our matrices:

$$
\begin{aligned}
A &= P D P^{-1} \\[6pt]
D &= \begin{bmatrix} \dfrac{1 + \sqrt{5}}{2} & 0 \\[10pt] 0 & \dfrac{1 - \sqrt{5}}{2} \end{bmatrix} \\[8pt]
P &= \begin{bmatrix} \dfrac{1 + \sqrt{5}}{2} & \dfrac{1 - \sqrt{5}}{2} \\[10pt] 1 & 1 \end{bmatrix}
\end{aligned}
$$

And to calculate $P^{-1}$, we'll need the determinant of $P$ (the inverse of $P$ is the transpose of the cofactor matrix times one over the determinant):

$$
\det(P) = \frac{1 + \sqrt{5}}{2} - \frac{1 - \sqrt{5}}{2} = \sqrt{5}
$$

and so

$$
P^{-1} = \frac{1}{\sqrt{5}}
\begin{bmatrix}
   1 & -\dfrac{1 - \sqrt{5}}{2} \\[10pt]
  -1 &  \dfrac{1 + \sqrt{5}}{2}
\end{bmatrix}
$$

And now we plug it all in to find a formula for the $n$th power of $A$:

$$
\begin{aligned}
A^n &= P D^n P^{-1} \\[6pt]
    &= \frac{1}{\sqrt{5}}
       \begin{bmatrix} \dfrac{1 + \sqrt{5}}{2} & \dfrac{1 - \sqrt{5}}{2} \\[10pt] 1 & 1 \end{bmatrix}
       \begin{bmatrix} \left(\dfrac{1 + \sqrt{5}}{2}\right)^n & 0 \\[12pt] 0 & \left(\dfrac{1 - \sqrt{5}}{2}\right)^n \end{bmatrix}
       \begin{bmatrix} 1 & -\dfrac{1 - \sqrt{5}}{2} \\[10pt] -1 & \dfrac{1 + \sqrt{5}}{2} \end{bmatrix} \\[10pt]
    &= \frac{1}{\sqrt{5}}
       \begin{bmatrix}
         \left(\dfrac{1 + \sqrt{5}}{2}\right)^{n+1} & \left(\dfrac{1 - \sqrt{5}}{2}\right)^{n+1} \\[12pt]
         \left(\dfrac{1 + \sqrt{5}}{2}\right)^n     & \left(\dfrac{1 - \sqrt{5}}{2}\right)^n
       \end{bmatrix}
       \begin{bmatrix} 1 & \dfrac{-1 + \sqrt{5}}{2} \\[10pt] -1 & \dfrac{1 + \sqrt{5}}{2} \end{bmatrix} \\[10pt]
    &= \frac{1}{\sqrt{5}}
       \begin{bmatrix}
         \left(\dfrac{1 + \sqrt{5}}{2}\right)^{n+1} - \left(\dfrac{1 - \sqrt{5}}{2}\right)^{n+1} &
         \left(\dfrac{1 + \sqrt{5}}{2}\right)^n - \left(\dfrac{1 - \sqrt{5}}{2}\right)^n \\[14pt]
         \left(\dfrac{1 + \sqrt{5}}{2}\right)^n - \left(\dfrac{1 - \sqrt{5}}{2}\right)^n &
         \left(\dfrac{1 + \sqrt{5}}{2}\right)^{n-1} - \left(\dfrac{1 - \sqrt{5}}{2}\right)^{n-1}
       \end{bmatrix}
\end{aligned}
$$

And so we can see (from our second equation) that the formula for the $n$th number in the Fibonacci sequence is the lower-left entry in this matrix:

$$
f_n = \frac{1}{\sqrt{5}} \left( \left(\frac{1 + \sqrt{5}}{2}\right)^n - \left(\frac{1 - \sqrt{5}}{2}\right)^n \right)
$$

Using this result, you can easily find a formula for the $n$th term of any Fibonacci-like sequence (same rules for generating the sequence, but with different starting numbers) just by changing the vector that you multiply with the $n$th power of $A$.
