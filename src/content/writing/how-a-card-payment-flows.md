---
title: How a card payment actually flows
description: Authorization, clearing and settlement, and who's involved at each step.
date: 2026-12-15
tags: [payments, fundamentals]
---

> **Sample post.** It shows the frontmatter and Markdown features you can use.
> Rewrite it or delete it. Delete it by removing this file:
> `src/content/writing/how-a-card-payment-flows.md`.

When you tap a card, at least four parties are involved:

| Party | Role |
| --- | --- |
| Cardholder | The person paying |
| Merchant (+ acquirer) | The business being paid, and the bank that accepts card payments for it |
| Card network | Visa, Mastercard, RuPay, etc. Routes messages and sets the rules |
| Issuer | The bank that issued the card and approves or declines |

## 1. Authorization

The merchant asks the issuer, through the acquirer and the network, *"can this card pay ₹1,250?"*
The issuer checks the balance and runs fraud checks, then replies approve or decline. No money has moved yet.

## 2. Clearing

Later, usually at end of day, the merchant sends a batch of captured transactions.
The network works out how much each party owes the others.

## 3. Settlement

Money finally moves: issuer → network → acquirer → merchant, minus fees (interchange, scheme fees, acquirer markup).

```python
# A toy model of where the money goes
amount = 1250.00
interchange = amount * 0.018
scheme_fee = amount * 0.002
acquirer_markup = amount * 0.005
merchant_receives = amount - interchange - scheme_fee - acquirer_markup
print(f"Merchant receives ₹{merchant_receives:.2f}")
```

## What I want to write about next

- Idempotency keys and why every payments API needs them
- Reconciliation: the unglamorous job that keeps the books right
- UPI vs. cards: how the architecture differs
