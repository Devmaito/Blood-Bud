# Blood Bud PRD

## 1. Product Summary

**Product name:** BLOOD BUD

**Product type:** Blood donation and blood request web app

**Primary goal:** Help people quickly check whether they are eligible to donate blood, register as donors, manage donor activity, and allow people to request blood when needed.

**Current focus:** Frontend only

**MVP concept:** A visitor lands on the BLOOD BUD homepage, checks donor eligibility, registers if eligible, and then accesses a donor dashboard. The landing page also supports blood requests so users can submit urgent blood needs and notify registered donors.

## 2. Problem Statement

People often need a simple and trusted way to:

1. Check if they are eligible to donate blood.
2. Register as a donor without friction.
3. Find a personal dashboard that shows their donor status and activity.
4. Request blood quickly during emergencies.
5. Notify donors when there is a blood need.

Blood Bud should make that flow obvious, reassuring, and fast.

## 3. Product Goals

1. Make the main actions visible from the landing page.
2. Guide a visitor from eligibility check to donor registration with minimal confusion.
3. Give donors a clean dashboard after registration.
4. Provide a simple blood request flow for people who need blood.
5. Lay the foundation for donor notifications later.

## 4. Non-Goals for MVP

1. No backend implementation yet.
2. No payment system.
3. No hospital or inventory management system.
4. No real SMS/email notification engine yet.
5. No donor matching algorithm yet.

## 5. Target Users

### 5.1 Potential Donor

A person who wants to donate blood and needs to confirm they are eligible first.

### 5.2 Registered Donor

A person who has already completed registration and needs access to their dashboard and notifications.

### 5.3 Blood Requester

A person, family member, or hospital representative who needs to request blood urgently.

## 6. Core User Journeys

### 6.1 Visitor to Donor Flow

1. User lands on the BLOOD BUD homepage.
2. User clicks `Check Eligibility`.
3. User completes an eligibility questionnaire.
4. If eligible, user is redirected to donor registration.
5. User submits registration.
6. User lands on the donor dashboard.

### 6.2 Visitor to Blood Request Flow

1. User lands on the BLOOD BUD homepage.
2. User clicks `Request Blood`.
3. User fills in request details.
4. User submits the request.
5. The request is confirmed.
6. Registered donors later receive a notification when requests exist.

### 6.3 Registered Donor Notification Flow

1. Donor is signed in or recognized in the system.
2. A new blood request is posted.
3. Donor sees a notification in the dashboard or notification area.
4. Donor can review request details and respond.

## 7. Information Architecture

### 7.1 Public Pages

1. Landing Page
2. Eligibility Page
3. Blood Request Page
4. About Us Page
5. Login Page
6. Register Page

### 7.2 Donor Pages

1. Donor Registration Page
2. Donor Dashboard Page
3. Notifications panel or notifications page

## 8. Page Requirements

### 8.1 Landing Page

**Purpose:** Introduce BLOOD BUD and route users to the two main actions.

**Must include:**

1. Brand identity and short value proposition.
2. Primary CTA for eligibility checking.
3. Secondary CTA for blood requests.
4. Simple explanation of how the platform works.
5. Trust-building content such as impact stats, testimonials, or safety notes.

**Optional in later phases:**

1. Nearby donor section.
2. Emergency blood needs banner.
3. Donation campaign highlights.

### 8.2 Eligibility Page

**Purpose:** Determine whether the visitor can donate blood.

**Must include:**

1. Step-by-step eligibility form or checklist.
2. Clear pass/fail result.
3. Explanation of why a user is ineligible if they fail.
4. CTA to registration if eligible.
5. CTA to learn more if not eligible.

**Suggested eligibility inputs:**

1. Age
2. Weight
3. Recent illness
4. Recent donation date
5. Pregnancy status
6. Medication or chronic condition questions

### 8.3 Donor Registration Page

**Purpose:** Collect donor information after eligibility is confirmed.

**Must include:**

1. Personal details form.
2. Contact details form.
3. Blood type selection.
4. Location details.
5. Consent checkbox.
6. Success state after submission.

**Suggested fields:**

1. Full name
2. Phone number
3. Email address
4. Blood group
5. Genotype if required
6. Date of birth
7. Gender
8. City or state
9. Emergency contact

### 8.4 Donor Dashboard

**Purpose:** Provide a donor home area after successful registration.

**Must include:**

1. Welcome message.
2. Donor profile summary.
3. Donation eligibility or status card.
4. Notification panel for blood requests.
5. Recent activity or request history.
6. Clear next action buttons.

**Suggested dashboard sections:**

1. Profile overview
2. Donation readiness
3. Request notifications
4. Donation history
5. Settings

### 8.5 Blood Request Page

**Purpose:** Let a user request blood in a simple and urgent way.

**Must include:**

1. Request form.
2. Blood type needed.
3. Location or hospital.
4. Urgency level.
5. Contact details.
6. Submission confirmation.

**Suggested fields:**

1. Requester name
2. Phone number
3. Email address
4. Patient name
5. Blood type needed
6. Units needed
7. Hospital or location
8. Required date/time
9. Additional notes

## 9. Functional Requirements

### 9.1 Eligibility Logic

1. The system must evaluate the user against a defined set of donor criteria.
2. The system must show whether the user is eligible or ineligible.
3. The system must explain failed criteria in plain language.
4. Eligible users must be able to proceed to registration.

### 9.2 Registration Logic

1. The system must validate required fields.
2. The system must confirm successful registration.
3. The system must route the user to the donor dashboard after success.

### 9.3 Request Blood Logic

1. The system must validate blood request form inputs.
2. The system must confirm successful submission.
3. The system must support later notification delivery to donors.

### 9.4 Notification Logic

1. The dashboard must show blood request alerts.
2. Notifications must be visible and easy to act on.
3. The UI should support unread and read states.

## 10. UX Principles

1. Keep the flow emotional but calm.
2. Make the two main actions obvious: donate and request.
3. Reduce form friction.
4. Use plain language instead of medical jargon where possible.
5. Show progress and outcomes clearly.
6. Prioritize mobile usability because emergency users may be on phones.

## 11. Visual Direction

### Recommended style

1. Warm, trustworthy, and medically clean.
2. Strong red as the primary brand color.
3. White and soft neutral backgrounds.
4. Clear cards, simple icons, and visible CTA hierarchy.
5. Gentle motion only, such as fade-in or subtle slide transitions.

### UI tone

1. Human and reassuring.
2. Direct but not alarming.
3. Fast to scan in an emergency.

## 12. Frontend MVP Scope

### Included

1. Landing page
2. Eligibility page
3. Donor registration page
4. Donor dashboard page
5. Blood request page
6. Basic routing between pages
7. Mobile responsive layout
8. Form validation states
9. Success and error states

### Excluded for now

1. Authentication backend
2. Database storage
3. Notification service integration
4. Payment or donations management
5. Admin panel

## 13. Success Metrics

1. Percentage of landing page visitors who click eligibility check.
2. Percentage of eligibility completions.
3. Registration completion rate.
4. Blood request submission rate.
5. Donor dashboard return rate.
6. Number of requests viewed by donors.

## 14. Risks and Considerations

1. Eligibility rules must be medically reviewed before production use.
2. Blood request information must be handled carefully for privacy.
3. The UI must not give false certainty about donor matching or availability.
4. Notification timing may depend on a backend that does not exist yet.
5. Mobile-first design is important because emergencies often happen on phones.

## 15. Open Questions

1. What exact eligibility rules should BLOOD BUD use?
2. Should donor registration require login from day one, or only after signup?
3. Should blood requests be public or restricted to verified requesters?
4. Should the dashboard show donation history in MVP?
5. What notification channel comes first: in-app, email, or SMS?

## 16. Suggested Frontend Build Order

1. Define routes for all pages.
2. Build the landing page with the main CTA structure.
3. Build the eligibility page with a form and results state.
4. Build donor registration with validation and success flow.
5. Build the donor dashboard shell.
6. Build the blood request page.
7. Add navigation and shared layout.
8. Add loading, empty, success, and error states.
9. Polish responsiveness and accessibility.

## 17. Initial Route Map

1. `/` - Landing Page
2. `/eligibility` - Eligibility Page
3. `/register` - Donor Registration Page
4. `/dashboard` - Donor Dashboard
5. `/request-blood` - Blood Request Page
6. `/login` - Login Page
7. `/about` - About Us Page

## 18. MVP Definition of Done

The MVP is ready when:

1. A visitor can understand the product within a few seconds.
2. A visitor can check eligibility and see a result.
3. An eligible user can register successfully.
4. A registered donor can reach a dashboard.
5. A user can submit a blood request.
6. The UI clearly communicates that donor notifications will be supported.

## 19. Next Step Recommendation

Start with the frontend shell:

1. Add the missing routes.
2. Create reusable layout components.
3. Build each page as a simple responsive screen.
4. Wire the eligibility result to registration.
5. Add mock data for dashboard and notifications until backend work starts.
