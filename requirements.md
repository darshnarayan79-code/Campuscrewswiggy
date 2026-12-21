# Campus Crew requirements

## Product intent
Campus Crew is a simulated Swiggy campus group-meal planner that reduces group-meal decision paralysis by combining brief-setting, delivery/dine-out comparison, crew voting and one locked handoff.

## Required journey
1. A student creates a meal brief with occasion, headcount, per-person budget and dietary needs.
2. The product shortlists delivery and dine-out options with per-person pricing, total cost, fit score, trade-offs and operational details.
3. The student shares an invite link so the crew can review and vote.
4. The prototype displays live vote progress and a decision threshold.
5. Once a leading option reaches the threshold, the student locks the plan and sees the correct next action: shared cart for delivery or reservation for dine-out.
6. The locked state includes the pilot impact view: +15% group occasions target, 60% completion bar, contribution >= ₹0 and 30% crew repeat within 30 days.

## Primary research signal to surface
The concept is informed by a simulated campus pulse: 68% of 42 students reported that a group meal falls apart when nobody wants to pick the place or collect money. The prototype should show this as a research insight, not as a claim of production measurement.

## Constraints
- This is a functional/simulated prototype for an innovation challenge walkthrough, not a production ordering system.
- No real order, payment, reservation, restaurant inventory or personal data flow is required.
- All displayed restaurant, crew and metric data is demo data.
- The prototype should be usable on desktop and narrow mobile widths.
- Swiggy rails are represented as simulated handoffs; no public publishing or external marketing is included.
