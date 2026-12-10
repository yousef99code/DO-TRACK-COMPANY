# DoTrack Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict PII Isolation**: A user document in `/users/{userId}` contains PII (`email`, `phone`, `fullName`). Only the owner (`request.auth.uid == userId`) or a verified admin (`isAdmin()`) may read it; `list` on `/users` is restricted exclusively to `isAdmin()`.
2. **No Self-Assigned Privileges**: A user registering in `/users/{userId}` must have `role == 'student'` (unless `isBootstrapAdmin()`), and can never mutate `role`, `status`, `approvedTracks`, `uid`, `email`, or `createdAt` after creation.
3. **Enrollment-Gated Submissions**: A student may only create a `/submissions/{submissionId}` if their `/users/{uid}` profile exists, has `status == 'approved'`, and includes `incoming().trackId` in `approvedTracks`.
4. **Terminal State Locking on Submissions**: Once a submission reaches `status == 'approved'`, the student can no longer modify it; only an Admin can override or update feedback.
5. **Admin-Only Curriculum Writes**: Only verified admins (`isAdmin()`) can create, edit, or delete `/tracks/{trackId}`, `/tasks/{taskId}`, `/settings/config`, `/admins/{adminUid}`, or `/meta/catalog_seed`.
6. **Temporal & Structural Integrity**: Every `createdAt`/`updatedAt` must match `request.time`; every string and array has strict upper size bounds; all document IDs pass `isValidId()`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Self-Assigned Admin Role on Register**: Student creates `/users/{uid}` with `role: "admin"`.
2. **Shadow Field Injection on User Create**: Student creates `/users/{uid}` with extra field `isVip: true`.
3. **Privilege Escalation Update**: Student updates `/users/{uid}` attempting to change `status: "approved"` or `approvedTracks: ["cyber-red", "ai-ml"]`.
4. **PII Blanket Read**: Authenticated student A calls `get` on `/users/{studentB_uid}` or `list` on `/users`.
5. **Unverified Admin Email Spoof**: Caller with `email == "yousefmadin7@gmail.com"` and `email_verified == false` attempts to write `/tracks/hack`.
6. **ID Poisoning**: Caller attempts to create `/tasks/../../evil$id` or a 200-char ID.
7. **Unbounded Array / Denial-of-Wallet**: Student updates `completedTaskIds` with 101 elements or a non-string element `[12345]`.
8. **Submission Without Track Access**: Pending or unapproved student creates `/submissions/{uid}_da-1` for a track not in their `approvedTracks`.
9. **Submission Identity Spoofing**: Student A creates `/submissions/{studentB}_da-1` with `userId: studentB`.
10. **Submission Self-Approval**: Student creates `/submissions/{uid}_da-1` with `status: "approved"` or updates `adminFeedback`.
11. **Terminal State Tampering**: Student attempts to update `githubUrl` on a submission already marked `status: "approved"`.
12. **Client Timestamp Forgery**: Caller creates a submission or user with a backdated `createdAt` instead of `request.time`.
