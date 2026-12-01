# Prose Blueprint

## App Overview & Logic
Prose is an AI-powered local discovery and planning application. It transforms the traditional "search engine" experience into an interactive "AI Concierge" that helps users find spots, coordinate plans, and discover local deals. 

The core logic revolves around connecting **Users** (individuals looking for local experiences) with **Businesses** (local establishments looking to promote themselves) through a dynamic, socially-driven platform.

**Key Features:**
- **AI Concierge:** A conversational AI that understands natural language requests (e.g., "Find a quiet coffee shop open right now") and queries the database and external APIs (like Google Maps) to provide personalized recommendations.
- **Group & Conditional Planner:** AI-driven tools that help users coordinate outings with friends, taking into account individual preferences, budgets, and conditional variables like weather.
- **Social Pulse & Connections:** A tribe pulse where users can see what their friends are doing, share plans, and post local discoveries. It includes an internal economy (Ledger) where certain social actions (like connecting with others) might involve a small credit cost or reward.
- **Business Offerings & Deals:** Businesses can purchase "Ad Credits" via Stripe to promote their listings, highlight special deals, and appear prominently in user searches.

## Business Practices & Revenue Generation
Prose operates on a freemium model with a B2B monetization strategy, heavily reliant on internal virtual currency ("Ad Credits").

1. **Free User Tier:** The core app is free for everyday users. This drives adoption and creates a large audience that businesses want to reach.
2. **B2B Ad Credits (Primary Revenue):** Businesses purchase packages of Ad Credits (e.g., Starter: $10 for 100 credits, Pro: $99 for 1200 credits) via Stripe.
3. **Credit Sinks:** Businesses spend these credits to:
   - Feature their business in search results or the AI Concierge's recommendations.
   - Post time-sensitive "End of Day" deals to attract foot traffic.
   - Run targeted promotions.
4. **User Engagement Rewards:** To stimulate the ecosystem, the platform occasionally issues promotional credits to users (e.g., 100 Ad Credits for installing the PWA). These operate on an "IOU" basis, where the platform subsidizes the cost to encourage network growth.

## User Tiers & Use Cases

### 1. The Casual User (The "Spontaneous Explorer")
- **Profile:** Opens the app once or twice a week when looking for a place to eat or something to do on the weekend.
- **Usage:** Relies heavily on the AI Concierge for quick, one-off queries ("Where has good tacos near me?"). Might save a few favorite spots.
- **Cost/Revenue:** Free to use. Generates indirect revenue by viewing business promotions and driving foot traffic to paying businesses.

### 2. The Regular User (The "Social Planner")
- **Profile:** Uses the app multiple times a week to organize outings with friends or discover deals.
- **Usage:** Frequently uses the Group Planner to coordinate dinners. Engages with the Social Pulse, follows friends, and checks for local "End of Day" deals before making a decision.
- **Cost/Revenue:** Free to use. Highly valuable to businesses as they actively convert on deals and bring groups of people to establishments.

### 3. The Power User / Creator (The "Local Spotlight Curator")
- **Profile:** A local influencer, tribe manager, or hyper-engaged local expert.
- **Usage:** Creates highly curated public plans, writes detailed reviews/posts in the Social Pulse, builds a massive following, and actively shapes the local culture.
- **Cost/Revenue:** Free to use. Can potentially monetize their following (see below).

## Making Prose a Full-Time Job
A Power User could leverage Prose to create a full-time income stream through the following mechanisms:

1. **The "Local Guide" Agency:** By building a massive following on the platform, a Power User becomes a trusted local voice. They can act as an agency, charging local businesses a real-world retainer to manage their Prose presence. The Power User uses the business's purchased Ad Credits efficiently to run promotions, write compelling copy for deals, and ensure the business ranks high in the AI Concierge results.
2. **Curated Event Planning:** Utilizing the Group and Conditional Planners, a Power User can organize large-scale, ticketed local events or pub crawls. They use the platform to seamlessly coordinate logistics and market the event through the Social Pulse.
3. **Sponsored "Spotlight" Plans:** Businesses may directly sponsor a popular user to include their establishment in highly-trafficked public "Weekend Plans" or "Date Night Guides" that the Power User creates and shares on the pulse.
4. **Tribe Management:** Businesses that lack the time or digital literacy to engage with the platform can hire Power Users to respond to comments, post updates, and manage their digital storefront on Prose.