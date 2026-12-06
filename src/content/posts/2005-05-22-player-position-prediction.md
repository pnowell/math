---
title: Player Position Prediction
date: 2005-05-22
summary: Predicting a moving character's future position by integrating both linear speed and turning rate (angular velocity) instead of naive linear extrapolation.
tags:
  - game-math
  - vectors
  - calculus
originalUrl: https://mathproofs.blogspot.com/2005/05/player-position-prediction.html
---

In this post I'll describe a simple way to predict where the player will be in a few moments. This method works well in the games I've worked on, and I would imagine this would work for any third-person game with a free camera.

The idea is that if a player pushes the analog control in any particular direction and holds it there, their character will move in either a straight line or a circle (assuming they don't hit any obstacles). So let's assume that the best way to predict the player's position is to assume that the current turning speed and linear speed will stay the same over the desired prediction time.

This method of prediction fixes the naive approach of just adding the current linear velocity times the number of seconds forward. All the player has to do to fool this prediction is run in very tight circles. The whole time the player would have a very large linear velocity, but they don't end up going anywhere because of the large angular speed. So this post will show you how to take the player's angular speed into account.

So let's say $P(t)$ is the position of the player at time $t$, and $dt$ is the change in time from the last update. So the estimated velocity is

$$
V(t) = \frac{P(t) - P(t - dt)}{dt}
$$

Let's call $D(t)$ the heading direction at time $t$, and $s(t)$ is the speed (scalar) at time $t$. Also, let's assume that the player moves mostly in the $xz$-plane, and the positive $y$-axis is the natural up vector. We will only attempt to predict the player's $xz$ movement, since jumping, double jumping, etc. tend to make the vertical movement more erratic. So we'll calculate the speed and direction by

$$
V_{xz}(t) = \begin{bmatrix} V_x(t) \\ 0 \\ V_z(t) \end{bmatrix}
$$

$$
s(t) = \|V_{xz}(t)\|
$$

First, if $s(t) = 0$, then the predicted position is just the current position, $P(t)$, and we're done. Otherwise the player's current heading direction is

$$
D(t) = \frac{V_{xz}(t)}{s(t)}
$$

So now we can get a turning rate (angular velocity about the $y$-axis) as

$$
a(t) = \frac{\arcsin\!\left((D(t - dt) \times D(t))_y\right)}{dt}
$$

Given that $D(t)$ is a unit vector with no $y$-component, we can calculate a "left" vector with

$$
L(t) = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \times D(t) = \begin{bmatrix} D_z(t) \\ 0 \\ -D_x(t) \end{bmatrix}
$$

So now that we have an angular velocity and a linear velocity, we can extrapolate the player's position $u$ seconds forward. If $a(t) = 0$, then

$$
V(t + u) = V(t)
$$

and

$$
P(t + u) = P(t) + V(t) \cdot u
$$

Otherwise (for non-zero $a(t)$), we have

$$
V(t + u) = \left[ \cos(u \cdot a(t)) \cdot D(t) + \sin(u \cdot a(t)) \cdot L(t) \right] \cdot s(t)
$$

Integrating this gives us

$$
\begin{aligned}
P(t + u) &= \int V(t + u)\, du \\
         &= s(t) \left[ D(t) \int \cos(u \cdot a(t))\, du + L(t) \int \sin(u \cdot a(t))\, du \right] \\
         &= \frac{s(t)}{a(t)} \left[ D(t) \sin(u \cdot a(t)) - L(t) \cos(u \cdot a(t)) \right] + C
\end{aligned}
$$

And solving for $C$ (evaluating at $u = 0$):

$$
\begin{aligned}
P(t) &= \frac{s(t)}{a(t)} \left[ D(t) \sin(0) - L(t) \cos(0) \right] + C \\
C    &= P(t) + \frac{s(t)}{a(t)} L(t)
\end{aligned}
$$

And so, the player's position at time $t + u$ is given by

$$
P(t + u) = P(t) + \frac{s(t)}{a(t)} \Big( D(t) \sin(u \cdot a(t)) + L(t) \left( 1 - \cos(u \cdot a(t)) \right) \Big)
$$

Once you have this set up, you'll probably notice that the predicted position jumps around quite a bit. To help alleviate this, just keep track of the current linear and angular speeds, and smooth them out over a few updates.

You can also use some fraction of their current linear and/or angular speed when evaluating a particular prediction in order to "lead" the player less (or not at all). Or you can use multipliers greater than 1 to overshoot the player.
