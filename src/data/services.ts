import type { ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'income-certificate',
    category: 'certificates',
    icon: 'income',
    title: {
      en: 'Income Certificate',
      gu: 'આવકનો દાખલો',
      hi: 'आय प्रमाण पत्र',
    },
    shortDescription: {
      en: 'Remote online form-filling assistance for Gujarat Income Certificate applications through Digital Gujarat.',
      gu: 'Digital Gujarat પોર્ટલ દ્વારા ગુજરાત આવકના દાખલાની ઓનલાઈન અરજી માટે રિમોટ ફોર્મ સહાય.',
      hi: 'Digital Gujarat पोर्टल के ज़रिए गुजरात आय प्रमाण पत्र के ऑनलाइन आवेदन के लिए रिमोट फॉर्म सहायता।',
    },
    whatIsThisService: {
      en: 'An Income Certificate is an official certificate issued by the Mamlatdar Office / Taluka Development Officer in Gujarat certifying annual family income. Online applications are listed through the Digital Gujarat Citizen Services portal (Helpline: 1800-233-5500).',
      gu: 'આવકનો દાખલો ગુજરાતમાં મામલતદાર કચેરી / તાલુકા વિકાસ અધિકારી દ્વારા જારી કરવામાં આવતું સત્તાવાર પ્રમાણપત્ર છે, જે પરિવારની વાર્ષિક આવક દર્શાવે છે. તેની ઓનલાઈન અરજી Digital Gujarat સિટીઝન સર્વિસ પોર્ટલ (હેલ્પલાઇન: 1800-233-5500) પર ઉપલબ્ધ છે.',
      hi: 'आय प्रमाण पत्र गुजरात में मामलतदार कार्यालय / तालुका विकास अधिकारी द्वारा जारी किया जाने वाला आधिकारिक प्रमाण पत्र है, जो परिवार की वार्षिक आय दर्शाता है। इसका ऑनलाइन आवेदन Digital Gujarat पोर्टल (हेल्पलाइन: 1800-233-5500) पर उपलब्ध है।',
    },
    verificationStatus: 'partially-verified',
    verificationSummary: {
      en: 'Official portal (Digital Gujarat), helpline (1800-233-5500), issuing authority (Mamlatdar / TDO), and district-level document proofs were verified on official Gujarat District Collectorate (.nic.in) portals. Statewide online government fees and processing times could not be independently verified because digitalgujarat.gov.in was unreachable.',
      gu: 'સત્તાવાર પોર્ટલ (Digital Gujarat), હેલ્પલાઇન (1800-233-5500), જારી કરનાર અધિકારી (મામલતદાર / TDO) અને જિલ્લા સ્તરના દસ્તાવેજોની માહિતી ગુજરાતના સત્તાવાર જિલ્લા કલેક્ટર (.nic.in) પોર્ટલ પરથી ચકાસવામાં આવી છે. digitalgujarat.gov.in સીધું ખુલી શક્યું ન હોવાથી રાજ્યવ્યાપી ઓનલાઈન ફી અને સમયમર્યાદા સ્વતંત્ર રીતે ચકાસી શકાઈ નથી.',
      hi: 'आधिकारिक पोर्टल (Digital Gujarat), हेल्पलाइन (1800-233-5500), जारीकर्ता अधिकारी (मामलतदार / TDO) और ज़िला स्तर के दस्तावेज़ आधिकारिक गुजरात ज़िला कलेक्टर (.nic.in) पोर्टल से सत्यापित हैं। digitalgujarat.gov.in न खुल पाने के कारण राज्यव्यापी ऑनलाइन शुल्क और समय-सीमा स्वतंत्र रूप से सत्यापित नहीं हो सकी।',
    },
    lastVerifiedDate: '2026-12-06',
    officialSources: [
      {
        sourceName: {
          en: 'Ahmedabad District Collectorate (NIC Gujarat) — Income Certificate',
          gu: 'અમદાવાદ જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — આવકનો દાખલો',
          hi: 'अहमदाबाद ज़िला कलेक्टर कार्यालय (NIC गुजरात) — आय प्रमाण पत्र',
        },
        url: 'https://ahmedabad.nic.in/service/income-certificate/',
      },
      {
        sourceName: {
          en: 'Mehsana District Collectorate (NIC Gujarat) — Income Certificate Guidance',
          gu: 'મહેસાણા જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — આવક પ્રમાણપત્ર માહિતી',
          hi: 'मेहसाणा ज़िला कलेक्टर कार्यालय (NIC गुजरात) — आय प्रमाण पत्र जानकारी',
        },
        url: 'https://mahesana.nic.in/service/regarding-getting-a-widow-and-income-certificate/',
      },
    ],
    workflowClassification: 'B',
    workflowGuidance: {
      en: 'Remote digital assistance is suitable when you provide scanned digital copies and personally complete any required portal OTP login, affidavit signing, or Talati / Mamlatdar face-to-face verification.',
      gu: 'જ્યારે તમે સ્કેન કરેલા ડિજિટલ દસ્તાવેજો આપો અને પોર્ટલ OTP લોગિન, સોગંદનામું તથા તલાટી / મામલતદારની રૂબરૂ ચકાસણી જાતે પૂર્ણ કરો ત્યારે રિમોટ ઓનલાઈન સહાય યોગ્ય છે.',
      hi: 'जब आप स्कैन किए गए डिजिटल दस्तावेज़ उपलब्ध कराते हैं और पोर्टल OTP लॉगिन, शपथ पत्र तथा तलाटी / मामलतदार के भौतिक सत्यापन को स्वयं पूरा करते हैं, तब रिमोट डिजिटल सहायता उपयुक्त है।',
    },
    unavailableWorkflowNote: {
      en: 'Physical form printing, affidavit notarization, and offline counter submission at Jan Seva Kendra / Mamlatdar offices are not available (we operate digitally without a printer or physical centre).',
      gu: 'ફોર્મ પ્રિન્ટિંગ, નોટરાઇઝ્ડ સોગંદનામું અને જન સેવા કેન્દ્ર / મામલતદાર કચેરીમાં ઓફલાઇન અરજી જમા કરવાની સેવા ઉપલબ્ધ નથી (અમારી પાસે પ્રિન્ટર કે ભૌતિક સેવા કેન્દ્ર નથી).',
      hi: 'फॉर्म प्रिंटिंग, नोटरी शपथ पत्र या जन सेवा केंद्र / मामलतदार कार्यालय में ऑफ़लाइन फॉर्म जमा करने की सेवा उपलब्ध नहीं है (हमारे पास प्रिंटर या भौतिक सेवा केंद्र नहीं है)।',
    },
    eligibilityPoints: null,
    eligibilityOverview: {
      en: 'Issued by the local Mamlatdar / Taluka Development Officer to eligible residents in Gujarat who require official annual income proof. Exact district or category eligibility rules should be confirmed on Digital Gujarat or with the local Mamlatdar Office.',
      gu: 'ગુજરાતના પાત્ર રહેવાસીઓને સ્થાનિક મામલતદાર / તાલુકા વિકાસ અધિકારી દ્વારા આવકનો દાખલો જારી કરવામાં આવે છે. ચોક્કસ પાત્રતા નિયમો Digital Gujarat પોર્ટલ અથવા સ્થાનિક મામલતદાર કચેરીમાં ખાતરી કરવા.',
      hi: 'गुजरात के पात्र निवासियों को स्थानीय मामलतदार / तालुका विकास अधिकारी द्वारा आय प्रमाण पत्र जारी किया जाता है। सटीक पात्रता नियम Digital Gujarat पोर्टल या स्थानीय मामलतदार कार्यालय से पुष्टि करें।',
    },
    documentsList: [
      {
        name: {
          en: 'Proof of Residence (Electricity Bill, Telephone Bill, or Municipal Tax Bill)',
          gu: 'રહેઠાણનો પુરાવો (લાઇટ બિલ, ટેલિફોન બિલ અથવા મ્યુનિસિપલ ટેક્સ બિલ)',
          hi: 'निवास प्रमाण (बिजली बिल, टेलीफ़ोन बिल या नगर पालिका टैक्स बिल)',
        },
        whereToObtain: {
          en: 'Your local electricity provider, telecom provider, or Municipal Corporation / Nagarpalika / Gram Panchayat tax receipt.',
          gu: 'તમારી વીજ કંપની, ટેલિફોન બિલ અથવા મ્યુનિસિપલ કોર્પોરેશન / નગરપાલિકા / ગ્રામ પંચાયતની ટેક્સ રસીદ.',
          hi: 'आपकी बिजली कंपनी, टेलीफ़ोन बिल या नगर निगम / नगर पालिका / ग्राम पंचायत की टैक्स रसीद।',
        },
      },
      {
        name: {
          en: 'Copy of Ration Card',
          gu: 'રેશન કાર્ડની નકલ',
          hi: 'राशन कार्ड की प्रति',
        },
        whereToObtain: {
          en: 'Your family Ration Card booklet or digital record from Gujarat Food & Civil Supplies / Digital Gujarat.',
          gu: 'તમારા પરિવારની રેશન કાર્ડ બુકલેટ અથવા ગુજરાત અન્ન અને નાગરિક પુરવઠા / Digital Gujarat રેકોર્ડ.',
          hi: 'आपके परिवार की राशन कार्ड पुस्तिका या गुजरात खाद्य एवं नागरिक आपूर्ति / Digital Gujarat रिकॉर्ड।',
        },
      },
      {
        name: {
          en: 'Proof of Age (School Leaving Certificate or Birth record from Municipality / Talati)',
          gu: 'ઉંમરનો પુરાવો (શાળા છોડ્યાનું પ્રમાણપત્ર અથવા મ્યુનિસિપાલિટી / તલાટીનો જન્મ પુરાવો)',
          hi: 'आयु प्रमाण (स्कूल लीविंग सर्टिफिकेट या नगर पालिका / तलाटी का जन्म रिकॉर्ड)',
        },
        whereToObtain: {
          en: 'Issued by the school last attended or the local Municipal / Gram Panchayat / Talati office.',
          gu: 'છેલ્લે અભ્યાસ કરેલી શાળા અથવા સ્થાનિક મ્યુનિસિપલ / ગ્રામ પંચાયત / તલાટી કચેરીમાંથી મળે છે.',
          hi: 'अंतिम विद्यालय या स्थानीय नगर पालिका / ग्राम पंचायत / तलाटी कार्यालय से प्राप्त होता है।',
        },
      },
      {
        name: {
          en: 'Income Proof & Self-Declaration Affidavit (plus Talati Panchnamu where required)',
          gu: 'આવકનો પુરાવો અને સોગંદનામું (જરૂરી હોય ત્યાં તલાટી પંચનામું)',
          hi: 'आय प्रमाण और शपथ पत्र (आवश्यक होने पर तलाटी पंचनामा)',
        },
        whereToObtain: {
          en: 'Salary proof from employer / business income records, affidavit prepared locally, and Talati face-to-face verification at the Talati / Mamlatdar office when required.',
          gu: 'નોકરીદાતાનો આવક પુરાવો / વ્યવસાયની વિગતો, સ્થાનિક સોગંદનામું અને જરૂરી હોય ત્યારે તલાટી / મામલતદાર કચેરીમાં રૂબરૂ ચકાસણી.',
          hi: 'नियोक्ता का वेतन प्रमाण / व्यवसाय विवरण, स्थानीय शपथ पत्र और आवश्यक होने पर तलाटी / मामलतदार कार्यालय में सत्यापन।',
        },
      },
    ],
    procedureSteps: {
      en: [
        'Contact us on WhatsApp so we can review your digital document scans and inform you if physical Talati or Mamlatdar verification will be required.',
        'Confirm our independent private assistance charge before starting.',
        'We guide and assist with filling out the online application on the Digital Gujarat Citizen Services portal.',
        'Complete any face-to-face Talati verification, Panchnamu, or office submission required by the Mamlatdar Office, then track and download the approved certificate from Digital Gujarat.',
      ],
      gu: [
        'WhatsApp પર અમારો સંપર્ક કરો જેથી અમે તમારા ડિજિટલ દસ્તાવેજો તપાસી શકીએ અને રૂબરૂ તલાટી કે મામલતદાર ચકાસણીની જરૂરિયાત અગાઉથી જણાવી શકીએ.',
        'કામ શરૂ કરતા પહેલા અમારો સ્વતંત્ર ખાનગી સહાય ચાર્જ સ્પષ્ટ સમજી લો.',
        'અમે Digital Gujarat પોર્ટલ પર ઓનલાઈન ફોર્મ ભરવામાં મદદ કરીએ છીએ.',
        'મામલતદાર કચેરી દ્વારા જરૂરી તલાટી રૂબરૂ ચકાસણી કે પંચનામું પૂર્ણ કરો અને મંજૂરી બાદ Digital Gujarat પરથી પ્રમાણપત્ર ડાઉનલોડ કરો.',
      ],
      hi: [
        'WhatsApp पर हमसे संपर्क करें ताकि हम आपके डिजिटल दस्तावेज़ जाँच सकें और यदि तलाटी या मामलतदार सत्यापन ज़रूरी हो तो पहले बता सकें।',
        'शुरू करने से पहले हमारा स्वतंत्र निजी सहायता शुल्क स्पष्ट रूप से जान लें।',
        'हम Digital Gujarat पोर्टल पर ऑनलाइन फॉर्म भरने में सहायता करते हैं।',
        'मामलतदार कार्यालय द्वारा आवश्यक तलाटी सत्यापन या पंचनामा पूरा करें और स्वीकृति के बाद Digital Gujarat से प्रमाण पत्र डाउनलोड करें।',
      ],
    },
    statusTracking: {
      en: 'Track application status using your Digital Gujarat Request / Application ID after logging into digitalgujarat.gov.in, or contact the Digital Gujarat Helpdesk at 1800-233-5500.',
      gu: 'digitalgujarat.gov.in પર લોગિન કરીને તમારા Application / Request ID થી સ્ટેટસ તપાસો, અથવા Digital Gujarat હેલ્પલાઇન 1800-233-5500 પર સંપર્ક કરો.',
      hi: 'digitalgujarat.gov.in पर लॉगिन करके अपने Application / Request ID से स्थिति ट्रैक करें, या Digital Gujarat हेल्पलाइन 1800-233-5500 पर संपर्क करें।',
    },
    officialPortal: {
      name: {
        en: 'Digital Gujarat Citizen Services Portal',
        gu: 'ડિજિટલ ગુજરાત સિટીઝન સર્વિસ પોર્ટલ (Digital Gujarat)',
        hi: 'डिजिटल गुजरात सिटिज़न सर्विसेज़ पोर्टल (Digital Gujarat)',
      },
      url: 'https://www.digitalgujarat.gov.in/',
    },
    verifiedGovernmentFee: null,
    verifiedProcessingTime: null,
    mayRequirePhysicalVisit: true,
    importantNotes: {
      en: [
        'Document lists on district NIC pages (such as Mehsana) are for reference; exact statewide Digital Gujarat requirements may vary by district or taluka.',
        'Talati face-to-face verification or Panchnamu may be required before the Mamlatdar approves the certificate.',
        'Final approval and issuance rest solely with the competent Gujarat Revenue / Mamlatdar authority.',
      ],
      gu: [
        'જિલ્લા NIC પેજ પર દર્શાવેલ દસ્તાવેજો સંદર્ભ માટે છે; ચોક્કસ જરૂરિયાતો જિલ્લા કે તાલુકા મુજબ બદલાઈ શકે છે.',
        'મામલતદારની મંજૂરી પહેલાં તલાટીની રૂબરૂ ચકાસણી અથવા પંચનામું જરૂરી બની શકે છે.',
        'અંતિમ મંજૂરી સંપૂર્ણપણે સક્ષમ ગુજરાત મહેસૂલ / મામલતદાર અધિકારી પર આધારિત છે.',
      ],
      hi: [
        'ज़िला NIC पृष्ठों पर दिए गए दस्तावेज़ संदर्भ के लिए हैं; सटीक आवश्यकताएँ ज़िले या तालुका के अनुसार भिन्न हो सकती हैं।',
        'मामलतदार की स्वीकृति से पहले तलाटी का भौतिक सत्यापन या पंचनामा आवश्यक हो सकता है।',
        'अंतिम स्वीकृति पूर्णतः सक्षम गुजरात राजस्व / मामलतदार प्राधिकरण के अधीन है।',
      ],
    },
    keywords: [
      'income',
      'aavak',
      'aay',
      'dakhlo',
      'certificate',
      'mamlatdar',
      'digital gujarat',
      'આવક',
      'आय',
    ],
  },
  {
    id: 'caste-certificate',
    category: 'certificates',
    icon: 'caste',
    title: {
      en: 'Caste Certificate (SC/ST/SEBC)',
      gu: 'જાતિનો દાખલો (SC/ST/SEBC)',
      hi: 'जाति प्रमाण पत्र (SC/ST/SEBC)',
    },
    shortDescription: {
      en: 'Remote online application assistance for SC, ST, and SEBC Caste Certificates through Digital Gujarat.',
      gu: 'Digital Gujarat દ્વારા SC, ST અને SEBC જાતિના દાખલાની ઓનલાઈન અરજી માટે સહાય.',
      hi: 'Digital Gujarat के ज़रिए SC, ST और SEBC जाति प्रमाण पत्र के ऑनलाइन आवेदन में सहायता।',
    },
    whatIsThisService: {
      en: 'Official Gujarat certificates certifying that an applicant belongs to Scheduled Caste (SC), Scheduled Tribe (ST), or Socially and Educationally Backward Class (SEBC). Both SC/ST Caste Certificate and SEBC Certificate are listed as online citizen services on Digital Gujarat (Helpline: 1800-233-5500).',
      gu: 'SC (અનુસૂચિત જાતિ), ST (અનુસૂચિત જનજાતિ) અથવા SEBC (સામાજિક અને શૈક્ષણિક રીતે પછાત વર્ગ) વર્ગનું સત્તાવાર પ્રમાણપત્ર. SC/ST અને SEBC બંને દાખલા Digital Gujarat પોર્ટલ (હેલ્પલાઇન: 1800-233-5500) પર ઓનલાઈન સેવા તરીકે ઉપલબ્ધ છે.',
      hi: 'SC (अनुसूचित जाति), ST (अनुसूचित जनजाति) या SEBC (सामाजिक एवं शैक्षणिक रूप से पिछड़ा वर्ग) का आधिकारिक प्रमाण पत्र। SC/ST और SEBC दोनों सेवाएँ Digital Gujarat पोर्टल (हेल्पलाइन: 1800-233-5500) पर ऑनलाइन उपलब्ध हैं।',
    },
    verificationStatus: 'partially-verified',
    verificationSummary: {
      en: 'Official document categories (Identity, Residence, Caste, and Relationship proofs), Digital Gujarat online availability, helpline (1800-233-5500), and Mamlatdar / Jan Seva Kendra processing were directly verified on Morbi, Surat, and Ahmedabad District Collectorate (.nic.in) portals. Current online government fees and processing timelines could not be verified on digitalgujarat.gov.in.',
      gu: 'સત્તાવાર દસ્તાવેજ શ્રેણીઓ (ઓળખ, રહેઠાણ, જાતિ અને સંબંધના પુરાવા), Digital Gujarat ઓનલાઈન સેવા, હેલ્પલાઇન (1800-233-5500) અને મામલતદાર / જન સેવા કેન્દ્રની પ્રક્રિયા મોરબી, સુરત અને અમદાવાદ જિલ્લા કલેક્ટર (.nic.in) પોર્ટલ પરથી સીધી ચકાસવામાં આવી છે. વર્તમાન ઓનલાઈન સરકારી ફી અને સમયમર્યાદા digitalgujarat.gov.in પર ચકાસી શકાઈ નથી.',
      hi: 'आधिकारिक दस्तावेज़ श्रेणियाँ (पहचान, निवास, जाति और संबंध प्रमाण), Digital Gujarat ऑनलाइन सेवा, हेल्पलाइन (1800-233-5500) और मामलतदार / जन सेवा केंद्र प्रक्रिया मोरबी, सूरत और अहमदाबाद ज़िला कलेक्टर (.nic.in) पोर्टल से सीधे सत्यापित हैं। वर्तमान सरकारी शुल्क और समय-सीमा digitalgujarat.gov.in पर सत्यापित नहीं हो सकी।',
    },
    lastVerifiedDate: '2026-12-06',
    officialSources: [
      {
        sourceName: {
          en: 'Morbi District Collectorate (NIC Gujarat) — Caste Certificate Documents',
          gu: 'મોરબી જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — જાતિનો દાખલો દસ્તાવેજો',
          hi: 'मोरबी ज़िला कलेक्टर कार्यालय (NIC गुजरात) — जाति प्रमाण पत्र दस्तावेज़',
        },
        url: 'https://morbi.nic.in/service/caste-certificate/',
      },
      {
        sourceName: {
          en: 'Surat District Collectorate (NIC Gujarat) — SC/ST & SEBC Caste Certificate',
          gu: 'સુરત જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — SC/ST અને SEBC દાખલો',
          hi: 'सूरत ज़िला कलेक्टर कार्यालय (NIC गुजरात) — SC/ST और SEBC प्रमाण पत्र',
        },
        url: 'https://surat.nic.in/service/caste-certificate/',
      },
      {
        sourceName: {
          en: 'Ahmedabad District Collectorate (NIC Gujarat) — SC/ST & SEBC Services',
          gu: 'અમદાવાદ જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — SC/ST અને SEBC સેવાઓ',
          hi: 'अहमदाबाद ज़िला कलेक्टर कार्यालय (NIC गुजरात) — SC/ST और SEBC सेवाएँ',
        },
        url: 'https://ahmedabad.nic.in/service/sc-st-caste-certificate/',
      },
    ],
    workflowClassification: 'B',
    workflowGuidance: {
      en: 'Suitable for remote digital form-filling assistance once you have scanned copies of your lineage, identity, and residence proofs. You enter your own Digital Gujarat OTPs and personally arrange any Talati Pedhinamu, affidavit, or Mamlatdar office verification.',
      gu: 'જ્યારે તમારી પાસે ઓળખ, રહેઠાણ અને જાતિના સ્કેન કરેલા દસ્તાવેજો તૈયાર હોય ત્યારે રિમોટ ઓનલાઈન ફોર્મ સહાય યોગ્ય છે. Digital Gujarat OTP તમારે જાતે દાખલ કરવાના રહેશે અને તલાટી પેઢીનામું, સોગંદનામું કે મામલતદાર ચકાસણી જાતે કરાવવાની રહેશે.',
      hi: 'जब आपके पास पहचान, निवास और जाति के स्कैन किए गए दस्तावेज़ तैयार हों, तब रिमोट ऑनलाइन फॉर्म सहायता उपयुक्त है। Digital Gujarat OTP स्वयं दर्ज करने होंगे और तलाटी पेढीनामा, शपथ पत्र या मामलतदार सत्यापन स्वयं पूरा करना होगा।',
    },
    unavailableWorkflowNote: {
      en: 'Physical form printing, affidavit execution, and offline submission at Mamlatdar / Jan Seva Kendra counters are not available.',
      gu: 'ફોર્મ પ્રિન્ટિંગ, સોગંદનામું તૈયાર કરવું અને મામલતદાર / જન સેવા કેન્દ્રમાં ઓફલાઇન અરજી જમા કરાવવાની સેવા ઉપલબ્ધ નથી.',
      hi: 'फॉर्म प्रिंटिंग, शपथ पत्र बनवाना और मामलतदार / जन सेवा केंद्र में ऑफ़लाइन फॉर्म जमा करना उपलब्ध नहीं है।',
    },
    eligibilityPoints: null,
    eligibilityOverview: {
      en: 'Available for eligible Gujarat residents belonging to notified SC, ST, or SEBC communities as recognized under Gujarat / Central government lists. Exact community-list eligibility should be verified with the competent Mamlatdar / Social Justice authority.',
      gu: 'ગુજરાત / કેન્દ્ર સરકારની સૂચિત SC, ST અથવા SEBC યાદીમાં આવતા ગુજરાતના પાત્ર રહેવાસીઓ માટે. ચોક્કસ સમુદાય પાત્રતા સક્ષમ મામલતદાર / સામાજિક ન્યાય વિભાગ પાસેથી ખાતરી કરવી.',
      hi: 'गुजरात / केंद्र सरकार की अधिसूचित SC, ST या SEBC सूची में आने वाले गुजरात के पात्र निवासियों के लिए। सटीक समुदाय पात्रता की पुष्टि सक्षम मामलतदार / सामाजिक न्याय विभाग से करें।',
    },
    documentsList: [
      {
        name: {
          en: 'Identity Proof (Election Card, PAN Card, Passport, Driving License, Govt/PSU Photo ID, or Educational Institution Photo ID)',
          gu: 'ઓળખનો પુરાવો (ચૂંટણી કાર્ડ, PAN કાર્ડ, પાસપોર્ટ, ડ્રાઇવિંગ લાઇસન્સ, સરકારી/PSU ફોટો ID અથવા શૈક્ષણિક સંસ્થાનું ફોટો ID)',
          hi: 'पहचान प्रमाण (मतदाता पहचान पत्र, PAN कार्ड, पासपोर्ट, ड्राइविंग लाइसेंस, सरकारी/PSU फोटो ID या शिक्षण संस्थान का फोटो ID)',
        },
        whereToObtain: {
          en: 'Issued by the respective government authority (ECI, Income Tax, RTO, Passport Office) or recognized school/college.',
          gu: 'સંબંધિત સરકારી સંસ્થા (ECI, આવકવેરા, RTO, પાસપોર્ટ કચેરી) અથવા માન્ય શાળા/કોલેજમાંથી મળે છે.',
          hi: 'संबंधित सरकारी प्राधिकरण (ECI, आयकर, RTO, पासपोर्ट कार्यालय) या मान्यता प्राप्त स्कूल/कॉलेज से प्राप्त होता है।',
        },
      },
      {
        name: {
          en: 'Resident Proof (Ration Card, Electricity Bill, Telephone Bill, Election Card, Passport, Bank/Post Office Passbook, Driving License, Govt/PSU Photo ID, or Water Bill ≤ 3 months)',
          gu: 'રહેઠાણનો પુરાવો (રેશન કાર્ડ, લાઇટ બિલ, ટેલિફોન બિલ, ચૂંટણી કાર્ડ, પાસપોર્ટ, બેંક/પોસ્ટ ઓફિસ પાસબુક, ડ્રાઇવિંગ લાઇસન્સ અથવા ૩ મહિનાથી જૂનું ન હોય તેવું પાણી બિલ)',
          hi: 'निवास प्रमाण (राशन कार्ड, बिजली बिल, टेलीफ़ोन बिल, मतदाता कार्ड, पासपोर्ट, बैंक/डाकघर पासबुक, ड्राइविंग लाइसेंस या 3 माह के भीतर का पानी बिल)',
        },
        whereToObtain: {
          en: 'Your utility provider, bank/post office branch, or Food & Civil Supplies Ration Card record.',
          gu: 'તમારી વીજ/પાણી કંપની, બેંક/પોસ્ટ ઓફિસ શાખા અથવા રેશન કાર્ડ રેકોર્ડ.',
          hi: 'आपकी बिजली/पानी कंपनी, बैंक/डाकघर शाखा या राशन कार्ड रिकॉर्ड।',
        },
      },
      {
        name: {
          en: 'Caste Proof (True Copy of School Leaving Certificate, or Family Member’s Caste Certificate with Talati Pedhinamu or Ration Card)',
          gu: 'જાતિનો પુરાવો (શાળા છોડ્યાના પ્રમાણપત્રની નકલ, અથવા તલાટી પેઢીનામું કે રેશન કાર્ડ સાથે પરિવારના સભ્યનો જાતિનો દાખલો)',
          hi: 'जाति प्रमाण (स्कूल लीविंग सर्टिफिकेट की प्रमाणित प्रति, या तलाटी पेढीनामा अथवा राशन कार्ड के साथ परिवार के सदस्य का जाति प्रमाण पत्र)',
        },
        whereToObtain: {
          en: 'School Leaving Certificate from school records; Pedhinamu (family tree) from the local Talati office.',
          gu: 'શાળા છોડ્યાનું પ્રમાણપત્ર શાળાના રેકોર્ડમાંથી; પેઢીનામું સ્થાનિક તલાટી કચેરીમાંથી મળે છે.',
          hi: 'स्कूल लीविंग सर्टिफिकेट विद्यालय रिकॉर्ड से; पेढीनामा (वंशावली) स्थानीय तलाटी कार्यालय से प्राप्त होता है।',
        },
      },
      {
        name: {
          en: 'Relationship Proof (Applicant’s School Leaving Certificate, Affidavit, and Father’s / Uncle’s / Aunt’s School Leaving Certificate)',
          gu: 'સંબંધનો પુરાવો (અરજદારનું શાળા છોડ્યાનું પ્રમાણપત્ર, સોગંદનામું અને પિતા / કાકા / ફોઈનું શાળા છોડ્યાનું પ્રમાણપત્ર)',
          hi: 'संबंध प्रमाण (आवेदक का स्कूल लीविंग सर्टिफिकेट, शपथ पत्र और पिता / चाचा / बुआ का स्कूल लीविंग सर्टिफिकेट)',
        },
        whereToObtain: {
          en: 'School records of the applicant and paternal relatives, plus locally executed affidavit.',
          gu: 'અરજદાર અને પિતા પક્ષના સગાઓના શાળાના રેકોર્ડ તથા સ્થાનિક સોગંદનામું.',
          hi: 'आवेदक और पितृ पक्ष के संबंधियों के विद्यालय रिकॉर्ड तथा स्थानीय शपथ पत्र।',
        },
      },
    ],
    procedureSteps: {
      en: [
        'Message us on WhatsApp with whether you need an SC/ST Caste Certificate or SEBC Certificate and share what digital documents you have ready.',
        'We confirm our independent assistance charge and explain any local Pedhinamu, affidavit, or office verification needed before starting.',
        'We assist with completing the Digital Gujarat online form.',
        'Complete any original-document verification requested by the Mamlatdar / Jan Seva Kendra and track your status on Digital Gujarat.',
      ],
      gu: [
        'WhatsApp પર અમને જણાવો કે તમારે SC/ST જાતિનો દાખલો જોઈએ છે કે SEBC દાખલો અને કયા ડિજિટલ દસ્તાવેજો તૈયાર છે.',
        'કામ શરૂ કરતા પહેલા અમે અમારો સ્વતંત્ર સહાય ચાર્જ અને જરૂરી પેઢીનામું, સોગંદનામું કે કચેરી ચકાસણી વિશે સ્પષ્ટ માહિતી આપીએ છીએ.',
        'અમે Digital Gujarat ઓનલાઈન ફોર્મ ભરવામાં સહાય કરીએ છીએ.',
        'મામલતદાર / જન સેવા કેન્દ્ર દ્વારા માંગવામાં આવેલી અસલ દસ્તાવેજ ચકાસણી પૂર્ણ કરો અને Digital Gujarat પર સ્ટેટસ તપાસો.',
      ],
      hi: [
        'WhatsApp पर बताएँ कि आपको SC/ST जाति प्रमाण पत्र चाहिए या SEBC प्रमाण पत्र और आपके पास कौन-से डिजिटल दस्तावेज़ तैयार हैं।',
        'शुरू करने से पहले हम अपना स्वतंत्र सहायता शुल्क और आवश्यक पेढीनामा, शपथ पत्र या कार्यालय सत्यापन की जानकारी देते हैं।',
        'हम Digital Gujarat ऑनलाइन फॉर्म भरने में सहायता करते हैं।',
        'मामलतदार / जन सेवा केंद्र द्वारा माँगा गया मूल दस्तावेज़ सत्यापन पूरा करें और Digital Gujarat पर स्थिति ट्रैक करें।',
      ],
    },
    statusTracking: {
      en: 'Track your application on digitalgujarat.gov.in using your Citizen Login and Application Number, or call the Digital Gujarat Helpdesk at 1800-233-5500.',
      gu: 'digitalgujarat.gov.in પર સિટીઝન લોગિન અને અરજી નંબરથી સ્ટેટસ તપાસો, અથવા Digital Gujarat હેલ્પલાઇન 1800-233-5500 પર સંપર્ક કરો.',
      hi: 'digitalgujarat.gov.in पर सिटिज़न लॉगिन और आवेदन संख्या से स्थिति ट्रैक करें, या Digital Gujarat हेल्पलाइन 1800-233-5500 पर संपर्क करें।',
    },
    officialPortal: {
      name: {
        en: 'Digital Gujarat Citizen Services Portal',
        gu: 'ડિજિટલ ગુજરાત સિટીઝન સર્વિસ પોર્ટલ (Digital Gujarat)',
        hi: 'डिजिटल गुजरात सिटिज़न सर्विसेज़ पोर्टल (Digital Gujarat)',
      },
      url: 'https://www.digitalgujarat.gov.in/',
    },
    verifiedGovernmentFee: null,
    verifiedProcessingTime: null,
    mayRequirePhysicalVisit: true,
    importantNotes: {
      en: [
        'SC/ST Caste Certificate and SEBC Certificate are separate services on Digital Gujarat.',
        'Document list above is sourced from the Morbi District Collectorate (NIC Gujarat) service page; additional proofs may be requested by your local Mamlatdar office.',
        'Final verification and approval rest solely with the competent Gujarat government authority.',
      ],
      gu: [
        'Digital Gujarat પર SC/ST જાતિનો દાખલો અને SEBC દાખલો અલગ-અલગ સેવાઓ તરીકે ઉપલબ્ધ છે.',
        'ઉપરની દસ્તાવેજ યાદી મોરબી જિલ્લા કલેક્ટર (NIC ગુજરાત) પેજ પરથી લીધેલ છે; તમારા સ્થાનિક મામલતદાર કચેરી મુજબ વધારાના પુરાવા માંગવામાં આવી શકે છે.',
        'અંતિમ ચકાસણી અને મંજૂરી સંપૂર્ણપણે સક્ષમ સરકારી અધિકારી પર આધારિત છે.',
      ],
      hi: [
        'Digital Gujarat पर SC/ST जाति प्रमाण पत्र और SEBC प्रमाण पत्र अलग-अलग सेवाओं के रूप में उपलब्ध हैं।',
        'ऊपर दी गई दस्तावेज़ सूची मोरबी ज़िला कलेक्टर (NIC गुजरात) पृष्ठ से ली गई है; आपके स्थानीय मामलतदार कार्यालय के अनुसार अतिरिक्त प्रमाण माँगे जा सकते हैं।',
        'अंतिम सत्यापन और स्वीकृति पूर्णतः सक्षम सरकारी प्राधिकरण के अधीन है।',
      ],
    },
    keywords: [
      'caste',
      'jati',
      'sc',
      'st',
      'sebc',
      'obc',
      'pedhinamu',
      'dakhlo',
      'જાતિ',
      'जाति',
    ],
  },
  {
    id: 'ncl-certificate',
    category: 'certificates',
    icon: 'ncl',
    title: {
      en: 'Non-Creamy Layer Certificate',
      gu: 'નોન-ક્રિમીલેયર પ્રમાણપત્ર (NCL)',
      hi: 'नॉन-क्रीमी लेयर प्रमाण पत्र (NCL)',
    },
    shortDescription: {
      en: 'Online form-filling assistance for Gujarat Government and Central Government Non-Creamy Layer (NCL) certificates.',
      gu: 'ગુજરાત સરકાર અને કેન્દ્ર સરકાર માટે નોન-ક્રિમીલેયર (NCL) પ્રમાણપત્રની ઓનલાઈન અરજીમાં સહાય.',
      hi: 'गुजरात सरकार और केंद्र सरकार के लिए नॉन-क्रीमी लेयर (NCL) प्रमाण पत्र के ऑनलाइन आवेदन में सहायता।',
    },
    whatIsThisService: {
      en: 'Official Gujarat District NIC directories list two distinct Non-Creamy Layer (NCL) certificate services on Digital Gujarat: "Non-Creamy Layer Certificate For Gujarat Government" and "Non-Creamy Layer Certificate For Central Government", processed through the Mamlatdar Office / Jan Seva Kendra (Helpline: 1800-233-5500).',
      gu: 'ગુજરાતના સત્તાવાર જિલ્લા NIC પોર્ટલ મુજબ Digital Gujarat પર નોન-ક્રિમીલેયર (NCL) માટે બે અલગ સેવાઓ ઉપલબ્ધ છે: "Non-Creamy Layer Certificate For Gujarat Government" અને "Non-Creamy Layer Certificate For Central Government", જે મામલતદાર કચેરી / જન સેવા કેન્દ્ર દ્વારા પ્રક્રિયા થાય છે (હેલ્પલાઇન: 1800-233-5500).',
      hi: 'गुजरात के आधिकारिक ज़िला NIC पोर्टल के अनुसार Digital Gujarat पर नॉन-क्रीमी लेयर (NCL) के लिए दो अलग सेवाएँ उपलब्ध हैं: "Non-Creamy Layer Certificate For Gujarat Government" और "Non-Creamy Layer Certificate For Central Government", जिनकी प्रक्रिया मामलतदार कार्यालय / जन सेवा केंद्र के माध्यम से होती है (हेल्पलाइन: 1800-233-5500)।',
    },
    verificationStatus: 'partially-verified',
    verificationSummary: {
      en: 'Official service titles (Gujarat Government vs Central Government NCL), Digital Gujarat online portal, helpline (1800-233-5500), and Mamlatdar issuing authority were verified on Ahmedabad and Surat District Collectorate (.nic.in) portals. Current income thresholds, exact document checklists, validity periods, fees, and processing times could not be independently verified because digitalgujarat.gov.in was unreachable.',
      gu: 'સત્તાવાર સેવાના નામો (ગુજરાત સરકાર અને કેન્દ્ર સરકાર NCL), Digital Gujarat પોર્ટલ, હેલ્પલાઇન (1800-233-5500) અને મામલતદાર અધિકારીની માહિતી અમદાવાદ અને સુરત જિલ્લા કલેક્ટર (.nic.in) પોર્ટલ પરથી ચકાસવામાં આવી છે. digitalgujarat.gov.in ઉપલબ્ધ ન હોવાથી વર્તમાન આવક મર્યાદા, ચોક્કસ દસ્તાવેજ યાદી, માન્યતા અવધિ, ફી અને સમયમર્યાદા સ્વતંત્ર રીતે ચકાસી શકાઈ નથી.',
      hi: 'आधिकारिक सेवा नाम (गुजरात सरकार बनाम केंद्र सरकार NCL), Digital Gujarat पोर्टल, हेल्पलाइन (1800-233-5500) और मामलतदार जारीकर्ता अधिकारी अहमदाबाद और सूरत ज़िला कलेक्टर (.nic.in) पोर्टल से सत्यापित हैं। digitalgujarat.gov.in न खुल पाने के कारण वर्तमान आय सीमा, सटीक दस्तावेज़ सूची, वैधता, शुल्क और समय-सीमा स्वतंत्र रूप से सत्यापित नहीं हो सकी।',
    },
    lastVerifiedDate: '2026-12-06',
    officialSources: [
      {
        sourceName: {
          en: 'Ahmedabad District Collectorate (NIC Gujarat) — NCL (Gujarat Government)',
          gu: 'અમદાવાદ જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — NCL (ગુજરાત સરકાર)',
          hi: 'अहमदाबाद ज़िला कलेक्टर कार्यालय (NIC गुजरात) — NCL (गुजरात सरकार)',
        },
        url: 'https://ahmedabad.nic.in/service/non-creamy-layer-certificate-for-gujarat-government/',
      },
      {
        sourceName: {
          en: 'Ahmedabad District Collectorate (NIC Gujarat) — NCL (Central Government)',
          gu: 'અમદાવાદ જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — NCL (કેન્દ્ર સરકાર)',
          hi: 'अहमदाबाद ज़िला कलेक्टर कार्यालय (NIC गुजरात) — NCL (केंद्र सरकार)',
        },
        url: 'https://ahmedabad.nic.in/service/non-creamy-layer-certificate/',
      },
    ],
    workflowClassification: 'B',
    workflowGuidance: {
      en: 'Remote digital form-filling assistance on Digital Gujarat is suitable once you confirm the exact required proofs for State vs Central NCL with the Mamlatdar Office / portal. You enter your own OTPs and personally handle any affidavit or in-person verification.',
      gu: 'રાજ્ય અથવા કેન્દ્ર સરકાર NCL માટેના જરૂરી દસ્તાવેજોની ખાતરી કર્યા બાદ Digital Gujarat પર રિમોટ ઓનલાઈન ફોર્મ સહાય યોગ્ય છે. તમારા OTP જાતે દાખલ કરવાના રહેશે અને સોગંદનામું કે રૂબરૂ ચકાસણી જાતે પૂર્ણ કરવાની રહેશે.',
      hi: 'राज्य या केंद्र सरकार NCL के लिए आवश्यक दस्तावेज़ों की पुष्टि के बाद Digital Gujarat पर रिमोट ऑनलाइन फॉर्म सहायता उपयुक्त है। OTP स्वयं दर्ज करने होंगे और शपथ पत्र या भौतिक सत्यापन स्वयं पूरा करना होगा।',
    },
    unavailableWorkflowNote: {
      en: 'Physical form printing, offline affidavit preparation, and in-person Jan Seva Kendra / Mamlatdar submission are not available.',
      gu: 'ફોર્મ પ્રિન્ટિંગ, ઓફલાઇન સોગંદનામું તૈયાર કરવું અને જન સેવા કેન્દ્ર / મામલતદાર કચેરીમાં રૂબરૂ અરજી જમા કરવી ઉપલબ્ધ નથી.',
      hi: 'फॉर्म प्रिंटिंग, ऑफ़लाइन शपथ पत्र बनवाना और जन सेवा केंद्र / मामलतदार कार्यालय में व्यक्तिगत रूप से जमा करना उपलब्ध नहीं है।',
    },
    eligibilityPoints: null,
    eligibilityOverview: {
      en: 'Official requirements could not be independently verified. Please consult the relevant government department (Mamlatdar Office / Social Justice & Empowerment Department) or Digital Gujarat for current SEBC/OBC Non-Creamy Layer income criteria and State vs Central format rules.',
      gu: 'સત્તાવાર જરૂરિયાતોની સ્વતંત્ર રીતે ખાતરી થઈ શકી નથી. વર્તમાન SEBC/OBC નોન-ક્રિમીલેયર આવકના નિયમો અને રાજ્ય/કેન્દ્ર ફોર્મેટ માટે કૃપા કરીને સંબંધિત સરકારી વિભાગ (મામલતદાર કચેરી) અથવા Digital Gujarat પોર્ટલનો સંપર્ક કરો.',
      hi: 'आधिकारिक आवश्यकताओं की स्वतंत्र रूप से पुष्टि नहीं हो सकी। वर्तमान SEBC/OBC नॉन-क्रीमी लेयर आय मानदंड और राज्य/केंद्र प्रारूप नियमों के लिए कृपया संबंधित सरकारी विभाग (मामलतदार कार्यालय) या Digital Gujarat पोर्टल से परामर्श करें।',
    },
    documentsList: null,
    procedureSteps: {
      en: [
        'Confirm whether you need the Gujarat Government NCL or Central Government NCL certificate and check the latest required proofs with the Mamlatdar Office or Digital Gujarat.',
        'Message us on WhatsApp so we can review your digital copies and share our independent assistance charge.',
        'We assist with filling out the online application on Digital Gujarat.',
        'Complete any physical verification or original-document check requested by the Mamlatdar Office and track status online.',
      ],
      gu: [
        'તમારે ગુજરાત સરકાર માટે NCL જોઈએ છે કે કેન્દ્ર સરકાર માટે તે નક્કી કરો અને મામલતદાર કચેરી અથવા Digital Gujarat પર નવીનતમ જરૂરી દસ્તાવેજોની ખાતરી કરો.',
        'WhatsApp પર સંપર્ક કરો જેથી અમે તમારા ડિજિટલ દસ્તાવેજો તપાસી શકીએ અને અમારો સ્વતંત્ર સહાય ચાર્જ જણાવી શકીએ.',
        'અમે Digital Gujarat પર ઓનલાઈન ફોર્મ ભરવામાં સહાય કરીએ છીએ.',
        'મામલતદાર કચેરી દ્વારા જરૂરી રૂબરૂ ચકાસણી પૂર્ણ કરો અને ઓનલાઈન સ્ટેટસ તપાસો.',
      ],
      hi: [
        'तय करें कि आपको गुजरात सरकार NCL चाहिए या केंद्र सरकार NCL, और मामलतदार कार्यालय या Digital Gujarat पर नवीनतम दस्तावेज़ों की पुष्टि करें।',
        'WhatsApp पर संपर्क करें ताकि हम आपके डिजिटल दस्तावेज़ जाँच सकें और अपना स्वतंत्र सहायता शुल्क बता सकें।',
        'हम Digital Gujarat पर ऑनलाइन फॉर्म भरने में सहायता करते हैं।',
        'मामलतदार कार्यालय द्वारा आवश्यक भौतिक सत्यापन पूरा करें और ऑनलाइन स्थिति ट्रैक करें।',
      ],
    },
    statusTracking: {
      en: 'Track your application on digitalgujarat.gov.in using your Application Number, or call the Digital Gujarat Helpdesk at 1800-233-5500.',
      gu: 'digitalgujarat.gov.in પર તમારા અરજી નંબરથી સ્ટેટસ તપાસો, અથવા Digital Gujarat હેલ્પલાઇન 1800-233-5500 પર સંપર્ક કરો.',
      hi: 'digitalgujarat.gov.in पर अपने आवेदन संख्या से स्थिति ट्रैक करें, या Digital Gujarat हेल्पलाइन 1800-233-5500 पर संपर्क करें।',
    },
    officialPortal: {
      name: {
        en: 'Digital Gujarat Citizen Services Portal',
        gu: 'ડિજિટલ ગુજરાત સિટીઝન સર્વિસ પોર્ટલ (Digital Gujarat)',
        hi: 'डिजिटल गुजरात सिटिज़न सर्विसेज़ पोर्टल (Digital Gujarat)',
      },
      url: 'https://www.digitalgujarat.gov.in/',
    },
    verifiedGovernmentFee: null,
    verifiedProcessingTime: null,
    mayRequirePhysicalVisit: true,
    importantNotes: {
      en: [
        'Gujarat Government NCL and Central Government NCL are separate applications on Digital Gujarat—select the exact one required for your admission or recruitment.',
        'Exact document checklists, income ceilings, and validity durations could not be independently verified online; verify them directly with the Mamlatdar Office or Digital Gujarat before applying.',
      ],
      gu: [
        'Digital Gujarat પર ગુજરાત સરકાર NCL અને કેન્દ્ર સરકાર NCL અલગ-અલગ અરજીઓ છે — તમારા પ્રવેશ કે ભરતી મુજબ યોગ્ય વિકલ્પ પસંદ કરો.',
        'ચોક્કસ દસ્તાવેજ યાદી, આવક મર્યાદા અને માન્યતા અવધિ ઓનલાઈન ચકાસી શકાઈ નથી; અરજી કરતા પહેલા મામલતદાર કચેરી અથવા Digital Gujarat પરથી ખાતરી કરો.',
      ],
      hi: [
        'Digital Gujarat पर गुजरात सरकार NCL और केंद्र सरकार NCL अलग-अलग आवेदन हैं — अपने प्रवेश या भर्ती के अनुसार सही विकल्प चुनें।',
        'सटीक दस्तावेज़ सूची, आय सीमा और वैधता अवधि ऑनलाइन सत्यापित नहीं हो सकी; आवेदन से पहले मामलतदार कार्यालय या Digital Gujarat से पुष्टि करें।',
      ],
    },
    keywords: [
      'ncl',
      'non creamy layer',
      'non-creamy',
      'sebc',
      'obc',
      'central',
      'gujarat',
      'નોન-ક્રિમીલેયર',
      'नॉन-क्रीमी',
    ],
  },
  {
    id: 'ews-certificate',
    category: 'certificates',
    icon: 'ews',
    title: {
      en: 'EWS Certificate',
      gu: 'EWS પ્રમાણપત્ર',
      hi: 'EWS प्रमाण पत्र',
    },
    shortDescription: {
      en: 'Online form-filling assistance for Unreserved Economically Weaker Section (EWS) certificates on Digital Gujarat.',
      gu: 'Digital Gujarat પર બિનઅનામત આર્થિક રીતે નબળા વર્ગ (EWS) પ્રમાણપત્રની ઓનલાઈન અરજીમાં સહાય.',
      hi: 'Digital Gujarat पर अनारक्षित आर्थिक रूप से कमज़ोर वर्ग (EWS) प्रमाण पत्र के ऑनलाइन आवेदन में सहायता।',
    },
    whatIsThisService: {
      en: 'Officially listed on Gujarat District NIC directories as "Unreserved Economically Weaker Section (For Job and Education Purpose)" on the Digital Gujarat portal, processed through the Mamlatdar Office / Jan Seva Kendra (Helpline: 1800-233-5500).',
      gu: 'ગુજરાતના સત્તાવાર જિલ્લા NIC પોર્ટલ પર આ સેવા "Unreserved Economically Weaker Section (For Job and Education Purpose)" તરીકે Digital Gujarat પર નોંધાયેલ છે અને મામલતદાર કચેરી / જન સેવા કેન્દ્ર દ્વારા પ્રક્રિયા થાય છે (હેલ્પલાઇન: 1800-233-5500).',
      hi: 'गुजरात के आधिकारिक ज़िला NIC पोर्टल पर यह सेवा "Unreserved Economically Weaker Section (For Job and Education Purpose)" के रूप में Digital Gujarat पर सूचीबद्ध है और मामलतदार कार्यालय / जन सेवा केंद्र के माध्यम से प्रक्रिया होती है (हेल्पलाइन: 1800-233-5500)।',
    },
    verificationStatus: 'partially-verified',
    verificationSummary: {
      en: 'Official service name ("Unreserved Economically Weaker Section — For Job and Education Purpose"), Digital Gujarat portal availability, helpline (1800-233-5500), and Mamlatdar / Jan Seva Kendra authority were verified on the Ahmedabad District Collectorate (.nic.in) portal. Exact current income/asset limits, required documents, government fee, and processing time could not be independently verified because digitalgujarat.gov.in was unreachable.',
      gu: 'સત્તાવાર સેવાનું નામ ("Unreserved Economically Weaker Section — For Job and Education Purpose"), Digital Gujarat પોર્ટલ, હેલ્પલાઇન (1800-233-5500) અને મામલતદાર કચેરીની માહિતી અમદાવાદ જિલ્લા કલેક્ટર (.nic.in) પોર્ટલ પરથી ચકાસવામાં આવી છે. digitalgujarat.gov.in ઉપલબ્ધ ન હોવાથી વર્તમાન આવક/મિલકત મર્યાદા, જરૂરી દસ્તાવેજો, ફી અને સમયમર્યાદા સ્વતંત્ર રીતે ચકાસી શકાઈ નથી.',
      hi: 'आधिकारिक सेवा नाम ("Unreserved Economically Weaker Section — For Job and Education Purpose"), Digital Gujarat पोर्टल, हेल्पलाइन (1800-233-5500) और मामलतदार कार्यालय की जानकारी अहमदाबाद ज़िला कलेक्टर (.nic.in) पोर्टल से सत्यापित है। digitalgujarat.gov.in न खुल पाने के कारण वर्तमान आय/संपत्ति सीमा, दस्तावेज़, शुल्क और समय-सीमा स्वतंत्र रूप से सत्यापित नहीं हो सकी।',
    },
    lastVerifiedDate: '2026-12-06',
    officialSources: [
      {
        sourceName: {
          en: 'Ahmedabad District Collectorate (NIC Gujarat) — Unreserved EWS Certificate',
          gu: 'અમદાવાદ જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — બિનઅનામત EWS પ્રમાણપત્ર',
          hi: 'अहमदाबाद ज़िला कलेक्टर कार्यालय (NIC गुजरात) — अनारक्षित EWS प्रमाण पत्र',
        },
        url: 'https://ahmedabad.nic.in/service/unreserved-economically-weaker-section/',
      },
    ],
    workflowClassification: 'B',
    workflowGuidance: {
      en: 'Remote digital form-filling assistance on Digital Gujarat is suitable once you confirm the required income/property proofs with the Mamlatdar Office or official portal. You enter your own OTPs and personally complete any affidavit or revenue office verification.',
      gu: 'મામલતદાર કચેરી અથવા સત્તાવાર પોર્ટલ પરથી આવક/મિલકતના જરૂરી પુરાવા ખાતરી કર્યા બાદ Digital Gujarat પર રિમોટ ઓનલાઈન ફોર્મ સહાય યોગ્ય છે. તમારા OTP જાતે દાખલ કરવાના રહેશે અને સોગંદનામું કે કચેરી ચકાસણી જાતે પૂર્ણ કરવાની રહેશે.',
      hi: 'मामलतदार कार्यालय या आधिकारिक पोर्टल से आय/संपत्ति प्रमाणों की पुष्टि के बाद Digital Gujarat पर रिमोट ऑनलाइन फॉर्म सहायता उपयुक्त है। OTP स्वयं दर्ज करने होंगे और शपथ पत्र या राजस्व कार्यालय सत्यापन स्वयं पूरा करना होगा।',
    },
    unavailableWorkflowNote: {
      en: 'Physical form printing, affidavit notarization, and offline submission at Mamlatdar / Jan Seva Kendra counters are not available.',
      gu: 'ફોર્મ પ્રિન્ટિંગ, નોટરાઇઝ્ડ સોગંદનામું અને મામલતદાર / જન સેવા કેન્દ્રમાં ઓફલાઇન અરજી જમા કરવી ઉપલબ્ધ નથી.',
      hi: 'फॉर्म प्रिंटिंग, नोटरी शपथ पत्र और मामलतदार / जन सेवा केंद्र में ऑफ़लाइन फॉर्म जमा करना उपलब्ध नहीं है।',
    },
    eligibilityPoints: null,
    eligibilityOverview: {
      en: 'Official requirements could not be independently verified. Please consult the relevant government department (Mamlatdar Office / Social Justice & Empowerment Department) or Digital Gujarat to confirm current unreserved EWS income and asset criteria.',
      gu: 'સત્તાવાર જરૂરિયાતોની સ્વતંત્ર રીતે ખાતરી થઈ શકી નથી. વર્તમાન બિનઅનામત EWS આવક અને મિલકતના નિયમો માટે કૃપા કરીને સંબંધિત સરકારી વિભાગ (મામલતદાર કચેરી) અથવા Digital Gujarat નો સંપર્ક કરો.',
      hi: 'आधिकारिक आवश्यकताओं की स्वतंत्र रूप से पुष्टि नहीं हो सकी। वर्तमान अनारक्षित EWS आय और संपत्ति मानदंड के लिए कृपया संबंधित सरकारी विभाग (मामलतदार कार्यालय) या Digital Gujarat से परामर्श करें।',
    },
    documentsList: null,
    procedureSteps: {
      en: [
        'Confirm current EWS eligibility criteria and required income/property proofs directly with the Mamlatdar Office or Digital Gujarat.',
        'Message us on WhatsApp to discuss your digital document copies and confirm our independent assistance charge.',
        'We assist with completing the online EWS application on Digital Gujarat.',
        'Complete any physical revenue/asset verification requested by the Mamlatdar Office and track status online.',
      ],
      gu: [
        'મામલતદાર કચેરી અથવા Digital Gujarat પરથી વર્તમાન EWS પાત્રતા અને જરૂરી આવક/મિલકતના પુરાવાની ખાતરી કરો.',
        'તમારા ડિજિટલ દસ્તાવેજો અને અમારા સ્વતંત્ર સહાય ચાર્જની માહિતી માટે WhatsApp પર સંપર્ક કરો.',
        'અમે Digital Gujarat પર ઓનલાઈન EWS ફોર્મ ભરવામાં સહાય કરીએ છીએ.',
        'મામલતદાર કચેરી દ્વારા જરૂરી રૂબરૂ ચકાસણી પૂર્ણ કરો અને ઓનલાઈન સ્ટેટસ તપાસો.',
      ],
      hi: [
        'मामलतदार कार्यालय या Digital Gujarat से वर्तमान EWS पात्रता और आवश्यक आय/संपत्ति प्रमाणों की पुष्टि करें।',
        'अपने डिजिटल दस्तावेज़ों और हमारे स्वतंत्र सहायता शुल्क के लिए WhatsApp पर संपर्क करें।',
        'हम Digital Gujarat पर ऑनलाइन EWS आवेदन भरने में सहायता करते हैं।',
        'मामलतदार कार्यालय द्वारा आवश्यक भौतिक सत्यापन पूरा करें और ऑनलाइन स्थिति ट्रैक करें।',
      ],
    },
    statusTracking: {
      en: 'Track your application on digitalgujarat.gov.in using your Application Number, or call the Digital Gujarat Helpdesk at 1800-233-5500.',
      gu: 'digitalgujarat.gov.in પર તમારા અરજી નંબરથી સ્ટેટસ તપાસો, અથવા Digital Gujarat હેલ્પલાઇન 1800-233-5500 પર સંપર્ક કરો.',
      hi: 'digitalgujarat.gov.in पर अपने आवेदन संख्या से स्थिति ट्रैक करें, या Digital Gujarat हेल्पलाइन 1800-233-5500 पर संपर्क करें।',
    },
    officialPortal: {
      name: {
        en: 'Digital Gujarat Citizen Services Portal',
        gu: 'ડિજિટલ ગુજરાત સિટીઝન સર્વિસ પોર્ટલ (Digital Gujarat)',
        hi: 'डिजिटल गुजरात सिटिज़न सर्विसेज़ पोर्टल (Digital Gujarat)',
      },
      url: 'https://www.digitalgujarat.gov.in/',
    },
    verifiedGovernmentFee: null,
    verifiedProcessingTime: null,
    mayRequirePhysicalVisit: true,
    importantNotes: {
      en: [
        'EWS eligibility thresholds and Gujarat vs Central EWS certificate formats should be confirmed directly with the Mamlatdar Office or official department notification before applying.',
        'Physical verification by revenue authorities may be required before issuance.',
      ],
      gu: [
        'અરજી કરતા પહેલા EWS પાત્રતા મર્યાદા અને ગુજરાત/કેન્દ્ર સરકારના ફોર્મેટની મામલતદાર કચેરી અથવા સત્તાવાર પરિપત્રમાંથી ખાતરી કરવી.',
        'પ્રમાણપત્ર જારી કરતા પહેલા મહેસૂલ અધિકારીઓ દ્વારા રૂબરૂ ચકાસણી જરૂરી બની શકે છે.',
      ],
      hi: [
        'आवेदन से पहले EWS पात्रता सीमा और गुजरात/केंद्र सरकार प्रारूप की पुष्टि मामलतदार कार्यालय या आधिकारिक अधिसूचना से करें।',
        'प्रमाण पत्र जारी होने से पहले राजस्व अधिकारियों द्वारा भौतिक सत्यापन आवश्यक हो सकता है।',
      ],
    },
    keywords: [
      'ews',
      'economically weaker section',
      'unreserved',
      'general category',
      'બિનઅનામત',
      'अनारक्षित',
    ],
  },
  {
    id: 'ration-card',
    category: 'family-documents',
    icon: 'ration',
    title: {
      en: 'Ration Card Services',
      gu: 'રેશન કાર્ડ સેવાઓ',
      hi: 'राशन कार्ड सेवाएँ',
    },
    shortDescription: {
      en: 'Remote online form assistance via Digital Gujarat for Ration Card applications, member updates, and corrections (biometric e-KYC unavailable).',
      gu: 'Digital Gujarat દ્વારા નવું રેશન કાર્ડ, નામ ઉમેરવા/કમી કરવા અને સુધારા માટે ઓનલાઈન સહાય (બાયોમેટ્રિક e-KYC ઉપલબ્ધ નથી).',
      hi: 'Digital Gujarat के ज़रिए नए राशन कार्ड, नाम जोड़ने/हटाने और सुधार के लिए ऑनलाइन सहायता (बायोमेट्रिक e-KYC उपलब्ध नहीं)।',
    },
    whatIsThisService: {
      en: 'Official Gujarat District NIC directories list online Ration Card citizen services on Digital Gujarat—including New Ration Card, Separate Ration Card, Duplicate Ration Card, Addition of Name, Removal of Name, Change in Ration Card, Transfer of Taluka/District, and Cancellation—processed through the Taluka Mamlatdar / Food & Civil Supplies Office.',
      gu: 'ગુજરાતના સત્તાવાર જિલ્લા NIC પોર્ટલ મુજબ Digital Gujarat પર રેશન કાર્ડની વિવિધ ઓનલાઈન સેવાઓ ઉપલબ્ધ છે — નવું રેશન કાર્ડ, અલગ રેશન કાર્ડ, ડુપ્લિકેટ કાર્ડ, નામ ઉમેરવું, નામ કમી કરવું, રેશન કાર્ડમાં સુધારો, તાલુકા/જિલ્લા ટ્રાન્સફર અને રદ કરવું — જે તાલુકા મામલતદાર / અન્ન અને નાગરિક પુરવઠા કચેરી દ્વારા પ્રક્રિયા થાય છે.',
      hi: 'गुजरात के आधिकारिक ज़िला NIC पोर्टल के अनुसार Digital Gujarat पर राशन कार्ड की कई ऑनलाइन सेवाएँ उपलब्ध हैं — नया राशन कार्ड, अलग राशन कार्ड, डुप्लीकेट कार्ड, नाम जोड़ना, नाम हटाना, सुधार, तालुका/ज़िला स्थानांतरण और निरस्तीकरण — जिनकी प्रक्रिया तालुका मामलतदार / खाद्य एवं नागरिक आपूर्ति कार्यालय द्वारा होती है।',
    },
    verificationStatus: 'partially-verified',
    verificationSummary: {
      en: 'Online Ration Card service types, Digital Gujarat portal, and New Ration Card category fees, 7-day disposal limit, and proofs were verified on Mehsana and Ahmedabad District Collectorate (.nic.in) portals. Current rules for modification sub-services and biometric e-KYC directives on dcs-dof.gujarat.gov.in could not be directly verified.',
      gu: 'ઓનલાઈન રેશન કાર્ડ સેવાઓ, Digital Gujarat પોર્ટલ તથા નવા રેશન કાર્ડની કેટેગરી મુજબ ફી, ૭ દિવસની નિકાલ સમયમર્યાદા અને પુરાવા મહેસાણા અને અમદાવાદ જિલ્લા કલેક્ટર (.nic.in) પોર્ટલ પરથી ચકાસવામાં આવ્યા છે. dcs-dof.gujarat.gov.in ઉપલબ્ધ ન હોવાથી અન્ય સુધારા સેવાઓ અને બાયોમેટ્રિક e-KYC ના નવીનતમ નિયમો સીધા ચકાસી શકાયા નથી.',
      hi: 'ऑनलाइन राशन कार्ड सेवाएँ, Digital Gujarat पोर्टल और नए राशन कार्ड का श्रेणीवार शुल्क, 7 दिन की निस्तारण समय-सीमा व प्रमाण मेहसाणा और अहमदाबाद ज़िला कलेक्टर (.nic.in) पोर्टल से सत्यापित हैं। dcs-dof.gujarat.gov.in न खुल पाने के कारण अन्य संशोधन सेवाओं और बायोमेट्रिक e-KYC के नवीनतम नियम सीधे सत्यापित नहीं हो सके।',
    },
    lastVerifiedDate: '2026-12-06',
    officialSources: [
      {
        sourceName: {
          en: 'Mehsana District Collectorate (NIC Gujarat) — Getting a New Ration Card',
          gu: 'મહેસાણા જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — નવું રેશન કાર્ડ મેળવવા બાબત',
          hi: 'मेहसाणा ज़िला कलेक्टर कार्यालय (NIC गुजरात) — नया राशन कार्ड प्राप्त करना',
        },
        url: 'https://mahesana.nic.in/service/getting-a-new-ration-card/',
      },
      {
        sourceName: {
          en: 'Ahmedabad District Collectorate (NIC Gujarat) — Ration Card Services List',
          gu: 'અમદાવાદ જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — રેશન કાર્ડ સેવાઓની યાદી',
          hi: 'अहमदाबाद ज़िला कलेक्टर कार्यालय (NIC गुजरात) — राशन कार्ड सेवा सूची',
        },
        url: 'https://ahmedabad.nic.in/services/',
      },
    ],
    workflowClassification: 'B',
    workflowGuidance: {
      en: 'Remote digital assistance on Digital Gujarat is suitable for online form filling (new card, member addition/removal, address/name change) when you enter your own OTPs and complete any Mamlatdar / Supply Office verification.',
      gu: 'Digital Gujarat પર ઓનલાઈન ફોર્મ ભરવા (નવું કાર્ડ, નામ ઉમેરવા/કમી કરવા, સુધારા) માટે રિમોટ ડિજિટલ સહાય યોગ્ય છે, જેમાં OTP તમારે જાતે દાખલ કરવાના રહેશે અને મામલતદાર / પુરવઠા કચેરીની ચકાસણી જાતે પૂર્ણ કરવાની રહેશે.',
      hi: 'Digital Gujarat पर ऑनलाइन फॉर्म भरने (नया कार्ड, नाम जोड़ना/हटाना, सुधार) के लिए रिमोट डिजिटल सहायता उपयुक्त है, जहाँ OTP स्वयं दर्ज करने होंगे और मामलतदार / आपूर्ति कार्यालय सत्यापन स्वयं पूरा करना होगा।',
    },
    unavailableWorkflowNote: {
      en: 'Unavailable workflows: Biometric Ration Card e-KYC, fingerprint/iris authentication, Fair Price Shop operator updates, and printed physical counter filing are NOT offered (we do not have biometric equipment, a printer, or authorized operator access).',
      gu: 'અનુપલબ્ધ સેવાઓ: બાયોમેટ્રિક રેશન કાર્ડ e-KYC, ફિંગરપ્રિન્ટ/આઇરિસ ચકાસણી, સસ્તા અનાજની દુકાનના ઓપરેટર કામો અને પ્રિન્ટ કરીને ઓફલાઇન અરજી જમા કરવી ઉપલબ્ધ નથી (અમારી પાસે બાયોમેટ્રિક સાધનો, પ્રિન્ટર કે અધિકૃત ઓપરેટર એક્સેસ નથી).',
      hi: 'अनुपलब्ध सेवाएँ: बायोमेट्रिक राशन कार्ड e-KYC, फिंगरप्रिंट/आइरिस प्रमाणीकरण, उचित मूल्य दुकान ऑपरेटर कार्य और प्रिंट करके ऑफ़लाइन जमा करना उपलब्ध नहीं है (हमारे पास बायोमेट्रिक उपकरण, प्रिंटर या अधिकृत ऑपरेटर एक्सेस नहीं है)।',
    },
    eligibilityPoints: null,
    eligibilityOverview: {
      en: 'Available to resident families in Gujarat applying for a new/separate Ration Card or updating existing Ration Card records through the Taluka Mamlatdar / Food & Civil Supplies Department. Confirm category eligibility (Antyodaya, BPL, APL-1, APL-2) with the Supply Office.',
      gu: 'તાલુકા મામલતદાર / અન્ન અને નાગરિક પુરવઠા વિભાગ દ્વારા નવું/અલગ રેશન કાર્ડ અથવા હાલના કાર્ડમાં ફેરફાર કરવા ઈચ્છતા ગુજરાતના પરિવારો માટે. કેટેગરી (અંત્યોદય, BPL, APL-1, APL-2) ની પાત્રતા પુરવઠા કચેરીમાં ખાતરી કરવી.',
      hi: 'तालुका मामलतदार / खाद्य एवं नागरिक आपूर्ति विभाग के माध्यम से नया/अलग राशन कार्ड या मौजूदा कार्ड में संशोधन के इच्छुक गुजरात के परिवारों के लिए। श्रेणी पात्रता (अंत्योदय, BPL, APL-1, APL-2) की पुष्टि आपूर्ति कार्यालय से करें।',
    },
    documentsList: [
      {
        name: {
          en: 'Proof of Accommodation / Residence (New Ration Card — Mehsana NIC portal)',
          gu: 'રહેઠાણનો પુરાવો (નવું રેશન કાર્ડ — મહેસાણા NIC પોર્ટલ મુજબ)',
          hi: 'निवास का प्रमाण (नया राशन कार्ड — मेहसाणा NIC पोर्टल के अनुसार)',
        },
        whereToObtain: {
          en: 'Electricity bill, municipal tax bill, or official local residential proof.',
          gu: 'લાઇટ બિલ, મ્યુનિસિપલ ટેક્સ બિલ અથવા સત્તાવાર રહેઠાણ પુરાવો.',
          hi: 'बिजली बिल, नगर पालिका टैक्स बिल या आधिकारिक निवास प्रमाण।',
        },
      },
      {
        name: {
          en: 'Canceled Ration Card or Name Deletion Certificate (when separating or transferring)',
          gu: 'રદ થયેલ રેશન કાર્ડ અથવા નામ કમી કર્યાનું પ્રમાણપત્ર (અલગ કાર્ડ કે ટ્રાન્સફર માટે)',
          hi: 'निरस्त राशन कार्ड या नाम विलोपन प्रमाण पत्र (अलग कार्ड या स्थानांतरण हेतु)',
        },
        whereToObtain: {
          en: 'Issued by the previous Taluka Mamlatdar / Zonal Food & Civil Supplies Office.',
          gu: 'અગાઉના તાલુકા મામલતદાર / ઝોનલ અન્ન અને નાગરિક પુરવઠા કચેરીમાંથી મળે છે.',
          hi: 'पिछले तालुका मामलतदार / ज़ोनल खाद्य एवं नागरिक आपूर्ति कार्यालय से प्राप्त होता है।',
        },
      },
      {
        name: {
          en: 'Salary Certificate (if employed) & Income Tax PAN proof (if filing Income Tax)',
          gu: 'પગાર પ્રમાણપત્ર (નોકરી કરતા હોય તો) અને આવકવેરા PAN પુરાવો (ITR ભરતા હોય તો)',
          hi: 'वेतन प्रमाण पत्र (नौकरी करने पर) और आयकर PAN प्रमाण (आयकर रिटर्न भरने पर)',
        },
        whereToObtain: {
          en: 'Salary certificate from your employer/organization; PAN from the Income Tax Department.',
          gu: 'તમારી સંસ્થા / નોકરીદાતા પાસેથી પગાર પ્રમાણપત્ર; આવકવેરા વિભાગ તરફથી PAN.',
          hi: 'आपके नियोक्ता/संगठन से वेतन प्रमाण पत्र; आयकर विभाग से PAN।',
        },
      },
      {
        name: {
          en: 'Gas Connection Receipt from Gas Agency (if holding an LPG connection)',
          gu: 'ગેસ એજન્સીની ગેસ કનેક્શન રસીદ (જો LPG ગેસ કનેક્શન હોય તો)',
          hi: 'गैस एजेंसी की गैस कनेक्शन रसीद (यदि LPG कनेक्शन हो तो)',
        },
        whereToObtain: {
          en: 'Issued by your local LPG gas agency/distributor.',
          gu: 'તમારી સ્થાનિક LPG ગેસ એજન્સી / ડિસ્ટ્રીબ્યુટર પાસેથી મળે છે.',
          hi: 'आपकी स्थानीय LPG गैस एजेंसी / वितरक से प्राप्त होती है।',
        },
      },
    ],
    procedureSteps: {
      en: [
        'Message us on WhatsApp and tell us which Ration Card service you need; we will first confirm whether your workflow can be assisted remotely (biometric e-KYC is not offered).',
        'Review our independent private assistance charge before proceeding.',
        'We assist with filling out the online application on Digital Gujarat.',
        'Complete any physical verification or document submission required by your Taluka Mamlatdar / Zonal Supply Office and track status online.',
      ],
      gu: [
        'WhatsApp પર જણાવો કે તમારે કઈ રેશન કાર્ડ સેવા જોઈએ છે; પહેલા અમે ખાતરી કરીશું કે તમારું કામ ઓનલાઈન થઈ શકે છે કે નહીં (બાયોમેટ્રિક e-KYC ઉપલબ્ધ નથી).',
        'આગળ વધતા પહેલા અમારો સ્વતંત્ર ખાનગી સહાય ચાર્જ સમજી લો.',
        'અમે Digital Gujarat પર ઓનલાઈન ફોર્મ ભરવામાં સહાય કરીએ છીએ.',
        'તાલુકા મામલતદાર / ઝોનલ પુરવઠા કચેરી દ્વારા જરૂરી રૂબરૂ ચકાસણી પૂર્ણ કરો અને ઓનલાઈન સ્ટેટસ તપાસો.',
      ],
      hi: [
        'WhatsApp पर बताएँ कि आपको कौन-सी राशन कार्ड सेवा चाहिए; पहले हम बताएँगे कि क्या यह ऑनलाइन सहायता के लिए उपयुक्त है (बायोमेट्रिक e-KYC उपलब्ध नहीं है)।',
        'आगे बढ़ने से पहले हमारा स्वतंत्र निजी सहायता शुल्क स्पष्ट रूप से जान लें।',
        'हम Digital Gujarat पर ऑनलाइन फॉर्म भरने में सहायता करते हैं।',
        'तालुका मामलतदार / ज़ोनल आपूर्ति कार्यालय द्वारा आवश्यक भौतिक सत्यापन पूरा करें और ऑनलाइन स्थिति ट्रैक करें।',
      ],
    },
    statusTracking: {
      en: 'Track your application on digitalgujarat.gov.in using your Application Number, check Food & Civil Supplies updates at dcs-dof.gujarat.gov.in, or call Digital Gujarat Helpdesk 1800-233-5500.',
      gu: 'digitalgujarat.gov.in પર અરજી નંબરથી સ્ટેટસ તપાસો, dcs-dof.gujarat.gov.in પર અન્ન અને નાગરિક પુરવઠા વિગતો જુઓ અથવા 1800-233-5500 પર સંપર્ક કરો.',
      hi: 'digitalgujarat.gov.in पर आवेदन संख्या से स्थिति ट्रैक करें, dcs-dof.gujarat.gov.in पर खाद्य एवं नागरिक आपूर्ति विवरण देखें या 1800-233-5500 पर संपर्क करें।',
    },
    officialPortal: {
      name: {
        en: 'Digital Gujarat / Gujarat Food & Civil Supplies Portal',
        gu: 'Digital Gujarat / ગુજરાત અન્ન અને નાગરિક પુરવઠા પોર્ટલ',
        hi: 'Digital Gujarat / गुजरात खाद्य एवं नागरिक आपूर्ति पोर्टल',
      },
      url: 'https://dcs-dof.gujarat.gov.in/',
    },
    verifiedGovernmentFee: {
      en: 'New Ration Card (Mehsana District NIC portal): Antyodaya — Free; BPL — ₹5; APL-1 — ₹10; APL-2 — ₹20. Fees for other updates depend on the applicable category on Digital Gujarat.',
      gu: 'નવું રેશન કાર્ડ (મહેસાણા જિલ્લા NIC પોર્ટલ મુજબ): અંત્યોદય — મફત; BPL — ₹5; APL-1 — ₹10; APL-2 — ₹20. અન્ય સુધારા માટેની ફી Digital Gujarat પર લાગુ કેટેગરી મુજબ રહેશે.',
      hi: 'नया राशन कार्ड (मेहसाणा ज़िला NIC पोर्टल के अनुसार): अंत्योदय — निःशुल्क; BPL — ₹5; APL-1 — ₹10; APL-2 — ₹20। अन्य संशोधनों का शुल्क Digital Gujarat पर लागू श्रेणी के अनुसार होगा।',
    },
    verifiedProcessingTime: {
      en: '7 days disposal time limit published on the Mehsana District NIC portal for New Ration Card applications (timelines for other updates depend on the Mamlatdar / Supply Office).',
      gu: 'નવા રેશન કાર્ડ માટે મહેસાણા જિલ્લા NIC પોર્ટલ પર ૭ દિવસની નિકાલ સમયમર્યાદા દર્શાવેલ છે (અન્ય ફેરફારોનો સમય મામલતદાર / પુરવઠા કચેરી મુજબ રહેશે).',
      hi: 'नए राशन कार्ड के लिए मेहसाणा ज़िला NIC पोर्टल पर 7 दिन की निस्तारण समय-सीमा प्रकाशित है (अन्य संशोधनों की समय-सीमा मामलतदार / आपूर्ति कार्यालय पर निर्भर करती है)।',
    },
    mayRequirePhysicalVisit: true,
    importantNotes: {
      en: [
        'Documents for sub-services such as member addition, removal, or transfer (e.g., birth/marriage/death proofs) should be confirmed on Digital Gujarat or with the Supply Office.',
        'Biometric e-KYC or fingerprint authentication must be completed personally at an authorized Fair Price Shop or government centre.',
        'Final approval rests solely with the Gujarat Food & Civil Supplies Department / Mamlatdar.',
      ],
      gu: [
        'નામ ઉમેરવા, કમી કરવા કે ટ્રાન્સફર જેવી પેટા-સેવાઓ માટેના વધારાના દસ્તાવેજો Digital Gujarat અથવા પુરવઠા કચેરીમાં ખાતરી કરવા.',
        'બાયોમેટ્રિક e-KYC કે ફિંગરપ્રિન્ટ ચકાસણી અધિકૃત સસ્તા અનાજની દુકાન કે સરકારી કેન્દ્રમાં જાતે કરાવવાની રહેશે.',
        'અંતિમ મંજૂરી સંપૂર્ણપણે ગુજરાત અન્ન અને નાગરિક પુરવઠા વિભાગ / મામલતદાર પર આધારિત છે.',
      ],
      hi: [
        'नाम जोड़ने, हटाने या स्थानांतरण जैसी उप-सेवाओं के लिए अतिरिक्त दस्तावेज़ Digital Gujarat या आपूर्ति कार्यालय में पुष्टि करें।',
        'बायोमेट्रिक e-KYC या फिंगरप्रिंट प्रमाणीकरण अधिकृत उचित मूल्य की दुकान या सरकारी केंद्र पर स्वयं पूरा करना होगा।',
        'अंतिम स्वीकृति पूर्णतः गुजरात खाद्य एवं नागरिक आपूर्ति विभाग / मामलतदार के अधीन है।',
      ],
    },
    keywords: [
      'ration',
      'ration card',
      'family',
      'dcs',
      'apl',
      'bpl',
      'antyodaya',
      'food',
      'રેશન',
      'राशन',
    ],
  },
  {
    id: 'domicile-certificate',
    category: 'certificates',
    icon: 'domicile',
    title: {
      en: 'Domicile / Residence Certificate',
      gu: 'ડોમિસાઇલ / રહેઠાણનું પ્રમાણપત્ર',
      hi: 'डोमिसाइल / निवास प्रमाण पत्र',
    },
    shortDescription: {
      en: 'Remote Digital Gujarat form assistance for Gujarat Domicile Certificate after required local verification proofs are prepared.',
      gu: 'જરૂરી સ્થાનિક ચકાસણી પુરાવા તૈયાર થયા બાદ Digital Gujarat પર ગુજરાત ડોમિસાઇલ પ્રમાણપત્રની ઓનલાઈન ફોર્મ સહાય.',
      hi: 'आवश्यक स्थानीय सत्यापन प्रमाण तैयार होने के बाद Digital Gujarat पर गुजरात डोमिसाइल प्रमाण पत्र के लिए ऑनलाइन फॉर्म सहायता।',
    },
    whatIsThisService: {
      en: 'A Domicile Certificate certifies permanent residence in Gujarat and is issued through the respective Taluka Mamlatdar Office / Jan Seva Kendra, with online citizen application listed via the Digital Gujarat portal (Helpline: 1800-233-5500).',
      gu: 'ડોમિસાઇલ પ્રમાણપત્ર ગુજરાતમાં કાયમી રહેઠાણની પુષ્ટિ કરતું સત્તાવાર પ્રમાણપત્ર છે, જે સંબંધિત તાલુકા મામલતદાર કચેરી / જન સેવા કેન્દ્ર દ્વારા જારી થાય છે અને Digital Gujarat પોર્ટલ (હેલ્પલાઇન: 1800-233-5500) પર ઓનલાઈન ઉપલબ્ધ છે.',
      hi: 'डोमिसाइल प्रमाण पत्र गुजरात में स्थायी निवास की पुष्टि करने वाला आधिकारिक प्रमाण पत्र है, जो संबंधित तालुका मामलतदार कार्यालय / जन सेवा केंद्र द्वारा जारी किया जाता है और Digital Gujarat पोर्टल (हेल्पलाइन: 1800-233-5500) पर ऑनलाइन सूचीबद्ध है।',
    },
    verificationStatus: 'partially-verified',
    verificationSummary: {
      en: 'Official proof list (including 10-year residence proof, Talati Certificate, Panchnamu, Police Station NOC, Character Certificate, Affidavit, Birth Certificate, Identity & Resident Proofs) and Digital Gujarat / Mamlatdar authority were directly verified on Morbi and Ahmedabad District Collectorate (.nic.in) portals. Current online government fees and processing times could not be independently verified because digitalgujarat.gov.in was unreachable.',
      gu: 'સત્તાવાર પુરાવાની યાદી (છેલ્લા ૧૦ વર્ષના રહેઠાણનો પુરાવો, તલાટી પ્રમાણપત્ર, પંચનામું, પોલીસ સ્ટેશન NOC, ચારિત્ર્ય પ્રમાણપત્ર, સોગંદનામું, જન્મ પ્રમાણપત્ર, ઓળખ અને રહેઠાણના પુરાવા) તથા Digital Gujarat / મામલતદારની માહિતી મોરબી અને અમદાવાદ જિલ્લા કલેક્ટર (.nic.in) પોર્ટલ પરથી સીધી ચકાસવામાં આવી છે. વર્તમાન સરકારી ફી અને સમયમર્યાદા digitalgujarat.gov.in પર ચકાસી શકાઈ નથી.',
      hi: 'आधिकारिक प्रमाण सूची (पिछले 10 वर्षों का निवास प्रमाण, तलाटी प्रमाण पत्र, पंचनामा, पुलिस स्टेशन NOC, चरित्र प्रमाण पत्र, शपथ पत्र, जन्म प्रमाण पत्र, पहचान व निवास प्रमाण) तथा Digital Gujarat / मामलतदार की जानकारी मोरबी और अहमदाबाद ज़िला कलेक्टर (.nic.in) पोर्टल से सीधे सत्यापित हैं। वर्तमान सरकारी शुल्क और समय-सीमा digitalgujarat.gov.in पर सत्यापित नहीं हो सकी।',
    },
    lastVerifiedDate: '2026-12-06',
    officialSources: [
      {
        sourceName: {
          en: 'Morbi District Collectorate (NIC Gujarat) — Domicile Certificate Proofs',
          gu: 'મોરબી જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — ડોમિસાઇલ પ્રમાણપત્ર પુરાવા',
          hi: 'मोरबी ज़िला कलेक्टर कार्यालय (NIC गुजरात) — डोमिसाइल प्रमाण पत्र प्रमाण',
        },
        url: 'https://morbi.nic.in/service/domicile-certificate/',
      },
      {
        sourceName: {
          en: 'Ahmedabad District Collectorate (NIC Gujarat) — Domicile Certificate',
          gu: 'અમદાવાદ જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — ડોમિસાઇલ પ્રમાણપત્ર',
          hi: 'अहमदाबाद ज़िला कलेक्टर कार्यालय (NIC गुजरात) — डोमिसाइल प्रमाण पत्र',
        },
        url: 'https://ahmedabad.nic.in/service/domicile-certificate/',
      },
    ],
    workflowClassification: 'B',
    workflowGuidance: {
      en: 'Remote digital form-filling assistance on Digital Gujarat is suitable only after you personally obtain local physical-verification records (such as Talati Certificate, Panchnamu, Police Station NOC/Character Certificate, and Affidavit where required by your Taluka) and enter your own portal OTPs.',
      gu: 'Digital Gujarat પર રિમોટ ઓનલાઈન ફોર્મ સહાય ત્યારે જ યોગ્ય છે જ્યારે તમે સ્થાનિક રૂબરૂ ચકાસણીના પુરાવા (તલાટી પ્રમાણપત્ર, પંચનામું, પોલીસ સ્ટેશન NOC/ચારિત્ર્ય પ્રમાણપત્ર અને સોગંદનામું) જાતે મેળવી લો અને પોર્ટલ OTP જાતે દાખલ કરો.',
      hi: 'Digital Gujarat पर रिमोट ऑनलाइन फॉर्म सहायता तभी उपयुक्त है जब आप स्थानीय भौतिक सत्यापन के प्रमाण (तलाटी प्रमाण पत्र, पंचनामा, पुलिस स्टेशन NOC/चरित्र प्रमाण पत्र और शपथ पत्र) स्वयं प्राप्त कर लें और पोर्टल OTP स्वयं दर्ज करें।',
    },
    unavailableWorkflowNote: {
      en: 'Obtaining Police NOC, Talati Panchnamu, notarized affidavits, or printing and submitting physical papers at Mamlatdar / Jan Seva Kendra counters is not available.',
      gu: 'પોલીસ NOC, તલાટી પંચનામું, નોટરાઇઝ્ડ સોગંદનામું મેળવવું કે મામલતદાર / જન સેવા કેન્દ્રમાં પ્રિન્ટ કરેલી ફાઇલ જમા કરવી ઉપલબ્ધ નથી.',
      hi: 'पुलिस NOC, तलाटी पंचनामा, नोटरी शपथ पत्र प्राप्त करना या मामलतदार / जन सेवा केंद्र में प्रिंट किए गए दस्तावेज़ जमा करना उपलब्ध नहीं है।',
    },
    eligibilityPoints: {
      en: [
        'Official Gujarat District NIC guidance specifies continuous residence proof of the last 10 years in Gujarat, or Domicile by Birth (with Birth Certificate), subject to local Mamlatdar verification.',
      ],
      gu: [
        'ગુજરાતના સત્તાવાર જિલ્લા NIC માર્ગદર્શન મુજબ ગુજરાતમાં છેલ્લા ૧૦ વર્ષના રહેઠાણનો પુરાવો અથવા જન્મના આધારે ડોમિસાઇલ (જન્મ પ્રમાણપત્ર સાથે) જરૂરી છે, જે સ્થાનિક મામલતદારની ચકાસણીને આધીન છે.',
      ],
      hi: [
        'गुजरात के आधिकारिक ज़िला NIC मार्गदर्शन के अनुसार गुजरात में पिछले 10 वर्षों का निवास प्रमाण या जन्म के आधार पर डोमिसाइल (जन्म प्रमाण पत्र के साथ) आवश्यक है, जो स्थानीय मामलतदार के सत्यापन के अधीन है।',
      ],
    },
    eligibilityOverview: {
      en: 'Residents of Gujarat meeting the 10-year continuous residence or domicile-by-birth conditions verified by the Taluka Mamlatdar Office.',
      gu: 'તાલુકા મામલતદાર કચેરી દ્વારા ચકાસાયેલ ૧૦ વર્ષના રહેઠાણ અથવા જન્મના આધારે ડોમિસાઇલ શરતો પૂર્ણ કરતા ગુજરાતના રહેવાસીઓ.',
      hi: 'तालुका मामलतदार कार्यालय द्वारा सत्यापित 10 वर्षों के निवास या जन्म के आधार पर डोमिसाइल शर्तों को पूरा करने वाले गुजरात के निवासी।',
    },
    documentsList: [
      {
        name: {
          en: 'Last 10 Years Residence Proof, Identity Proof & Resident Proof',
          gu: 'છેલ્લા ૧૦ વર્ષના રહેઠાણનો પુરાવો, ઓળખનો પુરાવો અને રહેઠાણ પુરાવો',
          hi: 'पिछले 10 वर्षों का निवास प्रमाण, पहचान प्रमाण और निवास प्रमाण',
        },
        whereToObtain: {
          en: 'Utility bills, property tax bills, Ration Card, Aadhaar, Election Card, or school/employment records covering the 10-year stay.',
          gu: '૧૦ વર્ષનો વસવાટ દર્શાવતા લાઇટ/ટેક્સ બિલ, રેશન કાર્ડ, આધાર, ચૂંટણી કાર્ડ અથવા શાળા/નોકરીના રેકોર્ડ.',
          hi: '10 वर्षों का निवास दर्शाने वाले बिजली/टैक्स बिल, राशन कार्ड, आधार, मतदाता कार्ड या विद्यालय/नौकरी रिकॉर्ड।',
        },
      },
      {
        name: {
          en: 'Talati Certificate, Panchnamu & Applicant Answer',
          gu: 'તલાટીનું પ્રમાણપત્ર, પંચનામું અને અરજદારનો જવાબ',
          hi: 'तलाटी प्रमाण पत्र, पंचनामा और आवेदक का बयान',
        },
        whereToObtain: {
          en: 'Obtained in person through your local Village Talati / Revenue Inspector / Mamlatdar Office.',
          gu: 'તમારા સ્થાનિક તલાટી / રેવન્યુ ઇન્સ્પેક્ટર / મામલતદાર કચેરીમાં રૂબરૂ પ્રક્રિયા દ્વારા મળે છે.',
          hi: 'आपके स्थानीय तलाटी / राजस्व निरीक्षक / मामलतदार कार्यालय में प्रत्यक्ष प्रक्रिया द्वारा प्राप्त होता है।',
        },
      },
      {
        name: {
          en: 'Police Station No Objection Certificate (NOC) & Character Certificate',
          gu: 'પોલીસ સ્ટેશનનું નો ઓબ્જેક્શન સર્ટિફિકેટ (NOC) અને ચારિત્ર્ય પ્રમાણપત્ર',
          hi: 'पुलिस स्टेशन का अनापत्ति प्रमाण पत्र (NOC) और चरित्र प्रमाण पत्र',
        },
        whereToObtain: {
          en: 'Issued after local police verification by your jurisdictional Gujarat Police Station.',
          gu: 'તમારા વિસ્તારના ગુજરાત પોલીસ સ્ટેશન દ્વારા ચકાસણી બાદ જારી કરવામાં આવે છે.',
          hi: 'आपके क्षेत्र के गुजरात पुलिस स्टेशन द्वारा सत्यापन के बाद जारी किया जाता है।',
        },
      },
      {
        name: {
          en: 'Birth Certificate (for Domicile by Birth), Parent’s Job/Business Proof (if applicable) & Affidavit',
          gu: 'જન્મ પ્રમાણપત્ર (જન્મ આધારિત ડોમિસાઇલ માટે), માતા-પિતાની નોકરી/વ્યવસાયનો પુરાવો (લાગુ પડે તો) અને સોગંદનામું',
          hi: 'जन्म प्रमाण पत्र (जन्म आधारित डोमिसाइल हेतु), माता-पिता की नौकरी/व्यवसाय प्रमाण (लागू होने पर) और शपथ पत्र',
        },
        whereToObtain: {
          en: 'Birth Certificate from Municipal/Gram Panchayat Registrar; employer/business records; locally executed Affidavit.',
          gu: 'મ્યુનિસિપલ/ગ્રામ પંચાયત રજિસ્ટ્રાર પાસેથી જન્મ પ્રમાણપત્ર; નોકરી/વ્યવસાય પુરાવો; સ્થાનિક સોગંદનામું.',
          hi: 'नगर पालिका/ग्राम पंचायत रजिस्ट्रार से जन्म प्रमाण पत्र; नियोक्ता/व्यवसाय प्रमाण; स्थानीय शपथ पत्र।',
        },
      },
    ],
    procedureSteps: {
      en: [
        'Contact us on WhatsApp first—we will explain the local physical-verification proofs (Talati Certificate, Panchnamu, Police NOC, 10-year proofs) you need to arrange in your taluka before online filing.',
        'Confirm our independent private assistance charge once your digital document scans are ready.',
        'We assist with completing the online application on Digital Gujarat.',
        'Complete any in-person Mamlatdar / Police verification and track your status online on Digital Gujarat.',
      ],
      gu: [
        'પહેલા WhatsApp પર સંપર્ક કરો — ઓનલાઈન અરજી પહેલાં તમારા તાલુકામાં તૈયાર કરવા પડતા રૂબરૂ પુરાવા (તલાટી પ્રમાણપત્ર, પંચનામું, પોલીસ NOC, ૧૦ વર્ષના પુરાવા) વિશે અમે સ્પષ્ટ માહિતી આપીશું.',
        'તમારા ડિજિટલ દસ્તાવેજો તૈયાર થયા બાદ અમારો સ્વતંત્ર ખાનગી સહાય ચાર્જ સમજી લો.',
        'અમે Digital Gujarat પર ઓનલાઈન ફોર્મ ભરવામાં સહાય કરીએ છીએ.',
        'મામલતદાર / પોલીસ દ્વારા જરૂરી રૂબરૂ ચકાસણી પૂર્ણ કરો અને Digital Gujarat પર સ્ટેટસ તપાસો.',
      ],
      hi: [
        'पहले WhatsApp पर संपर्क करें — ऑनलाइन आवेदन से पहले अपने तालुका में तैयार करने वाले स्थानीय प्रमाणों (तलाटी प्रमाण पत्र, पंचनामा, पुलिस NOC, 10 वर्ष के प्रमाण) की जानकारी हम पहले देंगे।',
        'डिजिटल दस्तावेज़ तैयार होने के बाद हमारा स्वतंत्र निजी सहायता शुल्क स्पष्ट रूप से जान लें।',
        'हम Digital Gujarat पर ऑनलाइन फॉर्म भरने में सहायता करते हैं।',
        'मामलतदार / पुलिस द्वारा आवश्यक भौतिक सत्यापन पूरा करें और Digital Gujarat पर स्थिति ट्रैक करें।',
      ],
    },
    statusTracking: {
      en: 'Track your application on digitalgujarat.gov.in using your Application Number, or call the Digital Gujarat Helpdesk at 1800-233-5500.',
      gu: 'digitalgujarat.gov.in પર તમારા અરજી નંબરથી સ્ટેટસ તપાસો, અથવા Digital Gujarat હેલ્પલાઇન 1800-233-5500 પર સંપર્ક કરો.',
      hi: 'digitalgujarat.gov.in पर अपने आवेदन संख्या से स्थिति ट्रैक करें, या Digital Gujarat हेल्पलाइन 1800-233-5500 पर संपर्क करें।',
    },
    officialPortal: {
      name: {
        en: 'Digital Gujarat Citizen Services Portal',
        gu: 'ડિજિટલ ગુજરાત સિટીઝન સર્વિસ પોર્ટલ (Digital Gujarat)',
        hi: 'डिजिटल गुजरात सिटिज़न सर्विसेज़ पोर्टल (Digital Gujarat)',
      },
      url: 'https://www.digitalgujarat.gov.in/',
    },
    verifiedGovernmentFee: null,
    verifiedProcessingTime: null,
    mayRequirePhysicalVisit: true,
    importantNotes: {
      en: [
        'Domicile Certificate applications commonly require physical Talati Panchnamu and Police verification in addition to online filing.',
        'The proof list above is sourced from the Morbi District Collectorate (NIC Gujarat) page; exact requirements in urban municipal vs rural taluka areas should be confirmed with your local Mamlatdar Office.',
      ],
      gu: [
        'ડોમિસાઇલ પ્રમાણપત્રમાં ઓનલાઈન અરજી ઉપરાંત સામાન્ય રીતે તલાટી પંચનામું અને પોલીસ ચકાસણી જરૂરી હોય છે.',
        'ઉપરની પુરાવાની યાદી મોરબી જિલ્લા કલેક્ટર (NIC ગુજરાત) પેજ પરથી લીધેલ છે; શહેરી અને ગ્રામ્ય વિસ્તાર મુજબ ચોક્કસ જરૂરિયાતો સ્થાનિક મામલતદાર કચેરીમાં ખાતરી કરવી.',
      ],
      hi: [
        'डोमिसाइल प्रमाण पत्र में ऑनलाइन आवेदन के साथ-साथ आमतौर पर तलाटी पंचनामा और पुलिस सत्यापन आवश्यक होता है।',
        'ऊपर दी गई प्रमाण सूची मोरबी ज़िला कलेक्टर (NIC गुजरात) पृष्ठ से ली गई है; शहरी और ग्रामीण क्षेत्रों के अनुसार सटीक नियम अपने स्थानीय मामलतदार कार्यालय से पुष्टि करें।',
      ],
    },
    keywords: [
      'domicile',
      'residence',
      'niwas',
      'rahethan',
      'gujarat domicile',
      'panchnamu',
      'ડોમિસાઇલ',
      'રહેઠાણ',
      'डोमिसाइल',
      'निवास',
    ],
  },
  {
    id: 'scholarship-applications',
    category: 'education',
    icon: 'scholarship',
    title: {
      en: 'Scholarship Applications',
      gu: 'શિષ્યવૃત્તિ અરજીઓ (Scholarship)',
      hi: 'छात्रवृत्ति आवेदन (Scholarship)',
    },
    shortDescription: {
      en: 'Remote form-filling assistance for National Scholarship Portal (NSP) and Digital Gujarat student scholarships.',
      gu: 'National Scholarship Portal (NSP) અને Digital Gujarat વિદ્યાર્થી શિષ્યવૃત્તિ અરજીઓ માટે ઓનલાઈન ફોર્મ સહાય.',
      hi: 'National Scholarship Portal (NSP) और Digital Gujarat छात्रवृत्ति आवेदनों के लिए ऑनलाइन फॉर्म सहायता।',
    },
    whatIsThisService: {
      en: 'Student scholarship applications are submitted online via the National Scholarship Portal (NSP — scholarships.gov.in) for Central schemes and via the Digital Gujarat Scholarship Portal for Gujarat State schemes. On NSP, students must first obtain a unique 14-digit One Time Registration (OTR) number valid for their entire academic career.',
      gu: 'વિદ્યાર્થી શિષ્યવૃત્તિ અરજીઓ કેન્દ્ર સરકારની યોજનાઓ માટે National Scholarship Portal (NSP — scholarships.gov.in) અને ગુજરાત રાજ્યની યોજનાઓ માટે Digital Gujarat પોર્ટલ પર ઓનલાઈન ભરવામાં આવે છે. NSP પર અરજી કરવા માટે સમગ્ર શૈક્ષણિક કારકિર્દી માટે માન્ય અનન્ય 14-અંકનો One Time Registration (OTR) નંબર ફરજિયાત છે.',
      hi: 'विद्यार्थी छात्रवृत्ति आवेदन केंद्रीय योजनाओं के लिए National Scholarship Portal (NSP — scholarships.gov.in) और गुजरात राज्य योजनाओं के लिए Digital Gujarat पोर्टल पर ऑनलाइन भरे जाते हैं। NSP पर आवेदन के लिए पूरे शैक्षणिक करियर हेतु मान्य अद्वितीय 14-अंकीय One Time Registration (OTR) संख्या अनिवार्य है।',
    },
    verificationStatus: 'partially-verified',
    verificationSummary: {
      en: 'National Scholarship Portal (NSP) 14-digit OTR requirement, Aadhaar/EID basis, Aadhaar Face Authentication via NSP OTR & AadhaarFaceRD Android apps, parent Aadhaar option for minors, and Fresh/Renewal OTR login & tracking were verified on scholarships.gov.in. Digital Gujarat State scholarship scheme rules and deadlines could not be independently verified because digitalgujarat.gov.in was unreachable.',
      gu: 'National Scholarship Portal (NSP) નો 14-અંકનો OTR નિયમ, આધાર/EID આધારિત નોંધણી, NSP OTR અને AadhaarFaceRD એપ દ્વારા આધાર ફેસ ઓથેન્ટિકેશન અને ફ્રેશ/રિન્યુઅલ લોગિન તથા ટ્રેકિંગ scholarships.gov.in પરથી ચકાસવામાં આવ્યા છે. digitalgujarat.gov.in ઉપલબ્ધ ન હોવાથી ગુજરાત રાજ્યની શિષ્યવૃત્તિ યોજનાઓની વિગતો અને તારીખો સ્વતંત્ર રીતે ચકાસી શકાઈ નથી.',
      hi: 'National Scholarship Portal (NSP) का 14-अंकीय OTR नियम, आधार/EID आधारित पंजीकरण, NSP OTR व AadhaarFaceRD ऐप द्वारा आधार फेस ऑथेंटिकेशन और फ्रेश/रिन्यूअल लॉगिन व ट्रैकिंग scholarships.gov.in से सत्यापित हैं। digitalgujarat.gov.in न खुल पाने के कारण गुजरात राज्य छात्रवृत्ति योजनाओं के नियम व अंतिम तिथियाँ स्वतंत्र रूप से सत्यापित नहीं हो सकीं।',
    },
    lastVerifiedDate: '2026-12-06',
    officialSources: [
      {
        sourceName: {
          en: 'National Scholarship Portal (NSP) — Official Students Portal',
          gu: 'નેશનલ સ્કોલરશીપ પોર્ટલ (NSP) — સત્તાવાર વિદ્યાર્થી પોર્ટલ',
          hi: 'नेशनल स्कॉलरशिप पोर्टल (NSP) — आधिकारिक छात्र पोर्टल',
        },
        url: 'https://scholarships.gov.in/Students',
      },
    ],
    workflowClassification: 'B',
    workflowGuidance: {
      en: 'Remote digital form assistance is suitable after the student personally generates their 14-digit NSP OTR via Aadhaar Face Authentication on their own Android smartphone (using NSP OTR & AadhaarFaceRD apps), enters their own OTPs/password directly, and handles school/college verification.',
      gu: 'વિદ્યાર્થી પોતાના એન્ડ્રોઇડ ફોન પર NSP OTR અને AadhaarFaceRD એપ દ્વારા આધાર ફેસ ઓથેન્ટિકેશન કરીને 14-અંકનો OTR નંબર જાતે મેળવી લે, OTP/પાસવર્ડ જાતે દાખલ કરે અને શાળા/કોલેજ ચકાસણી પૂર્ણ કરે ત્યારબાદ રિમોટ ઓનલાઈન ફોર્મ સહાય યોગ્ય છે.',
      hi: 'जब विद्यार्थी अपने एंड्रॉयड फ़ोन पर NSP OTR और AadhaarFaceRD ऐप के ज़रिए आधार फेस ऑथेंटिकेशन से 14-अंकीय OTR संख्या स्वयं प्राप्त कर ले, OTP/पासवर्ड स्वयं दर्ज करे और संस्थान सत्यापन पूरा करे, तब रिमोट ऑनलाइन फॉर्म सहायता उपयुक्त है।',
    },
    unavailableWorkflowNote: {
      en: 'Unavailable workflows: Completing Aadhaar Face Authentication on a student’s behalf (must be done personally on the student’s/parent’s Android phone) and printing physical application copies for college submission (we do not have a printer).',
      gu: 'અનુપલબ્ધ સેવાઓ: વિદ્યાર્થી વતી આધાર ફેસ ઓથેન્ટિકેશન કરવું (વિદ્યાર્થી/વાલીના એન્ડ્રોઇડ ફોન પર જાતે કરવું ફરજિયાત છે) અને કોલેજમાં જમા કરવા માટે ફોર્મ પ્રિન્ટ આપવું (અમારી પાસે પ્રિન્ટર નથી).',
      hi: 'अनुपलब्ध सेवाएँ: विद्यार्थी की ओर से आधार फेस ऑथेंटिकेशन करना (विद्यार्थी/अभिभावक के एंड्रॉयड फ़ोन पर स्वयं करना अनिवार्य है) और कॉलेज में जमा करने के लिए प्रिंटआउट देना (हमारे पास प्रिंटर नहीं है)।',
    },
    eligibilityPoints: {
      en: [
        'One Time Registration (OTR) is mandatory on NSP; only one 14-digit OTR ID is permitted per student for their entire academic career.',
        'Minor students without an individual Aadhaar may register on NSP using a parent or legal guardian’s Aadhaar (maximum 2 OTRs per parent/guardian).',
        'On NSP, students may apply for one merit-based scheme and one or more welfare-based schemes subject to each scheme’s specific criteria.',
      ],
      gu: [
        'NSP પર One Time Registration (OTR) ફરજિયાત છે; દરેક વિદ્યાર્થી માટે સમગ્ર શૈક્ષણિક કારકિર્દી દરમિયાન માત્ર એક જ 14-અંકનો OTR ID માન્ય છે.',
        'વ્યક્તિગત આધાર ન ધરાવતા સગીર વિદ્યાર્થીઓ માતા-પિતા કે કાયદેસરના વાલીના આધારથી NSP પર નોંધણી કરી શકે છે (વાલી દીઠ મહત્તમ ૨ OTR).',
        'NSP પર વિદ્યાર્થીઓ યોજનાની પાત્રતા મુજબ એક મેરિટ આધારિત અને એક કે વધુ કલ્યાણકારી શિષ્યવૃત્તિ યોજનાઓ માટે અરજી કરી શકે છે.',
      ],
      hi: [
        'NSP पर One Time Registration (OTR) अनिवार्य है; प्रत्येक विद्यार्थी के लिए पूरे शैक्षणिक करियर में केवल एक ही 14-अंकीय OTR ID मान्य है।',
        'बिना व्यक्तिगत आधार वाले नाबालिग विद्यार्थी माता-पिता या कानूनी अभिभावक के आधार से NSP पर पंजीकरण कर सकते हैं (प्रति अभिभावक अधिकतम 2 OTR)।',
        'NSP पर विद्यार्थी योजना की पात्रता के अनुसार एक मेरिट-आधारित और एक या अधिक कल्याणकारी छात्रवृत्ति योजनाओं के लिए आवेदन कर सकते हैं।',
      ],
    },
    eligibilityOverview: {
      en: 'Students enrolled in eligible schools, colleges, or universities meeting the specific Central (NSP) or Gujarat State (Digital Gujarat) scholarship scheme rules.',
      gu: 'કેન્દ્ર (NSP) અથવા ગુજરાત રાજ્ય (Digital Gujarat) શિષ્યવૃત્તિ યોજનાની શરતો પૂર્ણ કરતા માન્ય શાળા, કોલેજ કે યુનિવર્સિટીના વિદ્યાર્થીઓ.',
      hi: 'केंद्रीय (NSP) या गुजरात राज्य (Digital Gujarat) छात्रवृत्ति योजना की शर्तें पूरी करने वाले मान्यता प्राप्त स्कूल, कॉलेज या विश्वविद्यालय के छात्र।',
    },
    documentsList: [
      {
        name: {
          en: 'Aadhaar Number (or Aadhaar EID / Parent’s Aadhaar for eligible minors) & Active Mobile Number (NSP OTR)',
          gu: 'આધાર નંબર (અથવા આધાર EID / સગીર માટે વાલીનો આધાર) અને સક્રિય મોબાઈલ નંબર (NSP OTR)',
          hi: 'आधार संख्या (या आधार EID / नाबालिग हेतु अभिभावक का आधार) और सक्रिय मोबाइल नंबर (NSP OTR)',
        },
        whereToObtain: {
          en: 'UIDAI Aadhaar record with demographic details matching academic records; Android smartphone with NSP OTR & AadhaarFaceRD apps for face authentication.',
          gu: 'શાળાના રેકોર્ડ સાથે મેળ ખાતો UIDAI આધાર રેકોર્ડ; ફેસ ઓથેન્ટિકેશન માટે NSP OTR અને AadhaarFaceRD એપ સાથે એન્ડ્રોઇડ ફોન.',
          hi: 'शैक्षणिक रिकॉर्ड से मेल खाता UIDAI आधार रिकॉर्ड; फेस ऑथेंटिकेशन हेतु NSP OTR व AadhaarFaceRD ऐप वाला एंड्रॉयड स्मार्टफ़ोन।',
        },
      },
      {
        name: {
          en: 'Scheme-Specific Documents (Marksheets, Income/Caste Certificate, Bank Details — depends on chosen scheme)',
          gu: 'યોજના મુજબના દસ્તાવેજો (માર્કશીટ, આવક/જાતિ પ્રમાણપત્ર, બેંક વિગતો — પસંદ કરેલી યોજના મુજબ)',
          hi: 'योजना-विशेष दस्तावेज़ (अंकतालिका, आय/जाति प्रमाण पत्र, बैंक विवरण — चुनी गई योजना के अनुसार)',
        },
        whereToObtain: {
          en: 'Check the exact scheme specification on scholarships.gov.in ("Schemes on NSP") or Digital Gujarat before applying.',
          gu: 'અરજી કરતા પહેલા scholarships.gov.in ("Schemes on NSP") અથવા Digital Gujarat પર ચોક્કસ યોજનાની શરતો તપાસો.',
          hi: 'आवेदन से पहले scholarships.gov.in ("Schemes on NSP") या Digital Gujarat पर संबंधित योजना के नियम जाँचें।',
        },
      },
    ],
    procedureSteps: {
      en: [
        'Message us on WhatsApp with your course details and whether you are applying on NSP or Digital Gujarat.',
        'For NSP: register for OTR and personally complete Aadhaar Face Authentication using the NSP OTR and AadhaarFaceRD apps on your Android smartphone to receive your 14-digit OTR ID.',
        'Confirm our independent private assistance charge; we then assist with filling out the Fresh or Renewal scholarship form.',
        'Keep the digital PDF copy for your school/college nodal officer verification and track status via your portal login.',
      ],
      gu: [
        'તમારા અભ્યાસક્રમની વિગતો અને NSP કે Digital Gujarat પૈકી કયા પોર્ટલ પર અરજી કરવી છે તે WhatsApp પર જણાવો.',
        'NSP માટે: OTR નોંધણી કરો અને 14-અંકનો OTR ID મેળવવા તમારા એન્ડ્રોઇડ ફોન પર NSP OTR તથા AadhaarFaceRD એપ દ્વારા આધાર ફેસ ઓથેન્ટિકેશન જાતે પૂર્ણ કરો.',
        'અમારો સ્વતંત્ર સહાય ચાર્જ સમજી લો; ત્યારબાદ અમે ફ્રેશ કે રિન્યુઅલ ફોર્મ ભરવામાં સહાય કરીએ છીએ.',
        'શાળા/કોલેજના નોડલ ઓફિસરની ચકાસણી માટે ડિજિટલ PDF સાચવી રાખો અને પોર્ટલ લોગિનથી સ્ટેટસ તપાસો.',
      ],
      hi: [
        'अपने पाठ्यक्रम का विवरण और NSP या Digital Gujarat में से किस पोर्टल पर आवेदन करना है, WhatsApp पर बताएँ।',
        'NSP के लिए: OTR पंजीकरण करें और 14-अंकीय OTR ID पाने के लिए अपने एंड्रॉयड फ़ोन पर NSP OTR तथा AadhaarFaceRD ऐप द्वारा आधार फेस ऑथेंटिकेशन स्वयं पूरा करें।',
        'हमारा स्वतंत्र सहायता शुल्क जान लें; इसके बाद हम फ्रेश या रिन्यूअल फॉर्म भरने में सहायता करते हैं।',
        'विद्यालय/कॉलेज के नोडल अधिकारी के सत्यापन हेतु डिजिटल PDF सुरक्षित रखें और पोर्टल लॉगिन से स्थिति ट्रैक करें।',
      ],
    },
    statusTracking: {
      en: 'Log in to scholarships.gov.in with your 14-digit OTR ID and password to check Fresh or Renewal scholarship status, or check Digital Gujarat for state schemes.',
      gu: 'ફ્રેશ કે રિન્યુઅલ શિષ્યવૃત્તિનું સ્ટેટસ જોવા scholarships.gov.in પર તમારા 14-અંકના OTR ID અને પાસવર્ડથી લોગિન કરો, અથવા રાજ્યની યોજનાઓ માટે Digital Gujarat તપાસો.',
      hi: 'फ्रेश या रिन्यूअल छात्रवृत्ति की स्थिति देखने के लिए scholarships.gov.in पर अपने 14-अंकीय OTR ID और पासवर्ड से लॉगिन करें, या राज्य योजनाओं के लिए Digital Gujarat देखें।',
    },
    officialPortal: {
      name: {
        en: 'National Scholarship Portal (NSP)',
        gu: 'નેશનલ સ્કોલરશીપ પોર્ટલ (NSP)',
        hi: 'नेशनल स्कॉलरशिप पोर्टल (NSP)',
      },
      url: 'https://scholarships.gov.in/Students',
    },
    verifiedGovernmentFee: null,
    verifiedProcessingTime: null,
    mayRequirePhysicalVisit: true,
    importantNotes: {
      en: [
        'Merely generating an NSP Reference Number or OTR ID does not mean a scholarship application has been submitted—you must log in and submit the scheme form.',
        'Ensure your Aadhaar biometric lock is unlocked during NSP Aadhaar Face Authentication, and confirm institute-level verification deadlines directly with your college/school.',
        'Digital Gujarat State scholarship deadlines and scheme rules could not be directly verified online; check digitalgujarat.gov.in or your institute notice board.',
      ],
      gu: [
        'માત્ર NSP રેફરન્સ નંબર કે OTR ID બનાવવાથી શિષ્યવૃત્તિની અરજી થઈ જતી નથી — લોગિન કરીને યોજનાનું ફોર્મ સબમિટ કરવું ફરજિયાત છે.',
        'NSP આધાર ફેસ ઓથેન્ટિકેશન વખતે આધાર બાયોમેટ્રિક અનલોક હોવું જરૂરી છે અને સંસ્થાકીય ચકાસણીની અંતિમ તારીખ કોલેજ/શાળામાં ખાતરી કરવી.',
        'Digital Gujarat રાજ્ય શિષ્યવૃત્તિના નિયમો અને તારીખો સીધી ઓનલાઈન ચકાસી શકાઈ નથી; digitalgujarat.gov.in અથવા તમારી સંસ્થાના નોટિસ બોર્ડ પર ખાતરી કરો.',
      ],
      hi: [
        'केवल NSP संदर्भ संख्या या OTR ID बनाने से छात्रवृत्ति आवेदन जमा नहीं होता — लॉगिन करके योजना का फॉर्म सबमिट करना अनिवार्य है।',
        'NSP आधार फेस ऑथेंटिकेशन के समय आधार बायोमेट्रिक अनलॉक होना चाहिए और संस्थान सत्यापन की अंतिम तिथि अपने स्कूल/कॉलेज से पुष्टि करें।',
        'Digital Gujarat राज्य छात्रवृत्ति के नियम और तिथियाँ सीधे ऑनलाइन सत्यापित नहीं हो सकीं; digitalgujarat.gov.in या अपने संस्थान से पुष्टि करें।',
      ],
    },
    keywords: [
      'scholarship',
      'nsp',
      'otr',
      'face authentication',
      'digital gujarat',
      'student',
      'post matric',
      'શિષ્યવૃત્તિ',
      'छात्रवृत्ति',
    ],
  },
  {
    id: 'govt-job-applications',
    category: 'employment',
    icon: 'jobs',
    title: {
      en: 'Government Job Applications',
      gu: 'સરકારી નોકરીના ઓનલાઈન ફોર્મ',
      hi: 'सरकारी नौकरी के ऑनलाइन फॉर्म',
    },
    shortDescription: {
      en: 'Remote digital form-filling assistance for OJAS, GSSSB, GPSC, and other official recruitment portals.',
      gu: 'OJAS, GSSSB, GPSC અને અન્ય સત્તાવાર સરકારી ભરતી પોર્ટલ માટે રિમોટ ઓનલાઈન ફોર્મ સહાય.',
      hi: 'OJAS, GSSSB, GPSC और अन्य आधिकारिक सरकारी भर्ती पोर्टल के लिए रिमोट ऑनलाइन फॉर्म सहायता।',
    },
    whatIsThisService: {
      en: 'Online recruitment applications for Gujarat State boards and commissions—such as OJAS (Online Job Application System), GSSSB (Gujarat Subordinate Services Selection Board), and GPSC (Gujarat Public Service Commission)—are submitted against official recruitment advertisements published by each board.',
      gu: 'ગુજરાત રાજ્યના વિવિધ ભરતી બોર્ડ અને આયોગ — જેમ કે OJAS (ઓનલાઈન જોબ એપ્લિકેશન સિસ્ટમ), GSSSB (ગુજરાત ગૌણ સેવા પસંદગી મંડળ) અને GPSC (ગુજરાત જાહેર સેવા આયોગ) — ની ઓનલાઈન નોકરી અરજીઓ દરેક બોર્ડની સત્તાવાર જાહેરાત મુજબ ભરવામાં આવે છે.',
      hi: 'गुजरात राज्य के भर्ती बोर्डों और आयोगों — जैसे OJAS (ऑनलाइन जॉब एप्लीकेशन सिस्टम), GSSSB (गुजरात अधीनस्थ सेवा चयन बोर्ड) और GPSC (गुजरात लोक सेवा आयोग) — के ऑनलाइन आवेदन प्रत्येक बोर्ड की आधिकारिक भर्ती अधिसूचना के अनुसार भरे जाते हैं।',
    },
    verificationStatus: 'verification-unavailable',
    verificationSummary: {
      en: 'Official requirements could not be independently verified. Please consult the relevant government department (OJAS, GSSSB, or GPSC) because ojas.gujarat.gov.in, gsssb.gujarat.gov.in, and gpsc.gujarat.gov.in could not be directly accessed during verification.',
      gu: 'સત્તાવાર જરૂરિયાતોની સ્વતંત્ર રીતે ખાતરી થઈ શકી નથી. ojas.gujarat.gov.in, gsssb.gujarat.gov.in અને gpsc.gujarat.gov.in સીધા ખુલી શક્યા ન હોવાથી કૃપા કરીને સંબંધિત સરકારી વિભાગ (OJAS, GSSSB અથવા GPSC) નો સંપર્ક કરો.',
      hi: 'आधिकारिक आवश्यकताओं की स्वतंत्र रूप से पुष्टि नहीं हो सकी। ojas.gujarat.gov.in, gsssb.gujarat.gov.in और gpsc.gujarat.gov.in सीधे न खुल पाने के कारण कृपया संबंधित सरकारी विभाग (OJAS, GSSSB या GPSC) से परामर्श करें।',
    },
    lastVerifiedDate: '2026-12-06',
    officialSources: [
      {
        sourceName: {
          en: 'Vadodara District Collectorate (NIC Gujarat) — OJAS Listing',
          gu: 'વડોદરા જિલ્લા કલેક્ટર કચેરી (NIC ગુજરાત) — OJAS સેવા યાદી',
          hi: 'वडोदरा ज़िला कलेक्टर कार्यालय (NIC गुजरात) — OJAS सेवा सूची',
        },
        url: 'https://vadodara.nic.in/services/',
      },
      {
        sourceName: {
          en: 'OJAS Gujarat Official Portal',
          gu: 'OJAS ગુજરાત સત્તાવાર પોર્ટલ',
          hi: 'OJAS गुजरात आधिकारिक पोर्टल',
        },
        url: 'https://ojas.gujarat.gov.in/',
      },
      {
        sourceName: {
          en: 'GPSC Gujarat Official Portal',
          gu: 'GPSC ગુજરાત સત્તાવાર પોર્ટલ',
          hi: 'GPSC गुजरात आधिकारिक पोर्टल',
        },
        url: 'https://gpsc.gujarat.gov.in/',
      },
      {
        sourceName: {
          en: 'GSSSB Gujarat Official Portal',
          gu: 'GSSSB ગુજરાત સત્તાવાર પોર્ટલ',
          hi: 'GSSSB गुजरात आधिकारिक पोर्टल',
        },
        url: 'https://gsssb.gujarat.gov.in/',
      },
    ],
    workflowClassification: 'A',
    workflowGuidance: {
      en: 'Suitable for remote digital assistance using a laptop and digital document scans (preparing photo/signature files and filling online forms per the official advertisement), while you enter your own OTPs/passwords and pay any official exam fee directly.',
      gu: 'સત્તાવાર જાહેરાત મુજબ ડિજિટલ ફોટો/સહી તૈયાર કરીને લેપટોપ દ્વારા ઓનલાઈન ફોર્મ ભરવાની રિમોટ ડિજિટલ સહાય માટે યોગ્ય છે, જ્યારે OTP/પાસવર્ડ અને સત્તાવાર પરીક્ષા ફી તમારે જાતે ભરવાની રહેશે.',
      hi: 'आधिकारिक विज्ञापन के अनुसार डिजिटल फ़ोटो/हस्ताक्षर तैयार कर लैपटॉप से ऑनलाइन फॉर्म भरने की रिमोट डिजिटल सहायता के लिए उपयुक्त है, जबकि OTP/पासवर्ड और आधिकारिक परीक्षा शुल्क आपको स्वयं भरने होंगे।',
    },
    unavailableWorkflowNote: {
      en: 'Physical printing of application receipts, hall tickets, or offline Post Office fee challans is not available (we do not have a printer or physical centre).',
      gu: 'અરજી રસીદ, કોલ લેટર કે ઓફલાઇન પોસ્ટ ઓફિસ ફી ચલણની પ્રિન્ટ આપવાની સેવા ઉપલબ્ધ નથી (અમારી પાસે પ્રિન્ટર કે ભૌતિક કેન્દ્ર નથી).',
      hi: 'आवेदन रसीद, प्रवेश पत्र या ऑफ़लाइन डाकघर शुल्क चालान का प्रिंटआउट उपलब्ध नहीं है (हमारे पास प्रिंटर या भौतिक केंद्र नहीं है)।',
    },
    eligibilityPoints: null,
    eligibilityOverview: {
      en: 'Official requirements could not be independently verified. Please consult the relevant government department (OJAS, GSSSB, GPSC, or the respective recruitment notification) for exact age limits, educational qualifications, category relaxations, and closing dates.',
      gu: 'સત્તાવાર જરૂરિયાતોની સ્વતંત્ર રીતે ખાતરી થઈ શકી નથી. ચોક્કસ વયમર્યાદા, શૈક્ષણિક લાયકાત, અનામત છૂટછાટ અને અંતિમ તારીખ માટે કૃપા કરીને સંબંધિત સરકારી વિભાગ (OJAS, GSSSB, GPSC અથવા સત્તાવાર જાહેરાત) નો સંપર્ક કરો.',
      hi: 'आधिकारिक आवश्यकताओं की स्वतंत्र रूप से पुष्टि नहीं हो सकी। सटीक आयु सीमा, शैक्षणिक योग्यता, श्रेणी छूट और अंतिम तिथि के लिए कृपया संबंधित सरकारी विभाग (OJAS, GSSSB, GPSC या आधिकारिक अधिसूचना) से परामर्श करें।',
    },
    documentsList: null,
    procedureSteps: {
      en: [
        'Share the official advertisement number / recruitment notification PDF with us on WhatsApp so we can verify every requirement directly from that official notification.',
        'Confirm our independent private assistance charge before starting.',
        'We assist with preparing digital photo/signature files and filling out the online recruitment form (official exam fee, if applicable, is paid directly on the official portal).',
        'Review your filled preview carefully before final confirmation and save your digital Application / Confirmation Number.',
      ],
      gu: [
        'WhatsApp પર સત્તાવાર ભરતી જાહેરાત નંબર અથવા PDF શેર કરો જેથી અમે તે જાહેરાત મુજબ દરેક જરૂરિયાત તપાસી શકીએ.',
        'કામ શરૂ કરતા પહેલા અમારો સ્વતંત્ર ખાનગી સહાય ચાર્જ સ્પષ્ટ સમજી લો.',
        'અમે ડિજિટલ ફોટો/સહી તૈયાર કરવામાં અને ઓનલાઈન ફોર્મ ભરવામાં સહાય કરીએ છીએ (લાગુ પડતી સરકારી પરીક્ષા ફી સીધી સત્તાવાર પોર્ટલ પર ભરવાની રહેશે).',
        'અંતિમ કન્ફર્મેશન પહેલા ફોર્મનો પ્રિવ્યુ ધ્યાનથી ચકાસો અને ડિજિટલ એપ્લિકેશન / કન્ફર્મેશન નંબર સાચવી રાખો.',
      ],
      hi: [
        'WhatsApp पर आधिकारिक भर्ती विज्ञापन संख्या या PDF साझा करें ताकि हम उस अधिसूचना के अनुसार सभी ज़रूरतें जाँच सकें।',
        'शुरू करने से पहले हमारा स्वतंत्र निजी सहायता शुल्क स्पष्ट रूप से जान लें।',
        'हम डिजिटल फ़ोटो/हस्ताक्षर तैयार करने और ऑनलाइन फॉर्म भरने में सहायता करते हैं (लागू आधिकारिक परीक्षा शुल्क सीधे आधिकारिक पोर्टल पर देय होगा)।',
        'अंतिम पुष्टि से पहले फॉर्म का प्रीव्यू ध्यान से जाँचें और अपना डिजिटल आवेदन / कन्फर्मेशन नंबर सुरक्षित रखें।',
      ],
    },
    statusTracking: {
      en: 'Track application confirmation, fee status, and call letters directly on the respective official portal (ojas.gujarat.gov.in, gpsc.gujarat.gov.in, or gsssb.gujarat.gov.in) using your Confirmation Number and Date of Birth.',
      gu: 'તમારા કન્ફર્મેશન નંબર અને જન્મ તારીખથી સંબંધિત સત્તાવાર પોર્ટલ (ojas.gujarat.gov.in, gpsc.gujarat.gov.in અથવા gsssb.gujarat.gov.in) પર અરજી અને કોલ લેટરનું સ્ટેટસ તપાસો.',
      hi: 'अपने कन्फर्मेशन नंबर और जन्म तिथि से संबंधित आधिकारिक पोर्टल (ojas.gujarat.gov.in, gpsc.gujarat.gov.in या gsssb.gujarat.gov.in) पर आवेदन और प्रवेश पत्र की स्थिति देखें।',
    },
    officialPortal: {
      name: {
        en: 'OJAS Gujarat Recruitment Portal',
        gu: 'OJAS ગુજરાત ભરતી પોર્ટલ',
        hi: 'OJAS गुजरात भर्ती पोर्टल',
      },
      url: 'https://ojas.gujarat.gov.in/',
    },
    verifiedGovernmentFee: null,
    verifiedProcessingTime: null,
    mayRequirePhysicalVisit: false,
    importantNotes: {
      en: [
        'Every recruitment board (OJAS, GSSSB, GPSC) publishes its own eligibility, category fee exemptions, and document specifications in each official advertisement.',
        'We provide online form-filling assistance only—we never promise job selection, exam results, or government recruitment outcomes.',
      ],
      gu: [
        'દરેક ભરતી બોર્ડ (OJAS, GSSSB, GPSC) તેની દરેક સત્તાવાર જાહેરાતમાં અલગ પાત્રતા, ફી માફી અને દસ્તાવેજ નિયમો જાહેર કરે છે.',
        'અમે માત્ર ઓનલાઈન ફોર્મ ભરવામાં સહાય કરીએ છીએ — નોકરી કે પરીક્ષાના પરિણામની કોઈ ખાતરી આપતા નથી.',
      ],
      hi: [
        'प्रत्येक भर्ती बोर्ड (OJAS, GSSSB, GPSC) अपनी हर आधिकारिक अधिसूचना में अलग पात्रता, शुल्क छूट और दस्तावेज़ नियम जारी करता है।',
        'हम केवल ऑनलाइन फॉर्म भरने में सहायता करते हैं — नौकरी चयन या परीक्षा परिणाम का कोई दावा नहीं करते।',
      ],
    },
    keywords: [
      'job',
      'recruitment',
      'ojas',
      'gsssb',
      'gpsc',
      'otr',
      'bharti',
      'exam',
      'નોકરી',
      'ભરતી',
      'नौकरी',
      'भर्ती',
    ],
  },
];
