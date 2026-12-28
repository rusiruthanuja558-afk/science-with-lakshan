# Security Specification — Science with Lakshan

## 1. Data Invariants
1. Students can NEVER self-assign `role: "admin"` or modify `accessApproved`, `hasOnlineAccess`, `hasPhysicalAccess`, or `hasTutesAccess`.
2. Private PII (`users/{uid}`, `students/{uid}`, `registrations/{id}`, `contactMessages/{id}`, `payments/{id}`) is readable ONLY by the document owner or a verified administrator.
3. Protected learning resources (`zoomLinks/{classId}`, `tutes/{tuteId}`, `recordedVideos/{videoId}`) are NEVER publicly readable; access requires verified admin status or explicit approval flags on `students/{uid}`.
4. Student registration requests always initialize with `status: "pending"` and immutable `userId == request.auth.uid`; only an administrator can transition `status` to `"approved"` or `"rejected"`.
5. Client-provided payment records can NEVER be marked `"verified"` by students; live PayHere verification requires a server-side `md5sig` webhook.
6. Admin privilege checks require `request.auth.token.email_verified == true` when matching the bootstrapped admin email (`thanujarusiru3@gmail.com`) or existence of `/admins/{uid}`.
7. Promotional advertisement PDFs (`14289_06150e4b.pdf`) are public marketing assets and are strictly separated from protected student `tutes`.

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. **Self-assigned admin on user signup**: `POST /users/{uid}` with `{"role": "admin", "accessApproved": true}` -> `PERMISSION_DENIED`.
2. **Privilege escalation on user profile update**: `PATCH /users/{uid}` with `{"role": "admin"}` -> `PERMISSION_DENIED`.
3. **Self-approval on student record**: `PATCH /students/{uid}` as student with `{"hasTutesAccess": true, "hasOnlineAccess": true}` -> `PERMISSION_DENIED`.
4. **Shadow field injection on registration**: `POST /registrations/{id}` with extra field `{"isVerified": true}` -> `PERMISSION_DENIED`.
5. **Pre-approved registration spoofing**: `POST /registrations/{id}` with `{"status": "approved"}` -> `PERMISSION_DENIED`.
6. **Impersonating another student's registration**: `POST /registrations/{id}` with `{"userId": "otherUid"}` -> `PERMISSION_DENIED`.
7. **Unverified admin email spoof**: Auth token `{email: "thanujarusiru3@gmail.com", email_verified: false}` attempting write on `/classes/{id}` -> `PERMISSION_DENIED`.
8. **Cross-student PII read**: Student A calling `GET /users/{studentB}` or `LIST /registrations` without `userId == studentA` filter -> `PERMISSION_DENIED`.
9. **Public Zoom link leak**: Unauthenticated or unapproved student calling `GET /zoomLinks/{classId}` -> `PERMISSION_DENIED`.
10. **Public protected PDF leak**: Unapproved student calling `LIST /tutes` -> `PERMISSION_DENIED`.
11. **Oversized ID poisoning**: `POST /registrations/{200_char_id}` -> `PERMISSION_DENIED`.
12. **Client-spoofed payment verification**: Student calling `POST /payments/{id}` with `{"status": "verified"}` -> `PERMISSION_DENIED`.
