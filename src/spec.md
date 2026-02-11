# Specification

## Summary
**Goal:** Build a single-page all-in-one AI assistant website that offers procedural prompt-to-image/video generation, message/photo analysis, personality insights, general Q&A using on-canister knowledge, and media recommendations with outbound platform links—while persisting user activity via a Motoko backend.

**Planned changes:**
- Create a single-page UI with clear navigation sections: Generate Image, Generate Video, Analyze, Personality, Ask (Q&A), Recommendations.
- Implement deterministic, on-device/procedural prompt-to-image generation with in-app preview and PNG download.
- Implement deterministic, on-device/procedural prompt-to-video generation with in-app preview and video download (e.g., WebM).
- Add message and photo analysis UI (text summary/sentiment/keywords; image file info + user-driven notes prompts), store results, and show history; include non-biometric disclaimer.
- Add personality insights flow from user text and optional self-report questions, produce non-medical trait-style summary, store results, and show history with disclaimer.
- Implement a basic assistant chat that answers using app-provided on-canister knowledge (built-in help + user saved items/history), includes limitation messaging, and persists conversations.
- Implement recommendations for movies/songs/reels with category + mood/genre inputs and “Open on platform” links (query URLs; no platform API keys).
- Add clear product copy across the app describing MVP limitations (no external AI providers; no superiority claims) and apply a coherent non-blue/non-purple dashboard theme.
- Implement a single-actor Motoko backend API to store sessions, conversation threads/messages, analysis/personality outputs, and generation artifact metadata, and to reload recent items on refresh.

**User-visible outcome:** Users can navigate a unified single-page site to generate deterministic images/videos from prompts (and download them), analyze text and uploaded images, view personality insights, chat for Q&A using the app’s stored knowledge, and get media recommendations with one-click outbound platform search links—all with history that persists and reloads.
