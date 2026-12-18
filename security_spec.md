# Security Specification — Katalog Suvenir Indonesia (`visitorLogs` & `bukitLawangGallery`)

## 1. Data Invariants & Access Model
- **Collections**:
  1. `/visitorLogs/{visitorLogId}` (no private PII such as personal emails, phone numbers, or home addresses).
  2. `/bukitLawangGallery/{photoId}` (visitor-shared Bukit Lawang scenery & wildlife gallery cards, compressed raster image URIs only).
- **Public Read (`get`, `list`)**: All visitors may view the guestbook log and Bukit Lawang photo gallery rendered outside the catalog tables, validated structurally on `resource.data` without artificial row caps.
- **Public Create (`create`)**:
  - Any catalog visitor may submit a check-in entry (`/visitorLogs`) or contribute a Bukit Lawang gallery photo (`/bukitLawangGallery`), strictly constrained by:
    - Document ID regex & length (`^[a-zA-Z0-9_-]{1,128}$`)
    - Exact allowlisted keys (`hasAll` + `hasOnly`)
    - Exact string sizes matching `firebase-blueprint.json` (`name <= 80`, `visitorOrigin <= 80`, `purpose <= 120`, `souvenirInterest <= 120`, `shortNote <= 500000`; `title <= 100`, `location <= 100`, `uploaderName <= 80`, `caption <= 260`, `imageDataUrl` `30..250000` bytes matching `^data:image/(jpeg|png|webp);base64,.*`)
    - Strict enum checks (`visitorCategory in ['mancanegara', 'domestik']`, `language in ['id', 'en', 'nl', 'de', 'fr']`)
    - Server-authoritative timestamps (`createdAt == request.time`, `updatedAt == request.time`).
- **Developer-Only Modify/Delete (`update`, `delete`)**: Only Google-authenticated developer `hndln.dlw@gmail.com` with `request.auth.token.email_verified == true` may edit or delete entries in either collection.
  - Updates enforce full schema validity, `affectedKeys().hasOnly(...)`, immutable `createdAt` (and immutable `imageDataUrl` on photos), and server `updatedAt == request.time`.

## 2. The "Dirty Dozen" Attack Payloads (All Expected: `PERMISSION_DENIED`)
1. **Unauthenticated Update**: Anonymous client tries `updateDoc(visitorLogs/{id}, { shortNote: "hacked" })` or `updateDoc(bukitLawangGallery/{id}, { title: "hacked" })`.
2. **Unauthenticated Delete**: Anonymous client tries `deleteDoc(visitorLogs/{id})` or `deleteDoc(bukitLawangGallery/{id})`.
3. **Non-Developer Signed-In Update**: Signed-in Google user `other@gmail.com` tries to update a visitor entry or photo.
4. **Non-Developer Signed-In Delete**: Signed-in Google user `other@gmail.com` tries to delete a visitor entry or photo.
5. **Email Spoofing (`email_verified: false`)**: Auth token claims `email: "hndln.dlw@gmail.com"` with `email_verified: false` on update/delete.
6. **Ghost / Shadow Field on Create**: Unauth user sends all valid fields plus `{ isAdmin: true }` or `{ isVerified: true }`.
7. **Shadow Field on Update**: Developer sends an unallowlisted key `{ extraFlag: true }` on update.
8. **ID Poisoning**: Client writes doc with `id` > 128 chars or containing `$` / spaces.
9. **Resource Poisoning (`shortNote` > 500000 chars / `imageDataUrl` > 250KB / SVG/HTML XSS payload)**: Client attempts oversized string or `data:image/svg+xml` / `data:text/html` injection.
10. **Invalid Enum Values**: Client sends `visitorCategory: "vip"` or `language: "xx"`.
11. **Forged Timestamp on Create**: Client sets `createdAt: new Date(0)` instead of `serverTimestamp()`.
12. **Immutable Field Tampering on Update**: Developer tries to alter `createdAt` or `imageDataUrl` during an edit.
