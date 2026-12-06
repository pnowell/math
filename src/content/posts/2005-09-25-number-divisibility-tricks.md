---
title: Number Divisibility Tricks
date: 2005-09-25
summary: Explaining classic base-10 divisibility tests (for 2 through 15) using modular arithmetic and equivalence classes.
tags:
  - number-theory
  - modular-arithmetic
originalUrl: https://mathproofs.blogspot.com/2005/09/number-divisibility-tricks.html
---

I didn't need these for anything I'm working on currently, but I thought it was interesting and I haven't had anything to write about in a while anyway. Also, these tricks assume the number is in base ten, although similar tricks can be devised for other bases (in case you want to do something with a number stored in binary, say).

Everyone's heard of the trick for finding out if a number is divisible by 9. Just add up all the digits, and if the result is divisible by 9, then the original number is divisible by 9 as well. Another trick for finding if a number is divisible by 11 is to add and then subtract alternately each digit of the number, and if the result is divisible by 11, then the original number is divisible by 11.

These tricks (as well as others) can be explained pretty easily with modular arithmetic. Modular arithmetic is another way of thinking about numbers that places all the integers into what are called equivalence classes. For example, when considering the integers modulo 9, there are 9 equivalence classes: let's call them $0, 1, 2, 3, 4, 5, 6, 7,$ and $8$. A number is placed into the equivalence class given by the remainder when you divide by 9. So the numbers in the $0$ equivalence class are $0, 9, 18, 27, 36, \ldots$ (as well as $-9, -18, -27, \ldots$), and the numbers in the $1$ equivalence class are $1, 10, 19, 28, -8, -17, \ldots$. An interesting consequence is if you pick 2 classes, $A$ and $B$, then regardless of the elements you choose from those classes, when you add them, the result is always in the same equivalence class, namely $A + B \bmod 9$. Similarly, when you multiply any 2 elements from those classes, the result is always in the same equivalence class, namely $A \cdot B \bmod 9$.

Okay, now we get back to the divisibility tricks. For the divisible-by-9 trick, let's look at the numbers modulo 9 (or $\bmod 9$ for short). Notice that $1, 10, 100, 1000,$ and all positive integer powers of $10$ fall into the same equivalence class, namely the $1$ class. Given a number

$$
\ldots edcba = 1a + 10b + 100c + 1000d + 10000e + \ldots
$$

modulo 9, this is

$$
\begin{aligned}
\ldots edcba &= 1a + 10b + 100c + 1000d + 10000e + \ldots \\
             &\equiv a + b + c + d + e + \ldots \pmod{9}
\end{aligned}
$$

And so a number is in the same class modulo 9 as the sum of its digits.

The divisible-by-11 rule follows from the fact that the numbers $1, 100, 10000, \ldots$ are all in the $1 \bmod 11$ class, and the numbers $10, 1000, 100000, \ldots$ are all in the $10 \bmod 11$ class. The $10 \bmod 11$ class also contains $-1$, so the number can be written

$$
\begin{aligned}
\ldots edcba &= 1a + 10b + 100c + 1000d + 10000e + \ldots \\
             &\equiv a - b + c - d + e - \ldots \pmod{11}
\end{aligned}
$$

## Divisibility Rules for 2 through 15

Here's a list of tricks for finding if a number is divisible by the numbers 2 through 15. All they actually do is tell you how to get another number in the same equivalence class that tends to be much smaller, so that it's easier to tell if it's in the $0$ equivalence class (meaning that it's divisible).

- **2:** Just take the ones digit (if the ones digit is divisible by 2, then the whole number is divisible by 2).
- **3:** Add all the digits. If the result is divisible by 3, then the original number was also.
- **4:** The ones digit plus two times the tens digit.
- **5:** The ones digit by itself.
- **6:** The ones digit minus two times the sum of the rest of the digits.
- **7:** The ones digit, plus three times the tens, plus two times the hundreds, minus the thousands, minus three times the ten-thousands, minus two times the hundred-thousands, plus the millions, etc. (the pattern is $1, 3, 2, -1, -3, -2$, repeat). This is because

$$
\begin{aligned}
\ldots ihgfedcba &= 1a + 10b + 100c + 1000d + 10000e + 100000f + \ldots \\
                 &\equiv 1a + 3b + 2c - 1d - 3e - 2f + 1g + 3h + 2i - \ldots \pmod{7}
\end{aligned}
$$

- **8:** The ones digit plus two times the tens digit plus four times the hundreds digit.
- **9:** Add all of the digits.
- **10:** The ones digit by itself.
- **11:** The ones digit, minus the tens digit, plus the hundreds digit, minus the thousands digit, etc.
- **12:** The ones digit, minus two times the tens digit, plus four times the sum of the rest of the digits.
- **13:** The ones digit, minus three times the tens, minus four times the hundreds, minus the thousands, plus three times the ten-thousands, plus four times the hundred-thousands, etc. (the pattern is $1, -3, -4, -1, 3, 4$, repeat).
- **14:** The pattern is $1, -4, 2, 6, 4, -2, -6$, then go to $-4$ and repeat.
- **15:** The ones digit, minus 5 times the sum of the rest of the digits.

I'll leave it at that. I'm sure it's obvious enough how to create these tricks by now (and they're getting a little too complicated anyway).
