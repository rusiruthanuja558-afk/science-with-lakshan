import { ExploreLesson, ExploreQuestion, SubjectMeta } from '../types/platform';

export const SUBJECT_CATALOG: SubjectMeta[] = [
  {
    id: 'biology',
    titleEn: 'Biology',
    titleSi: 'ජීව විද්‍යාව',
    taglineSi: 'සෛලය, ජීව ක්‍රියාවලි, ප්‍රභාසංශ්ලේෂණය, ප්‍රවේණිය සහ ජෛවගෝලය',
    overviewSi:
      'ශ්‍රී ලංකා සාමාන්‍ය පෙළ විද්‍යාව නිල විෂය නිර්දේශයට (NIE 10 හා 11 ශ්‍රේණි) අනුව ජීව විද්‍යා ඒකක 10ක් පැහැදිලි සිංහල පැහැදිලි කිරීම්, රූප සටහන්, නිර්වචන සහ MCQ ප්‍රශ්න සමඟ අධ්‍යයනය කරන්න.',
    accentHex: '#2196D2',
    accentLightClass: 'bg-[#F0F9FF]',
    accentTextClass: 'text-[#2196D2]',
    accentBorderClass: 'border-[#DDF2FF]',
    accentBadgeBgClass: 'bg-gradient-to-r from-[#0EA5E9] to-[#2196D2]',
    route: '/explore-science/biology',
  },
  {
    id: 'chemistry',
    titleEn: 'Chemistry',
    titleSi: 'රසායන විද්‍යාව',
    taglineSi: 'පරමාණුක ව්‍යුහය, රසායනික බන්ධන, ප්‍රතික්‍රියා ශීඝ්‍රතාවය සහ කාබනික රසායනය',
    overviewSi:
      '10 හා 11 ශ්‍රේණි රසායන විද්‍යා ඒකක 9ක් — ද්‍රව්‍යයේ ව්‍යුහයේ සිට ප්‍රමාණාත්මක රසායනය, මිශ්‍රණ, ලෝහ නිස්සාරණය සහ කාබනික රසායනය දක්වා නිල විෂය නිර්දේශය අනුව.',
    accentHex: '#2196D2',
    accentLightClass: 'bg-[#F0F9FF]',
    accentTextClass: 'text-[#2196D2]',
    accentBorderClass: 'border-[#DDF2FF]',
    accentBadgeBgClass: 'bg-gradient-to-r from-[#2196D2] to-[#38BDF8]',
    route: '/explore-science/chemistry',
  },
  {
    id: 'physics',
    titleEn: 'Physics',
    titleSi: 'භෞතික විද්‍යාව',
    taglineSi: 'චලිතය, බල, ධාරා විද්‍යුතය, තරංග, ප්‍රකාශ විද්‍යාව සහ ඉලෙක්ට්‍රොනික විද්‍යාව',
    overviewSi:
      '10 හා 11 ශ්‍රේණි භෞතික විද්‍යා ඒකක 16ක් (තාරකා විද්‍යා හා අභ්‍යවකාශ නිරීක්ෂණ ඒකකය ඇතුළුව) සූත්‍ර, ප්‍රස්තාර, රූප සටහන් සහ ගණනය කිරීමේ ප්‍රශ්න සමඟ.',
    accentHex: '#0284C7',
    accentLightClass: 'bg-[#F0F9FF]',
    accentTextClass: 'text-[#0284C7]',
    accentBorderClass: 'border-[#DDF2FF]',
    accentBadgeBgClass: 'bg-gradient-to-r from-[#0284C7] to-[#38BDF8]',
    route: '/explore-science/physics',
  },
];

/**
 * Verified official Sri Lankan G.C.E. O/L Science syllabus units
 * aligned with the National Institute of Education (NIE) Grade 10 (20 units)
 * and Grade 11 (15 units) curriculum = 35 total units.
 * Video URLs and PDF URLs are intentionally left empty until added by the teacher in Admin Dashboard.
 */
export const OL_SYLLABUS_LESSONS: ExploreLesson[] = [
  // =========================================================================
  // BIOLOGY — ජීව විද්‍යාව (Grade 10: 6 units + Grade 11: 4 units = 10 units)
  // =========================================================================
  {
    id: 'bio-g10-u01',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 1,
    titleEn: 'Chemical Basis of Life',
    titleSi: 'ජීවයේ රසායනික පදනම',
    summarySi:
      'සජීවී පදාර්ථය ගොඩනැගෙන ප්‍රධාන මූලද්‍රව්‍ය (C, H, O, N) සහ කාබොහයිඩ්‍රේට, ප්‍රෝටීන, ලිපිඩ, න්‍යෂ්ටික අම්ල යන ජෛව අණු හා ජලය, ඛනිජ ලවණ, විටමින් පිළිබඳව අධ්‍යයනය කෙරේ.',
    explanationSi:
      'සජීවී දේහවල ප්‍රධාන වශයෙන් අඩංගු මූලද්‍රව්‍ය වන්නේ කාබන් (C), හයිඩ්‍රජන් (H), ඔක්සිජන් (O) සහ නයිට්‍රජන් (N) ය. කාබොහයිඩ්‍රේට ශක්ති ප්‍රභවයක් ලෙසත්, ප්‍රෝටීන වර්ධනය, අලුත්වැඩියාව සහ එන්සයිම ලෙසත්, ලිපිඩ ශක්ති සංචිත හා සෛල පටල තැනීමටත්, න්‍යෂ්ටික අම්ල (DNA/RNA) ප්‍රවේණික තොරතුරු ගබඩා කිරීමටත් වැදගත් වේ. ජලයේ ඉහළ විශිෂ්ට තාප ධාරිතාව සහ ද්‍රාවක ගුණය ජීවයට අත්‍යවශ්‍ය වේ.',
    definitions: [
      {
        termEn: 'Carbohydrates',
        termSi: 'කාබොහයිඩ්‍රේට',
        definitionSi: 'C, H සහ O යන මූලද්‍රව්‍යවලින් සෑදුණු (H:O = 2:1) ජීවීන්ගේ ප්‍රධාන ශක්ති ප්‍රභවය වන කාබනික සංයෝග කාණ්ඩයයි.',
      },
      {
        termEn: 'Enzymes',
        termSi: 'එන්සයිම',
        definitionSi: 'සජීවී සෛල තුළ සිදුවන ජෛව රසායනික ප්‍රතික්‍රියාවල ශීඝ්‍රතාවය වැඩි කරන ප්‍රෝටීනමය ජෛව උත්ප්‍රේරක වේ.',
      },
      {
        termEn: 'Monosaccharides',
        termSi: 'මොනොසැකරයිඩ',
        definitionSi: 'කාබොහයිඩ්‍රේටවල සරලම ඒකක වේ (උදා: ග්ලූකෝස්, ෆෘක්ටෝස්, ගැලැක්ටෝස්).',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'bio-g10-u06',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 6,
    titleEn: 'Structure and Functions of Plant and Animal Cell',
    titleSi: 'ශාක සෛලය හා සත්ත්ව සෛලයේ ව්‍යුහය හා කෘත්‍යය',
    summarySi:
      'සෛල වාදය, ශාක හා සත්ත්ව සෛලවල ව්‍යුහාත්මක වෙනස්කම් සහ මයිටොකොන්ඩ්‍රියා, හරිතලව, න්‍යෂ්ටිය, රයිබොසෝම ආදී ඉන්ද්‍රියිකාවල කෘත්‍යයන් හඳුනා ගනී.',
    explanationSi:
      'ජීවයේ මූලික ව්‍යුහාත්මක හා කෘත්‍යාත්මක ඒකකය සෛලයයි. ශාක සෛලවල සෙලියුලෝස්වලින් සෑදුණු සෛල බිත්තියක්, හරිතලව (ප්‍රභාසංශ්ලේෂණය සඳහා) සහ විශාල මධ්‍ය රික්තකයක් ඇත. සත්ත්ව සෛලවල සෛල බිත්ති හෝ හරිතලව නොමැත. මයිටොකොන්ඩ්‍රියා සෛලීය ශ්වසනයෙන් ශක්තිය නිපදවන අතර, රයිබොසෝම ප්‍රෝටීන සංශ්ලේෂණය කරයි.',
    definitions: [
      {
        termEn: 'Cell',
        termSi: 'සෛලය',
        definitionSi: 'සියලුම සජීවීන්ගේ මූලික ව්‍යුහාත්මක හා කෘත්‍යාත්මක ඒකකය සෛලයයි.',
      },
      {
        termEn: 'Mitochondrion',
        termSi: 'මයිටොකොන්ඩ්‍රියාව',
        definitionSi: 'සෛලීය ශ්වසනය මගින් ශක්තිය (ATP) නිපදවන සෛල ඉන්ද්‍රියිකාවයි.',
      },
      {
        termEn: 'Chloroplast',
        termSi: 'හරිතලවය',
        definitionSi: 'හරිතප්‍රද අඩංගු, ශාක සෛලවල ප්‍රභාසංශ්ලේෂණය සිදුවන ඉන්ද්‍රියිකාවයි.',
      },
    ],
    diagramSvgKey: 'plant-animal-cell',
    diagramCaptionSi: 'ශාක සෛලය සහ සත්ත්ව සෛලය අතර ප්‍රධාන ව්‍යුහාත්මක වෙනස්කම්',
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'bio-g10-u08',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 8,
    titleEn: 'Characteristics of Living Organisms',
    titleSi: 'සජීවීන්ගේ ලක්ෂණ',
    summarySi:
      'සෛලීය සංවිධානය, පෝෂණය, ශ්වසනය, බහිස්ස්‍රාවය, සංවේදිතාවය හා ප්‍රතිචාර දැක්වීම, චලනය, වර්ධනය හා විකසනය, ප්‍රජනනය සහ ජීවී වර්ගීකරණය.',
    explanationSi:
      'සජීවීන් අජීවී ද්‍රව්‍යවලින් වෙන් කර හඳුනාගත හැක්කේ සෛලීය සංවිධානය, පෝෂණය, ශ්වසනය, බහිස්ස්‍රාවය, උද්දීප්‍යතාව/ප්‍රතිචාර දැක්වීම, චලනය, වර්ධනය සහ ප්‍රජනනය යන ලක්ෂණ මගිනි. ලොව සිටින අතිවිශාල ජීවී විවිධත්වය අධ්‍යයනය පහසු කිරීමට වර්ගීකරණය (Kingdom, Phylum ආදී) සහ ද්විපද නාමකරණය යොදා ගැනේ.',
    definitions: [
      {
        termEn: 'Excretion',
        termSi: 'බහිස්ස්‍රාවය',
        definitionSi: 'සෛල තුළ සිදුවන පරිවෘත්තීය ක්‍රියාවලින් ජනනය වන අනවශ්‍ය අපද්‍රව්‍ය දේහයෙන් බැහැර කිරීමයි.',
      },
      {
        termEn: 'Respiration',
        termSi: 'ශ්වසනය',
        definitionSi: 'සජීවී සෛල තුළ කාබනික ආහාර ඔක්සිකරණය කර ශක්තිය නිදහස් කිරීමේ ක්‍රියාවලියයි.',
      },
    ],
    isExamFocus: false,
    isOfficialBaseline: true,
  },
  {
    id: 'bio-g10-u13',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 13,
    titleEn: 'Biosphere',
    titleSi: 'ජෛවගෝලය',
    summarySi:
      'පරිසර පද්ධති, ආහාර දාම හා ආහාර ජාල, පෝෂී මට්ටම්, ශක්ති පිරමීඩ, ජෛව භූ රසායනික චක්‍ර (කාබන් හා නයිට්‍රජන්) සහ පරිසර සංරක්ෂණය.',
    explanationSi:
      'පෘථිවියේ ජීවීන් වාසය කරන කොටස ජෛවගෝලය ලෙස හැඳින්වේ. පරිසර පද්ධතියක ජෛව සංරචක (නිෂ්පාදකයින්, පාරිභෝගිකයින්, වියෝජකයින්) සහ අජෛව සංරචක අතර නිරන්තර අන්තර් ක්‍රියා සිදු වේ. ශක්තිය එක් පෝෂී මට්ටමක සිට ඊළඟ මට්ටමට ගමන් කරන විට 90%ක් පමණ තාපය ලෙස පරිසරයට හානි වන අතර 10%ක් පමණ පමණක් ඊළඟ මට්ටමට සම්ප්‍රේෂණය වේ.',
    definitions: [
      {
        termEn: 'Ecosystem',
        termSi: 'පරිසර පද්ධතිය',
        definitionSi: 'නිශ්චිත ප්‍රදේශයක සිටින ජෛව සංරචක සහ අජෛව සංරචක අතර අන්තර් ක්‍රියාවලින් සැදුණු ක්‍රියාකාරී ඒකකයයි.',
      },
      {
        termEn: 'Decomposers',
        termSi: 'වියෝජකයින්',
        definitionSi: 'මළ ජීවී ද්‍රව්‍ය හා අපද්‍රව්‍ය සරල අකාබනික ද්‍රව්‍ය බවට බිඳ හෙළන බැක්ටීරියා හා දිලීර වැනි ජීවීන් වේ.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'bio-g10-u14',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 14,
    titleEn: 'Continuity of Life',
    titleSi: 'ජීවයේ අඛණ්ඩතාව',
    summarySi:
      'සෛල විභාජනය (අනූනනය සහ ඌනනය), ශාකවල හා මානවයාගේ ප්‍රජනනය, පරාගණය, සංසේචනය, බීජ ප්‍රරෝහණය සහ කලල විකසනය.',
    explanationSi:
      'විශේෂයක අඛණ්ඩ පැවැත්ම සඳහා ප්‍රජනනය අත්‍යවශ්‍ය වේ. අනූනන විභාජනයේදී මව් සෛලයට සමාන වර්ණදේහ සංඛ්‍යාවක් ඇති දුහිතෘ සෛල 2ක් සෑදෙන අතර එය වර්ධනයට හා අලුත්වැඩියාවට උපකාරී වේ. ඌනන විභාජනයේදී වර්ණදේහ සංඛ්‍යාව අඩක් වූ ජන්මාණු 4ක් සෑදේ.',
    definitions: [
      {
        termEn: 'Mitosis',
        termSi: 'අනූනනය',
        definitionSi: 'මව් සෛලයේ වර්ණදේහ සංඛ්‍යාවට සමාන වර්ණදේහ සංඛ්‍යාවක් සහිත දුහිතෘ සෛල දෙකක් නිපදවන සෛල විභාජනයයි.',
      },
      {
        termEn: 'Pollination',
        termSi: 'පරාගණය',
        definitionSi: 'මලක පරාගධානියේ සිට එම මලේම හෝ එම විශේෂයේ වෙනත් මලක කලංකය මතට පරාග කණිකා තැන්පත් වීමයි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'bio-g10-u20',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 20,
    titleEn: 'Inheritance',
    titleSi: 'ප්‍රවේණිය',
    summarySi:
      'මෙන්ඩල්ගේ ප්‍රවේණි නියම, ඒකලක්ෂණ මුහුම්, ප්‍රමුඛ හා නිලීන ජාන, සමයුග්මක හා විෂමයුග්මක තත්ත්ව සහ මානව ලිංග නිර්ණය.',
    explanationSi:
      'දෙමාපියන්ගෙන් දරුවන්ට ලක්ෂණ සම්ප්‍රේෂණය වීම ප්‍රවේණිය ලෙස හැඳින්වේ. ප්‍රවේණි ඒකකය ජානය වන අතර එය DNA අණුවේ කොටසකි. ඒකලක්ෂණ මුහුමකදී විෂමයුග්මක දෙදෙනෙකු (Tt × Tt) මුහුම් කළ විට F₂ පරම්පරාවේ රූපානුදර්ශ අනුපාතය 3:1 ද, ප්‍රවේණිදර්ශ අනුපාතය 1:2:1 ද වේ.',
    definitions: [
      {
        termEn: 'Gene',
        termSi: 'ජානය',
        definitionSi: 'යම් ප්‍රවේණික ලක්ෂණයක් පාලනය කරන DNA අණුවේ නිශ්චිත කොටසකි.',
      },
      {
        termEn: 'Phenotype',
        termSi: 'රූපානුදර්ශය',
        definitionSi: 'ජීවියෙකුගේ ප්‍රවේණිදර්ශය හා පරිසරය නිසා බාහිරව ප්‍රකට වන ලක්ෂණයයි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'bio-g11-u01',
    subject: 'biology',
    grade: 'Grade 11',
    unitNumber: 1,
    titleEn: 'Living Tissues',
    titleSi: 'ජීව පටක',
    summarySi:
      'ශාක පටක (විභාජක හා ස්ථිර පටක: මෘදුස්තර, ස්ථූලකෝණාස්තර, දෘඪස්තර, ශෛලම, ප්ලෝයම) සහ සත්ත්ව පටක (අපිච්ඡද, සම්බන්ධක, පේශි, ස්නායු).',
    explanationSi:
      'එකම කෘත්‍යයක් ඉටු කිරීම සඳහා සැකසුණු සමාන හෝ අසමාන සෛල සමූහයක් පටකයක් ලෙස හැඳින්වේ. ශාකවල ශෛලම පටකය ජලය හා ඛනිජ ලවණ පරිවහනයටත්, ප්ලෝයම පටකය ආහාර පරිවහනයටත් උපකාරී වේ. සත්ත්ව දේහයේ පේශි පටක (කංකාල, සිනිඳු, හෘත්) චලනය සඳහා ද, ස්නායු පටකය ආවේග සම්ප්‍රේෂණය සඳහා ද ක්‍රියා කරයි.',
    definitions: [
      {
        termEn: 'Tissue',
        termSi: 'පටකය',
        definitionSi: 'පොදු කෘත්‍යයක් ඉටු කිරීම සඳහා එකට ක්‍රියා කරන සෛල සමූහයකි.',
      },
      {
        termEn: 'Xylem',
        termSi: 'ශෛලම පටකය',
        definitionSi: 'ශාක මූලවල සිට පත්‍ර දක්වා ජලය හා දියවූ ඛනිජ ලවණ පරිවහනය කරන සංකීර්ණ ස්ථිර පටකයයි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'bio-g11-u02',
    subject: 'biology',
    grade: 'Grade 11',
    unitNumber: 2,
    titleEn: 'Photosynthesis',
    titleSi: 'ප්‍රභාසංශ්ලේෂණය',
    summarySi:
      'ප්‍රභාසංශ්ලේෂණ සමීකරණය, අවශ්‍ය සාධක (CO₂, ජලය, හිරු එළිය, හරිතප්‍රද), සාධක පරීක්ෂණ සහ ග්ලූකෝස්/පිෂ්ට නිෂ්පාදනය.',
    explanationSi:
      'හරිත ශාක සූර්ය ආලෝකය සහ හරිතප්‍රද යොදාගෙන කාබන් ඩයොක්සයිඩ් (CO₂) සහ ජලය (H₂O) මගින් ග්ලූකෝස් (C₆H₁₂O₆) නිපදවා ඔක්සිජන් (O₂) නිදහස් කිරීමේ ක්‍රියාවලිය ප්‍රභාසංශ්ලේෂණයයි. තුලිත සමීකරණය: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.',
    definitions: [
      {
        termEn: 'Photosynthesis',
        termSi: 'ප්‍රභාසංශ්ලේෂණය',
        definitionSi: 'හරිතප්‍රද අඩංගු සෛල මගින් ආලෝක ශක්තිය යොදාගෙන CO₂ හා ජලයෙන් කාබනික ආහාර සංශ්ලේෂණය කිරීමයි.',
      },
      {
        termEn: 'Stomata',
        termSi: 'පූටිකා',
        definitionSi: 'වායු හුවමාරුව සහ උත්ස්වේදනය සඳහා ශාක පත්‍ර මතුපිට පිහිටි කුඩා විවර වේ.',
      },
    ],
    diagramSvgKey: 'photosynthesis',
    diagramCaptionSi: 'ප්‍රභාසංශ්ලේෂණ ක්‍රියාවලිය: ආදාන හා ඵල සටහන',
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'bio-g11-u06',
    subject: 'biology',
    grade: 'Grade 11',
    unitNumber: 6,
    titleEn: 'Biological Processes in the Human Body',
    titleSi: 'මානව දේහයේ ජෛව ක්‍රියාවලි',
    summarySi:
      'මානව ආහාර ජීර්ණ පද්ධතිය, ශ්වසන පද්ධතිය, රුධිර සංසරණ පද්ධතිය, බහිස්ස්‍රාවී පද්ධතිය සහ ස්නායු හා හෝමෝන සමායෝජනය.',
    explanationSi:
      'මානව දේහයේ පැවැත්ම සඳහා ජීර්ණය, වායු හුවමාරුව, රුධිර සංසරණය, බහිස්ස්‍රාවය සහ සමායෝජනය අන්‍යෝන්‍ය ලෙස ක්‍රියා කරයි. ආහාර ජීර්ණයේ අවසන් ඵල කුඩා අන්ත්‍රයේ විලී මගින් අවශෝෂණය වේ. හෘදයේ කුටීර හතර (වම්/දකුණු කර්ණිකා හා කෝෂිකා) ද්විත්ව රුධිර සංසරණය පවත්වා ගනී. වෘක්කයේ නෙෆ්‍රෝනය බහිස්ස්‍රාවී මූලික ඒකකයයි.',
    definitions: [
      {
        termEn: 'Nephron',
        termSi: 'නෙෆ්‍රෝනය',
        definitionSi: 'මානව වෘක්කයේ ව්‍යුහාත්මක හා කෘත්‍යාත්මක ඒකකය වන අතර රුධිරය පෙරීම හා මූත්‍ර සෑදීම සිදු කරයි.',
      },
      {
        termEn: 'Homeostasis',
        termSi: 'සමස්ථිතිය',
        definitionSi: 'බාහිර පරිසර වෙනස්වීම් හමුවේ දේහයේ අභ්‍යන්තර පරිසරය නියතව පවත්වා ගැනීමේ හැකියාවයි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'bio-g11-u15',
    subject: 'biology',
    grade: 'Grade 11',
    unitNumber: 15,
    titleEn: 'Biotechnology and Nanotechnology',
    titleSi: 'ජෛව තාක්ෂණය සහ නැනෝ තාක්ෂණය',
    summarySi:
      'පැසවීම, පටක රෝපණය, ජාන ඉංජිනේරු විද්‍යාව වැනි ජෛව තාක්ෂණික යෙදීම් සහ නැනෝමීටර (10⁻⁹ m) පරිමාණයේ නැනෝ තාක්ෂණික යෙදුම්.',
    explanationSi:
      'සජීවී ජීවීන් හෝ ඔවුන්ගේ කොටස් යොදාගෙන මිනිසාට ප්‍රයෝජනවත් ඵල නිපදවීම ජෛව තාක්ෂණයයි (උදා: යෝගට්, පාන්, ඉන්සියුලින් නිෂ්පාදනය). 1 nm සිට 100 nm දක්වා පරිමාණයේ පදාර්ථ හැසිරවීම නැනෝ තාක්ෂණයයි. මෙය කෘෂිකර්මාන්තය, වෛද්‍ය විද්‍යාව සහ ජල පවිත්‍රකරණය සඳහා යොදා ගැනේ.',
    definitions: [
      {
        termEn: 'Nanometer',
        termSi: 'නැනෝමීටරය (nm)',
        definitionSi: 'මීටරයකින් බිලියනයකින් පංගුවකි (1 nm = 10⁻⁹ m).',
      },
    ],
    isExamFocus: false,
    isOfficialBaseline: true,
  },

  // =========================================================================
  // CHEMISTRY — රසායන විද්‍යාව (Grade 10: 5 units + Grade 11: 4 units = 9 units)
  // =========================================================================
  {
    id: 'chem-g10-u03',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 3,
    titleEn: 'Structure of Matter',
    titleSi: 'පදාර්ථයේ ව්‍යුහය',
    summarySi:
      'පරමාණුවේ උපපරමාණුක අංශු (ප්‍රෝටෝන, නියුට්‍රෝන, ඉලෙක්ට්‍රෝන), පරමාණුක ක්‍රමාංකය (Z), ස්කන්ධ ක්‍රමාංකය (A), සමස්ථානික, ඉලෙක්ට්‍රෝන වින්‍යාසය සහ ආවර්තිතා වගුව.',
    explanationSi:
      'පරමාණුවක් මධ්‍යයේ ධන ආරෝපිත න්‍යෂ්ටියක් (ප්‍රෝටෝන හා නියුට්‍රෝන) පිහිටන අතර, ඍණ ආරෝපිත ඉලෙක්ට්‍රෝන ශක්ති මට්ටම් (K, L, M, N) ඔස්සේ ගමන් කරයි. උදාසීන පරමාණුවක ප්‍රෝටෝන සංඛ්‍යාව ඉලෙක්ට්‍රෝන සංඛ්‍යාවට සමාන වේ. පරමාණුක ක්‍රමාංකය (Z) මගින් මූලද්‍රව්‍යයේ අනන්‍යතාව තීරණය වේ.',
    definitions: [
      {
        termEn: 'Atomic Number (Z)',
        termSi: 'පරමාණුක ක්‍රමාංකය (Z)',
        definitionSi: 'පරමාණුවක න්‍යෂ්ටිය තුළ පවතින ප්‍රෝටෝන සංඛ්‍යාවයි.',
      },
      {
        termEn: 'Mass Number (A)',
        termSi: 'ස්කන්ධ ක්‍රමාංකය (A)',
        definitionSi: 'පරමාණුවක න්‍යෂ්ටිය තුළ පවතින ප්‍රෝටෝන සහ නියුට්‍රෝන සංඛ්‍යාවල එකතුවයි (A = Z + N).',
      },
      {
        termEn: 'Isotopes',
        termSi: 'සමස්ථානික',
        definitionSi: 'එකම පරමාණුක ක්‍රමාංකය (Z) ඇති, නමුත් නියුට්‍රෝන සංඛ්‍යාව වෙනස් වීම නිසා ස්කන්ධ ක්‍රමාංකය (A) වෙනස් වන එකම මූලද්‍රව්‍යයේ පරමාණු වේ.',
      },
    ],
    diagramSvgKey: 'atomic-structure',
    diagramCaptionSi: 'පරමාණුක ව්‍යුහය සහ ඉලෙක්ට්‍රෝන ශක්ති මට්ටම් (උදා: කාබන් — Z=6, A=12)',
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'chem-g10-u07',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 7,
    titleEn: 'Quantification of Elements and Compounds',
    titleSi: 'මූලද්‍රව්‍ය හා සංයෝග ප්‍රමාණාත්මකව මැනීම',
    summarySi:
      'සාපේක්ෂ පරමාණුක ස්කන්ධය (Ar), සාපේක්ෂ අණුක ස්කන්ධය (Mr), මවුලය (mole), ඇවගාඩ්‍රෝ නියතය (6.022 × 10²³) සහ මවුලික ස්කන්ධය (g mol⁻¹).',
    explanationSi:
      'රසායනික ගණනය කිරීම්වලදී පදාර්ථ ප්‍රමාණය මැනීමේ SI ඒකකය මවුලය (mol) වේ. ඕනෑම පදාර්ථයක මවුල 1ක අංශු 6.022 × 10²³ක් (ඇවගාඩ්‍රෝ නියතය L) අඩංගු වේ. මවුල ගණන (n) = ස්කන්ධය (m) / මවුලික ස්කන්ධය (M) යන සූත්‍රය O/L ගණනය කිරීම්වලට අත්‍යවශ්‍ය වේ.',
    definitions: [
      {
        termEn: 'Mole (mol)',
        termSi: 'මවුලය',
        definitionSi: 'කාබන්-12 (¹²C) ග්‍රෑම් 12ක පවතින පරමාණු සංඛ්‍යාවට සමාන අංශු සංඛ්‍යාවක් (6.022 × 10²³) අඩංගු පදාර්ථ ප්‍රමාණයයි.',
      },
      {
        termEn: 'Molar Mass (M)',
        termSi: 'මවුලික ස්කන්ධය',
        definitionSi: 'යම් ද්‍රව්‍යයක මවුල එකක ස්කන්ධයයි (ඒකකය: g mol⁻¹).',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'chem-g10-u10',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 10,
    titleEn: 'Chemical Bonds',
    titleSi: 'රසායනික බන්ධන',
    summarySi:
      'අයනික බන්ධන (ඉලෙක්ට්‍රෝන හුවමාරුව), සහසංයුජ බන්ධන (ඉලෙක්ට්‍රෝන හවුලේ තබා ගැනීම), ලුවිස් තිත්-කතිර ව්‍යුහ සහ බන්ධන වර්ගවල ගුණ.',
    explanationSi:
      'ස්ථායී උච්ච වායු ඉලෙක්ට්‍රෝන වින්‍යාසය ලබා ගැනීමට පරමාණු රසායනික බන්ධන සාදයි. ලෝහයක් සහ අලෝහයක් අතර ඉලෙක්ට්‍රෝන පූර්ණව හුවමාරු වීමෙන් අයනික බන්ධන (උදා: NaCl) සෑදේ. අලෝහ පරමාණු අතර ඉලෙක්ට්‍රෝන යුගල හවුලේ තබා ගැනීමෙන් සහසංයුජ බන්ධන (උදා: H₂O, CO₂) සෑදේ.',
    definitions: [
      {
        termEn: 'Ionic Bond',
        termSi: 'අයනික බන්ධනය',
        definitionSi: 'ධන අයන (කැටායන) සහ ඍණ අයන (ඇනායන) අතර ඇතිවන ස්ථිති විද්‍යුත් ආකර්ෂණ බලයයි.',
      },
      {
        termEn: 'Covalent Bond',
        termSi: 'සහසංයුජ බන්ධනය',
        definitionSi: 'පරමාණු දෙකක් අතර ඉලෙක්ට්‍රෝන යුගලයක් හෝ වැඩි ගණනක් හවුලේ තබා ගැනීමෙන් සෑදෙන රසායනික බන්ධනයයි.',
      },
    ],
    diagramSvgKey: 'chemical-bonding',
    diagramCaptionSi: 'අයනික බන්ධනය (NaCl) සහ සහසංයුජ බන්ධනය (H₂O) සංසන්දනය',
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'chem-g10-u16',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 16,
    titleEn: 'Changes in Matter',
    titleSi: 'පදාර්ථයේ විපර්යාස',
    summarySi:
      'භෞතික හා රසායනික විපර්යාස, රසායනික සමීකරණ තුලිත කිරීම, ප්‍රතික්‍රියා වර්ග (සංයෝජන, වියෝජන, ඒක විස්ථාපන, ද්විත්ව විස්ථාපන) සහ සක්‍රියතා ශ්‍රේණිය.',
    explanationSi:
      'නව ද්‍රව්‍යයක් සෑදෙන විපර්යාස රසායනික විපර්යාස වන අතර ඒවා තුලිත රසායනික සමීකරණවලින් නිරූපණය කෙරේ. ලෝහවල ප්‍රතික්‍රියාශීලීතාවය අඩුවන පිළිවෙළට සකස් කළ ලැයිස්තුව සක්‍රියතා ශ්‍රේණිය ලෙස හැඳින්වේ. වැඩි ප්‍රතික්‍රියාශීලී ලෝහයකට අඩු ප්‍රතික්‍රියාශීලී ලෝහයක් එහි ලවණ ද්‍රාවණයෙන් විස්ථාපනය කළ හැක.',
    definitions: [
      {
        termEn: 'Chemical Change',
        termSi: 'රසායනික විපර්යාසය',
        definitionSi: 'පවතින ද්‍රව්‍යවල රසායනික සංයුතිය වෙනස් වී නව ගුණ සහිත නව ද්‍රව්‍ය සෑදෙන විපර්යාසයකි.',
      },
      {
        termEn: 'Activity Series',
        termSi: 'සක්‍රියතා ශ්‍රේණිය',
        definitionSi: 'ලෝහ, ඔක්සිජන්/ජලය/අම්ල සමඟ දක්වන ප්‍රතික්‍රියාශීලීතාව අඩුවන පිළිවෙළට පෙළගැස්වීමයි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'chem-g10-u17',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 17,
    titleEn: 'Rate of Reactions',
    titleSi: 'ප්‍රතික්‍රියා ශීඝ්‍රතාවය',
    summarySi:
      'ප්‍රතික්‍රියා ශීඝ්‍රතාවයට බලපාන සාධක: ප්‍රතික්‍රියකවල පෘෂ්ඨ වර්ගඵලය, සාන්ද්‍රණය, උෂ්ණත්වය සහ උත්ප්‍රේරක.',
    explanationSi:
      'ඒකක කාලයකදී වැය වන ප්‍රතික්‍රියක ප්‍රමාණය හෝ සෑදෙන ඵල ප්‍රමාණය ප්‍රතික්‍රියා ශීඝ්‍රතාවය ලෙස හැඳින්වේ. ඝන ප්‍රතික්‍රියකවල පෘෂ්ඨ වර්ගඵලය වැඩි කළ විට, ද්‍රාවණවල සාන්ද්‍රණය වැඩි කළ විට, උෂ්ණත්වය වැඩි කළ විට සහ සුදුසු උත්ප්‍රේරකයක් භාවිත කළ විට ප්‍රතික්‍රියා ශීඝ්‍රතාවය වැඩි වේ.',
    definitions: [
      {
        termEn: 'Catalyst',
        termSi: 'උත්ප්‍රේරකය',
        definitionSi: 'තමා රසායනිකව වැය නොවී, රසායනික ප්‍රතික්‍රියාවක ශීඝ්‍රතාවය වෙනස් කරන ද්‍රව්‍යයකි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'chem-g11-u03',
    subject: 'chemistry',
    grade: 'Grade 11',
    unitNumber: 3,
    titleEn: 'Mixtures',
    titleSi: 'මිශ්‍රණ',
    summarySi:
      'සමජාතීය හා විෂමජාතීය මිශ්‍රණ, ද්‍රාව්‍යතාව, සාන්ද්‍රණය (mol dm⁻³), වාෂ්පීකරණය, ස්ඵටිකීකරණය, ආසවනය සහ වර්ණලේඛ ශිල්පය.',
    explanationSi:
      'රසායනිකව සංයෝජනය නොවී ද්‍රව්‍ය දෙකක් හෝ වැඩි ගණනක් එකට පැවතීම මිශ්‍රණයකි. ද්‍රාවණයක් තුළ දියවී ඇති ද්‍රාව්‍ය ප්‍රමාණය සාන්ද්‍රණය (C = n / V, ඒකකය mol dm⁻³) මගින් දක්වයි. මිශ්‍රණවල සංරචක වෙන් කිරීමට පෙරීම, වාෂ්පීකරණය, සරල/භාගික ආසවනය සහ වර්ණලේඛ ශිල්පය යොදා ගැනේ.',
    definitions: [
      {
        termEn: 'Concentration',
        termSi: 'සාන්ද්‍රණය',
        definitionSi: 'ද්‍රාවණයක ඒකක පරිමාවක් (1 dm³) තුළ දියවී ඇති ද්‍රාව්‍ය මවුල ප්‍රමාණයයි (C = n/V).',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'chem-g11-u07',
    subject: 'chemistry',
    grade: 'Grade 11',
    unitNumber: 7,
    titleEn: 'Extraction of Metals and Industrial Chemistry',
    titleSi: 'ලෝහ නිස්සාරණය සහ කාර්මික රසායනය',
    summarySi:
      'යකඩ නිස්සාරණය (ධාරා ඌෂ්මකය), රන් නිස්සාරණය, ලුණු නිෂ්පාදනය, ඇමෝනියා/පොහොර, කෝස්ටික් සෝඩා සහ අත්‍යවශ්‍ය රසායනික කර්මාන්ත.',
    explanationSi:
      'පෘථිවි කබොලේ පවතින ලෝහ අයඩින්/ඔක්සයිඩ/සල්ෆයිඩ ලෝපස්වලින් ආර්ථිකව ලෝහ ලබා ගැනීම ලෝහ නිස්සාරණයයි. හීමටයිට් (Fe₂O₃) ලෝපස් ධාරා ඌෂ්මකයේදී කාබන් මොනොක්සයිඩ් (CO) මගින් ඔක්සිහරණය කර යකඩ ලබා ගනී.',
    definitions: [
      {
        termEn: 'Ore',
        termSi: 'ලෝපස්',
        definitionSi: 'ආර්ථිකව වාසිදායක ලෙස ලෝහයක් නිස්සාරණය කළ හැකි ස්වභාවික ඛනිජයකි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'chem-g11-u12',
    subject: 'chemistry',
    grade: 'Grade 11',
    unitNumber: 12,
    titleEn: 'Environmental Chemistry',
    titleSi: 'පාරිසරික රසායනය',
    summarySi:
      'වායු දූෂණය, අම්ල වැසි, හරිතාගාර ආචරණය හා ගෝලීය උණුසුම, ඕසෝන් ස්ථර ක්ෂය වීම, ජල දූෂණය සහ සුපෝෂණය.',
    explanationSi:
      'SO₂ සහ NO₂ වැනි වායු වැසි ජලය සමඟ ප්‍රතික්‍රියා කර අම්ල වැසි ඇති කරයි. CO₂, CH₄ වැනි හරිතාගාර වායු ප්‍රමාණය ඉහළ යාම ගෝලීය උණුසුමට හේතු වේ. CFC වැනි සංයෝග ඕසෝන් (O₃) ස්ථරය ක්ෂය කරන අතර, නයිට්‍රේට හා පොස්පේට ජලාශවලට එක්වීමෙන් සුපෝෂණය (Eutrophication) ඇති වේ.',
    definitions: [
      {
        termEn: 'Eutrophication',
        termSi: 'සුපෝෂණය',
        definitionSi: 'ජලාශයකට නයිට්‍රේට හා පොස්පේට අධිකව එකතු වීම නිසා ඇල්ගී ශීඝ්‍රයෙන් වර්ධනය වී දියවූ ඔක්සිජන් අඩු වීමේ තත්ත්වයයි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'chem-g11-u14',
    subject: 'chemistry',
    grade: 'Grade 11',
    unitNumber: 14,
    titleEn: 'Organic Chemistry',
    titleSi: 'කාබනික රසායනය',
    summarySi:
      'හයිඩ්‍රොකාබන (ඇල්කේන, ඇල්කීන), බහුඅවයවක (පොලිතින්, PVC, රබර්), කාබනික සංයෝග දහනය සහ භාවිතයන්.',
    explanationSi:
      'කාබන් සහ හයිඩ්‍රජන් පමණක් අඩංගු සංයෝග හයිඩ්‍රොකාබන ලෙස හැඳින්වේ. ඇල්කේන (CₙH₂ₙ₊₂) සංතෘප්ත හයිඩ්‍රොකාබන වන අතර ඇල්කීන (CₙH₂ₙ) ද්විත්ව බන්ධන සහිත අසංතෘප්ත හයිඩ්‍රොකාබන වේ. කුඩා ඒකඅවයවක (monomers) බොහොමයක් සම්බන්ධ වීමෙන් බහුඅවයවක (polymers) සෑදේ.',
    definitions: [
      {
        termEn: 'Hydrocarbons',
        termSi: 'හයිඩ්‍රොකාබන',
        definitionSi: 'කාබන් (C) සහ හයිඩ්‍රජන් (H) යන මූලද්‍රව්‍ය දෙක පමණක් අඩංගු කාබනික සංයෝග වේ.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },

  // =========================================================================
  // PHYSICS — භෞතික විද්‍යාව (Grade 10: 9 units + Grade 11: 7 units = 16 units)
  // =========================================================================
  {
    id: 'phy-g10-u02',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 2,
    titleEn: 'Motion in a Straight Line',
    titleSi: 'සරල රේඛීය චලිතය',
    summarySi:
      'දුර, විස්ථාපනය, වේගය, ප්‍රවේගය, ත්වරණය, විස්ථාපන-කාල හා ප්‍රවේග-කාල ප්‍රස්තාර සහ චලිත සමීකරණ.',
    explanationSi:
      'වස්තුවක ප්‍රවේගය වෙනස් වීමේ ශීඝ්‍රතාවය ත්වරණයයි (a = (v − u) / t). ප්‍රවේග-කාල ප්‍රස්තාරයක අනුක්‍රමණයෙන් ත්වරණය ද, ප්‍රස්තාරය යට වර්ගඵලයෙන් විස්ථාපනය ද ලබා ගත හැක. ගුරුත්වය යටතේ වැටෙන වස්තුවක ගුරුත්වජ ත්වරණය g ≈ 10 m s⁻² ලෙස ගණනය කිරීම්වලදී භාවිත කෙරේ.',
    definitions: [
      {
        termEn: 'Velocity',
        termSi: 'ප්‍රවේගය',
        definitionSi: 'වස්තුවක විස්ථාපනය වෙනස් වීමේ ශීඝ්‍රතාවයයි (වෛශ්ටික රාශියකි, ඒකකය m s⁻¹).',
      },
      {
        termEn: 'Acceleration',
        termSi: 'ත්වරණය',
        definitionSi: 'වස්තුවක ප්‍රවේගය වෙනස් වීමේ ශීඝ්‍රතාවයයි (ඒකකය m s⁻²).',
      },
    ],
    diagramSvgKey: 'velocity-time-graph',
    diagramCaptionSi: 'ප්‍රවේග-කාල (v-t) ප්‍රස්තාරයක අනුක්‍රමණය සහ යට වර්ගඵලය',
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g10-u04',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 4,
    titleEn: "Newton's Laws of Motion",
    titleSi: 'නිව්ටන්ගේ චලිත නියම',
    summarySi:
      'නිව්ටන්ගේ පළමු, දෙවන (F = ma) සහ තුන්වන නියම, ගම්‍යතාව (p = mv) සහ සංයුක්ත ගම්‍යතා නියම.',
    explanationSi:
      'නිව්ටන්ගේ දෙවන නියමයට අනුව වස්තුවක් මත යොදන අසමතුලිත බලය (F), එහි ස්කන්ධය (m) හා ඇතිවන ත්වරණයේ (a) ගුණිතයට සමාන වේ (F = ma). නිව්ටන්ගේ තුන්වන නියමයට අනුව සෑම ක්‍රියාවකටම සමාන හා ප්‍රතිවිරුද්ධ ප්‍රතික්‍රියාවක් ඇත.',
    definitions: [
      {
        termEn: 'Momentum',
        termSi: 'ගම්‍යතාවය',
        definitionSi: 'චලනය වන වස්තුවක ස්කන්ධයේත් ප්‍රවේගයේත් ගුණිතයයි (p = mv, ඒකකය kg m s⁻¹).',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g10-u05',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 5,
    titleEn: 'Friction',
    titleSi: 'ඝර්ෂණය',
    summarySi:
      'ස්ථිතික ඝර්ෂණය, සීමාකාරී ඝර්ෂණය, ගතික ඝර්ෂණය සහ ඝර්ෂණය අඩු හා වැඩි කිරීමේ ක්‍රම.',
    explanationSi:
      'පෘෂ්ඨ දෙකක් එකිනෙකට සාපේක්ෂව චලනය වීමට තැත් කරන විට හෝ චලනය වන විට එම චලිතයට ප්‍රතිවිරුද්ධව ඇතිවන බලය ඝර්ෂණ බලයයි. අභිලම්බ ප්‍රතික්‍රියාව වැඩි වන විට සහ පෘෂ්ඨ රළු වන විට සීමාකාරී ඝර්ෂණය වැඩි වේ.',
    definitions: [
      {
        termEn: 'Limiting Friction',
        termSi: 'සීමාකාරී ඝර්ෂණය',
        definitionSi: 'වස්තුවක් චලනය ආරම්භ කිරීමට ආසන්න අවස්ථාවේ ක්‍රියා කරන උපරිම ස්ථිතික ඝර්ෂණ බලයයි.',
      },
    ],
    isExamFocus: false,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g10-u09',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 9,
    titleEn: 'Resultant Force',
    titleSi: 'සම්ප්‍රයුක්ත බලය',
    summarySi:
      'ඒකරේඛීය බල, සමාන්තර බල සහ එකිනෙකට ආනත බල දෙකක සම්ප්‍රයුක්ත බලය සෙවීම (සමාන්තරාස්‍ර නියමය).',
    explanationSi:
      'වස්තුවක් මත ක්‍රියා කරන බල කිහිපයකින් ලැබෙන තනි බල ආචරණයට සමාන බලය සම්ප්‍රයුක්ත බලයයි. එකම දිශාවට ක්‍රියා කරන බල එකතු වන අතර ප්‍රතිවිරුද්ධ දිශාවලට ක්‍රියා කරන බල අඩු වේ.',
    definitions: [
      {
        termEn: 'Resultant Force',
        termSi: 'සම්ප්‍රයුක්ත බලය',
        definitionSi: 'බල පද්ධතියකින් වස්තුවක් මත ඇතිවන බලපෑමට සමාන බලපෑමක් ඇති කළ හැකි තනි බලයයි.',
      },
    ],
    isExamFocus: false,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g10-u11',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 11,
    titleEn: 'Turning Effect of a Force',
    titleSi: 'බලයක භ්‍රමණ ආචරණය',
    summarySi:
      'බල ඝූර්ණය (τ = F × d), බල යුග්මය, ගුරුත්ව කේන්ද්‍රය සහ ලීවර පද්ධති.',
    explanationSi:
      'අක්ෂයක් වටා වස්තුවක් භ්‍රමණය කිරීමට බලයක් ඇති කරන හැකියාව බල ඝූර්ණයයි. එය බලයේ විශාලත්වය (F) සහ අක්ෂයේ සිට බලයේ ක්‍රියා රේඛාවට ඇති ලම්බ දුරේ (d) ගුණිතයට සමාන වේ.',
    definitions: [
      {
        termEn: 'Moment of a Force',
        termSi: 'බල ඝූර්ණය',
        definitionSi: 'බලය × අක්ෂයේ සිට බලයේ ක්‍රියා රේඛාවට ඇති ලම්බ දුර (ඒකකය: N m).',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g10-u12',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 12,
    titleEn: 'Equilibrium of Forces',
    titleSi: 'බල සමතුලිතතාවය',
    summarySi:
      'බල දෙකක් සහ බල තුනක් යටතේ සමතුලිතතාවය (සමාන්තර හා ආනත) සහ ඝූර්ණ මූලධර්මය.',
    explanationSi:
      'වස්තුවක් සමතුලිතතාවයේ පවතින්නේ නම්, වස්තුව මත ක්‍රියා කරන සම්ප්‍රයුක්ත බලය ශුන්‍ය විය යුතු අතර ඕනෑම ලක්ෂ්‍යයක් වටා දක්ෂිණාවර්ත ඝූර්ණවල එකතුව වාමාවර්ත ඝූර්ණවල එකතුවට සමාන විය යුතුය.',
    definitions: [
      {
        termEn: 'Principle of Moments',
        termSi: 'ඝූර්ණ මූලධර්මය',
        definitionSi: 'සමතුලිත වස්තුවක් සඳහා යම් ලක්ෂ්‍යයක් වටා දක්ෂිණාවර්ත ඝූර්ණ එකතුව = වාමාවර්ත ඝූර්ණ එකතුව.',
      },
    ],
    isExamFocus: false,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g10-u15',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 15,
    titleEn: 'Hydrostatic Pressure and Applications',
    titleSi: 'ද්‍රවස්ථිති පීඩනය හා එහි යෙදීම්',
    summarySi:
      'පීඩනය (P = F/A), ද්‍රව පීඩනය (P = hρg), පැස්කල් මූලධර්මය, වායුගෝලීය පීඩනය සහ ආකිමිඩීස් මූලධර්මය (උඩුකුරු තෙරපුම).',
    explanationSi:
      'ඒකක වර්ගඵලයක් මත ක්‍රියා කරන ලම්බ බලය පීඩනයයි (ඒකකය Pa හෝ N m⁻²). ද්‍රවයක ගැඹුර h, ඝනත්වය ρ සහ ගුරුත්වජ ත්වරණය g වන විට ද්‍රව පීඩනය P = hρg වේ.',
    definitions: [
      {
        termEn: "Archimedes' Principle",
        termSi: 'ආකිමිඩීස් මූලධර්මය',
        definitionSi: 'වස්තුවක් ද්‍රවයක සම්පූර්ණයෙන් හෝ අර්ධ වශයෙන් ගිල්වූ විට එය මත ඇතිවන උඩුකුරු තෙරපුම විස්ථාපනය වූ ද්‍රවයේ බරට සමාන වේ.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g10-u18',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 18,
    titleEn: 'Work, Energy and Power',
    titleSi: 'කාර්යය, ශක්තිය සහ ජවය',
    summarySi:
      'කාර්යය (W = Fs), චාලක ශක්තිය (½mv²), විභව ශක්තිය (mgh), ශක්ති සංස්ථිතිය සහ ජවය (P = W/t).',
    explanationSi:
      'බලයක් මගින් වස්තුවක් බලයේ දිශාවට විස්ථාපනය වූ විට කාර්යය (W = F × s, ඒකකය J) සිදු වේ. ඒකක කාලයකදී සිදු කරන කාර්යය හෝ පරිවර්තනය කරන ශක්තිය ජවය (ඒකකය W = J s⁻¹) ලෙස හැඳින්වේ.',
    definitions: [
      {
        termEn: 'Power',
        termSi: 'ජවය',
        definitionSi: 'කාර්යය සිදු කිරීමේ ශීඝ්‍රතාවයයි (P = W / t, ඒකකය වොට් / W).',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g10-u19',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 19,
    titleEn: 'Current Electricity',
    titleSi: 'ධාරා විද්‍යුතය',
    summarySi:
      'විද්‍යුත් ධාරාව (I = Q/t), විභව අන්තරය (V), ප්‍රතිරෝධය (R), ඕම්ගේ නියමය (V = IR), ශ්‍රේණිගත හා සමාන්තරගත ප්‍රතිරෝධක.',
    explanationSi:
      'සන්නායකයක උෂ්ණත්වය ආදී භෞතික තත්ත්ව නියතව පවතින විට, ඒ තුළින් ගලන ධාරාව (I) දෙකෙළවර විභව අන්තරයට (V) අනුලෝමව සමානුපාතික වේ (V = IR). ශ්‍රේණිගත පද්ධතියක සමක ප්‍රතිරෝධය R = R₁ + R₂ වන අතර සමාන්තරගත පද්ධතියක 1/R = 1/R₁ + 1/R₂ වේ.',
    definitions: [
      {
        termEn: "Ohm's Law",
        termSi: 'ඕම්ගේ නියමය',
        definitionSi: 'උෂ්ණත්වය නියත විට සන්නායකයක් තුළින් ගලන ධාරාව එහි දෙකෙළවර විභව අන්තරයට අනුලෝමව සමානුපාතික වේ (V = IR).',
      },
    ],
    diagramSvgKey: 'ohms-law-circuit',
    diagramCaptionSi: 'ඕම්ගේ නියමය (V = IR) සත්‍යාපනය කරන සරල විද්‍යුත් පරිපථය',
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g11-u04',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 4,
    titleEn: 'Waves and Their Applications',
    titleSi: 'තරංග හා ඒවායේ යෙදීම්',
    summarySi:
      'යාන්ත්‍රික හා විද්‍යුත් චුම්බක තරංග, තීර්යක් හා අන්වායාම තරංග, තරංග වේගය (v = fλ), ධ්වනිය සහ විද්‍යුත් චුම්බක වර්ණාවලිය.',
    explanationSi:
      'මාධ්‍යයක අංශුවල ස්ථිර විස්ථාපනයක් නොමැතිව ශක්තිය සම්ප්‍රේෂණය වීමේ ක්‍රමයක් ලෙස තරංග ක්‍රියා කරයි. තරංගයක වේගය (v), සංඛ්‍යාතය (f) සහ තරංග ආයාමය (λ) අතර සම්බන්ධතාවය v = fλ වේ.',
    definitions: [
      {
        termEn: 'Wavelength (λ)',
        termSi: 'තරංග ආයාමය (λ)',
        definitionSi: 'තරංගයක එකම කලාවේ පවතින ආසන්නතම ලක්ෂ්‍ය දෙකක් අතර දුරයි (ඒකකය මීටර් / m).',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g11-u05',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 5,
    titleEn: 'Geometrical Optics',
    titleSi: 'ජ්‍යාමිතික ප්‍රකාශ විද්‍යාව',
    summarySi:
      'ආලෝක පරාවර්තනය, වක්‍ර දර්පණ, ආලෝක වර්තනය, පූර්ණ අභ්‍යන්තර පරාවර්තනය, උත්තල හා අවතල කාච සහ ප්‍රකාශ උපකරණ.',
    explanationSi:
      'ආලෝකය එක් පාරදෘශ්‍ය මාධ්‍යයක සිට තවත් මාධ්‍යයකට ගමන් කිරීමේදී නැමීම වර්තනයයි. උත්තල කාච ආලෝක කිරණ අභිසරණය කරන අතර අවතල කාච ආලෝක කිරණ අපසරණය කරයි.',
    definitions: [
      {
        termEn: 'Refraction of Light',
        termSi: 'ආලෝක වර්තනය',
        definitionSi: 'ආලෝක කිරණයක් ප්‍රකාශ ඝනත්වය වෙනස් පාරදෘශ්‍ය මාධ්‍ය දෙකක මායිමෙන් ගමන් කරන විට දිශාව වෙනස් වීමයි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g11-u08',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 8,
    titleEn: 'Universe and Astronomical Observations',
    titleSi: 'විශ්වය සහ තාරකා විද්‍යාත්මක නිරීක්ෂණ',
    summarySi:
      'සෞරග්‍රහ මණ්ඩලය, තාරකා රාශි, ආලෝක වර්ෂය, චන්ද්‍රිකා, දුරේක්ෂ සහ අභ්‍යවකාශ ගවේෂණය.',
    explanationSi:
      'ආලෝකය වසරකදී රික්තයක් තුළ ගමන් කරන දුර ආලෝක වර්ෂයක් (ly) ලෙස හැඳින්වේ. රාත්‍රී අහසේ තරු රටා නිරීක්ෂණයට දුරේක්ෂ සහ තාරකා සිතියම් භාවිත කෙරේ.',
    definitions: [
      {
        termEn: 'Light Year',
        termSi: 'ආලෝක වර්ෂය',
        definitionSi: 'ආලෝකය රික්තයක් තුළ එක් වර්ෂයකදී ගමන් කරන දුර වේ.',
      },
    ],
    isExamFocus: false,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g11-u09',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 9,
    titleEn: 'Heat',
    titleSi: 'තාපය',
    summarySi:
      'උෂ්ණත්වය හා තාපය, විශිෂ්ට තාප ධාරිතාව (Q = mcΔθ), තාප ධාරිතාව, අවස්ථා විපර්යාස, ගුප්ත තාපය සහ තාප සංක්‍රමණ ක්‍රම.',
    explanationSi:
      'ස්කන්ධය m, විශිෂ්ට තාප ධාරිතාව c වූ වස්තුවක උෂ්ණත්වය Δθ ප්‍රමාණයකින් ඉහළ නැංවීමට අවශ්‍ය තාප ප්‍රමාණය Q = mcΔθ වේ. තාපය සන්නයනය, සංවහනය සහ විකිරණය යන ක්‍රම තුනෙන් සම්ප්‍රේෂණය වේ.',
    definitions: [
      {
        termEn: 'Specific Heat Capacity (c)',
        termSi: 'විශිෂ්ට තාප ධාරිතාව',
        definitionSi: 'යම් ද්‍රව්‍යයක 1 kg ස්කන්ධයක උෂ්ණත්වය 1 K (හෝ 1 °C) කින් ඉහළ නැංවීමට අවශ්‍ය තාප ප්‍රමාණයයි (ඒකකය J kg⁻¹ K⁻¹).',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g11-u10',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 10,
    titleEn: 'Electric Power Utilization',
    titleSi: 'විද්‍යුත් ජවය ප්‍රයෝජනයට ගැනීම',
    summarySi:
      'විද්‍යුත් ජවය (P = VI), විද්‍යුත් ශක්තිය (E = VIt), කිලෝවොට් පැය (kWh / ඒකකය), ගෘහස්ථ විදුලි පරිපථ සහ ආරක්ෂක උපක්‍රම (විලායක, ට්‍රිප් ස්විචය).',
    explanationSi:
      'ගෘහස්ථ විදුලි බිල්පත් ගණනය කරන්නේ කිලෝවොට් පැය (1 kWh = 3.6 × 10⁶ J) නම් ඒකකයෙනි. අධි ධාරාවෙන් උපකරණ ආරක්ෂා කිරීමට විලායක (Fuse) සහ MCB ද, විදුලි සැර වැදීමෙන් ජීවිත ආරක්ෂා කිරීමට RCCB/ට්‍රිප් ස්විචය ද භාවිත කෙරේ.',
    definitions: [
      {
        termEn: 'Kilowatt-hour (kWh)',
        termSi: 'කිලෝවොට් පැය (kWh)',
        definitionSi: '1 kW ජවයක් ඇති උපකරණයක් පැය 1ක් ක්‍රියා කරන විට වැය වන විද්‍යුත් ශක්ති ප්‍රමාණයයි (1 ඒකකය).',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g11-u11',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 11,
    titleEn: 'Electronics',
    titleSi: 'ඉලෙක්ට්‍රොනික විද්‍යාව',
    summarySi:
      'අර්ධ සන්නායක, p-n සන්ධි ඩයෝඩ, LED, ඍජුකරණය, ට්‍රාන්සිස්ටර (වර්ධක හා ස්විච) සහ තාර්කික ද්වාර.',
    explanationSi:
      'සිලිකන් (Si) සහ ජර්මේනියම් (Ge) ප්‍රධාන අර්ධ සන්නායක වේ. ඩයෝඩයක් විදුලි ධාරාව එක් දිශාවකට පමණක් ගමන් කිරීමට ඉඩ සලසයි (පෙරනැඹුරු අවස්ථාවේදී). මෙම ගුණය AC ධාරාව DC ධාරාව බවට හැරවීමට (ඍජුකරණය) යොදා ගැනේ.',
    definitions: [
      {
        termEn: 'Rectification',
        termSi: 'ඍජුකරණය',
        definitionSi: 'ප්‍රත්‍යාවර්ත ධාරාවක් (AC) සරල ධාරාවක් (DC) බවට පරිවර්තනය කිරීමේ ක්‍රියාවලියයි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
  {
    id: 'phy-g11-u13',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 13,
    titleEn: 'Electromagnetic Induction',
    titleSi: 'විද්‍යුත් චුම්බක ප්‍රේරණය',
    summarySi:
      'ෆැරඩේ නියමය, ප්‍රත්‍යාවර්ත ධාරා ඩයිනමෝව, චුම්බක ක්ෂේත්‍රයක ධාරා ගෙන යන සන්නායකය මත බලය (ෆ්ලෙමින්ගේ වම් අත් නියමය) සහ පරිණාමක.',
    explanationSi:
      'දඟරයක් හරහා චුම්බක ස්‍රාවය වෙනස් වන විට එම දඟරයේ විද්‍යුත් ගාමක බලයක් ප්‍රේරණය වීම විද්‍යුත් චුම්බක ප්‍රේරණයයි. ප්‍රත්‍යාවර්ත වෝල්ටීයතාවය ඉහළ නැංවීමට (step-up) හෝ පහත හෙළීමට (step-down) පරිණාමක භාවිත කෙරේ: Vₛ / Vₚ = Nₛ / Nₚ.',
    definitions: [
      {
        termEn: 'Transformer',
        termSi: 'පරිණාමකය',
        definitionSi: 'විද්‍යුත් චුම්බක ප්‍රේරණය මගින් AC වෝල්ටීයතාවයක් වෙනස් කිරීමට යොදා ගන්නා උපකරණයකි.',
      },
    ],
    isExamFocus: true,
    isOfficialBaseline: true,
  },
];

/**
 * Verified textbook MCQ and structured practice questions in Sinhala medium.
 */
export const OL_STARTER_QUESTIONS: ExploreQuestion[] = [
  // Biology MCQs
  {
    id: 'q-bio-mcq-1',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 1,
    questionType: 'mcq',
    questionSi: 'සජීවීන්ගේ ප්‍රධාන ශක්ති ප්‍රභවය ලෙස ක්‍රියා කරන ජෛව අණු කාණ්ඩය කුමක්ද?',
    options: ['කාබොහයිඩ්‍රේට', 'න්‍යෂ්ටික අම්ල', 'ඛනිජ ලවණ', 'විටමින්'],
    correctIndex: 0,
    explanationSi: 'කාබොහයිඩ්‍රේට (විශේෂයෙන් ග්ලූකෝස්) සෛලීය ශ්වසනයේදී බිඳ හෙළීමෙන් ශක්තිය ලබා දෙන ප්‍රධාන ශක්ති ප්‍රභවයයි.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-bio-mcq-2',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 6,
    questionType: 'mcq',
    questionSi: 'ශාක සෛලයක පමණක් දක්නට ලැබෙන, සත්ත්ව සෛලයක නොමැති ව්‍යුහ යුගලය කුමක්ද?',
    options: [
      'න්‍යෂ්ටිය හා මයිටොකොන්ඩ්‍රියා',
      'සෛල බිත්තිය හා හරිතලව',
      'රයිබොසෝම හා ප්ලාස්ම පටලය',
      'සෛල ප්ලාස්මය හා ගොල්ගි දේහය',
    ],
    correctIndex: 1,
    explanationSi: 'සෙලියුලෝස් සෛල බිත්තිය සහ හරිතලව (Chloroplasts) ශාක සෛලවලට ආවේණික වේ.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-bio-mcq-3',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 6,
    questionType: 'mcq',
    questionSi: 'සෛලීය ශ්වසනය මගින් ශක්තිය (ATP) නිපදවීම සිදුවන ඉන්ද්‍රියිකාව කුමක්ද?',
    options: ['රයිබොසෝමය', 'රික්තකය', 'මයිටොකොන්ඩ්‍රියාව', 'සෛල බිත්තිය'],
    correctIndex: 2,
    explanationSi: 'මයිටොකොන්ඩ්‍රියා "සෛලයේ ශක්ති ජනකාගාරය" ලෙස හැඳින්වෙන අතර ස්වායු ශ්වසනය එහි සිදු වේ.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-bio-mcq-4',
    subject: 'biology',
    grade: 'Grade 11',
    unitNumber: 2,
    questionType: 'mcq',
    questionSi: 'ප්‍රභාසංශ්ලේෂණ ක්‍රියාවලියේදී වායුගෝලයට නිදහස් වන වායුව කුමක්ද?',
    options: ['කාබන් ඩයොක්සයිඩ්', 'නයිට්‍රජන්', 'ඔක්සිජන්', 'හයිඩ්‍රජන්'],
    correctIndex: 2,
    explanationSi: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ සමීකරණය අනුව ඔක්සිජන් (O₂) නිදහස් වේ.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-bio-mcq-5',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 20,
    questionType: 'mcq',
    questionSi: 'විෂමයුග්මක දෙදෙනෙකු (Tt × Tt) මුහුම් කළ විට F₂ පරම්පරාවේ රූපානුදර්ශ අනුපාතය කුමක්ද?',
    options: ['1 : 1', '3 : 1', '1 : 2 : 1', '2 : 1'],
    correctIndex: 1,
    explanationSi: 'Tt × Tt මුහුමෙන් TT : Tt : tt = 1 : 2 : 1 වන අතර උස : මිටි රූපානුදර්ශ අනුපාතය 3 : 1 වේ.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  // Biology Practice Questions
  {
    id: 'q-bio-prac-1',
    subject: 'biology',
    grade: 'Grade 10',
    unitNumber: 6,
    questionType: 'practice',
    questionSi: 'ශාක සෛලයක් සහ සත්ත්ව සෛලයක් අතර ප්‍රධාන වෙනස්කම් 3ක් ලියන්න.',
    options: [],
    correctIndex: 0,
    explanationSi: '',
    answerGuideSi:
      '1. ශාක සෛලයේ සෙලියුලෝස් සෛල බිත්තියක් ඇත; සත්ත්ව සෛලයේ නැත.\n2. ශාක සෛලයේ හරිතලව (Chloroplasts) ඇත; සත්ත්ව සෛලයේ නැත.\n3. ශාක සෛලයේ විශාල මධ්‍ය රික්තකයක් ඇත; සත්ත්ව සෛලයේ කුඩා රික්තක කිහිපයක් හෝ නොතිබිය හැක.',
    isOfficialBaseline: true,
  },
  {
    id: 'q-bio-prac-2',
    subject: 'biology',
    grade: 'Grade 11',
    unitNumber: 2,
    questionType: 'practice',
    questionSi: 'ප්‍රභාසංශ්ලේෂණයේ තුලිත රසායනික සමීකරණය ලියා අත්‍යවශ්‍ය බාහිර සාධක දෙකක් නම් කරන්න.',
    options: [],
    correctIndex: 0,
    explanationSi: '',
    answerGuideSi:
      'සමීකරණය: 6CO₂ + 6H₂O —(ආලෝකය, හරිතප්‍රද)→ C₆H₁₂O₆ + 6O₂.\nඅත්‍යවශ්‍ය සාධක: කාබන් ඩයොක්සයිඩ් (CO₂), ජලය (H₂O), සූර්ය ආලෝකය සහ හරිතප්‍රද.',
    isOfficialBaseline: true,
  },

  // Chemistry MCQs
  {
    id: 'q-chem-mcq-1',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 3,
    questionType: 'mcq',
    questionSi: 'කාබන් (¹²₆C) පරමාණුවක නියුට්‍රෝන සංඛ්‍යාව කීයද?',
    options: ['6', '12', '18', '4'],
    correctIndex: 0,
    explanationSi: 'නියුට්‍රෝන සංඛ්‍යාව = ස්කන්ධ ක්‍රමාංකය (A) − පරමාණුක ක්‍රමාංකය (Z) = 12 − 6 = 6.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-chem-mcq-2',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 10,
    questionType: 'mcq',
    questionSi: 'සෝඩියම් ක්ලෝරයිඩ් (NaCl) හි පවතින රසායනික බන්ධන වර්ගය කුමක්ද?',
    options: ['සහසංයුජ බන්ධනය', 'අයනික බන්ධනය', 'හයිඩ්‍රජන් බන්ධනය', 'ලෝහක බන්ධනය'],
    correctIndex: 1,
    explanationSi: 'Na පරමාණුව ඉලෙක්ට්‍රෝනයක් පිටකර Na⁺ අයනය ද Cl ඉලෙක්ට්‍රෝනයක් ලබාගෙන Cl⁻ අයනය ද සාදන බැවින් එය අයනික බන්ධනයකි.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-chem-mcq-3',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 7,
    questionType: 'mcq',
    questionSi: 'ඕනෑම ද්‍රව්‍යයක මවුල 1ක අඩංගු අංශු සංඛ්‍යාව (ඇවගාඩ්‍රෝ නියතය) කීයද?',
    options: ['6.022 × 10²²', '6.022 × 10²³', '3.011 × 10²³', '1.602 × 10⁻¹⁹'],
    correctIndex: 1,
    explanationSi: 'ඇවගාඩ්‍රෝ නියතය L = 6.022 × 10²³ mol⁻¹ වේ.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-chem-mcq-4',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 17,
    questionType: 'mcq',
    questionSi: 'පහත සඳහන් කුමන වෙනසකින් රසායනික ප්‍රතික්‍රියාවක ශීඝ්‍රතාවය අඩු වේද?',
    options: ['උෂ්ණත්වය වැඩි කිරීම', 'සාන්ද්‍රණය අඩු කිරීම', 'පෘෂ්ඨ වර්ගඵලය වැඩි කිරීම', 'උත්ප්‍රේරකයක් එකතු කිරීම'],
    correctIndex: 1,
    explanationSi: 'ප්‍රතික්‍රියකවල සාන්ද්‍රණය අඩු කළ විට අංශු අතර ගැටුම් සංඛ්‍යාව අඩු වී ප්‍රතික්‍රියා ශීඝ්‍රතාවය අඩු වේ.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-chem-mcq-5',
    subject: 'chemistry',
    grade: 'Grade 11',
    unitNumber: 12,
    questionType: 'mcq',
    questionSi: 'අම්ල වැසි ඇති වීමට ප්‍රධාන වශයෙන් දායක වන වායු යුගලය කුමක්ද?',
    options: ['O₂ සහ N₂', 'SO₂ සහ NO₂', 'He සහ Ar', 'H₂ සහ Ne'],
    correctIndex: 1,
    explanationSi: 'සල්ෆර් ඩයොක්සයිඩ් (SO₂) සහ නයිට්‍රජන් ඩයොක්සයිඩ් (NO₂) වැසි ජලය සමඟ ප්‍රතික්‍රියා කර අම්ල වැසි සාදයි.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  // Chemistry Practice Questions
  {
    id: 'q-chem-prac-1',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 7,
    questionType: 'practice',
    questionSi: 'ජලය (H₂O) ග්‍රෑම් 36ක ඇති මවුල සංඛ්‍යාව ගණනය කරන්න. (H = 1, O = 16)',
    options: [],
    correctIndex: 0,
    explanationSi: '',
    answerGuideSi:
      'H₂O හි මවුලික ස්කන්ධය (M) = (2 × 1) + 16 = 18 g mol⁻¹.\nමවුල ගණන (n) = m / M = 36 g / 18 g mol⁻¹ = 2 mol.',
    isOfficialBaseline: true,
  },
  {
    id: 'q-chem-prac-2',
    subject: 'chemistry',
    grade: 'Grade 10',
    unitNumber: 17,
    questionType: 'practice',
    questionSi: 'රසායනික ප්‍රතික්‍රියාවක ශීඝ්‍රතාවයට බලපාන ප්‍රධාන සාධක 4 ලියන්න.',
    options: [],
    correctIndex: 0,
    explanationSi: '',
    answerGuideSi:
      '1. ඝන ප්‍රතික්‍රියකවල පෘෂ්ඨ වර්ගඵලය\n2. ද්‍රාවණවල සාන්ද්‍රණය\n3. උෂ්ණත්වය\n4. උත්ප්‍රේරක භාවිතය',
    isOfficialBaseline: true,
  },

  // Physics MCQs
  {
    id: 'q-phy-mcq-1',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 19,
    questionType: 'mcq',
    questionSi: 'ප්‍රතිරෝධය 4 Ω වූ සන්නායකයක් තුළින් 2 A ධාරාවක් ගලයි නම් එහි දෙකෙළවර විභව අන්තරය කීයද?',
    options: ['2 V', '6 V', '8 V', '0.5 V'],
    correctIndex: 2,
    explanationSi: 'ඕම්ගේ නියමය අනුව V = IR = 2 A × 4 Ω = 8 V.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-phy-mcq-2',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 4,
    questionType: 'mcq',
    questionSi: 'ස්කන්ධය 5 kg වන වස්තුවකට 3 m s⁻² ත්වරණයක් ලබා දීමට අවශ්‍ය අසමතුලිත බලය කීයද?',
    options: ['1.67 N', '8 N', '15 N', '2 N'],
    correctIndex: 2,
    explanationSi: 'නිව්ටන්ගේ දෙවන නියමය අනුව F = ma = 5 kg × 3 m s⁻² = 15 N.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-phy-mcq-3',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 2,
    questionType: 'mcq',
    questionSi: 'ප්‍රවේග-කාල (v-t) ප්‍රස්තාරයක අනුක්‍රමණය මගින් නිරූපණය කරන භෞතික රාශිය කුමක්ද?',
    options: ['විස්ථාපනය', 'ත්වරණය', 'බලය', 'කාර්යය'],
    correctIndex: 1,
    explanationSi: 'ප්‍රවේග-කාල ප්‍රස්තාරයක අනුක්‍රමණය Δv / Δt = ත්වරණය (a) වේ. ප්‍රස්තාරය යට වර්ගඵලයෙන් විස්ථාපනය ලැබේ.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-phy-mcq-4',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 4,
    questionType: 'mcq',
    questionSi: 'තරංගයක සංඛ්‍යාතය 50 Hz සහ තරංග ආයාමය 2 m නම් තරංගයේ වේගය කීයද?',
    options: ['25 m s⁻¹', '52 m s⁻¹', '100 m s⁻¹', '0.04 m s⁻¹'],
    correctIndex: 2,
    explanationSi: 'තරංග සමීකරණය v = fλ = 50 Hz × 2 m = 100 m s⁻¹.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  {
    id: 'q-phy-mcq-5',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 10,
    questionType: 'mcq',
    questionSi: 'ගෘහස්ථ විදුලි පරිපථයක විදුලි සැර වැදීමෙන් ජීවිත ආරක්ෂා කිරීමට යොදන උපකරණය කුමක්ද?',
    options: ['වෝල්ට්මීටරය', 'ට්‍රිප් ස්විචය (RCCB)', 'රියෝස්ටැටය', 'ඇමීටරය'],
    correctIndex: 1,
    explanationSi: 'RCCB / ට්‍රිප් ස්විචය භූගත ධාරා කාන්දුවක් හඳුනාගෙන ක්ෂණිකව පරිපථය විසන්ධි කරයි.',
    answerGuideSi: '',
    isOfficialBaseline: true,
  },
  // Physics Practice Questions
  {
    id: 'q-phy-prac-1',
    subject: 'physics',
    grade: 'Grade 10',
    unitNumber: 19,
    questionType: 'practice',
    questionSi: '6 Ω සහ 3 Ω ප්‍රතිරෝධක දෙකක් සමාන්තරගතව සම්බන්ධ කළ විට සමක ප්‍රතිරෝධය ගණනය කරන්න.',
    options: [],
    correctIndex: 0,
    explanationSi: '',
    answerGuideSi:
      'සමාන්තරගත සූත්‍රය: 1/R = 1/R₁ + 1/R₂\n1/R = 1/6 + 1/3 = (1 + 2)/6 = 3/6 = 1/2\nඑම නිසා සමක ප්‍රතිරෝධය R = 2 Ω.',
    isOfficialBaseline: true,
  },
  {
    id: 'q-phy-prac-2',
    subject: 'physics',
    grade: 'Grade 11',
    unitNumber: 9,
    questionType: 'practice',
    questionSi: 'ස්කන්ධය 2 kg වන ජලයේ උෂ්ණත්වය 25 °C සිට 75 °C දක්වා ඉහළ නැංවීමට අවශ්‍ය තාපය සොයන්න. (ජලයේ c = 4200 J kg⁻¹ K⁻¹)',
    options: [],
    correctIndex: 0,
    explanationSi: '',
    answerGuideSi:
      'Δθ = 75 − 25 = 50 °C (50 K)\nQ = mcΔθ = 2 × 4200 × 50 = 420,000 J (420 kJ).',
    isOfficialBaseline: true,
  },
];

export const OL_EXAM_PREP_GUIDE: Record<
  'biology' | 'chemistry' | 'physics',
  {
    paperStructureSi: string[];
    keyFormulasOrFacts: { label: string; value: string }[];
    examTipsSi: string[];
  }
> = {
  biology: {
    paperStructureSi: [
      'I කොටස (MCQ): ශ්‍රී ලංකා සා.පෙළ විද්‍යා ප්‍රශ්න පත්‍රයේ ජීව විද්‍යා ඒකකවලින් බහුවරණ ප්‍රශ්න ඇතුළත් වේ.',
      'II කොටස (ව්‍යුහගත රචනා හා රචනා): සෛල රූප සටහන් නම් කිරීම, ප්‍රභාසංශ්ලේෂණ පරීක්ෂණ, ප්‍රවේණි ක්‍රොස් (Punnett squares) සහ මානව පද්ධති නිතර අසනු ලැබේ.',
    ],
    keyFormulasOrFacts: [
      { label: 'ප්‍රභාසංශ්ලේෂණ සමීකරණය', value: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂' },
      { label: 'ඒකලක්ෂණ මුහුම (Tt × Tt) රූපානුදර්ශ', value: '3 : 1' },
      { label: 'ඒකලක්ෂණ මුහුම (Tt × Tt) ප්‍රවේණිදර්ශ', value: '1 : 2 : 1 (TT:Tt:tt)' },
      { label: '1 නැනෝමීටරය (nm)', value: '10⁻⁹ m' },
    ],
    examTipsSi: [
      'රූප සටහන් නම් කිරීමේදී පැහැදිලිව නිතරම ඊතල නොයොදා සරල රේඛා භාවිත කරන්න.',
      'ජෛව අණු පරීක්ෂණ (බෙනඩික්ට්, අයඩින්, බියුරෙට්, සුඩාන් III) වර්ණ වෙනස්කම් නිවැරදිව මතක තබා ගන්න.',
      'මානව පද්ධතිවල කෘත්‍යයන් ලියන විට විද්‍යාත්මක පාරිභාෂික පද නිවැරදිව භාවිත කරන්න.',
    ],
  },
  chemistry: {
    paperStructureSi: [
      'I කොටස (MCQ): පරමාණුක ව්‍යුහය, ඉලෙක්ට්‍රෝන වින්‍යාසය, මවුල ගණනය කිරීම් සහ පාරිසරික රසායනයෙන් බහුවරණ ප්‍රශ්න පැමිණේ.',
      'II කොටස (ව්‍යුහගත හා රචනා): ලුවිස් ව්‍යුහ ඇඳීම, ප්‍රතික්‍රියා සමීකරණ තුලිත කිරීම, සාන්ද්‍රණ ගණනය කිරීම් සහ ප්‍රතික්‍රියා ශීඝ්‍රතා ප්‍රස්තාර නිතර විමසේ.',
    ],
    keyFormulasOrFacts: [
      { label: 'ස්කන්ධ ක්‍රමාංකය', value: 'A = Z + N' },
      { label: 'මවුල ගණන', value: 'n = m / M' },
      { label: 'සාන්ද්‍රණය', value: 'C = n / V (mol dm⁻³)' },
      { label: 'ඇවගාඩ්‍රෝ නියතය (L)', value: '6.022 × 10²³ mol⁻¹' },
      { label: 'ඇල්කේන / ඇල්කීන පොදු සූත්‍ර', value: 'CₙH₂ₙ₊₂ / CₙH₂ₙ' },
    ],
    examTipsSi: [
      'සෑම රසායනික සමීකරණයක්ම ලියූ පසු දෙපස පරමාණු සංඛ්‍යාව තුලිත දැයි නැවත පරීක්ෂා කරන්න.',
      'මවුල හා සාන්ද්‍රණ ගණනය කිරීම්වලදී ඒකක (g, mol, dm³, g mol⁻¹) අනිවාර්යයෙන්ම දක්වන්න.',
      'ප්‍රතික්‍රියා ශීඝ්‍රතා පරීක්ෂණවලදී පාලිත විචල්‍යයන් හා ස්වායත්ත විචල්‍යය වෙන්කර හඳුනා ගන්න.',
    ],
  },
  physics: {
    paperStructureSi: [
      'I කොටස (MCQ): චලිත ප්‍රස්තාර, නිව්ටන් නියම, ඕම්ගේ නියමය, තරංග, ප්‍රකාශ විද්‍යාව සහ විද්‍යුත් ජවයෙන් කෙටි ගණනය කිරීම් බහුලයි.',
      'II කොටස (ව්‍යුහගත හා රචනා): SI ඒකක යොදා පියවරෙන් පියවර ගණනය කිරීම්, පරිපථ රූප සටහන් සහ කිරණ සටහන් ඇඳීමට ලකුණු හිමිවේ.',
    ],
    keyFormulasOrFacts: [
      { label: 'ත්වරණය', value: 'a = (v − u) / t' },
      { label: 'නිව්ටන්ගේ දෙවන නියමය', value: 'F = ma' },
      { label: 'ද්‍රවස්ථිති පීඩනය', value: 'P = hρg' },
      { label: 'ඕම්ගේ නියමය', value: 'V = IR' },
      { label: 'තරංග වේගය', value: 'v = fλ' },
      { label: 'තාපය', value: 'Q = mcΔθ' },
      { label: 'විද්‍යුත් ජවය / ශක්තිය', value: 'P = VI  |  E = VIt' },
      { label: 'පරිණාමක අනුපාතය', value: 'Vₛ / Vₚ = Nₛ / Nₚ' },
    ],
    examTipsSi: [
      'ගණනය කිරීම් ආරම්භ කිරීමට පෙර සියලුම රාශි SI ඒකකවලට (kg, m, s, A, V, Ω) පරිවර්තනය කරන්න.',
      'පළමුව සූත්‍රය ලියා, ඉන්පසු දත්ත ආදේශ කර අවසන් පිළිතුර සමඟ නිවැරදි ඒකකය දක්වන්න.',
      'ප්‍රවේග-කාල ප්‍රස්තාරවල අනුක්‍රමණය (a) සහ යට වර්ගඵලය (s) පටලවා නොගන්න.',
    ],
  },
};
