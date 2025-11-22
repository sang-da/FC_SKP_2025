import React, { useState, useEffect, useRef } from 'react';
import { 
  Box, 
  Layers, 
  Cpu, 
  Zap, 
  BookOpen, 
  Link, 
  Lightbulb, 
  PlayCircle, 
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  Download,
  Globe,
  Monitor,
  Terminal, 
  CheckCircle,
  Circle,
  MessageCircle,
  Send,
  Sparkles,
  Loader,
  Info,
  Wrench,
  ExternalLink, 
  FileText,
  ArrowUpRight
} from 'lucide-react';

// Configuration de l'API Gemini (Modèle gratuit et rapide)
const apiKey = ""; 

// Logo NotebookLM personnalisé (SVG)
const NotebookLMLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6C4 4.89543 4.89543 4 6 4H18C19.1046 4 20 4.89543 20 6V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8 10L16 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M8 14L13 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 4V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4"/>
  </svg>
);

// Données constantes de la formation
const COURSE_DATA = {
  title: "Masterclass SketchUp Pro",
  subtitle: "De la modélisation aux workflows IA",
  // Données de l'écosystème
  ecosystem: {
    title: "Écosystème & Outils",
    description: "La suite logicielle complète pour suivre la formation. Installez ces outils dès la première semaine.",
    tools: [
      { 
        category: "Intelligence Artificielle",
        name: "Google MixBoard", 
        desc: "Votre laboratoire créatif pour générer des textures et des ambiances.",
        details: "Utilisé en Semaine 3 pour le rendu. Nécessite un compte Google.",
        url: "https://labs.google/mixboard", 
        icon: <Cpu className="w-8 h-8 text-purple-600" />,
        color: "bg-purple-50 border-purple-100"
      },
      { 
        category: "Ressources 3D",
        name: "3D Warehouse", 
        desc: "La plus grande bibliothèque de modèles 3D gratuits au monde.",
        details: "Indispensable pour meubler vos scènes. Attention au poids des fichiers !",
        url: "https://3dwarehouse.sketchup.com/",
        icon: <Box className="w-8 h-8 text-blue-600" />,
        color: "bg-blue-50 border-blue-100"
      },
      { 
        category: "Logiciel (PC)",
        name: "SketchUp Make 2017 (Win)", 
        desc: "La dernière version gratuite et perpétuelle pour Windows.",
        details: "Version stable et légère. Parfaite pour apprendre les bases sans abonnement.",
        url: "https://download.sketchup.com/sketchupmake-2017-2-2555-90782-en-x64.exe", 
        icon: <Monitor className="w-8 h-8 text-slate-700" />,
        color: "bg-slate-100 border-slate-200"
      },
      { 
        category: "Logiciel (Mac)",
        name: "SketchUp Make 2017 (Mac)", 
        desc: "La dernière version gratuite et perpétuelle pour Mac OS.",
        details: "Attention : Peut nécessiter des ajustements de sécurité sur les Mac récents.",
        url: "https://download.sketchup.com/sketchupmake-2017-3-116-90851-en.dmg", 
        icon: <Terminal className="w-8 h-8 text-slate-700" />,
        color: "bg-slate-100 border-slate-200"
      },
      { 
        category: "Textures",
        name: "PolyHaven", 
        desc: "Textures HD gratuites (CC0) pour vos matériaux.",
        details: "Des textures PBR scannées d'une qualité exceptionnelle.",
        url: "https://polyhaven.com/textures",
        icon: <Layers className="w-8 h-8 text-emerald-600" />,
        color: "bg-emerald-50 border-emerald-100"
      },
      { 
        category: "Extensions",
        name: "SketchUcation Store", 
        desc: "Le gestionnaire de plugins indispensable.",
        details: "Nécessaire pour installer les outils de Fredo6 et Curic en Semaine 4.",
        url: "https://sketchucation.com/plugin-store-download",
        icon: <Zap className="w-8 h-8 text-amber-600" />,
        color: "bg-amber-50 border-amber-100"
      }
    ]
  },
  weeks: [
    {
      id: 1,
      title: "Semaine 1 : La Logique (S1-S3)",
      theme: "Mécanique & Structure",
      icon: <Box className="w-6 h-6" />,
      color: "bg-red-500",
      textColor: "text-red-600",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2531&auto=format&fit=crop",
      description: "Comprendre la logique des faces et automatiser les actions (Copies, Composants).",
      recap: [
        {
          title: "Logique des faces (Blanches vs Bleues) & Navigation 3D",
          content: "Dans SketchUp, une face a un endroit (blanc) et un envers (bleu/gris). Toujours modéliser coté blanc vers l'extérieur pour éviter les bugs de rendu. La navigation se fait à la souris : molette pour zoomer, molette enfoncée pour tourner (orbite)."
        },
        {
          title: "La différence capitale entre Groupes et Composants",
          content: "Un Groupe isole la géométrie pour qu'elle ne colle pas au reste. Un Composant fait pareil, mais il est instancié : si vous le copiez 10 fois, modifier une copie modifie toutes les autres instantanément (idéal pour pieds de table, menuiseries)."
        },
        {
          title: "Gestion des textures (Redimensionnement & Positionnement)",
          content: "Clic droit sur une face texturée > Texture > Position. Vous pouvez ensuite faire pivoter, agrandir ou déplacer la texture manuellement pour qu'elle s'aligne parfaitement avec la géométrie de votre objet."
        },
        {
          title: "Copies intelligentes (x10, /5) et Copies Radiales",
          content: "Pour copier : outil Déplacer + Ctrl. Tapez 'x5' immédiatement après la copie pour répéter l'action 5 fois, ou '/5' pour répartir les copies équitablement entre deux points."
        }
      ],
      tip: "Le cube propre de la Session 1 est la base de tout. Si vos faces scintillent ou sont bleues vers l'extérieur, l'IA (Semaine 3) ne comprendra pas votre volume !",
      resources: [
        { name: "Raccourcis Clavier PC (PDF)", url: "https://download.sketchup.com/HC-QRC2022-en-SU-win-v01.pdf", type: "download" }, 
        { name: "Raccourcis Clavier Mac (PDF)", url: "https://download.sketchup.com/HC-QRC2022-en-SU-mac-v01.pdf", type: "download" }, 
        { name: "Tutoriel Vidéo : Groupes vs Composants", url: "https://www.youtube.com/watch?v=Q15pGg_eFpM", type: "video" }
      ],
      notebook: {
        title: "Synthèse : Les Fondations",
        desc: "Accédez au notebook complet sur les bases géométriques.",
        link: "https://notebooklm.google.com/notebook/43c7a9b1-532d-40fe-adb6-57ac39aba7d9" 
      }
    },
    {
      id: 2,
      title: "Semaine 2 : Architecture (S4-S6)",
      theme: "Du DWG à la Scène",
      icon: <Layers className="w-6 h-6" />,
      color: "bg-blue-500",
      textColor: "text-blue-600",
      image: "https://images.unsplash.com/photo-1519642918688-7e43b19245d8?q=80&w=2676&auto=format&fit=crop",
      description: "Entrer dans le concret : partir d'un plan DWG, aménager, et préparer ses scènes pour l'export.",
      recap: [
        {
          title: "Pictionary 3D : Apprendre à 'lire' une forme",
          content: "Exercice mental : Avant de modéliser, décomposez l'objet réel en formes primitives (cube, cylindre, extrusion). Cela vous permet de choisir le bon outil (Push/Pull vs Follow Me) avant même de cliquer."
        },
        {
          title: "Relevé réel & Aménagement (Optimisation)",
          content: "Mesurez votre pièce et dessinez les murs avec des épaisseurs réelles. Attention : Limitez les objets 3D Warehouse lourds (canapés haute poly, plantes complexes) pour ne pas ralentir votre ordinateur inutilement."
        },
        {
          title: "Nettoyage de l'import DWG",
          content: "Les plans AutoCAD (DWG) contiennent souvent des milliers de traits inutiles ou non-planaires. Il faut impérativement les nettoyer (supprimer hachures, textes) avant de commencer à monter les murs."
        },
        {
          title: "Création de Scènes & Styles pour l'export",
          content: "Les Scènes sauvegardent la position de la caméra. Les Styles définissent l'apparence (couleur, noir et blanc, filaire). Créez une scène 'Travail' (rapide) et une scène 'Rendu' (sans arêtes, ombres activées)."
        }
      ],
      tip: "Rappel : Vos 'Scènes' ne sont pas juste des vues, ce sont les 'photos' que nous enverrons à l'IA la semaine prochaine. Soignez vos angles !",
      resources: [
        { name: "PolyHaven (Textures CC0)", url: "https://polyhaven.com/textures", type: "link" },
        { name: "Guide des Styles SketchUp (Aide)", url: "https://help.sketchup.com/en/sketchup/choosing-style", type: "doc" }
      ],
      notebook: {
        title: "Deep Dive : Gestion de fichiers",
        desc: "Analyse des documents techniques sur l'optimisation des fichiers SketchUp.",
        link: "https://notebooklm.google.com/notebook/77764c94-1909-40d0-a631-d8262fcbceb7" 
      }
    },
    {
      id: 3,
      title: "Semaine 3 : Le Rendu IA",
      theme: "Workflow MixBoard & Gemini",
      icon: <Cpu className="w-6 h-6" />,
      color: "bg-purple-500",
      textColor: "text-purple-600",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
      description: "Produire un rendu 'Style Magazine' sans apprendre un moteur lourd (V-Ray/Twinmotion).",
      recap: [
        {
          title: "Export propre : Style 'White Clay'",
          content: "Pour que l'IA comprenne vos volumes, désactivez les textures (Style monochrome ou argile), activez les ombres pour le relief, et exportez en haute définition (1920x1080 min)."
        },
        {
          title: "Upload dans MixBoard & Annotations",
          content: "Importez votre image dans MixBoard. Utilisez les outils de dessin pour entourer grossièrement les zones spécifiques (sol, murs, plafond) que vous voulez modifier via le prompt."
        },
        {
          title: "Transformation IA : Lumière & Matériaux",
          content: "L'IA réinterprète votre volume 3D. Précisez l'éclairage (Golden hour, Soft light, Studio) et les matériaux (Polished Concrete, Oak wood) dans votre prompt pour guider le résultat photoréaliste."
        },
        {
          title: "Challenge : 3 ambiances pour 1 volume",
          content: "Testez la versatilité de l'IA : créez une version Minimaliste Japandi, une version Industrielle Loft et une version Bohème Colorée à partir du même modèle SketchUp brut."
        }
      ],
      tip: "L'IA ne remplace pas la modélisation. Un mur sans épaisseur ou une fenêtre sans vitrage dans SketchUp donnera un résultat incohérent dans MixBoard.",
      resources: [
        { name: "Accès Google MixBoard", url: "https://labs.google/mixboard", type: "link" },
        { name: "Guide du Prompting (PDF)", url: "#", type: "doc" }
      ],
      notebook: {
        title: "Débat IA vs Architecte",
        desc: "Synthèse des discussions sur l'impact de l'IA dans notre workflow.",
        link: "https://notebooklm.google.com/"
      }
    },
    {
      id: 4,
      title: "Semaine 4 : Expert & Final",
      theme: "Plugins & Pipeline Complet",
      icon: <Zap className="w-6 h-6" />,
      color: "bg-amber-500",
      textColor: "text-amber-600",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2532&auto=format&fit=crop",
      description: "La trousse à outils pro (Plugins) et le mini-projet final de validation.",
      recap: [
        {
          title: "Installation des indispensables (CleanUp3, Weld...)",
          content: "Ces extensions automatisent les tâches pénibles : CleanUp3 supprime les géométries inutiles, Weld soude les lignes segmentées, FredoScale permet des déformations complexes non destructives."
        },
        {
          title: "Optimisation drastique (Purge & Géométrie)",
          content: "Allez dans Fenêtre > Infos sur le modèle > Statistiques > Purger les éléments inutilisés. Cela retire les textures, calques et composants fantômes pour alléger le fichier parfois de 50%."
        },
        {
          title: "Organisation avancée : Tags/Calques",
          content: "Ne dessinez jamais 'sur' un tag. Dessinez toujours sur 'Untagged' (ou Layer 0) puis assignez le groupe entier à un Tag (ex: Murs, Mobilier) pour contrôler la visibilité par lots."
        },
        {
          title: "Pipeline Final : SketchUp → Export → IA → Pitch",
          content: "Assemblez vos vues SketchUp techniques (plans) et vos rendus IA artistiques sur une planche A3 (LayOut ou Canva). Le but est de vendre une histoire, pas juste de montrer des murs."
        }
      ],
      tip: "Les plugins comme CleanUp3 peuvent sauver un fichier corrompu par des imports DWG malpropres. Utilisez-les avant chaque export final !",
      resources: [
        { name: "SketchUcation Plugin Store", url: "https://sketchucation.com/plugin-store-download", type: "link" },
        { name: "Attributs Dynamiques (Liste)", url: "https://help.sketchup.com/en/sketchup/dynamic-component-predefined-attributes", type: "doc" }
      ],
      notebook: {
        title: "Guide Ultime des Plugins",
        desc: "Source consolidée sur les extensions présentées cette semaine.",
        link: "https://notebooklm.google.com/notebook/77764c94-1909-40d0-a631-d8262fcbceb7" 
      }
    }
  ]
};

// --- COMPOSANT DU COACH IA (WIDGET SIMPLIFIÉ) ---
const CoachWidget = ({ currentWeekData, activeWeek }) => {
  const [isOpen, setIsOpen] = useState(false);
  const initialMsg = activeWeek === 'ecosystem'
    ? { role: 'system', text: `Bienvenue dans l'Écosystème ! \nJe peux vous aider à installer SketchUp Make ou à comprendre comment MixBoard s'intègre au workflow. Que souhaitez-vous savoir ?` }
    : { role: 'system', text: `Bonjour ! Je suis votre Coach SketchUp. Je vois que vous êtes à la ${currentWeekData?.title}. Une question sur le récapitulatif ou besoin d'un exercice ?` };

  const [messages, setMessages] = useState([initialMsg]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Reset messages on view change
  useEffect(() => {
    const newMsg = activeWeek === 'ecosystem'
      ? { role: 'system', text: `Bienvenue dans l'Écosystème ! \nIci se trouvent tous vos outils. Besoin d'aide pour l'installation de SketchUp 2017 ou l'accès à MixBoard ?` }
      : { role: 'system', text: `Bonjour ! Je suis votre Coach SketchUp. Je vois que vous êtes à la **${currentWeekData?.title}**. \n\nLe thème est : ${currentWeekData?.theme}. Une question technique ?` };
    setMessages([newMsg]);
  }, [activeWeek, currentWeekData]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      let systemContext = "";
      
      if (activeWeek === 'ecosystem') {
        systemContext = `
          Tu es "Le Coach", expert SketchUp. L'élève est sur la page "Écosystème & Outils".
          Il consulte la liste des logiciels : SketchUp Make 2017, MixBoard, 3D Warehouse, etc.
          Instructions :
          1. Aide l'élève à installer ou configurer ces outils.
          2. Explique à quoi sert chaque outil dans le workflow (SketchUp pour la 3D, MixBoard pour le rendu IA).
          3. Si on parle de SketchUp Make, rappelle que c'est la dernière version gratuite mais qu'elle reste très puissante.
          4. Sois concis et serviable.
        `;
      } else {
        const recapText = currentWeekData.recap.map(r => `${r.title}: ${r.content}`).join('\n');
        systemContext = `
          Tu es "Le Coach", expert SketchUp.
          L'élève est à la semaine : "${currentWeekData.title}".
          Points clés : ${recapText}.
          Astuce : "${currentWeekData.tip}".
          Instructions : Réponds aux questions techniques sur SketchUp.
        `;
      }

      // Utilisation de l'API Gemini gratuit (Flash Preview)
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: systemContext + "\n\nQuestion de l'élève: " + input }] }]
        })
      });

      const data = await response.json();
      const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Désolé, je n'ai pas réussi à contacter le serveur.";

      setMessages(prev => [...prev, { role: 'system', text: aiText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'system', text: "Erreur de connexion au Coach. Réessayez plus tard." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end font-sans">
      {isOpen && (
        <div className="mb-4 w-80 md:w-96 h-[400px] md:h-[500px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col animate-fade-in overflow-hidden">
          <div className="bg-slate-900 text-white p-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-purple-500 rounded-lg">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <div>
                <div className="font-bold text-sm">Coach SketchUp</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`
                  max-w-[85%] p-2.5 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap
                  ${msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'}
                `}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-2 rounded-2xl rounded-tl-none border border-slate-200 flex items-center gap-2">
                  <Loader className="w-3 h-3 text-blue-500 animate-spin" />
                  <span className="text-xs text-slate-500">...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-2 bg-white border-t border-slate-100">
            <div className="flex items-center gap-2">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Une question ?"
                className="flex-1 bg-slate-100 border-none rounded-full px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-700"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* BOUTON FLOTTANT SIMPLIFIÉ */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`
          group flex items-center justify-center w-12 h-12 md:w-auto md:px-5 md:py-3 rounded-full shadow-xl transition-all duration-300 hover:scale-105
          ${isOpen ? 'bg-slate-800 text-slate-400' : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'}
        `}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="flex items-center gap-2">
            <MessageCircle className="w-6 h-6" />
            <span className="hidden md:block font-bold text-sm">Coach IA</span>
          </div>
        )}
      </button>
    </div>
  );
};

const SketchUpCourse = () => {
  const [activeWeek, setActiveWeek] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [recapOpen, setRecapOpen] = useState(true);
  const [checkedItems, setCheckedItems] = useState({});
  const [expandedItems, setExpandedItems] = useState({});

  const toggleCheck = (weekId, idx) => {
    const key = `${weekId}-${idx}`;
    setCheckedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleExpand = (weekId, idx) => {
    const key = `${weekId}-${idx}`;
    setExpandedItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const currentWeekData = activeWeek !== 'ecosystem' 
    ? (COURSE_DATA.weeks.find(w => w.id === activeWeek) || COURSE_DATA.weeks[0])
    : null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col md:flex-row relative">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>

      {/* Mobile Header */}
      <div className="md:hidden bg-white p-4 shadow-sm flex justify-between items-center sticky top-0 z-30">
        <div className="font-bold text-xl text-slate-800">SketchUp<span className="text-red-600">Pro</span></div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 md:z-20 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-out shadow-xl md:shadow-none
        md:translate-x-0 md:sticky md:top-0 md:h-screen
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        flex flex-col h-full
      `}>
        <div className="p-8 border-b border-slate-100 hidden md:block flex-shrink-0">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">SketchUp<span className="text-red-600">Pro</span></h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-bold">Formation Continue</p>
        </div>

        <nav className="p-4 space-y-3 overflow-y-auto flex-1">
          {COURSE_DATA.weeks.map((week) => (
            <button
              key={week.id}
              onClick={() => {
                setActiveWeek(week.id);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 text-left group relative overflow-hidden ${
                activeWeek === week.id 
                  ? 'bg-slate-900 text-white shadow-lg scale-[1.02]' 
                  : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900'
              }`}
            >
              {activeWeek === week.id && (
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${week.color}`}></div>
              )}
              
              <div className={`p-2 rounded-lg mr-3 transition-colors ${
                activeWeek === week.id ? 'bg-white/10' : 'bg-slate-100 group-hover:bg-white'
              }`}>
                {week.icon}
              </div>
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-wider block mb-0.5 ${activeWeek === week.id ? 'text-slate-400' : 'text-slate-400'}`}>Semaine 0{week.id}</span>
                <div className="font-semibold text-sm leading-tight">{week.theme}</div>
              </div>
            </button>
          ))}
        </nav>

        {/* Bottom: Ecosystem Link */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex-shrink-0">
          <button 
            onClick={() => {
              setActiveWeek('ecosystem');
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 border ${
              activeWeek === 'ecosystem'
                ? 'bg-blue-600 text-white shadow-md border-blue-500'
                : 'bg-white hover:bg-blue-50 text-slate-700 border-slate-200'
            }`}
          >
            <div className={`p-2 rounded-lg ${activeWeek === 'ecosystem' ? 'bg-white/20' : 'bg-blue-100 text-blue-600'}`}>
               <Globe className="w-5 h-5" />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold">Écosystème & Outils</div>
              <div className={`text-xs font-medium ${activeWeek === 'ecosystem' ? 'text-blue-100' : 'text-slate-500'}`}>Accès Rapide</div>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50/50 pb-24 md:pb-12">
        
        {/* Conditional Rendering: Ecosystem Page OR Weekly Page */}
        {activeWeek === 'ecosystem' ? (
          // --- VUE ÉCOSYSTÈME ---
          <div className="p-6 md:p-12 animate-fade-in">
            <div className="max-w-6xl mx-auto">
              <div className="mb-10 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest mb-4">
                  <Wrench className="w-4 h-4" />
                  Boîte à outils
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">{COURSE_DATA.ecosystem.title}</h2>
                <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                  {COURSE_DATA.ecosystem.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {COURSE_DATA.ecosystem.tools.map((tool, idx) => (
                  <a 
                    key={idx} 
                    href={tool.url}
                    target="_blank" 
                    rel="noreferrer"
                    className="group relative bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden"
                  >
                    <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-20 group-hover:scale-150 transition-transform duration-500 ${tool.color.split(' ')[0]}`}></div>
                    
                    <div className="relative z-10 flex-1">
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-3 rounded-xl ${tool.color}`}>
                          {tool.icon}
                        </div>
                        <div className="px-2 py-1 bg-slate-100 rounded text-[10px] font-bold uppercase text-slate-500 tracking-wider">
                          {tool.category}
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                        {tool.desc}
                      </p>
                      <div className="flex items-start gap-2 text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-400" />
                        {tool.details}
                      </div>
                    </div>

                    <div className="relative z-10 mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-slate-400 group-hover:text-blue-600 transition-colors">
                      <span>Accéder à l'outil</span>
                      <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : (
          // --- VUE SEMAINE (Standard) ---
          <div key={activeWeek} className="animate-fade-in">
            {/* Hero Image */}
            <div className="relative h-64 w-full overflow-hidden group">
              <div className="absolute inset-0 bg-slate-900/40 z-10 transition-opacity duration-500 group-hover:bg-slate-900/30"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/20 to-transparent z-10"></div>
              <img 
                src={currentWeekData.image} 
                alt={currentWeekData.theme} 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-[20s]"
              />
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 z-20">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-700 uppercase tracking-widest mb-3 bg-white/90 backdrop-blur-md inline-flex px-3 py-1 rounded-full shadow-sm border border-white/20">
                      <span className={`w-2 h-2 rounded-full ${currentWeekData.color}`}></span>
                      Module {currentWeekData.id}/4
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-3 drop-shadow-sm tracking-tight">{currentWeekData.title}</h2>
                    <p className="text-lg text-slate-800 max-w-2xl font-medium leading-relaxed drop-shadow-md bg-white/70 inline-block px-3 py-1 rounded-lg backdrop-blur-sm border border-white/40 shadow-sm">
                      {currentWeekData.description}
                    </p>
                </div>
              </div>
            </div>

            <div className="p-6 md:p-12 pt-6">
              <div className="max-w-4xl mx-auto">
                {/* Grid Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Column (Main Content) - Spans 8 cols */}
                  <div className="lg:col-span-8 space-y-6">
                    {/* 1. NotebookLM Module (UPDATED) */}
                    <div className="group relative bg-slate-900 rounded-2xl p-8 text-white shadow-xl overflow-hidden isolation-auto border border-slate-800 hover:shadow-2xl hover:border-slate-700 transition-all duration-300">
                      {/* Logo Background Effect */}
                      <div className="absolute top-0 right-0 p-6 opacity-10 transform translate-x-10 -translate-y-10">
                         <NotebookLMLogo />
                      </div>
                      
                      <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity duration-500">
                        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                          <path d="M0 100 C 20 0 50 0 100 100 Z" fill="url(#grad)" />
                          <defs>
                            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" style={{ stopColor: 'rgb(255,255,255)', stopOpacity: 0.5 }} />
                              <stop offset="100%" style={{ stopColor: 'rgb(0,0,0)', stopOpacity: 0 }} />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                      <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">
                            <NotebookLMLogo />
                            <span>AI Notebook</span>
                          </div>
                          <h3 className="text-2xl font-bold mb-2">{currentWeekData.notebook.title}</h3>
                          <p className="text-slate-400 text-sm leading-relaxed mb-0">{currentWeekData.notebook.desc}</p>
                        </div>
                        <a 
                          href={currentWeekData.notebook.link}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-shrink-0 flex items-center gap-3 bg-white text-slate-900 pl-4 pr-5 py-3 rounded-full font-bold text-sm hover:bg-blue-50 hover:text-blue-700 transition-all shadow-lg hover:shadow-blue-900/20 transform hover:-translate-y-1"
                        >
                          <ArrowUpRight className="w-5 h-5" />
                          <span>Consulter</span>
                        </a>
                      </div>
                    </div>

                    {/* 2. Recap Module */}
                    <div className={`bg-white rounded-2xl shadow-sm border transition-all duration-300 overflow-hidden ${recapOpen ? 'border-slate-200 ring-1 ring-slate-200' : 'border-transparent'}`}>
                      <button 
                        onClick={() => setRecapOpen(!recapOpen)}
                        className="w-full flex items-center justify-between p-6 hover:bg-slate-50 transition-colors focus:outline-none"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-2 ${currentWeekData.color} bg-opacity-10 rounded-lg ${currentWeekData.textColor}`}>
                            <BookOpen className="w-5 h-5" />
                          </div>
                          <div className="text-left">
                            <h3 className="text-lg font-bold text-slate-900">Checklist de la semaine</h3>
                            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Points clés à valider</p>
                          </div>
                        </div>
                        <div className={`p-2 rounded-full transition-all duration-300 ${recapOpen ? 'bg-slate-100 rotate-180 text-slate-800' : 'bg-transparent text-slate-400'}`}>
                          <ChevronDown className="w-5 h-5" />
                        </div>
                      </button>
                      
                      <div className={`transition-all duration-500 ease-in-out ${recapOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="p-6 pt-0 border-t border-slate-100">
                          <div className="mt-6 space-y-3">
                            {currentWeekData.recap.map((item, idx) => {
                              const isChecked = checkedItems[`${currentWeekData.id}-${idx}`];
                              const isExpanded = expandedItems[`${currentWeekData.id}-${idx}`];
                              
                              return (
                                <div 
                                  key={idx} 
                                  className={`
                                    rounded-xl transition-all duration-200 border overflow-hidden
                                    ${isChecked 
                                      ? 'bg-slate-50 border-slate-100' 
                                      : 'bg-white border-slate-200 hover:shadow-sm'
                                    }
                                  `}
                                >
                                  <div className="flex items-center p-3 gap-4">
                                    <div 
                                      onClick={() => toggleCheck(currentWeekData.id, idx)}
                                      className={`mt-1 flex-shrink-0 cursor-pointer transition-colors duration-300 ${isChecked ? 'text-green-500' : 'text-slate-300 hover:text-slate-400'}`}
                                    >
                                      {isChecked ? <CheckCircle className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                                    </div>
                                    <div 
                                      onClick={() => toggleExpand(currentWeekData.id, idx)}
                                      className="flex-1 cursor-pointer flex items-center justify-between gap-2"
                                    >
                                      <span className={`text-slate-700 font-medium leading-relaxed text-base transition-all duration-300 ${isChecked ? 'line-through text-slate-400' : ''}`}>
                                        {item.title}
                                      </span>
                                      <div className={`p-1 rounded-full hover:bg-slate-100 transition-colors ${isExpanded ? 'bg-slate-100 text-slate-600' : 'text-slate-400'}`}>
                                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                      </div>
                                    </div>
                                  </div>
                                  <div className={`
                                    transition-all duration-300 ease-in-out bg-slate-50 border-t border-slate-100
                                    ${isExpanded ? 'max-h-40 opacity-100 p-4' : 'max-h-0 opacity-0 p-0 border-none'}
                                  `}>
                                    <div className="flex gap-3">
                                      <Info className={`w-5 h-5 flex-shrink-0 mt-0.5 ${currentWeekData.textColor}`} />
                                      <p className="text-sm text-slate-600 leading-relaxed">
                                        {item.content}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (Sidebar Widgets) - Spans 4 cols */}
                  <div className="lg:col-span-4 space-y-6">
                    {/* 1. Tip Widget */}
                    <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 shadow-sm relative overflow-hidden hover:shadow-md transition-shadow duration-300">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Lightbulb className="w-24 h-24 text-amber-500" />
                      </div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-2 text-amber-700 font-bold mb-3 text-sm uppercase tracking-wider">
                          <Lightbulb className="w-4 h-4" />
                          Le Tips de la semaine
                        </div>
                        <p className="text-slate-800 font-medium italic leading-relaxed">
                          "{currentWeekData.tip}"
                        </p>
                      </div>
                    </div>

                    {/* 2. Weekly Resources Widget */}
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-300">
                      <div className="flex items-center justify-between text-slate-800 font-bold mb-4">
                        <div className="flex items-center gap-2">
                          <Link className="w-4 h-4 text-slate-400" />
                          Liens Pratiques
                        </div>
                        <span className="text-xs font-normal bg-slate-100 px-2 py-1 rounded text-slate-500">Semaine {currentWeekData.id}</span>
                      </div>
                      <div className="space-y-2">
                        {currentWeekData.resources.map((res, idx) => (
                          <a 
                            key={idx} 
                            href={res.url}
                            target="_blank" 
                            rel="noreferrer"
                            className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-white hover:shadow-md hover:text-blue-600 transition-all group border border-transparent hover:border-slate-100 text-sm text-slate-600 font-medium"
                          >
                            {res.name}
                            {res.type === 'download' 
                              ? <Download className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
                              : res.type === 'doc' || res.type === 'video'
                                ? <FileText className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
                                : <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-blue-500" />
                            }
                          </a>
                        ))}
                      </div>
                    </div>
                    
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* WIDGET COACH IA */}
      <CoachWidget currentWeekData={currentWeekData} activeWeek={activeWeek} />

    </div>
  );
};

export default SketchUpCourse;
