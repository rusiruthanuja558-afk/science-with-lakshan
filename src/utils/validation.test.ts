import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extractYoutubeId,
  formatCurrencyLkr,
  formatWhatsAppUrl,
  isValidEmail,
  isValidSriLankanPhone,
  sanitizeSafeUrl,
  sortTimetableByDay,
  validateContactForm,
  validateRegistrationForm,
} from './validation';

test('validates Sri Lankan phone numbers accurately', () => {
  assert.equal(isValidSriLankanPhone('0770154169'), true);
  assert.equal(isValidSriLankanPhone('077 015 4169'), true);
  assert.equal(isValidSriLankanPhone('+94770154169'), true);
  assert.equal(isValidSriLankanPhone('12345'), false);
  assert.equal(isValidSriLankanPhone('abc0770154169'), false);
});

test('formats WhatsApp deep link cleanly', () => {
  assert.equal(formatWhatsAppUrl('0770154169'), 'https://wa.me/94770154169');
  assert.equal(
    formatWhatsAppUrl('077 015 4169', 'Hello Sir'),
    'https://wa.me/94770154169?text=Hello%20Sir'
  );
});

test('validates email addresses', () => {
  assert.equal(isValidEmail('student@example.lk'), true);
  assert.equal(isValidEmail('invalid-email'), false);
});

test('blocks unsafe URL schemes and accepts safe URLs', () => {
  assert.equal(sanitizeSafeUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeSafeUrl('//evil.com/path'), null);
  assert.equal(sanitizeSafeUrl('/assets/aistudio/14289_06150e4b.pdf'), '/assets/aistudio/14289_06150e4b.pdf');
  assert.equal(sanitizeSafeUrl('https://zoom.us/j/1234567890'), 'https://zoom.us/j/1234567890');
});

test('extracts YouTube video IDs from common formats', () => {
  assert.equal(extractYoutubeId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYoutubeId('https://youtu.be/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYoutubeId('https://www.youtube.com/embed/dQw4w9WgXcQ'), 'dQw4w9WgXcQ');
  assert.equal(extractYoutubeId('https://example.com/video'), null);
});

test('validates student registration form and catches missing fields', () => {
  const emptyErrors = validateRegistrationForm({
    fullName: '',
    mobile: '123',
    email: 'bad',
    school: '',
    grade: '',
    classType: 'physical',
    preferredClassName: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.mobile);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.school);
  assert.ok(emptyErrors.grade);
  assert.ok(emptyErrors.preferredClassName);

  const validErrors = validateRegistrationForm({
    fullName: 'Kasun Perera',
    mobile: '0770154169',
    email: 'kasun@example.com',
    school: 'Bandaranayake College',
    grade: 'Grade 10',
    classType: 'online',
    preferredClassName: 'Grade 10 Online Zoom Batch',
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('validates contact inquiry form', () => {
  const invalid = validateContactForm({ name: 'A', mobile: '999', email: 'bad', message: 'hi' });
  assert.ok(invalid.name);
  assert.ok(invalid.mobile);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Nimal Silva',
    mobile: '0770154169',
    email: 'nimal@example.com',
    message: 'I would like details for Grade 11 classes.',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('sorts weekly timetable chronologically by day and 12-hour time', () => {
  const sorted = sortTimetableByDay([
    { day: 'Sunday', startTime: '4:00 PM', sortOrder: 1 },
    { day: 'Saturday', startTime: '1:30 PM', sortOrder: 1 },
    { day: 'Tuesday', startTime: '4:00 PM', sortOrder: 2 },
    { day: 'Saturday', startTime: '11:15 AM', sortOrder: 3 },
    { day: 'Saturday', startTime: '5:00 PM', sortOrder: 4 },
    { day: 'Saturday', startTime: '7:15 AM', sortOrder: 5 },
    { day: 'Sunday', startTime: '8:30 AM', sortOrder: 2 },
  ]);
  assert.deepEqual(
    sorted.map((s) => `${s.day} ${s.startTime}`),
    [
      'Tuesday 4:00 PM',
      'Saturday 7:15 AM',
      'Saturday 11:15 AM',
      'Saturday 1:30 PM',
      'Saturday 5:00 PM',
      'Sunday 8:30 AM',
      'Sunday 4:00 PM',
    ]
  );
});

test('formats currency in LKR', () => {
  assert.equal(formatCurrencyLkr(2500), 'LKR 2,500.00');
});
