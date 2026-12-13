# AgroMitrr Firestore Security Specification

## 1. Data Invariants
- Every document in `/helpRequests/{requestId}` belongs strictly to the authenticated user whose `uid` matches `userId`.
- `requestId` must match `^[a-zA-Z0-9_-]+$` and be at most 128 characters.
- `status` must initialize as `'submitted'` on creation and can only transition from `'submitted'` to `'resolved'` (terminal state). Once `'resolved'`, updates are blocked.
- `userId` and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
- Users cannot read, list, update, or delete help requests belonging to another `userId`.

## 2. Adversarial "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. Unauthenticated create/read/list on `/helpRequests`.
2. Identity spoofing: setting `userId` to another user's UID on `create`.
3. Unverified email account attempting to write a help request (`email_verified == false`).
4. Shadow field injection on `create`: adding `"isAdmin": true` or `"priorityOverride": 99`.
5. State shortcutting on `create`: setting `"status": "resolved"` at initial creation.
6. Client-forged timestamp on `create`: passing a static date instead of `request.time`.
7. Resource exhaustion / ID poisoning: using a 200-character or invalid-symbol `requestId`.
8. Oversized payload on `description` (> 800 chars) or `farmerName` (> 80 chars).
9. Invalid `block` enum (e.g., `"Unknown District"`) or invalid `problemCategory`.
10. Cross-user query scraping: `allow list` without filtering `resource.data.userId == request.auth.uid`.
11. Mutating `userId` or `createdAt` during an `update`.
12. Updating a document whose `status` is already `'resolved'`.
