import React from 'react';

export interface ScienceDiagramMeta {
  key: string;
  titleEn: string;
  titleSi: string;
  subject: 'biology' | 'chemistry' | 'physics';
  unitLabel: string;
  captionSi: string;
}

export const BUILT_IN_DIAGRAMS: ScienceDiagramMeta[] = [
  {
    key: 'plant-animal-cell',
    titleEn: 'Plant Cell vs Animal Cell',
    titleSi: 'ශාක සෛලය හා සත්ත්ව සෛලය',
    subject: 'biology',
    unitLabel: 'Grade 10 · Unit 06',
    captionSi: 'සෛල බිත්තිය, හරිතලව හා විශාල මධ්‍ය රික්තකය ශාක සෛලයට ආවේණික වේ.',
  },
  {
    key: 'photosynthesis',
    titleEn: 'Photosynthesis Overview',
    titleSi: 'ප්‍රභාසංශ්ලේෂණ ක්‍රියාවලිය',
    subject: 'biology',
    unitLabel: 'Grade 11 · Unit 02',
    captionSi: '6CO₂ + 6H₂O —(ආලෝකය, හරිතප්‍රද)→ C₆H₁₂O₆ + 6O₂',
  },
  {
    key: 'atomic-structure',
    titleEn: 'Atomic Structure (Carbon-12)',
    titleSi: 'පරමාණුක ව්‍යුහය (කාබන් — Z=6, A=12)',
    subject: 'chemistry',
    unitLabel: 'Grade 10 · Unit 03',
    captionSi: 'න්‍යෂ්ටිය තුළ ප්‍රෝටෝන 6ක් හා නියුට්‍රෝන 6ක් පවතින අතර K (2) සහ L (4) කවචවල ඉලෙක්ට්‍රෝන 6ක් ඇත.',
  },
  {
    key: 'chemical-bonding',
    titleEn: 'Ionic vs Covalent Bonding',
    titleSi: 'අයනික හා සහසංයුජ බන්ධන',
    subject: 'chemistry',
    unitLabel: 'Grade 10 · Unit 10',
    captionSi: 'අයනික බන්ධනයේදී ඉලෙක්ට්‍රෝන හුවමාරුව ද, සහසංයුජ බන්ධනයේදී ඉලෙක්ට්‍රෝන හවුලේ තබා ගැනීම ද සිදු වේ.',
  },
  {
    key: 'velocity-time-graph',
    titleEn: 'Velocity–Time Motion Graph',
    titleSi: 'ප්‍රවේග–කාල (v–t) ප්‍රස්තාරය',
    subject: 'physics',
    unitLabel: 'Grade 10 · Unit 02',
    captionSi: 'අනුක්‍රමණයෙන් ත්වරණය (a = Δv/Δt) ද, ප්‍රස්තාරය යට වර්ගඵලයෙන් විස්ථාපනය (s) ද ලැබේ.',
  },
  {
    key: 'ohms-law-circuit',
    titleEn: "Ohm's Law Simple Circuit",
    titleSi: 'ඕම්ගේ නියමය සත්‍යාපන පරිපථය',
    subject: 'physics',
    unitLabel: 'Grade 10 · Unit 19',
    captionSi: 'ඇමීටරය (A) ශ්‍රේණිගතව ද, වෝල්ට්මීටරය (V) ප්‍රතිරෝධකයට සමාන්තරගතව ද සම්බන්ධ කරයි.',
  },
];

export function renderScienceDiagram(key: string): React.ReactNode {
  switch (key) {
    case 'plant-animal-cell':
      return (
        <svg viewBox="0 0 760 320" className="w-full h-auto" role="img" aria-label="Plant Cell vs Animal Cell diagram">
          <rect width="760" height="320" fill="#F0F9FF" rx="12" />
          {/* Plant Cell */}
          <text x="190" y="34" textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="700">
            ශාක සෛලය (Plant Cell)
          </text>
          <rect x="65" y="52" width="250" height="200" rx="26" fill="#CCFBF1" stroke="#0F766E" strokeWidth="6" />
          <rect x="78" y="65" width="224" height="174" rx="20" fill="#F0FDFA" stroke="#14B8A6" strokeWidth="2.5" />
          {/* Large central vacuole */}
          <rect x="112" y="96" width="110" height="92" rx="34" fill="#DDF2FF" stroke="#2563EB" strokeWidth="2" />
          <text x="167" y="146" textAnchor="middle" fill="#183153" fontSize="11" fontWeight="600">
            මධ්‍ය රික්තකය
          </text>
          {/* Nucleus */}
          <circle cx="255" cy="112" r="24" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <circle cx="255" cy="112" r="8" fill="#B45309" />
          <text x="255" y="149" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="600">
            න්‍යෂ්ටිය
          </text>
          {/* Chloroplasts */}
          <ellipse cx="116" cy="212" rx="20" ry="10" fill="#16A34A" />
          <ellipse cx="222" cy="212" rx="20" ry="10" fill="#16A34A" />
          <text x="169" y="216" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="600">
            හරිතලව
          </text>
          {/* Mitochondrion */}
          <ellipse cx="258" cy="184" rx="16" ry="8" fill="#F97316" />
          <text x="190" y="278" textAnchor="middle" fill="#183153" fontSize="12">
            සෛල බිත්තිය + හරිතලව + විශාල රික්තකය
          </text>

          {/* Divider */}
          <line x1="380" y1="30" x2="380" y2="290" stroke="#BCE3FB" strokeDasharray="5 5" strokeWidth="1.5" />

          {/* Animal Cell */}
          <text x="570" y="34" textAnchor="middle" fill="#2196D2" fontSize="15" fontWeight="700">
            සත්ත්ව සෛලය (Animal Cell)
          </text>
          <ellipse cx="570" cy="152" rx="122" ry="96" fill="#EFF6FF" stroke="#2196D2" strokeWidth="3.5" />
          {/* Nucleus */}
          <circle cx="565" cy="146" r="30" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <circle cx="565" cy="146" r="10" fill="#B45309" />
          <text x="565" y="191" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="600">
            න්‍යෂ්ටිය
          </text>
          {/* Mitochondria */}
          <ellipse cx="498" cy="116" rx="18" ry="9" fill="#F97316" transform="rotate(-18 498 116)" />
          <ellipse cx="638" cy="188" rx="18" ry="9" fill="#F97316" transform="rotate(14 638 188)" />
          <text x="498" y="99" textAnchor="middle" fill="#C2410C" fontSize="10" fontWeight="600">
            මයිටොකොන්ඩ්‍රියා
          </text>
          {/* Small vacuole & ribosomes */}
          <circle cx="628" cy="114" r="11" fill="#DDF2FF" stroke="#2563EB" strokeWidth="1.5" />
          <text x="628" y="97" textAnchor="middle" fill="#183153" fontSize="9.5" fontWeight="600">
            කුඩා රික්තකය
          </text>
          <circle cx="508" cy="196" r="3" fill="#183153" />
          <circle cx="518" cy="204" r="3" fill="#183153" />
          <circle cx="528" cy="194" r="3" fill="#183153" />
          <text x="518" y="222" textAnchor="middle" fill="#183153" fontSize="10">
            රයිබොසෝම
          </text>
          <text x="570" y="278" textAnchor="middle" fill="#183153" fontSize="12">
            ප්ලාස්ම පටලය පමණි (සෛල බිත්ති/හරිතලව නැත)
          </text>
        </svg>
      );

    case 'photosynthesis':
      return (
        <svg viewBox="0 0 760 280" className="w-full h-auto" role="img" aria-label="Photosynthesis process diagram">
          <rect width="760" height="280" fill="#F0F9FF" rx="12" />
          {/* Sunlight */}
          <circle cx="130" cy="70" r="32" fill="#FDE047" stroke="#EAB308" strokeWidth="3" />
          <text x="130" y="74" textAnchor="middle" fill="#854D0E" fontSize="11" fontWeight="700">
            සූර්ය ආලෝකය
          </text>
          {/* CO2 input */}
          <rect x="44" y="138" width="150" height="44" rx="10" fill="#DDF2FF" stroke="#2196D2" strokeWidth="2" />
          <text x="119" y="164" textAnchor="middle" fill="#183153" fontSize="13" fontWeight="700">
            6CO₂ (වාතයෙන්)
          </text>
          {/* H2O input */}
          <rect x="44" y="200" width="150" height="44" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="119" y="226" textAnchor="middle" fill="#075985" fontSize="13" fontWeight="700">
            6H₂O (මුල්වලින්)
          </text>

          {/* Arrows into leaf */}
          <line x1="168" y1="84" x2="290" y2="132" stroke="#EAB308" strokeWidth="3" />
          <line x1="194" y1="160" x2="278" y2="160" stroke="#2196D2" strokeWidth="3" />
          <line x1="194" y1="222" x2="278" y2="188" stroke="#0284C7" strokeWidth="3" />

          {/* Leaf / Chloroplast center */}
          <ellipse cx="380" cy="160" rx="102" ry="68" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
          <text x="380" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
            හරිතප්‍රද
          </text>
          <text x="380" y="172" textAnchor="middle" fill="#DCFCE7" fontSize="12" fontWeight="600">
            (Chloroplasts)
          </text>
          <text x="380" y="194" textAnchor="middle" fill="#BBF7D0" fontSize="11">
            ශාක පත්‍ර සෛල
          </text>

          {/* Arrows out */}
          <line x1="482" y1="146" x2="554" y2="122" stroke="#0F766E" strokeWidth="3" />
          <line x1="482" y1="176" x2="554" y2="200" stroke="#0D9488" strokeWidth="3" />

          {/* Outputs */}
          <rect x="556" y="96" width="166" height="52" rx="10" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
          <text x="639" y="119" textAnchor="middle" fill="#115E59" fontSize="13" fontWeight="700">
            C₆H₁₂O₆ (ග්ලූකෝස්)
          </text>
          <text x="639" y="137" textAnchor="middle" fill="#0F766E" fontSize="10.5">
            පිෂ්ටය ලෙස ගබඩා වේ
          </text>

          <rect x="556" y="174" width="166" height="52" rx="10" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2" />
          <text x="639" y="197" textAnchor="middle" fill="#166534" fontSize="13" fontWeight="700">
            6O₂ (ඔක්සිජන්)
          </text>
          <text x="639" y="215" textAnchor="middle" fill="#15803D" fontSize="10.5">
            වායුගෝලයට නිදහස් වේ
          </text>
        </svg>
      );

    case 'atomic-structure':
      return (
        <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Carbon-12 atomic structure diagram">
          <rect width="760" height="300" fill="#F0F9FF" rx="12" />
          {/* Shells */}
          <circle cx="240" cy="150" r="108" fill="none" stroke="#2196D2" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="240" cy="150" r="64" fill="none" stroke="#0284C7" strokeWidth="2" />
          {/* Nucleus */}
          <circle cx="240" cy="150" r="28" fill="#183153" />
          <text x="240" y="146" textAnchor="middle" fill="#FDE047" fontSize="11" fontWeight="700">
            6p⁺
          </text>
          <text x="240" y="162" textAnchor="middle" fill="#BCE3FB" fontSize="11" fontWeight="700">
            6n⁰
          </text>
          {/* Inner shell K electrons (2) */}
          <circle cx="240" cy="86" r="7" fill="#06B6D4" stroke="#183153" strokeWidth="1.5" />
          <circle cx="240" cy="214" r="7" fill="#06B6D4" stroke="#183153" strokeWidth="1.5" />
          {/* Outer shell L electrons (4) */}
          <circle cx="240" cy="42" r="7" fill="#2196D2" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="240" cy="258" r="7" fill="#2196D2" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="132" cy="150" r="7" fill="#2196D2" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="348" cy="150" r="7" fill="#2196D2" stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Info panel */}
          <text x="430" y="68" fill="#183153" fontSize="18" fontWeight="800">
            කාබන් පරමාණුව (¹²₆C)
          </text>
          <rect x="430" y="88" width="286" height="156" rx="10" fill="#FFFFFF" stroke="#BCE3FB" strokeWidth="1.5" />
          <text x="452" y="118" fill="#183153" fontSize="13.5" fontWeight="700">
            පරමාණුක ක්‍රමාංකය (Z) = 6 (ප්‍රෝටෝන 6)
          </text>
          <text x="452" y="146" fill="#183153" fontSize="13.5" fontWeight="700">
            ස්කන්ධ ක්‍රමාංකය (A) = 12 (6p + 6n)
          </text>
          <text x="452" y="174" fill="#2196D2" fontSize="13.5" fontWeight="700">
            ඉලෙක්ට්‍රෝන වින්‍යාසය = 2, 4
          </text>
          <text x="452" y="202" fill="#64748B" fontSize="12">
            K කවචය (පළමු) = ඉලෙක්ට්‍රෝන 2
          </text>
          <text x="452" y="224" fill="#64748B" fontSize="12">
            L කවචය (දෙවන) = ඉලෙක්ට්‍රෝන 4
          </text>
        </svg>
      );

    case 'chemical-bonding':
      return (
        <svg viewBox="0 0 760 280" className="w-full h-auto" role="img" aria-label="Ionic and covalent bonding diagram">
          <rect width="760" height="280" fill="#F0F9FF" rx="12" />
          {/* Ionic */}
          <text x="190" y="36" textAnchor="middle" fill="#2196D2" fontSize="15" fontWeight="700">
            අයනික බන්ධනය (NaCl)
          </text>
          <circle cx="122" cy="142" r="46" fill="#DDF2FF" stroke="#2196D2" strokeWidth="2.5" />
          <text x="122" y="146" textAnchor="middle" fill="#183153" fontSize="16" fontWeight="800">
            Na⁺
          </text>
          <text x="122" y="210" textAnchor="middle" fill="#64748B" fontSize="11">
            2, 8 (1 e⁻ පිටකරයි)
          </text>

          <line x1="170" y1="114" x2="210" y2="114" stroke="#E11D48" strokeWidth="2.5" />
          <text x="190" y="104" textAnchor="middle" fill="#BE123C" fontSize="11" fontWeight="700">
            e⁻ හුවමාරුව
          </text>

          <circle cx="258" cy="142" r="46" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2.5" />
          <text x="258" y="146" textAnchor="middle" fill="#115E59" fontSize="16" fontWeight="800">
            Cl⁻
          </text>
          <text x="258" y="210" textAnchor="middle" fill="#64748B" fontSize="11">
            2, 8, 8 (1 e⁻ ලබාගනී)
          </text>
          <text x="190" y="248" textAnchor="middle" fill="#183153" fontSize="12">
            ධන හා ඍණ අයන අතර විද්‍යුත් ආකර්ෂණය
          </text>

          <line x1="380" y1="30" x2="380" y2="255" stroke="#BCE3FB" strokeDasharray="5 5" strokeWidth="1.5" />

          {/* Covalent */}
          <text x="570" y="36" textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="700">
            සහසංයුජ බන්ධනය (H₂O)
          </text>
          <circle cx="570" cy="138" r="42" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="570" y="144" textAnchor="middle" fill="#991B1B" fontSize="18" fontWeight="800">
            O
          </text>
          <circle cx="496" cy="184" r="28" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <text x="496" y="190" textAnchor="middle" fill="#075985" fontSize="15" fontWeight="800">
            H
          </text>
          <circle cx="644" cy="184" r="28" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <text x="644" y="190" textAnchor="middle" fill="#075985" fontSize="15" fontWeight="800">
            H
          </text>
          {/* Shared pairs */}
          <circle cx="529" cy="160" r="4.5" fill="#183153" />
          <circle cx="536" cy="171" r="4.5" fill="#183153" />
          <circle cx="611" cy="160" r="4.5" fill="#183153" />
          <circle cx="604" cy="171" r="4.5" fill="#183153" />
          <text x="570" y="248" textAnchor="middle" fill="#183153" fontSize="12">
            ඉලෙක්ට්‍රෝන යුගල හවුලේ තබා ගැනීම
          </text>
        </svg>
      );

    case 'velocity-time-graph':
      return (
        <svg viewBox="0 0 760 300" className="w-full h-auto" role="img" aria-label="Velocity time graph diagram">
          <rect width="760" height="300" fill="#F0F9FF" rx="12" />
          {/* Shaded area under graph */}
          <polygon points="110,238 290,94 490,94 610,238" fill="#DDF2FF" opacity="0.85" />
          {/* Axes */}
          <line x1="110" y1="40" x2="110" y2="238" stroke="#183153" strokeWidth="2.5" />
          <line x1="110" y1="238" x2="660" y2="238" stroke="#183153" strokeWidth="2.5" />
          {/* Graph line */}
          <polyline points="110,238 290,94 490,94 610,238" fill="none" stroke="#2196D2" strokeWidth="4" />
          {/* Dashed guides */}
          <line x1="290" y1="94" x2="290" y2="238" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="490" y1="94" x2="490" y2="238" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="110" y1="94" x2="290" y2="94" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.5" />
          {/* Labels */}
          <text x="64" y="54" fill="#183153" fontSize="13" fontWeight="700">
            v (m s⁻¹)
          </text>
          <text x="640" y="264" fill="#183153" fontSize="13" fontWeight="700">
            t (s)
          </text>
          <text x="176" y="138" fill="#183153" fontSize="12" fontWeight="700">
            ඒකාකාර ත්වරණය
          </text>
          <text x="176" y="155" fill="#183153" fontSize="11">
            (a = Δv / Δt)
          </text>
          <text x="390" y="80" textAnchor="middle" fill="#0F766E" fontSize="12" fontWeight="700">
            ඒකාකාර ප්‍රවේගය (a = 0)
          </text>
          <text x="585" y="146" fill="#BE123C" fontSize="12" fontWeight="700">
            මන්දනය
          </text>
          <text x="390" y="180" textAnchor="middle" fill="#183153" fontSize="13" fontWeight="700">
            යට වර්ගඵලය = මුළු විස්ථාපනය (s)
          </text>
          <text x="290" y="258" textAnchor="middle" fill="#64748B" fontSize="11">
            t₁
          </text>
          <text x="490" y="258" textAnchor="middle" fill="#64748B" fontSize="11">
            t₂
          </text>
          <text x="610" y="258" textAnchor="middle" fill="#64748B" fontSize="11">
            t₃
          </text>
        </svg>
      );

    case 'ohms-law-circuit':
      return (
        <svg viewBox="0 0 760 290" className="w-full h-auto" role="img" aria-label="Ohms Law simple circuit diagram">
          <rect width="760" height="290" fill="#F0F9FF" rx="12" />
          {/* Main rectangular circuit */}
          <rect x="130" y="76" width="500" height="150" fill="none" stroke="#183153" strokeWidth="3" />
          {/* Battery gap & symbol on bottom */}
          <rect x="352" y="212" width="56" height="28" fill="#F0F9FF" />
          <line x1="366" y1="202" x2="366" y2="250" stroke="#183153" strokeWidth="3.5" />
          <line x1="386" y1="214" x2="386" y2="238" stroke="#183153" strokeWidth="5" />
          <text x="355" y="198" fill="#2196D2" fontSize="13" fontWeight="700">
            +
          </text>
          <text x="392" y="198" fill="#64748B" fontSize="14" fontWeight="700">
            −
          </text>
          <text x="380" y="270" textAnchor="middle" fill="#183153" fontSize="12" fontWeight="600">
            කෝෂය / බැටරිය (E)
          </text>

          {/* Resistor on top */}
          <rect x="320" y="60" width="120" height="32" fill="#DDF2FF" stroke="#2196D2" strokeWidth="2.5" rx="4" />
          <text x="380" y="81" textAnchor="middle" fill="#183153" fontSize="13" fontWeight="800">
            ප්‍රතිරෝධකය (R)
          </text>

          {/* Voltmeter parallel across resistor */}
          <polyline points="260,76 260,152 350,152" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <polyline points="410,152 500,152 500,76" fill="none" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="380" cy="152" r="24" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <text x="380" y="158" textAnchor="middle" fill="#0284C7" fontSize="16" fontWeight="800">
            V
          </text>
          <text x="380" y="191" textAnchor="middle" fill="#075985" fontSize="11" fontWeight="600">
            වෝල්ට්මීටරය (සමාන්තරගත)
          </text>

          {/* Ammeter in series on right side */}
          <circle cx="630" cy="152" r="24" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
          <text x="630" y="158" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="800">
            A
          </text>
          <text x="692" y="150" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="600">
            ඇමීටරය
          </text>
          <text x="692" y="166" textAnchor="middle" fill="#64748B" fontSize="10.5">
            (ශ්‍රේණිගත)
          </text>

          {/* Current label */}
          <text x="195" y="64" textAnchor="middle" fill="#2196D2" fontSize="12" fontWeight="700">
            I → (V = I × R)
          </text>
        </svg>
      );

    default:
      return null;
  }
}
