import React, { useState, useEffect } from 'react';
import { 
  Map, 
  Wrench, 
  Globe2, 
  CheckCircle2, 
  BookOpen, 
  Users, 
  Award, 
  TrendingUp,
  ExternalLink,
  ChevronRight,
  MonitorPlay,
  Cpu
} from 'lucide-react';

// --- Brand Colors ---
const colors = {
  pureOrange: '#FF7023',
  cloudWhite: '#FFF5E3',
  ashGray: '#2D2A27',
  stoneGray: '#D0C8BA',
  basilGreen: '#5A6359',
  clayPink: '#95685D',
  walnutBrown: '#71584C'
};

const journeySteps = [
  {
    id: 1,
    title: "Foundation – Simply Pure for Partners",
    icon: <BookOpen className="w-6 h-6 text-white" />,
    color: "bg-[#FF7023]",
    purpose: "Introduce Pure/Everpure, basic value prop and portfolio, and unlock Rewards eligibility for individuals.",
    outcomes: "Understand what Everpure does and the portfolio at a high level. Become eligible for Pure Rewards.",
    notes: "Taken once per person and does not expire. Must be completed before a deal closes to receive Rewards.",
    links: [
      { text: "Simply Pure for Partners – Partner Academy", url: "https://partneracademy.purestorage.com/student/activity/1999196" }
    ]
  },
  {
    id: 2,
    title: "Core Technical Ramp – Technical Sales Professional (TSP)",
    icon: <MonitorPlay className="w-6 h-6 text-white" />,
    color: "bg-[#71584C]",
    purpose: "Provide a ~6-hour on-demand technical sales curriculum teaching Partner SEs how to position the Enterprise Data Cloud (EDC).",
    outcomes: "Confidently articulate and whiteboard the EDC architecture. Position main solution areas (File/Object, Fusion, AI, Cyber, Cloud).",
    notes: "Mandatory prerequisite for Partner SE Bootcamp FY27. For Elite, completed annually for a defined number of SEs.",
    links: [
      { text: "Technical Sales Professional Learning Path (FY27)", url: "https://partneracademy.purestorage.com/student/path/3099159" },
      { text: "Technical Sales Professional FY27 – Partner Central", url: "https://purestorage.my.site.com/partners/s/enablementprogram/0Qocw00000000pdCAA/technical-sales-professional-fy27" }
    ]
  },
  {
    id: 3,
    title: "In-Person Core Immersion – Partner SE Bootcamp",
    icon: <Users className="w-6 h-6 text-white" />,
    color: "bg-[#5A6359]",
    purpose: "One-day, in-person workshop that turns TSP theory into deep technical understanding and demos.",
    outcomes: "Ability to deliver a technical EDC pitch and explain Fusion, file/object, and solution areas at depth. Familiarity with sizing tools.",
    notes: "Bootcamp and Purely Technical 2-day events both satisfy the requirement. Must be enrolled in Intellum.",
    links: [
      { text: "Partner SE Bootcamp – Partner Academy", url: "https://partneracademy.purestorage.com/student/page/2420173-pure-storage-partner-se-bootcamp?course_session_id=551394" },
      { text: "My Events – Partner Academy", url: "https://partneracademy.purestorage.com/student/my_events" }
    ]
  },
  {
    id: 4,
    title: "Architecture & Solution Depth – EDC + Alliances",
    icon: <Cpu className="w-6 h-6 text-white" />,
    color: "bg-[#95685D]",
    purpose: "Take Partner SEs from 'competent on core platform' to architect-level understanding of EDC and joint solutions.",
    outcomes: "Architect-level design, joint solutions (AI factories, cyber alliances). Required for Ambassador tier.",
    notes: "Weighted heavily towards Ambassador tier and for solution practices.",
    links: [
      { text: "How to Build an Enterprise Data Cloud (For Partner SE)", url: "https://employeeacademy.purestorage.com/student/activity/2854893-how-to-build-an-enterprise-data-cloud-for-partner-se" },
      { text: "Alliance Offerings – Training & Certification (Partner Central)", url: "https://purestorage.my.site.com/partners/s/" }
    ]
  },
  {
    id: 5,
    title: "Electives & Deep Technical Mastery",
    icon: <TrendingUp className="w-6 h-6 text-white" />,
    color: "bg-[#8FA596]",
    purpose: "Allow Partner SEs to specialise by workload or solution area and prepare for certifications.",
    outcomes: "Specialise in Cyber Resilience, AI, App Mod / Portworx, Databases and Applications.",
    notes: "Recommended to differentiate partners' solution practices and to support certification readiness.",
    links: [
      { text: "Partner Academy – Training Catalogue", url: "https://partneracademy.purestorage.com/student/catalog" },
      { text: "Partner Library (via Partner Central)", url: "https://purestorage.my.site.com/partners/s/" }
    ]
  },
  {
    id: 6,
    title: "Certification & Practice Specializations",
    icon: <Award className="w-6 h-6 text-white" />,
    color: "bg-[#2D2A27]",
    purpose: "Formalise advanced capability for both individuals (SE certification) and entities (services/practices).",
    outcomes: "FlashArray/FlashBlade Architect. Certified Implementation Partner (CIP). Solution practice designations.",
    notes: "Core for Ambassador tier.",
    links: [
      { text: "FlashArray Architect Associate Certification", url: "https://www.purestorage.com/partners/certifications/flasharray-architect-associate.html" },
      { text: "Implementation Specialization – Partner Orientation", url: "https://docs.google.com/presentation/d/1t_YgnLQCRw7h3uRGWqpE_zyYWDN6VH1oC2kQfOEAJ_Y" }
    ]
  }
];

const tools = [
  { name: "Partner Central", url: "https://purestorage.my.site.com/partners/s/" },
  { name: "Partner Academy – Training Catalogue", url: "https://partneracademy.purestorage.com/student/catalog" },
  { name: "Partner Library", url: "https://purestorage.my.site.com/partners/s/" },
  { name: "Sales Tools Landing Page", url: "https://salestools.purestorage.com/landing/#/" },
  { name: "Pure Test Drive", url: "https://testdrive.purestorage.com/user/labs" },
  { name: "Partner Intelligence", url: "https://pi.purestorage.com" },
  { name: "Pure Realize", url: "https://realize.purestorage.com" },
  { name: "Pure Community", url: "https://purecommunity.purestorage.com" },
  { name: "Pure//CODE", url: "https://code.purestorage.com" },
  { name: "Compete Bot for Partners", url: "https://purestorage.my.site.com/partners/s/" }
];

const regionalLinks = [
  { text: "Partner Enablement Deck 101 (Zone B example)", url: "https://docs.google.com/presentation/d/1aa3P_Mhv6X6-5i3j2ztZ8zF4O7-HIzHPSjlewy3AoUY" },
  { text: "Partner Technical Training Links", url: "https://docs.google.com/presentation/d/12TqtqiVRggiLyc7wop_tImYltreyCUpE" },
  { text: "Welcome – 20 mins (Bootcamp opening)", url: "https://docs.google.com/presentation/d/1dD97QEGT36ZklMeK7AhMyfZ2rvOpeWIl" },
  { text: "FY27 EMEA/LATAM Fast Start", url: "https://docs.google.com/presentation/d/1Qze-IaVu_d1cf5Ra2BTDrqK8F6sE3rjQhcUswW7GtvU" },
  { text: "Tools & Resources – 2026-02-10 Dubai", url: "https://docs.google.com/presentation/d/1_c8TBsu-REOW6TySLPMykQLOY5yWsO2M" },
];

const trackerLinks = [
  { text: "FY27 Partner Technical Events tracker", url: "https://docs.google.com/spreadsheets/d/12hnXioBVtlWsie-HfdRYN3EvJd8aggKO6eiakvO2Ntk" },
  { text: "Unified Partner Tracker – EMEA", url: "https://docs.google.com/spreadsheets/d/1W59BOv_m6aGfiXJCV9AOOqnJ6V3LLv_yoLpfkHqACfk" },
  { text: "Jo'burg Partner SE Bootcamp agenda", url: "https://docs.google.com/spreadsheets/d/1YOZmtkOyrOMAUvBsMsKRPGib-UpUKyqhhJaUGYzI00M" },
  { text: "ProductPriority ZA Channel tracker", url: "https://docs.google.com/spreadsheets/d/1JWgnfu5y3FEhL9FqJ_kCSYQ3XN7ZvDgdXM6a1N9pE2A" },
  { text: "Train the Trainer – Distributor Delivered SE Bootcamp", url: "https://docs.google.com/presentation/d/1abY52cb-V4vPwCR2x1SfGjs1VNGIaFM1hDGj80GvZXQ" },
  { text: "Distributor Delivered SE Bootcamp – Accreditation Process", url: "https://docs.google.com/document/d/1H0ZeIkvz12T6uw5MqRqGEpf4w3s14vLh_UqL_EMuFYY" },
];

const tabs = [
  { id: 'journey', label: 'SE Journey Map', icon: <Map className="w-4 h-4" /> },
  { id: 'tools', label: 'Platforms & Tools', icon: <Wrench className="w-4 h-4" /> },
  { id: 'regional', label: 'EMEA / South Africa', icon: <Globe2 className="w-4 h-4" /> },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('journey');

  // Inject Google Font on load
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;600;700&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  const renderTabContent = () => {
    switch(activeTab) {
      case 'journey':
        return (
          <div className="space-y-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-4" style={{ color: colors.pureOrange }}>The Global SE Journey Map</h2>
              <p className="text-lg" style={{ color: colors.ashGray }}>
                Follow these six official steps to skill up, fulfill tier requirements (Elite/Ambassador), and become a certified technical expert.
              </p>
            </div>
            
            <div className="relative border-l-4 border-[#D0C8BA] ml-4 md:ml-8 space-y-12 pb-8">
              {journeySteps.map((step, index) => (
                <div key={step.id} className="relative pl-8 md:pl-12 group">
                  {/* Timeline Dot/Icon */}
                  <div 
                    className={`absolute -left-[22px] top-0 w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-4 border-[#FFF5E3] transition-transform duration-300 group-hover:scale-110 ${step.color}`}
                  >
                    {step.icon}
                  </div>
                  
                  {/* Content Card */}
                  <div className="bg-white rounded-xl p-6 shadow-md border border-[#D0C8BA] hover:shadow-xl transition-shadow duration-300">
                    <div className="text-sm font-bold tracking-widest uppercase mb-2" style={{ color: colors.pureOrange }}>Step {step.id}</div>
                    <h3 className="text-2xl font-bold mb-4" style={{ color: colors.ashGray }}>{step.title}</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="font-semibold text-gray-500 mb-1 flex items-center"><CheckCircle2 className="w-4 h-4 mr-2"/> Purpose</h4>
                        <p className="text-gray-700">{step.purpose}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-500 mb-1 flex items-center"><CheckCircle2 className="w-4 h-4 mr-2"/> Outcomes</h4>
                        <p className="text-gray-700">{step.outcomes}</p>
                      </div>
                    </div>
                    
                    <div className="bg-[#FFF5E3] rounded-lg p-4 mb-6 border border-[#D0C8BA]/50">
                      <span className="font-semibold mr-2" style={{ color: colors.ashGray }}>Program Note:</span>
                      <span className="text-gray-700 text-sm">{step.notes}</span>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3" style={{ color: colors.ashGray }}>Required Links / Actions:</h4>
                      <div className="flex flex-col space-y-2">
                        {step.links.map((link, idx) => (
                          <a 
                            key={idx} 
                            href={link.url} 
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-[#FF7023] font-medium hover:underline p-2 rounded-lg hover:bg-[#FF7023]/10 transition-colors w-fit"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            {link.text}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'tools':
        return (
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: colors.pureOrange }}>Core Platforms & Tools</h2>
            <p className="text-lg mb-8" style={{ color: colors.ashGray }}>
              What every Partner SE should be using to design, size, quote, and demonstrate Everpure solutions.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools.map((tool, idx) => (
                <a 
                  key={idx} 
                  href={tool.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white p-6 rounded-xl shadow-sm border border-[#D0C8BA] hover:border-[#FF7023] hover:shadow-md transition-all flex items-center justify-between"
                >
                  <span className="font-semibold text-lg" style={{ color: colors.ashGray }}>{tool.name}</span>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-[#FF7023] transition-colors" />
                </a>
              ))}
            </div>
          </div>
        );

      case 'regional':
        return (
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: colors.pureOrange }}>EMEA & South Africa Overlays</h2>
            <p className="text-lg mb-8" style={{ color: colors.ashGray }}>
              While the core curriculum is global, here are the regional nuances and execution details specifically for Zone B (South Africa/EMEA).
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Zone B Card */}
              <div className="bg-white p-8 rounded-xl shadow-md border-t-4" style={{ borderColor: colors.basilGreen }}>
                <Globe2 className="w-10 h-10 mb-4" style={{ color: colors.basilGreen }} />
                <h3 className="text-xl font-bold mb-3" style={{ color: colors.ashGray }}>Program Zoning (Zone B)</h3>
                <p className="text-gray-700 mb-4">
                  South Africa operates as Zone B. For tier compliance (Elite/Ambassador), entities typically need 3 SEs to complete <strong>Simply Pure + Technical Sales Pro</strong>, plus a minimum number through SE Bootcamp.
                </p>
                <div className="bg-[#FFF5E3] p-3 rounded text-sm font-semibold mb-4">
                  Reference: Partner Enablement Deck 101 uses Mbulase (SA) as a worked example.
                </div>
                <a 
                  href="https://docs.google.com/presentation/d/1aa3P_Mhv6X6-5i3j2ztZ8zF4O7-HIzHPSjlewy3AoUY"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[#FF7023] font-medium hover:underline"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Partner Enablement Deck 101
                </a>
              </div>

              {/* Tactical Assets Card */}
              <div className="bg-white p-8 rounded-xl shadow-md border-t-4" style={{ borderColor: colors.clayPink }}>
                <Wrench className="w-10 h-10 mb-4" style={{ color: colors.clayPink }} />
                <h3 className="text-xl font-bold mb-3" style={{ color: colors.ashGray }}>Tactical Assets & Trackers</h3>
                <ul className="space-y-3 text-gray-700">
                  {trackerLinks.map((link, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-2 text-green-600 shrink-0 mt-0.5"/>
                      <a 
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#FF7023] font-medium hover:underline"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* EMEA Resources Card */}
              <div className="bg-white p-8 rounded-xl shadow-md border-t-4" style={{ borderColor: colors.pureOrange }}>
                <BookOpen className="w-10 h-10 mb-4" style={{ color: colors.pureOrange }} />
                <h3 className="text-xl font-bold mb-3" style={{ color: colors.ashGray }}>EMEA / SA Resources</h3>
                <p className="text-gray-600 text-sm mb-4">Decks and assets that adapt the global journey for EMEA and South Africa.</p>
                <ul className="space-y-3 text-gray-700">
                  {regionalLinks.map((link, idx) => (
                    <li key={idx} className="flex items-start">
                      <ExternalLink className="w-4 h-4 mr-2 text-[#FF7023] shrink-0 mt-1"/>
                      <a 
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#FF7023] font-medium hover:underline"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Community Execution Card */}
              <div className="bg-white p-8 rounded-xl shadow-md border border-[#D0C8BA]">
                <h3 className="text-xl font-bold mb-3" style={{ color: colors.pureOrange }}>Community Execution</h3>
                <p className="text-gray-700">
                  If you are a smaller or emerging partner, join <strong>Orange Belt EMEA on Fridays (13:00 SAST)</strong> for an ongoing technical series that complements this journey.
                </p>
                <p className="text-gray-700 mt-2">
                  If your business is Distributor-led in SSA, your main SE Bootcamp experience may be delivered by our distributors. It follows the same global agenda and fully counts towards the program.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a 
                    href="https://docs.google.com/presentation/d/1VKM_8CnvvkGCNfLiKSk6JYrDQ5Pv6j_4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#FF7023] font-medium hover:underline text-sm"
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    RSA & SADC Partner Plan
                  </a>
                  <a 
                    href="https://docs.google.com/presentation/d/1TVICDKsPbV13Den98etqOC7TmY8CoktB"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[#FF7023] font-medium hover:underline text-sm"
                  >
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Q3 Channel SWOT – SADC
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.cloudWhite, fontFamily: "'Familjen Grotesk', sans-serif" }}>
      {/* Header */}
      <header className="sticky top-0 z-50 shadow-md backdrop-blur-md bg-white/90 border-b border-[#D0C8BA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: colors.pureOrange }}>
              <MonitorPlay className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight" style={{ color: colors.ashGray }}>Everpure <span style={{ color: colors.pureOrange }}>Partner Enablement</span></h1>
          </div>
          <div className="hidden md:flex items-center space-x-2 bg-[#FFF5E3] px-4 py-2 rounded-full border border-[#D0C8BA] text-sm font-semibold">
            <Globe2 className="w-4 h-4 mr-2" style={{ color: colors.pureOrange }}/>
            FY27 Global Standard
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer
                ${activeTab === tab.id 
                  ? 'text-white shadow-lg scale-105' 
                  : 'bg-white text-gray-600 border border-[#D0C8BA] hover:border-[#FF7023] hover:text-[#FF7023]'
                }
              `}
              style={activeTab === tab.id ? { backgroundColor: colors.pureOrange } : {}}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {renderTabContent()}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#D0C8BA] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm" style={{ color: colors.walnutBrown }}>
            © {new Date().getFullYear()} Everpure Partner Enablement — FY27 Global Standard
          </p>
          <div className="flex items-center gap-2 text-sm" style={{ color: colors.basilGreen }}>
            <Globe2 className="w-4 h-4" />
            Zone B — South Africa / EMEA
          </div>
        </div>
      </footer>
    </div>
  );
}
