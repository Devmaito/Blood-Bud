# BLOOD BUD Design Brief

## Project Overview

BLOOD BUD is a blood donation web application that helps visitors check donation eligibility, register as blood donors, request blood, and receive urgent request notifications through a donor dashboard.

The first design focus is the public landing page and the early donor journey:

1. Visitor lands on the BLOOD BUD homepage.
2. Visitor checks donation eligibility.
3. Eligible visitor continues to donor registration.
4. Registered donor enters the donor dashboard.
5. Visitors or hospitals can request blood.
6. Registered donors receive blood request notifications.

This brief defines the visual direction for the frontend before full implementation.

## Reference Direction

The provided screenshots reference a clean, structured tech program website. BLOOD BUD should borrow the layout discipline, spacing, clarity, and confidence from those references, while avoiding the tech-program tone.

Key reference takeaways:

- Large, bold hero typography with a clear message.
- Clean navigation with strong primary CTA.
- Spacious section layout with generous breathing room.
- Light background grid treatment for structure.
- Simple content cards with thin borders and strong hierarchy.
- High-contrast full-width sections for emphasis.
- Timeline-style storytelling for process steps.
- A calm, organized landing page that feels trustworthy.

BLOOD BUD should feel urgent, human, credible, and easy to act on.

## Brand Personality

BLOOD BUD should communicate:

- Trust: visitors should feel the platform is safe and serious.
- Urgency: blood requests are time-sensitive.
- Care: the experience should feel supportive, not intimidating.
- Clarity: users should immediately know where to check eligibility, donate, or request blood.
- Community: donors should feel part of a lifesaving network.

The visual style should be clean and modern, with healthcare confidence rather than charity softness.

## Typography

Primary font:

- DM Sans

Recommended usage:

- Hero headings: bold, uppercase or high-weight title case.
- Section headings: bold and direct.
- Body copy: regular or medium weight for readability.
- Buttons and labels: semibold.

Typography should be large enough to feel confident, but not oversized inside forms, dashboards, cards, or compact controls.

## Color Palette

Primary colors:

- White: `#F5F5F2`
- Primary Red: `#E50000`
- Secondary Red: `#B00B0B`
- Black: `#000000`

Suggested accent colors:

- Deep Teal: `#006D77`
- Warm Amber: `#FFB703`

Why these accents work:

- Deep Teal contrasts well with red and adds a medical, calm, trustworthy feel.
- Warm Amber supports alert states, urgency markers, highlights, and notification badges without relying only on red.

Recommended color usage:

- Red should drive primary actions, emergency states, blood-request moments, and brand identity.
- White should be the main page background.
- Black should be used for strong text hierarchy.
- Deep Teal should be used for trust-building sections, secondary UI accents, and supportive states.
- Warm Amber should be used sparingly for alerts, status tags, active indicators, and attention moments.

Avoid making the interface entirely red and white. The accent colors should help separate actions, alerts, trust signals, and dashboard states.

## Landing Page Structure

The landing page should be structured around action and trust.

Recommended sections:

1. Header and navigation
2. Hero section
3. Quick action panel
4. How BLOOD BUD works
5. Eligibility and donor journey
6. Blood request flow
7. Impact or trust metrics
8. Partner or hospital section placeholder
9. Final CTA
10. Footer

## Header Direction

The header should be clean and direct, inspired by the reference navigation.

Recommended nav items:

- Home
- Eligibility
- Donate
- Request Blood
- How It Works
- Dashboard

Primary CTA:

- Request Blood

Secondary CTA:

- Check Eligibility

Header styling:

- White or off-white background.
- Thin bottom border.
- BLOOD BUD logo/wordmark on the left.
- Navigation centered or right-aligned.
- Strong red CTA button on the far right.

## Hero Section Direction

The hero section is the most important reference point from the screenshots.

Recommended hero message:

- Main headline: `Donate Blood. Save Lives Faster.`
- Supporting copy: `BLOOD BUD connects eligible donors with urgent blood requests and helps hospitals find support when every minute matters.`

Hero CTAs:

- Primary: `Check Eligibility`
- Secondary: `Request Blood`

Hero visual direction:

- Use a clean off-white background with a subtle grid pattern inspired by the reference.
- Keep the headline large and highly readable.
- Use red as the dominant emphasis color, not as a full-page flood.
- Include a clear first-screen signal that this is a blood donation platform.
- When final assets are available, use a real or custom healthcare/donor image as the hero visual.

Possible hero support elements:

- A slim status banner: `Urgent requests can reach nearby registered donors instantly.`
- A compact availability indicator: `42 donors active nearby`
- A request preview card showing blood type, urgency, and location.

The hero should not feel like a generic startup landing page. It should immediately communicate lifesaving action.

## Card And Section Direction

Inspired by the reference card grid:

- Use simple bordered cards.
- Keep border radius modest, around `8px`.
- Use generous internal padding.
- Use clear icons or symbolic markers where helpful.
- Avoid overly decorative card stacks.

Suggested landing cards:

- Check eligibility in minutes.
- Register as a verified donor.
- Receive urgent blood alerts.
- Request blood from nearby donors.
- Track donor status.
- Support hospitals and patients.

## Journey Section

Inspired by the timeline screenshot, BLOOD BUD can use a clear journey section.

Recommended donor journey:

1. Check eligibility
2. Register donor profile
3. Join donor network
4. Receive request notifications
5. Accept and coordinate donation

Recommended requester journey:

1. Submit blood request
2. Add blood type, location, and urgency
3. Notify eligible nearby donors
4. Track donor response

The donor and requester journeys can be displayed as two parallel timelines or two full-width bands.

## Blood Request Direction

The blood request flow should feel urgent but not chaotic.

Recommended fields:

- Patient or requester name
- Hospital or location
- Blood group needed
- Units needed
- Urgency level
- Contact number
- Additional notes

Urgency states:

- Critical: Primary Red `#E50000`
- High: Warm Amber `#FFB703`
- Standard: Deep Teal `#006D77`

## Donor Dashboard Direction

The dashboard should be functional, calm, and scannable.

Recommended dashboard areas:

- Donor profile summary
- Eligibility status
- Blood group
- Location
- Availability toggle
- Recent requests
- Notification panel
- Accepted donation history placeholder

The dashboard should use less marketing styling and more product UI structure.

## Buttons And Controls

Primary button:

- Background: `#E50000`
- Text: `#F5F5F2`
- Use for major actions like `Check Eligibility`, `Request Blood`, and `Register as Donor`.

Secondary button:

- Border: `#B00B0B`
- Text: `#B00B0B`
- Background: transparent or `#F5F5F2`

Support button:

- Background: `#006D77`
- Text: `#F5F5F2`
- Use for calm secondary actions like `View Dashboard`.

Alert/status badges:

- Critical: `#E50000`
- Warning: `#FFB703`
- Active/verified: `#006D77`

## Visual Rules

- Use lots of white space.
- Keep layouts aligned to a strong grid.
- Keep card radius at `8px` or less.
- Avoid decorative blobs or generic gradients.
- Use red with purpose, especially for action and urgency.
- Do not make the full interface feel like an emergency screen.
- Use real imagery or final provided assets once available.
- Make sure the first viewport clearly says BLOOD BUD and shows what the user can do.

## Accessibility Notes

- Ensure all red buttons have enough contrast with white text.
- Do not rely on red alone to communicate urgency; pair it with labels.
- Forms should have visible labels.
- Error messages should be clear and human.
- Buttons should be large enough for mobile tapping.
- Hero text must remain readable on mobile.

## Responsive Direction

Desktop:

- Header navigation visible.
- Hero uses large headline and strong horizontal spacing.
- Cards can appear in a 3-column grid.
- Journey/timeline section can use side-by-side layout.

Tablet:

- Hero can stack with visual below text.
- Cards can use 2-column grid.

Mobile:

- Header should collapse or simplify.
- Hero should remain action-first.
- Cards should become single column.
- Forms should use full-width inputs and buttons.
- Dashboard panels should stack vertically.

## Initial Page Copy

Hero headline:

`Donate Blood. Save Lives Faster.`

Hero support:

`BLOOD BUD helps eligible donors connect with urgent blood requests, making it easier for patients, hospitals, and communities to find lifesaving support.`

Primary CTA:

`Check Eligibility`

Secondary CTA:

`Request Blood`

Status banner:

`Urgent requests can notify registered donors near the request location.`

Section heading:

`A faster path from willing donors to urgent needs`

Journey heading:

`From eligibility to lifesaving impact`

Dashboard heading:

`Your donor activity, requests, and availability in one place`

## Open Design Assets Needed

The following assets can be added later:

- BLOOD BUD logo or wordmark
- Donor or healthcare hero image
- Blood donation icons
- Hospital or partner logos
- Dashboard notification illustrations or icons
- Final copy for request and eligibility criteria

## Implementation Notes

When building the frontend, start with the landing page, eligibility page, donor registration page, request blood page, and donor dashboard as separate views.

The design should begin as static frontend pages with mocked data. Notifications can be simulated in the donor dashboard until backend support is added.
