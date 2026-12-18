/**
 * Security Rules Verification Spec ("Dirty Dozen" + Valid Flows)
 * Targets `/visitorLogs/{visitorLogId}` and `/bukitLawangGallery/{photoId}` in `firestore.rules`.
 * Compatible with `@firebase/rules-unit-testing`.
 */
export interface DirtyDozenCase {
  id: string;
  collection: 'visitorLogs' | 'bukitLawangGallery';
  description: string;
  auth: { uid: string; email?: string; email_verified?: boolean } | null;
  operation: 'create' | 'update' | 'delete';
  docId: string;
  payload?: Record<string, unknown>;
  expected: 'ALLOW' | 'PERMISSION_DENIED';
}

const VALID_BASE = {
  name: 'Anna van Dijk',
  visitorCategory: 'mancanegara',
  visitorOrigin: 'Belanda',
  purpose: 'Wisata edukasi & observasi orangutan',
  souvenirInterest: 'Kertas Uncut Uang Kuno Indonesia',
  shortNote: 'Katalog sangat edukatif untuk wisata Bukit Lawang.',
  language: 'nl',
  submittedAt: '2026-12-17T09:00:00.000Z',
};

const VALID_PHOTO_BASE = {
  title: 'Pagi di Sungai Bohorok',
  location: 'Bukit Lawang, Langkat',
  uploaderName: 'Budi Santoso',
  caption: 'Suasana jernih tepian Sungai Bohorok sebelum jungle trekking.',
  imageDataUrl: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA==',
  language: 'id',
  submittedAt: '2026-12-17T09:00:00.000Z',
};

export const SECURITY_TEST_CASES: DirtyDozenCase[] = [
  {
    id: 'valid-public-create',
    collection: 'visitorLogs',
    description: 'Visitor submits complete valid check-in payload with server timestamps',
    auth: null,
    operation: 'create',
    docId: 'visit_001',
    payload: { ...VALID_BASE, createdAt: 'SERVER_TIME', updatedAt: 'SERVER_TIME' },
    expected: 'ALLOW',
  },
  {
    id: 'valid-public-photo-create',
    collection: 'bukitLawangGallery',
    description: 'Visitor submits valid compressed JPEG gallery photo with server timestamps',
    auth: null,
    operation: 'create',
    docId: 'photo_001',
    payload: { ...VALID_PHOTO_BASE, createdAt: 'SERVER_TIME', updatedAt: 'SERVER_TIME' },
    expected: 'ALLOW',
  },
  {
    id: 'dirty-01-unauth-update',
    collection: 'visitorLogs',
    description: 'Unauthenticated client attempts update',
    auth: null,
    operation: 'update',
    docId: 'visit_001',
    payload: { shortNote: 'Tampered', updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-02-unauth-delete',
    collection: 'bukitLawangGallery',
    description: 'Unauthenticated client attempts gallery photo delete',
    auth: null,
    operation: 'delete',
    docId: 'photo_001',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-03-non-dev-update',
    collection: 'visitorLogs',
    description: 'Non-developer Google user attempts update',
    auth: { uid: 'user_2', email: 'visitor@gmail.com', email_verified: true },
    operation: 'update',
    docId: 'visit_001',
    payload: { shortNote: 'Tampered', updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-04-non-dev-delete',
    collection: 'bukitLawangGallery',
    description: 'Non-developer Google user attempts photo delete',
    auth: { uid: 'user_2', email: 'visitor@gmail.com', email_verified: true },
    operation: 'delete',
    docId: 'photo_001',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-05-unverified-dev-spoof',
    collection: 'visitorLogs',
    description: 'Spoofed developer email with email_verified=false is denied',
    auth: { uid: 'spoof', email: 'hndln.dlw@gmail.com', email_verified: false },
    operation: 'delete',
    docId: 'visit_001',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-06-shadow-field-create',
    collection: 'bukitLawangGallery',
    description: 'Ghost field injected on photo create is rejected via hasOnly',
    auth: null,
    operation: 'create',
    docId: 'photo_002',
    payload: { ...VALID_PHOTO_BASE, isAdmin: true, createdAt: 'SERVER_TIME', updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-07-shadow-field-update',
    collection: 'visitorLogs',
    description: 'Ghost field injected by developer on update is rejected',
    auth: { uid: 'dev_1', email: 'hndln.dlw@gmail.com', email_verified: true },
    operation: 'update',
    docId: 'visit_001',
    payload: { ghostFlag: true, updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-08-id-poisoning',
    collection: 'bukitLawangGallery',
    description: 'Oversized document ID (>128 chars) is rejected',
    auth: null,
    operation: 'create',
    docId: 'a'.repeat(130),
    payload: { ...VALID_PHOTO_BASE, createdAt: 'SERVER_TIME', updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-09-xss-svg-photo',
    collection: 'bukitLawangGallery',
    description: 'Unsafe SVG data URI injection in imageDataUrl is rejected',
    auth: null,
    operation: 'create',
    docId: 'photo_003',
    payload: {
      ...VALID_PHOTO_BASE,
      imageDataUrl: 'data:image/svg+xml;base64,PHN2Zz48c2NyaXB0Pjwvc2NyaXB0Pjwvc3ZnPg==',
      createdAt: 'SERVER_TIME',
      updatedAt: 'SERVER_TIME',
    },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-10-invalid-category-enum',
    collection: 'visitorLogs',
    description: 'Invalid visitorCategory enum value is rejected',
    auth: null,
    operation: 'create',
    docId: 'visit_004',
    payload: { ...VALID_BASE, visitorCategory: 'vip', createdAt: 'SERVER_TIME', updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-11-forged-timestamp-create',
    collection: 'bukitLawangGallery',
    description: 'Client-forged timestamp (not request.time) on photo create is rejected',
    auth: null,
    operation: 'create',
    docId: 'photo_004',
    payload: { ...VALID_PHOTO_BASE, createdAt: new Date(0), updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'dirty-12-immutable-createdat-tamper',
    collection: 'visitorLogs',
    description: 'Developer modifying immutable createdAt on update is rejected',
    auth: { uid: 'dev_1', email: 'hndln.dlw@gmail.com', email_verified: true },
    operation: 'update',
    docId: 'visit_001',
    payload: { shortNote: 'Edited', createdAt: 'SERVER_TIME', updatedAt: 'SERVER_TIME' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'valid-dev-update',
    collection: 'visitorLogs',
    description: 'Verified developer hndln.dlw@gmail.com updates allowed fields cleanly',
    auth: { uid: 'dev_1', email: 'hndln.dlw@gmail.com', email_verified: true },
    operation: 'update',
    docId: 'visit_001',
    payload: { name: 'Anna van Dijk', shortNote: 'Updated note', updatedAt: 'SERVER_TIME' },
    expected: 'ALLOW',
  },
  {
    id: 'valid-dev-photo-delete',
    collection: 'bukitLawangGallery',
    description: 'Verified developer hndln.dlw@gmail.com deletes gallery photo cleanly',
    auth: { uid: 'dev_1', email: 'hndln.dlw@gmail.com', email_verified: true },
    operation: 'delete',
    docId: 'photo_001',
    expected: 'ALLOW',
  },
];
