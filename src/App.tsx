import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { treeNodes, results, getDetailedTips, NodeId } from "./data/tree";
import { cn } from "./lib/utils";
import { ArrowRight, RefreshCw, Zap, Phone } from "lucide-react";

type Category = "klassismus" | "rassismus" | "sexismus" | "ableismus" | "queer" | null;
type Perspective = "self" | "other" | null;

export default function App() {
  const [perspective, setPerspective] = useState<Perspective>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>(null);
  const [currentNodeId, setCurrentNodeId] = useState<NodeId>("start");
  const [history, setHistory] = useState<NodeId[]>([]);
  const [finalResultId, setFinalResultId] = useState<string | null>(null);
  const [showTips, setShowTips] = useState(false);

  const renderStart = () => {
    setPerspective(null);
    setSelectedCategory(null);
    setCurrentNodeId("start");
    setHistory([]);
    setFinalResultId(null);
    setShowTips(false);
  };

  const startCategory = (categoryId: Category) => {
    setSelectedCategory(categoryId);
    handleAnswer("g2");
  };

  const handleAnswer = (nextNodeId: NodeId) => {
    if (nextNodeId === "CAT_START") {
      nextNodeId = `${selectedCategory}_start`;
    }

    if (nextNodeId.startsWith("res_")) {
      setFinalResultId(nextNodeId);
      setCurrentNodeId(nextNodeId);
      return;
    }

    if (nextNodeId === "start") {
      renderStart();
      return;
    }

    setHistory((prev) => [...prev, currentNodeId]);
    setCurrentNodeId(nextNodeId);
  };

  const categories: { id: Category; label: string }[] = [
    { id: "klassismus", label: "💰 Klassismus (Geld/Herkunft)" },
    { id: "rassismus", label: "✊🏽 Rassismus / Antisemitismus" },
    { id: "sexismus", label: "🔥 Sexismus / Patriarchat" },
    { id: "ableismus", label: "♿ Ableismus (Behinderung)" },
    { id: "queer", label: "🏳️‍🌈 Queerfeindlichkeit" },
  ];

  return (
    <div className="flex items-center justify-center min-h-screen p-4 sm:p-8">
      <div className="bg-card-bg max-w-2xl w-full border-4 border-border-dark rounded-2xl shadow-brutal-strong relative overflow-hidden flex flex-col">
        {/* Hero Image */}
        <div className="w-full h-48 bg-[url('https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80')] bg-center bg-cover border-b-4 border-border-dark relative">
          <div className="absolute inset-0 bg-magenta/25 mix-blend-multiply"></div>
        </div>

        <div className="p-6 sm:p-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight bg-yellow inline-block px-4 py-1 border-4 border-border-dark -rotate-2 mb-4 shadow-[3px_3px_0px_#111111]">
              Diskriminierungs-Check
            </h1>
            <p className="text-lg font-bold text-text-main">
              Wurde ich oder jemand anderes diskriminiert?
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!perspective && (
              <motion.div
                key="perspective"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-2xl font-extrabold mb-6 text-center leading-tight">
                  Geht es um dich selbst oder hast du etwas beobachtet?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => setPerspective("self")}
                    className="bg-card-bg border-4 border-border-dark text-text-main p-4 rounded-xl text-lg font-bold cursor-pointer transition-all duration-150 shadow-brutal hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] hover:bg-yellow flex items-center justify-between text-left"
                  >
                    Es geht um mich <ArrowRight className="w-5 h-5 ml-2 shrink-0" />
                  </button>
                  <button
                    onClick={() => setPerspective("other")}
                    className="bg-card-bg border-4 border-border-dark text-text-main p-4 rounded-xl text-lg font-bold cursor-pointer transition-all duration-150 shadow-brutal hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] hover:bg-yellow flex items-center justify-between text-left"
                  >
                    Ich habe es bei jemand anderem beobachtet <ArrowRight className="w-5 h-5 ml-2 shrink-0" />
                  </button>
                </div>
              </motion.div>
            )}

            {perspective && currentNodeId === "start" && (
              <motion.div
                key="start"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-2xl font-extrabold mb-6 text-center leading-tight">
                  In welchem Bereich vermutest du Diskriminierung?
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => startCategory(cat.id)}
                      className="bg-card-bg border-4 border-border-dark text-text-main p-4 rounded-xl text-lg font-bold cursor-pointer transition-all duration-150 shadow-brutal hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] hover:bg-yellow flex items-center justify-between text-left"
                    >
                      {cat.label} <ArrowRight className="w-5 h-5 ml-2 shrink-0" />
                    </button>
                  ))}
                </div>
                <div className="mt-8 text-center flex justify-center gap-4">
                  <button
                    onClick={renderStart}
                    className="text-text-muted underline font-bold text-base hover:text-text-main transition-colors"
                  >
                    Zurück
                  </button>
                </div>
              </motion.div>
            )}

            {perspective && currentNodeId !== "start" && !finalResultId && (
              <motion.div
                key={currentNodeId}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-2xl font-extrabold mb-6 text-center leading-tight">
                  {treeNodes[currentNodeId]?.text}
                </div>
                {treeNodes[currentNodeId]?.example && (
                  <div className="text-center text-text-muted font-medium mb-6 -mt-2">
                    {treeNodes[currentNodeId].example}
                  </div>
                )}
                <div className="grid grid-cols-1 gap-4">
                  {treeNodes[currentNodeId]?.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(opt.next)}
                      className="bg-card-bg border-4 border-border-dark text-text-main p-4 rounded-xl text-lg font-bold cursor-pointer transition-all duration-150 shadow-brutal hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] hover:bg-yellow flex items-center justify-between text-left"
                    >
                      {opt.text} <ArrowRight className="w-5 h-5 ml-2 shrink-0" />
                    </button>
                  ))}
                </div>
                <div className="mt-8 text-center flex justify-center gap-4">
                  <button
                    onClick={renderStart}
                    className="text-text-muted underline font-bold text-base hover:text-text-main transition-colors"
                  >
                    Neu starten
                  </button>
                </div>
              </motion.div>
            )}

            {perspective && finalResultId && !showTips && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className={cn(
                    "border-4 border-border-dark p-6 rounded-xl mt-4 shadow-brutal",
                    results[finalResultId].class
                  )}
                >
                  <h2 className="text-2xl font-bold mb-3 uppercase">
                    Ergebnis:
                    <br />
                    {results[finalResultId].title}
                  </h2>
                  <p className="text-lg font-medium leading-relaxed">
                    {results[finalResultId].desc}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-4">
                  <button
                    onClick={() => setShowTips(true)}
                    className="bg-teal text-text-main border-4 border-border-dark p-4 rounded-xl text-lg font-bold cursor-pointer transition-all duration-150 shadow-brutal hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] hover:bg-[#00a89c] flex items-center justify-center text-center"
                  >
                    Handlungsempfehlungen & Support ansehen <Zap className="w-5 h-5 ml-2" />
                  </button>
                  <button
                    onClick={renderStart}
                    className="bg-card-bg text-text-main border-4 border-border-dark p-4 rounded-xl text-lg font-bold cursor-pointer transition-all duration-150 shadow-brutal hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] hover:bg-yellow flex items-center justify-center text-center"
                  >
                    Anderen Vorfall prüfen <RefreshCw className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </motion.div>
            )}

            {perspective && showTips && finalResultId && (
              <motion.div
                key="tips"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-5"
              >
                <div>
                  <h2 className="text-3xl font-bold mb-2">Dein Support-Plan</h2>
                  <p className="font-medium text-text-muted text-lg">
                    Basierend auf deiner Kategorie, der Schwere der Situation und deiner Perspektive:
                  </p>
                </div>

                {getDetailedTips(selectedCategory, finalResultId, perspective).map((tip, idx) => (
                  <div
                    key={idx}
                    className="bg-white border-4 border-border-dark p-5 rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,0.1)] relative"
                  >
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <h3 className="text-xl font-bold m-0 flex items-center gap-2">
                        <span className="text-2xl">{tip.icon}</span> {tip.title}
                      </h3>
                      <span
                        className={cn(
                          "text-xs px-2 py-1 rounded border-2 border-border-dark font-bold uppercase",
                          {
                            "bg-purple text-white": tip.type === "recht",
                            "bg-teal text-black": tip.type === "support",
                            "bg-magenta text-white": tip.type === "action",
                          }
                        )}
                      >
                        {tip.typeBadge}
                      </span>
                    </div>
                    <p className="text-lg leading-relaxed text-text-muted mb-3">
                      {tip.text}
                    </p>
                    {tip.bullets && (
                      <ul className="list-disc ml-5 text-text-muted leading-relaxed text-lg space-y-1">
                        {tip.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                <div className="mt-8 bg-blue/10 border-4 border-blue p-6 rounded-xl shadow-brutal">
                  <h3 className="text-2xl font-bold mb-3 flex items-center gap-2 text-blue">
                    <Phone className="w-6 h-6" /> Brauchst du sofortige Hilfe?
                  </h3>
                  <p className="text-lg font-medium mb-4 text-text-muted">
                    Wenn du akut Unterstützung brauchst oder einfach reden möchtest, gibt es kostenlose und anonyme Hilfsangebote:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="font-bold min-w-[140px]">Hilfetelefon:</span>
                      <span>116 016 (Gewalt gegen Frauen)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold min-w-[140px]">TelefonSeelsorge:</span>
                      <span>0800 111 0 111 (Kostenlos, anonym, 24/7)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold min-w-[140px]">Nummer gegen Kummer:</span>
                      <span>116 111 (Für Kinder und Jugendliche)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="font-bold min-w-[140px]">Antidiskriminierungsstelle:</span>
                      <span>0800 546 546 5 (Beratung bei Diskriminierung)</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-4">
                  <button
                    onClick={renderStart}
                    className="w-full bg-magenta text-white border-4 border-border-dark p-4 rounded-xl text-lg font-bold cursor-pointer transition-all duration-150 shadow-brutal hover:shadow-brutal-hover hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] hover:bg-[#e62e5c] flex items-center justify-center text-center"
                  >
                    Check beenden
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
