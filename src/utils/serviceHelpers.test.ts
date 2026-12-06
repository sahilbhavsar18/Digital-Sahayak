import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { SERVICES } from '../data/services';
import { TRANSLATIONS } from '../data/translations';
import { VERIFICATION_RECORDS } from '../data/verificationRecords';
import { ServiceDetailPage } from '../components/ServiceDetailPage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import {
  buildWhatsAppUrl,
  filterServices,
  findServiceById,
  getWhatsAppEnquiryMessage,
  isWhatsAppConfigured,
  normalizeQuery,
} from './serviceHelpers';

test('normalizeQuery trims and lowercases input', () => {
  assert.equal(normalizeQuery('  Income Certificate  '), 'income certificate');
  assert.equal(normalizeQuery(''), '');
});

test('public catalogue exposes the 8 core services and each has an internal verification record', () => {
  const results = filterServices(SERVICES, '', 'all');
  assert.equal(results.length, 8);
  assert.deepEqual(
    results.map((s) => s.id),
    [
      'income-certificate',
      'caste-certificate',
      'ncl-certificate',
      'ews-certificate',
      'ration-card',
      'domicile-certificate',
      'scholarship-applications',
      'govt-job-applications',
    ]
  );

  for (const service of SERVICES) {
    const record = VERIFICATION_RECORDS.find((r) => r.serviceId === service.id);
    assert.ok(record, `Missing verification record for ${service.id}`);
    assert.equal(record.verificationStatus, service.verificationStatus);
    assert.equal(record.workflowClassification, service.workflowClassification);
    assert.ok(service.officialSources.length >= 1);
  }

  // Internal verification records also track researched Voter ID and PAN Card workflows
  assert.ok(VERIFICATION_RECORDS.some((r) => r.serviceId === 'voter-id'));
  assert.ok(VERIFICATION_RECORDS.some((r) => r.serviceId === 'pan-card'));
});

test('filterServices filters correctly across all 4 categories (5 / 1 / 1 / 1)', () => {
  const certificates = filterServices(SERVICES, '', 'certificates');
  assert.equal(certificates.length, 5);

  const familyDocs = filterServices(SERVICES, '', 'family-documents');
  assert.equal(familyDocs.length, 1);
  assert.equal(familyDocs[0].id, 'ration-card');

  const education = filterServices(SERVICES, '', 'education');
  assert.equal(education.length, 1);
  assert.equal(education[0].id, 'scholarship-applications');

  const employment = filterServices(SERVICES, '', 'employment');
  assert.equal(employment.length, 1);
  assert.equal(employment[0].id, 'govt-job-applications');
});

test('filterServices searches English, Gujarati, Hindi titles, descriptions, and official abbreviations', () => {
  assert.equal(filterServices(SERVICES, 'Income Certificate', 'all')[0].id, 'income-certificate');
  assert.equal(filterServices(SERVICES, 'રેશન કાર્ડ', 'all')[0].id, 'ration-card');
  assert.equal(filterServices(SERVICES, 'डोमिसाइल', 'all')[0].id, 'domicile-certificate');
  assert.equal(filterServices(SERVICES, 'छात्रवृत्ति', 'all')[0].id, 'scholarship-applications');
  assert.ok(filterServices(SERVICES, 'SEBC', 'all').some((s) => s.id === 'caste-certificate'));
  assert.equal(filterServices(SERVICES, 'EWS', 'all')[0].id, 'ews-certificate');
  assert.equal(filterServices(SERVICES, 'OJAS', 'all')[0].id, 'govt-job-applications');
  assert.equal(filterServices(SERVICES, 'GSSSB', 'all')[0].id, 'govt-job-applications');
  assert.equal(filterServices(SERVICES, 'GPSC', 'all')[0].id, 'govt-job-applications');
});

test('filterServices returns empty array for non-matching query', () => {
  const results = filterServices(SERVICES, 'xyz123unknown', 'all');
  assert.equal(results.length, 0);
});

test('findServiceById resolves valid slugs and returns null for unknown slugs', () => {
  assert.equal(findServiceById(SERVICES, 'domicile-certificate')?.id, 'domicile-certificate');
  assert.equal(findServiceById(SERVICES, 'missing-slug'), null);
  assert.equal(findServiceById(SERVICES, null), null);
});

test('isWhatsAppConfigured rejects empty, short, and disallowed placeholder numbers', () => {
  assert.equal(isWhatsAppConfigured(''), false);
  assert.equal(isWhatsAppConfigured(null), false);
  assert.equal(isWhatsAppConfigured('12345'), false);
  assert.equal(isWhatsAppConfigured('+91 98000 00000'), false);
  assert.equal(isWhatsAppConfigured('919800000000'), false);
  assert.equal(isWhatsAppConfigured('+91 99999 12345'), true);
});

test('buildWhatsAppUrl normalizes 10-digit Indian numbers with 91 prefix and returns null when unconfigured', () => {
  assert.equal(buildWhatsAppUrl('', 'Hello'), null);
  assert.equal(buildWhatsAppUrl('+91 98000 00000', 'Hello'), null);

  const url = buildWhatsAppUrl('+91 99999 12345', 'Hello Digital Sahayak!');
  assert.equal(
    url,
    'https://wa.me/919999912345?text=Hello%20Digital%20Sahayak!'
  );

  const tenDigitUrl = buildWhatsAppUrl('9999912345', 'Hello');
  assert.equal(tenDigitUrl, 'https://wa.me/919999912345?text=Hello');
});

test('getWhatsAppEnquiryMessage includes Digital Sahayak brand, selected service name, selected language, and assistance request', () => {
  const rationService = SERVICES.find((s) => s.id === 'ration-card')!;

  const enMsg = getWhatsAppEnquiryMessage('en', rationService);
  assert.ok(enMsg.includes('Digital Sahayak'));
  assert.ok(enMsg.includes('Language: English'));
  assert.ok(enMsg.includes('Ration Card Services'));
  assert.ok(enMsg.toLowerCase().includes('application assistance'));

  const guMsg = getWhatsAppEnquiryMessage('gu', rationService);
  assert.ok(guMsg.includes('Digital Sahayak'));
  assert.ok(guMsg.includes('ગુજરાતી'));
  assert.ok(guMsg.includes('રેશન કાર્ડ'));
  assert.ok(guMsg.includes('Ration Card Services'));

  const hiMsg = getWhatsAppEnquiryMessage('hi', rationService);
  assert.ok(hiMsg.includes('Digital Sahayak'));
  assert.ok(hiMsg.includes('हिन्दी'));
  assert.ok(hiMsg.includes('राशन कार्ड'));
  assert.ok(hiMsg.includes('Ration Card Services'));
});

test('WhatsAppButton disables action when unconfigured and renders click-to-chat link when configured', () => {
  const incomeService = SERVICES.find((s) => s.id === 'income-certificate')!;

  const disabledHtml = renderToStaticMarkup(
    React.createElement(WhatsAppButton, {
      language: 'en',
      copy: TRANSLATIONS.en.whatsapp,
      service: incomeService,
      phoneNumberOverride: '',
    })
  );
  assert.ok(disabledHtml.includes('disabled=""'));
  assert.ok(!disabledHtml.includes('https://wa.me/'));

  const enabledHtml = renderToStaticMarkup(
    React.createElement(WhatsAppButton, {
      language: 'en',
      copy: TRANSLATIONS.en.whatsapp,
      service: incomeService,
      phoneNumberOverride: '+91 99999 12345',
    })
  );
  const expectedUrl = buildWhatsAppUrl(
    '+91 99999 12345',
    getWhatsAppEnquiryMessage('en', incomeService)
  )!;
  assert.ok(enabledHtml.includes(`href="${expectedUrl}"`));
  assert.ok(enabledHtml.includes(TRANSLATIONS.en.whatsapp.serviceButtonLabel));
});

test('enforces Digital Sahayak branding and removal of verification status labels, suitability section, removed steps, and OTP notices', () => {
  assert.equal(BUSINESS_CONFIG.brandName, 'Digital Sahayak');
  assert.equal(
    TRANSLATIONS.en.detailPage.physicalVisitNotice,
    'Some government applications may require additional verification, biometric authentication or a physical visit to an authorized government centre. We will inform customers about these requirements before accepting an assistance request.'
  );
  assert.equal(
    TRANSLATIONS.en.detailPage.assistanceChargeText,
    'Contact us for assistance charges.'
  );
  assert.equal(
    TRANSLATIONS.en.services.contactForCharge,
    'Contact us for assistance charges.'
  );
  assert.equal(
    TRANSLATIONS.en.detailPage.verificationUnavailableFallback,
    'Official requirements could not be independently verified. Please consult the relevant government department.'
  );

  // Verify How It Works has only the 2 requested steps across all languages
  for (const lang of ['en', 'gu', 'hi'] as const) {
    assert.equal(TRANSLATIONS[lang].howItWorks.steps.length, 2);
    assert.equal(TRANSLATIONS[lang].whyChooseUs.reasons.length, 4);
  }

  // Verify ServiceDetailPage omits Partially verified / Verification unavailable, Remote Digital Assistance Suitability, and OTP safety notices
  for (const serviceId of ['income-certificate', 'govt-job-applications']) {
    const svc = SERVICES.find((s) => s.id === serviceId)!;
    const html = renderToStaticMarkup(
      React.createElement(ServiceDetailPage, {
        service: svc,
        language: 'en',
        copy: TRANSLATIONS.en.detailPage,
        whatsappCopy: TRANSLATIONS.en.whatsapp,
        onBack: () => {},
      })
    );
    assert.equal(html.includes('Partially verified'), false);
    assert.equal(html.includes('Verification unavailable'), false);
    assert.equal(html.includes('Remote Digital Assistance Suitability'), false);
    assert.equal(html.includes('OTP &amp; Password Safety'), false);
    assert.equal(html.includes('enter your own OTP'), false);
  }

  // Ensure old branding, repetitive warning, and removed labels are absent from config/translations
  const serializedCopy = JSON.stringify({
    config: BUSINESS_CONFIG,
    translations: TRANSLATIONS,
  });
  for (const removed of [
    'Sahil Digital Services',
    'NOT OFFICIALLY VERIFIED',
    'Not Officially Verified',
    'Partially verified',
    'Verification unavailable',
    'Remote Digital Assistance Suitability',
    'Review Official Guidance',
    'Receive Remote Form Assistance',
    'Strict OTP & Password Safety',
    'OTP & Password Safety',
  ]) {
    assert.equal(
      serializedCopy.includes(removed),
      false,
      `Unexpected removed phrase "${removed}" found in config/translations`
    );
  }
});

test('business config and UI copy contain no Vastral/Ahmedabad positioning, sample prices, or placeholder phone numbers', () => {
  const combinedCopy = JSON.stringify({
    config: BUSINESS_CONFIG,
    translations: TRANSLATIONS,
  });

  const forbiddenTerms = [
    'Ahmedabad',
    'અમદાવાદ',
    'अहमदाबाद',
    'Vastral',
    'વસ્ત્રાલ',
    'वस्त्राल',
    '98000 00000',
    '919800000000',
    'SAMPLE',
    '₹100',
    '₹150',
    '₹200',
    '₹250',
  ];

  for (const term of forbiddenTerms) {
    assert.equal(
      combinedCopy.includes(term),
      false,
      `Unexpected forbidden term "${term}" found in config/translations`
    );
  }
});
