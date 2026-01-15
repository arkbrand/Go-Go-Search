import React, { useState, createContext, useContext, useEffect } from 'react';
import { 
  Search, 
  TrendingUp, 
  User, 
  Box, 
  ArrowRight, 
  Loader2, 
  Globe, 
  AlertCircle,
  ShoppingBag,
  Target,
  BarChart2,
  BrainCircuit,
  Lightbulb,
  Info,
  Megaphone,
  CheckCircle,
  MousePointer2,
  Copy,
  ExternalLink,
  Zap,
  LayoutGrid,
  ChevronRight,
  Users,
  MapPin,
  Activity,
  RefreshCw
} from 'lucide-react';
import { analyzePersonaMarket } from './services/geminiService';
import { TrendComparisonChart } from './components/Charts';
import { AppStep, PersonaInput, AnalysisResult, Language } from './types';
import { translations } from './utils/translations';

// --- Language Context ---
const LanguageContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
  t: (typeof translations)['en'];
}>({
  lang: 'en',
  setLang: () => {},
  t: translations['en']
});

const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// --- Main App Component ---

const initialPersona: PersonaInput = {
  age: 30,
  gender: '',
  country: '',
  language: '',
  average_income: '',
  main_interests: '',
  main_pain_points: '',
  desires: '',
  buying_behavior: '',
  digital_sophistication: 'Medium'
};

const Content = () => {
  const { t, lang, setLang } = useContext(LanguageContext);
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.Landing);
  const [personaInput, setPersonaInput] = useState<PersonaInput>(initialPersona);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updatePersona = (field: keyof PersonaInput, value: any) => {
    setPersonaInput(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    return (
      personaInput.age &&
      personaInput.gender &&
      personaInput.country &&
      personaInput.average_income &&
      personaInput.main_pain_points &&
      personaInput.desires
    );
  };

  const executeAnalysis = async () => {
    if (!validateForm()) {
      setError(t.error_validation);
      return;
    }
    
    setLoading(true);
    setCurrentStep(AppStep.Analyzing);
    setError(null);
    setAnalysisResult(null);
    
    try {
      const textData = await analyzePersonaMarket(personaInput, lang);
      
      setAnalysisResult(textData);
      setCurrentStep(AppStep.Dashboard);
      setLoading(false);

    } catch (err: any) {
      console.error(err);
      setError(t.error_api);
      setCurrentStep(AppStep.PersonaBuilder);
      setLoading(false);
    }
  };

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
  };

  // Helper for Copy
  const copyToClipboard = (text: string) => {
     navigator.clipboard.writeText(text);
  };

  // --- Components ---

  const Header = () => (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200/60">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentStep(AppStep.Landing)}>
          <div className="bg-indigo-600 p-2.5 rounded-2xl shadow-indigo-200/50 shadow-lg group-hover:scale-110 transition-transform duration-300">
            <LayoutGrid className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-bold text-slate-900 text-lg tracking-tight leading-none">{t.brand}</h1>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Intelligence OS</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
            {/* Regenerate Button in Header */}
            {currentStep === AppStep.Dashboard && (
              <button 
                onClick={executeAnalysis} 
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-full hover:bg-indigo-600 transition-colors shadow-lg shadow-slate-200"
              >
                 <RefreshCw className="w-3.5 h-3.5" />
                 {t.btn_regenerate}
              </button>
            )}

            <div className="relative group">
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors pointer-events-none" />
                <select 
                value={lang} 
                onChange={(e) => handleLanguageChange(e.target.value as Language)}
                className="pl-10 pr-4 py-2 bg-slate-100/50 border border-slate-200 text-slate-700 text-sm font-semibold rounded-full focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 hover:bg-white transition-all cursor-pointer appearance-none outline-none"
                >
                <option value="en">English</option>
                <option value="pt-BR">Português</option>
                </select>
            </div>
            
            {/* Mobile Regenerate Icon Only */}
            {currentStep === AppStep.Dashboard && (
              <button 
                onClick={executeAnalysis} 
                className="sm:hidden flex items-center justify-center w-9 h-9 bg-slate-900 text-white rounded-full hover:bg-indigo-600 transition-colors shadow-lg shadow-slate-200"
              >
                 <RefreshCw className="w-4 h-4" />
              </button>
            )}
        </div>
      </div>
    </header>
  );

  const Footer = () => (
    <footer className="border-t border-slate-200 bg-white py-12 mt-auto">
      <div className="max-w-[1600px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
           <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
           <p className="text-slate-500 text-sm font-medium">{t.footer_rights}</p>
        </div>
        <div className="flex gap-8">
          <a href="#" className="text-slate-500 hover:text-green-600 transition-colors text-sm font-semibold flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full hover:bg-green-50">
             {t.footer_whatsapp}
          </a>
          <a href="#" className="text-slate-500 hover:text-pink-600 transition-colors text-sm font-semibold flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full hover:bg-pink-50">
             {t.footer_instagram}
          </a>
        </div>
      </div>
    </footer>
  );

  const renderLanding = () => (
    <div className="flex-grow flex flex-col items-center justify-center bg-slate-50 text-center px-4 py-24 relative overflow-hidden">
      {/* Abstract Background Orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-indigo-200/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200/30 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-8 animate-fade-in-up">
           <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
           <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">AI-Powered Market Research v2.0</span>
        </div>
        
        <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight leading-[1.1]">
           Identify <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Untapped</span> <br/>Global Markets.
        </h1>
        
        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
          {t.subtitle}
        </p>

        <button 
          onClick={() => setCurrentStep(AppStep.PersonaBuilder)}
          className="group relative inline-flex items-center gap-4 bg-slate-900 hover:bg-indigo-600 text-white px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-indigo-500/30 hover:-translate-y-1"
        >
          {t.start_discovery}
          <div className="bg-white/20 p-1 rounded-full group-hover:bg-white/30 transition-colors">
            <ArrowRight className="w-5 h-5" />
          </div>
        </button>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
           {[
             { icon: Globe, label: t.global_data },
             { icon: TrendingUp, label: t.real_time_trends },
             { icon: User, label: t.deep_profiling }
           ].map((item, i) => (
             <div key={i} className="flex flex-col items-center gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3 bg-slate-50 rounded-2xl text-indigo-600">
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="font-bold text-slate-700">{item.label}</span>
             </div>
           ))}
        </div>
      </div>
    </div>
  );

  const renderPersonaBuilder = () => (
    <div className="flex-grow bg-slate-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">{t.define_persona}</h2>
          <p className="text-lg text-slate-500">{t.define_persona_desc}</p>
        </div>

        {error && (
            <div className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center justify-center gap-3 animate-pulse mb-8">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <p className="text-sm text-red-700 font-bold">{error}</p>
            </div>
        )}

        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
           <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-12">
              
              {/* Demographics Column */}
              <div className="space-y-8">
                 <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                    <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                        <User className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">Demographics</h3>
                 </div>
                 
                 <div className="space-y-5">
                    {[
                      { l: t.label_age, k: 'age', p: t.ph_age, type: 'number' },
                      { l: t.label_gender, k: 'gender', p: t.ph_gender, type: 'text' },
                      { l: t.label_country, k: 'country', p: t.ph_country, type: 'text' },
                      { l: t.label_language, k: 'language', p: t.ph_language, type: 'text' },
                      { l: t.label_income, k: 'average_income', p: t.ph_income, type: 'text' },
                    ].map((field) => (
                      <div key={field.k}>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">{field.l}</label>
                          <input 
                            type={field.type} 
                            placeholder={field.p} 
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none placeholder:text-slate-400"
                            value={(personaInput as any)[field.k]} 
                            onChange={e => updatePersona(field.k as keyof PersonaInput, e.target.value)} 
                          />
                      </div>
                    ))}
                 </div>
              </div>

              {/* Psychographics Column */}
              <div className="space-y-8">
                 <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                    <div className="p-2 bg-purple-50 rounded-xl text-purple-600">
                        <BrainCircuit className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">Psychographics</h3>
                 </div>

                 <div className="space-y-5">
                    {[
                      { l: t.label_interests, k: 'main_interests', p: t.ph_interests, rows: 1 },
                      { l: t.label_pain, k: 'main_pain_points', p: t.ph_pain, rows: 2 },
                      { l: t.label_desires, k: 'desires', p: t.ph_desires, rows: 2 },
                      { l: t.label_behavior, k: 'buying_behavior', p: t.ph_behavior, rows: 1 },
                    ].map((field) => (
                      <div key={field.k}>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">{field.l}</label>
                          {field.rows === 1 ? (
                             <input 
                               type="text"
                               placeholder={field.p} 
                               className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all outline-none placeholder:text-slate-400"
                               value={(personaInput as any)[field.k]} 
                               onChange={e => updatePersona(field.k as keyof PersonaInput, e.target.value)} 
                             />
                          ) : (
                             <textarea 
                               rows={field.rows}
                               placeholder={field.p} 
                               className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all outline-none placeholder:text-slate-400 resize-none"
                               value={(personaInput as any)[field.k]} 
                               onChange={e => updatePersona(field.k as keyof PersonaInput, e.target.value)} 
                             />
                          )}
                      </div>
                    ))}
                    
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">{t.label_sophistication}</label>
                        <div className="relative">
                            <select 
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 text-slate-900 font-medium focus:bg-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all outline-none appearance-none cursor-pointer"
                            value={personaInput.digital_sophistication} 
                            onChange={e => updatePersona('digital_sophistication', e.target.value)}
                            >
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <ChevronRight className="w-4 h-4 rotate-90" />
                            </div>
                        </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-slate-50 p-6 md:p-10 border-t border-slate-100 flex justify-end">
                <button 
                    onClick={executeAnalysis}
                    disabled={loading}
                    className="w-full md:w-auto bg-slate-900 hover:bg-indigo-600 text-white px-12 py-5 rounded-2xl font-bold shadow-xl shadow-slate-200 transition-all flex items-center justify-center gap-3 text-lg hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? <Loader2 className="w-6 h-6 animate-spin"/> : <Zap className="w-6 h-6" />}
                    {loading ? "Processing..." : t.btn_analyze}
                </button>
           </div>
        </div>
      </div>
    </div>
  );

  const renderAnalyzing = () => (
    <div className="flex-grow flex flex-col items-center justify-center bg-slate-50">
      <div className="relative mb-12">
        <div className="absolute inset-0 bg-indigo-500 rounded-full blur-[80px] opacity-20 animate-pulse"></div>
        <div className="relative bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-100 border border-slate-100">
             <Loader2 className="w-16 h-16 text-indigo-600 animate-spin" />
        </div>
      </div>
      <h2 className="text-4xl font-black text-slate-900 mb-4">{t.analyzing}</h2>
      <p className="text-xl text-slate-500 max-w-lg text-center font-medium">
        {t.analyzing_desc}
      </p>
    </div>
  );

  const renderDashboard = () => {
    if (!analysisResult) return null;

    return (
      <div className="flex-grow bg-slate-50 pb-20">
        <main className="max-w-[1600px] mx-auto px-4 sm:px-6 mt-6 sm:mt-10 space-y-6 sm:space-y-8">
          
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {[
                  { label: "Confidence Score", value: "98%", trend: "+2.4%", icon: Target, color: "text-indigo-600", bg: "bg-indigo-50" },
                  { label: "Avg. Market Margin", value: "65%", trend: "+12%", icon: TrendingUp, color: "text-green-600", bg: "bg-green-50" },
                  { label: "Search Velocity", value: "High", trend: "Stable", icon: Zap, color: "text-orange-600", bg: "bg-orange-50" }
              ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
                      <div>
                          <p className="text-slate-500 font-bold text-xs uppercase tracking-wider mb-1">{stat.label}</p>
                          <h4 className="text-3xl font-black text-slate-900">{stat.value}</h4>
                      </div>
                      <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                          <stat.icon className={`w-6 h-6 ${stat.color}`} />
                      </div>
                  </div>
              ))}
          </div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 sm:gap-8">
            
            {/* LEFT COL: Market Potential & Psychographics */}
            <div className="xl:col-span-4 flex flex-col gap-6 h-full">
               {/* Replaced Avatar with Market Potential Card */}
               <div className="bg-slate-900 p-6 sm:p-8 rounded-[2.5rem] shadow-xl text-white relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600 rounded-full blur-[80px] opacity-30 pointer-events-none -mr-20 -mt-20"></div>
                   
                   <div className="flex items-center gap-3 mb-6 relative z-10">
                      <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
                         <Users className="w-5 h-5 text-indigo-300" />
                      </div>
                      <h3 className="font-bold text-lg">{t.market_potential_title}</h3>
                   </div>

                   <div className="mb-8 relative z-10">
                       <span className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">{t.est_audience}</span>
                       <div className="text-5xl font-black tracking-tight text-white mb-1">
                          {analysisResult.marketPotential.estimatedAudienceSize}
                       </div>
                       <div className="flex items-center gap-2 text-indigo-300 text-sm font-medium">
                          <MapPin className="w-4 h-4" /> {analysisResult.marketPotential.audienceLocation}
                       </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4 relative z-10">
                      <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                         <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{t.market_maturity}</span>
                         <div className="text-sm font-bold text-white">{analysisResult.marketPotential.marketMaturity}</div>
                      </div>
                      <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                         <span className="block text-slate-400 text-[10px] font-bold uppercase tracking-wider mb-1">{t.opp_rating}</span>
                         <div className="text-sm font-bold text-green-400">{analysisResult.marketPotential.opportunityRating}</div>
                      </div>
                   </div>
               </div>

               {/* Psychographics */}
               <div className="bg-white p-6 sm:p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex-grow">
                   <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                            {t.section_profile}
                        </h3>
                        <BrainCircuit className="w-5 h-5 text-slate-400" />
                   </div>
                   <div className="space-y-4">
                        <div className="p-5 bg-slate-50 rounded-3xl border border-slate-100">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">{t.psychology}</span>
                            <p className="text-sm text-slate-700 leading-relaxed font-semibold">{analysisResult.personaProfile.psychologicalSummary}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-white rounded-3xl border border-slate-100 shadow-sm">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">{t.trigger}</span>
                                <p className="text-xs font-bold text-slate-900">{analysisResult.personaProfile.buyingTrigger}</p>
                            </div>
                            <div className="p-4 bg-white rounded-3xl border border-slate-100 shadow-sm">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">{t.objection}</span>
                                <p className="text-xs font-bold text-slate-900">{analysisResult.personaProfile.trustObjection}</p>
                            </div>
                        </div>
                   </div>
               </div>
            </div>

            {/* RIGHT COL: Trends & Content */}
            <div className="xl:col-span-8 flex flex-col gap-6 sm:gap-8">
                
                {/* Trend Chart Card */}
                <div className="bg-white p-6 sm:p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                            {t.section_trends}
                        </h3>
                        <div className="p-2 bg-slate-50 rounded-full">
                           <BarChart2 className="w-5 h-5 text-slate-400" />
                        </div>
                    </div>
                    <div className="h-[250px] sm:h-[300px] w-full mb-8">
                        <TrendComparisonChart data={analysisResult.trends} />
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[600px]">
                            <thead>
                                <tr className="border-b border-slate-100">
                                    <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">{t.th_keyword}</th>
                                    <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">{t.th_intent}</th>
                                    <th className="py-4 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider">{t.th_reason}</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {analysisResult.trends.map((trend, i) => (
                                    <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors group">
                                        <td className="py-4 px-4 font-bold text-slate-900">
                                            {trend.keyword}
                                            <div className="flex gap-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {trend.isProblemDriven && <span className="text-[10px] px-2 py-0.5 bg-red-100 text-red-700 rounded-full font-bold">{t.lbl_problem}</span>}
                                            {trend.isPurchaseIntent && <span className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700 rounded-full font-bold">{t.lbl_buy}</span>}
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-slate-600 font-medium">{trend.intent}</td>
                                        <td className="py-4 px-4 text-slate-500">{trend.reason}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
          </div>

          {/* Full Width Opportunities Section (Marketplace Grid) */}
          <section className="mt-8">
                <div className="flex items-center gap-3 mb-6 px-2">
                    <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-200">
                        <ShoppingBag className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900">{t.section_opportunities}</h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {analysisResult.opportunities.map((opp, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 group flex flex-col h-full relative overflow-hidden">
                        {/* Generic Placeholder Image for Product Card look */}
                        <div className="w-full h-32 bg-slate-50 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden group-hover:bg-slate-100 transition-colors">
                            <Box className="w-8 h-8 text-slate-300 group-hover:scale-110 transition-transform" />
                             {/* Badge */}
                             <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${opp.type === 'Physical' ? 'bg-orange-100 text-orange-600' : 'bg-purple-100 text-purple-600'}`}>
                                {opp.type}
                            </div>
                        </div>

                        <div className="flex justify-between items-start mb-2">
                            <span className="text-indigo-600 font-black text-sm">{(opp.confidenceScore * 100).toFixed(0)}% Match</span>
                        </div>

                        <h4 className="text-base font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">{opp.title}</h4>
                        <p className="text-xs text-slate-500 mb-4 leading-relaxed flex-grow line-clamp-3">{opp.description}</p>
                        
                        <div className="bg-slate-50 rounded-xl p-3 mb-4 border border-slate-100">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.margin}</span>
                                <span className="text-xs font-bold text-slate-900">{opp.estimatedMargin}</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 mt-auto">
                            {opp.searchLinks.map((link, linkIdx) => (
                                <a 
                                key={linkIdx} 
                                href={link.url} 
                                target="_blank" 
                                rel="noreferrer"
                                className="flex items-center justify-center gap-2 w-full py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-indigo-600 transition-all shadow-md shadow-slate-200"
                                >
                                {t.view_market} <ExternalLink className="w-3 h-3" />
                                </a>
                            ))}
                        </div>
                    </div>
                    ))}
                </div>
           </section>

          {/* Full Width Ads Section */}
          <section className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
             <div className="p-6 md:p-10 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
               <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500 rounded-2xl text-white shadow-lg shadow-blue-200">
                            <Megaphone className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-slate-900">{t.section_ads}</h3>
                            <p className="text-slate-500 font-medium text-sm sm:text-base">Ready-to-launch campaign structure</p>
                        </div>
                    </div>
               </div>
             </div>

             <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                {/* Campaign Settings */}
                <div className="space-y-6">
                   <div className="bg-blue-50/50 p-6 md:p-8 rounded-[2rem] border border-blue-100">
                      <h4 className="font-black text-blue-900 mb-6 flex items-center gap-2 text-lg"><Target className="w-5 h-5"/> {analysisResult.googleAds.campaignName}</h4>
                      <div className="space-y-4 text-sm">
                         <div className="flex justify-between border-b border-blue-200/50 pb-3">
                            <span className="text-blue-600 font-bold">{t.ads_objective}</span>
                            <span className="font-bold text-slate-900 text-right">{analysisResult.googleAds.campaignObjective}</span>
                         </div>
                         <div className="flex justify-between border-b border-blue-200/50 pb-3">
                            <span className="text-blue-600 font-bold">{t.ads_bidding}</span>
                            <span className="font-bold text-slate-900 text-right">{analysisResult.googleAds.biddingStrategy}</span>
                         </div>
                         <div className="flex justify-between">
                            <span className="text-blue-600 font-bold">{t.ads_budget}</span>
                            <span className="font-bold text-slate-900 text-right">{analysisResult.googleAds.dailyBudgetSuggestion}</span>
                         </div>
                      </div>
                   </div>

                   <div className="border border-slate-200 rounded-[2rem] p-6 md:p-8">
                      <h4 className="font-black text-slate-900 mb-6">{t.ads_extensions}</h4>
                      <div className="space-y-6">
                        {analysisResult.googleAds.extensions.sitelinks.map((link, i) => (
                           <div key={i} className="text-sm group">
                              <p className="font-bold text-blue-600 group-hover:underline cursor-pointer text-base mb-1">{link.text}</p>
                              <p className="text-slate-500 text-xs font-medium">{link.description}</p>
                           </div>
                        ))}
                      </div>
                   </div>
                </div>

                {/* Ad Preview (Mockup) */}
                <div className="space-y-8">
                   <h4 className="font-black text-slate-900 flex items-center gap-2 text-lg"><MousePointer2 className="w-5 h-5"/> {t.ads_preview}</h4>
                   {analysisResult.googleAds.adGroups.map((group, i) => (
                     <div key={i} className="border border-slate-200 rounded-[2rem] p-6 md:p-8 hover:shadow-lg transition-all duration-300 bg-white relative">
                        <div className="flex justify-between items-start mb-6">
                            <div className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-wider">Group: {group.name}</div>
                            <button onClick={() => copyToClipboard(JSON.stringify(group, null, 2))} className="text-slate-400 hover:text-indigo-600 transition-colors" title="Copy Ad Group Data"><Copy className="w-4 h-4"/></button>
                        </div>
                        
                        {/* Google Search Result Mockup */}
                        <div className="font-sans">
                           <div className="flex items-center gap-1.5 text-xs text-slate-900 mb-1.5">
                              <span className="font-bold">Ad</span>
                              <span className="text-slate-300">•</span>
                              <span className="text-slate-500">www.example.com/{group.ads[0].path1}</span>
                           </div>
                           <div className="text-xl text-[#1a0dab] font-medium hover:underline cursor-pointer leading-snug mb-2">
                              {group.ads[0].headlines[0]} | {group.ads[0].headlines[1]}
                           </div>
                           <div className="text-sm text-slate-600 leading-relaxed font-normal">
                              {group.ads[0].descriptions[0]} {group.ads[0].descriptions[1]}
                           </div>
                           {/* Keywords for this group */}
                           <div className="mt-6 pt-6 border-t border-slate-100">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-3">{t.ads_keywords} ({group.keywords.length})</span>
                              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto pr-1 scrollbar-hide">
                                 {group.keywords.map((kw, k) => (
                                    <span key={k} className="text-xs bg-slate-50 text-slate-600 px-3 py-1.5 rounded-lg border border-slate-100 font-medium whitespace-nowrap">
                                       {kw.keyword} <span className="text-slate-400 ml-1">({kw.matchType})</span>
                                    </span>
                                 ))}
                              </div>
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
          </section>

          {/* Suppliers Grid */}
          <section className="bg-white rounded-[2.5rem] p-6 md:p-10 border border-slate-100 shadow-sm">
             <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
               <div className="p-2 bg-slate-100 rounded-full"><Box className="w-5 h-5 text-slate-600" /></div>
               {t.section_suppliers}
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {analysisResult.supplierSuggestions.map((sup, idx) => (
                  <div key={idx} className="flex items-center gap-5 p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-md transition-all cursor-default">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-indigo-600">
                       <ShoppingBag className="w-6 h-6" />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-900 text-lg mb-1">{sup.name}</h5>
                      <span className="text-xs text-slate-500 block mb-2 uppercase tracking-wide font-bold">{sup.type}</span>
                      <span className="inline-flex items-center text-[10px] font-bold text-green-700 bg-green-100 px-2.5 py-0.5 rounded-full">
                         {t.feasibility}: {sup.feasibility}
                      </span>
                    </div>
                  </div>
                ))}
             </div>
          </section>

        </main>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col font-sans antialiased text-slate-900 bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900">
      <Header />
      {currentStep === AppStep.Landing && renderLanding()}
      {currentStep === AppStep.PersonaBuilder && renderPersonaBuilder()}
      {currentStep === AppStep.Analyzing && renderAnalyzing()}
      {currentStep === AppStep.Dashboard && renderDashboard()}
      <Footer />
    </div>
  );
};

const GoGoSearchApp = () => (
  <LanguageProvider>
    <Content />
  </LanguageProvider>
);

export default GoGoSearchApp;