---
title: Critically Damped Spring Smoothing
date: 2013-07-22
summary: Deriving a critically damped spring smoother, stabilizing it with backward Euler integration, and parameterizing stiffness intuitively via the Lambert W function.
tags:
  - game-math
  - damping
  - differential-equations
pdf: critically-damped-spring-smoothing.pdf
originalUrl: https://mathproofs.blogspot.com/2013/07/critically-damped-spring-smoothing.html
---

[Previously](/math/posts/2013-06-26-framerate-independent-damping/) we talked about how to dampen a value to zero in a way that is independent of framerate. This time we'll look into using a spring (specifically a critically damped spring) to achieve something similar but more flexible.

## Spring Overview

What is a critically damped spring? First, a spring is something that tries to maintain a certain length by exerting a force equal to the displacement from that length times a spring constant. A damped spring is one that exerts an additional force proportional to how fast its length is changing in order to counter that motion. When a spring doesn't have much (or any) damping, it oscillates. But if you get the damping just right, the spring will just decay back to its preferred length with no oscillations. This is what's called a critically damped spring.

We'll consider a theoretical spring with a point mass attached to its end at $x = 0$. The velocity and acceleration of the mass are $x'$ and $x''$, respectively.

We start with Newton's second law of motion. The force on an object is equal to the mass of the object times the acceleration caused by the force, or $F = m a$. As we said before, the force the spring exerts on the point mass is equal to the displacement of the spring times a constant we'll call $k$, in the direction opposite the displacement (so that the spring works to return the mass to $x = 0$):

$$
F = -k x
$$

The damping force of a spring is equal to a damping coefficient we'll call $\gamma$ times the velocity of the end of the spring in the direction opposite its motion (so that the spring works to slow that motion down):

$$
F = -k x - \gamma x'
$$

And since $F = m a = m x''$, then

$$
\begin{aligned}
m x'' &= -k x - \gamma x' \\
0     &= m x'' + \gamma x' + k x
\end{aligned} \tag{1}
$$

Then we can use our knowledge about differential equations to solve for $x$ (see the posts on linear homogeneous ODEs [Part 1](/math/posts/2013-07-08-homogeneous-linear-ode-basics-part-1/) and [Part 2](/math/posts/2013-07-12-homogeneous-linear-ode-basics-part-2/)). Our characteristic equation is

$$
0 = m r^2 + \gamma r + k
$$

which has roots

$$
r = \frac{-\gamma \pm \sqrt{\gamma^2 - 4 m k}}{2 m}
$$

Now we know that if the roots are distinct and real, then our general solution will look like this:

$$
x = c_0 e^{r_0 t} + c_1 e^{r_1 t}
$$

If we have one repeated root, it will look like:

$$
x = (c_0 + c_1 t) e^{r t}
$$

And if we have a complex conjugate pair of roots of the form $a \pm bi$, our solution will be:

$$
x = e^{a t} \left( c_0 \cos(b t) + c_1 \sin(b t) \right)
$$

We want to avoid oscillations, so we obviously don't want the case with complex roots, since it involves $\sin$ and $\cos$. Then, for a given spring constant $k$, intuitively we want to pick a damping coefficient $\gamma$ as small as possible so that the spring can return to equilibrium as quickly as possible. The smallest $\gamma$ can be without making the square root negative will be given by

$$
\begin{aligned}
\gamma^2 - 4 m k &= 0 \\
\gamma^2         &= 4 m k \\
\gamma           &= 2\sqrt{m k}
\end{aligned} \tag{2}
$$

This is the damping coefficient for a critically damped spring, and it yields the repeated root

$$
\begin{aligned}
r &= \frac{-2\sqrt{m k}}{2 m} \\
  &= -\sqrt{\frac{k}{m}}
\end{aligned} \tag{3}
$$

In order to simplify much of the following, we'll create a constant

$$
\omega = \sqrt{\frac{k}{m}}
$$

In this case of using a critically damped spring model, we don't care what the mass is relative to $k$, so we can just concern ourselves from here on with the constant $\omega$. Now we have our general solution:

$$
\begin{aligned}
x  &= \left( c_0 + c_1 t \right) e^{-\omega t} \\
x' &= c_1 e^{-\omega t} - \left( c_0 + c_1 t \right) \omega e^{-\omega t} \\
   &= \left( -c_0 \omega + c_1 \left( 1 - \omega t \right) \right) e^{-\omega t}
\end{aligned}
$$

Then if we have the initial conditions $x(0) = x_0$ and $x'(0) = x'_0$, we get

$$
\begin{aligned}
x_0 &= x(0) \\
    &= c_0
\end{aligned}
$$

and

$$
\begin{aligned}
x'_0 &= x'(0) \\
x'_0 &= -c_0 \omega + c_1 \\
x'_0 &= -x_0 \omega + c_1 \\
c_1  &= x_0 \omega + x'_0
\end{aligned}
$$

Plugging that back into our solution gives us

$$
x = \left( x_0 + \left( x_0 \omega + x'_0 \right) t \right) e^{-\omega t} \tag{4}
$$

Figure 1 shows a few example solutions.

<figure>
  <img src="/math/images/critically-damped-spring-smoothing/critical-spring-solutions.png" alt="Critically damped spring movement with initial position of 1 and initial velocities of -2 (red), 0 (green) and 2 (blue)" />
  <figcaption>Figure 1: Critically damped spring movement with initial position of 1 and initial velocities of &minus;2 (red), 0 (green), and 2 (blue).</figcaption>
</figure>

## Numerical Integration

Now we know the solution to $(1)$, the equation that governs a spring's movement, but to use it in its current form we would need to compute $c_0$ and $c_1$ and then evaluate the exponential in order to update our values each frame. Depending on your situation, it might be a bit more practical to numerically integrate the position and velocity from the previous frame into an updated pair of values.

### Forward Euler Integration

The simplest method is called forward Euler integration, which uses the current position $x_n$ and velocity $x'_n$ to compute an acceleration and then uses that along with the time elapsed since the last update $\Delta t$ to compute a new velocity $x'_{n+1}$ and position $x_{n+1}$. First we rewrite $(1)$ to solve for $x''$:

$$
\begin{aligned}
m x'' &= -k x - \gamma x' \\
m x'' &= -k x - 2 \sqrt{m k} x' \\
x''   &= -\frac{k}{m} x - 2 \sqrt{\frac{k}{m}} x' \\
x''   &= -\omega^2 x - 2 \omega x'
\end{aligned}
$$

where we've substituted in the value of $\gamma$ from $(2)$. Then we use this to compute a new velocity each frame and use that in turn to compute a new position like this:

$$
\begin{aligned}
x''_{n+1} &= -\omega^2 x_n - 2 \omega x'_n \\
x'_{n+1}  &= x'_n + \Delta t x''_{n+1} \\
x_{n+1}   &= x_n + \Delta t x'_{n+1}
\end{aligned}
$$

This works decently well, but when you have a stiff spring (one with a large spring constant $k$) or if you have a frame time $\Delta t$ that is very large, the change in velocity or change in position can be much too large, which can lead to your spring length oscillating or potentially blowing up and not settling at all.

<figure>
  <img src="/math/images/critically-damped-spring-smoothing/forward-euler-stiff.png" alt="A few iterations of a stiff spring using forward Euler integration" />
  <figcaption>Figure 2: A few iterations of a stiff spring using forward Euler integration.</figcaption>
</figure>

<figure>
  <img src="/math/images/critically-damped-spring-smoothing/forward-euler-stable.png" alt="A few iterations of a non-stiff spring using forward Euler integration" />
  <figcaption>Figure 3: A few iterations of a non-stiff spring using forward Euler integration.</figcaption>
</figure>

Figure 2 shows an example of a few iterations using this iterator on a stiff spring with large time steps. The curves show the actual solutions from each new pair of velocity and position values so that you can clearly see how far the iterations are deviating from the intended motion. Figure 3 shows what it looks like when the spring isn't too stiff and the time steps are small enough. The numerical iteration stays fairly close to the actual solution in that case.

### Backward Euler Integration

In order to deal with the potential instability we saw with forward Euler integration, let's take a look at what's known as backward Euler integration. Instead of computing acceleration from current parameters and integrating that into the velocity and position, we want our acceleration to be based off of the values at the end of the current time step instead of their current values. This means our integration looks like this:

$$
x''_{n+1} = -\omega^2 x_{n+1} - 2 \omega x'_{n+1} \tag{5}
$$

$$
x'_{n+1} = x'_n + \Delta t x''_{n+1} \tag{6}
$$

$$
x_{n+1} = x_n + \Delta t x'_{n+1} \tag{7}
$$

Note that this time the acceleration $x''_{n+1}$ is based off of $x_{n+1}$ and $x'_{n+1}$ instead of $x_n$ and $x'_n$, but these values are unknown, so we'll need to solve this as a system of equations. Substituting $(5)$ into $(6)$, we get

$$
x'_{n+1} = x'_n + \Delta t \left( -\omega^2 x_{n+1} - 2 \omega x'_{n+1} \right)
$$

and then substituting in $(7)$, expanding the terms, and solving for $x'_{n+1}$ gives

$$
\begin{aligned}
x'_{n+1} &= x'_n + \Delta t \left( -\omega^2 \left( x_n + \Delta t x'_{n+1} \right) - 2 \omega x'_{n+1} \right) \\
x'_{n+1} &= x'_n - \Delta t \omega^2 x_n - \Delta t^2 \omega^2 x'_{n+1} - 2 \Delta t \omega x'_{n+1} \\
x'_{n+1} &= \frac{x'_n - \Delta t \omega^2 x_n}{1 + \Delta t^2 \omega^2 + 2 \Delta t \omega} \\
x'_{n+1} &= \frac{x'_n - \Delta t \omega^2 x_n}{\left( 1 + \Delta t \omega \right)^2}
\end{aligned}
$$

so then one iteration of our numerical integration becomes

$$
\begin{aligned}
x'_{n+1} &= \frac{x'_n - \omega^2 \Delta t x_n}{\left( 1 + \omega \Delta t \right)^2} \\
x_{n+1}  &= x_n + \Delta t x'_{n+1}
\end{aligned}
$$

<figure>
  <img src="/math/images/critically-damped-spring-smoothing/backward-euler-stiff.png" alt="A few iterations of a stiff spring using backward Euler integration" />
  <figcaption>Figure 4: A few iterations of a stiff spring using backward Euler integration.</figcaption>
</figure>

<figure>
  <img src="/math/images/critically-damped-spring-smoothing/backward-euler-stable.png" alt="A few iterations of a non-stiff spring using backward Euler integration" />
  <figcaption>Figure 5: A few iterations of a non-stiff spring using backward Euler integration.</figcaption>
</figure>

Figure 4 shows the first few iterations of the same stiff spring parameters from before and you can see that things are much more stable. Figure 5 shows the backward Euler integrator working on the stable spring parameters, and we can see that the backward integrator gives us less error than the forward Euler integrator.

## Control

Now that we have figured out how to numerically integrate a critically damped spring such that we avoid any instability, it would be nice to have an intuitive way to set our constant $\omega$ without needing to just experiment with it until it "looks right". Let's take a hint from the post about [framerate independent damping](/math/posts/2013-06-26-framerate-independent-damping/) and attempt to find a similar way to specify our spring constant. In that post we specified a scalar we wanted to apply to a value every second in order to decay that value toward zero. Let's say that in this case, we want to specify the fraction of the original value remaining after a certain time period. For example, if our initial position was 5.0, we might want it to decay to 1.0 after 3 seconds, which is to say, we want to have 20 percent of the original value remaining after 3 seconds. In general we want to be able to say that we want $p$ percent of our initial value left after $s$ seconds.

Using the solution to the spring motion equation we got in $(4)$ and dividing it by the initial position to get the desired remaining percent, we get

$$
\begin{aligned}
p &= \frac{x(s)}{x_0} \\
  &= \frac{\left( x_0 + \left( x_0 \omega + x'_0 \right) s \right) e^{-\omega s}}{x_0} \\
  &= \left( 1 + \left( \omega + \frac{x'_0}{x_0} \right) s \right) e^{-\omega s}
\end{aligned}
$$

Since the remaining percent is dependent on our initial velocity, we'll simplify things by assuming a zero initial velocity. With that assumption, we get

$$
p = \left( 1 + \omega s \right) e^{-\omega s}
$$

Now we can see that solving for $\omega$ isn't easy, but we can use what's known as the [Lambert W function](https://mathworld.wolfram.com/LambertW-Function.html), which is the inverse of the function

$$
f(W) = W e^W
$$

So in order to use this function, we need to get our equation into a form that looks like $W e^W$, which we can do by negating both sides and dividing by $e$:

$$
\begin{aligned}
\frac{-p}{e} &= \left( -1 - \omega s \right) e^{-\omega s} e^{-1} \\
\frac{-p}{e} &= \left( -1 - \omega s \right) e^{-1 - \omega s} \\
W\left( \frac{-p}{e} \right) &= -1 - \omega s \\
\omega &= \frac{-1 - W\left( \frac{-p}{e} \right)}{s}
\end{aligned} \tag{8}
$$

Since the Lambert function isn't something we can easily compute at runtime, we can set up a lookup table for the numerator of $(8)$ and then just divide by the desired time duration $s$. I used Wolfram Alpha to generate my lookup table ([like this](http://wolfr.am/13ZR8jt)).

<figure>
  <img src="/math/images/critically-damped-spring-smoothing/spring-remainder-table.png" alt="Table of omega values from desired remaining percentages computed analytically and empirically" />
  <figcaption>Figure 6: Table of <em>&omega;</em> values from desired remaining percentages computed from (8) as well as empirically with code to iteratively search for the correct values.</figcaption>
</figure>

I also wrote some code to iteratively search for the numerator values based on the desired remaining fraction, and the two data sets seem to agree pretty well. Figure 6 shows the lookup table values versus the values I found empirically. The only appreciable differences are on the "stiffer" end of the spectrum. The data for Figure 6 can be found [here](https://docs.google.com/spreadsheet/ccc?key=0At84y2-uknkcdEpQbHVoNE5SVF9rRnRKNDE5dVFLc1E&usp=sharing).

## Conclusion

We've found that if you want to change a value smoothly toward a goal such that after $s$ seconds the value has $p$ fraction of the initial distance still left to travel (in other words, it has travelled $1 - p$ fraction of the distance toward the goal), you'll want to pre-compute $\omega$ by dividing the value you get from the above lookup table by $s$.

Then with each update, you'll want to integrate the current velocity and current value like this:

$$
\begin{aligned}
x'_{n+1} &= \frac{x'_n - \omega^2 \Delta t \left( x_n - G \right)}{\left( 1 + \omega \Delta t \right)^2} \\
x_{n+1}  &= x_n + \Delta t x'_{n+1}
\end{aligned}
$$

where $G$ is the goal value (up until now we've assumed the goal was zero). It's also worth pointing out that our $x$ values could just as easily have been vectors if you want to do more than just smoothing out scalar values.

This method of using a critically damped spring to smoothly approach a goal has been used elsewhere, but I was unable to find anyone that went into the kind of depth I wanted. I had also never seen anyone figure out a way to give the spring an intuitively controlled set of parameters, so hopefully this is useful for someone else looking for the same kind of information.
