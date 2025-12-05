import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRightLeft, Copy, RotateCcw, Sparkles, Languages, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "zh", name: "Chinese" },
  { code: "ar", name: "Arabic" },
  { code: "hi", name: "Hindi" },
  { code: "ko", name: "Korean" },
  { code: "tr", name: "Turkish" },
  { code: "uz", name: "Uzbek" },
];

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("uz"); // Defaulting to Uzbek since user asked in Uzbek
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    try {
      const res = await fetch("https://libretranslate.com/translate", {
        method: "POST",
        body: JSON.stringify({
          q: inputText,
          source: sourceLang,
          target: targetLang,
          format: "text",
        }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setOutputText(data.translatedText);
    } catch (error) {
      toast({
        title: "Translation failed",
        description: "Could not connect to the translation service. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSwap = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(outputText);
    setOutputText(inputText);
  };

  const copyToClipboard = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Text copied to clipboard",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/50 flex flex-col items-center p-4 md:p-8 font-sans">
      {/* Header */}
      <header className="w-full max-w-5xl flex items-center justify-between mb-8 md:mb-12">
        <div className="flex items-center gap-2 text-primary">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Languages className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Linguist<span className="text-muted-foreground font-normal">Flow</span></h1>
        </div>
        <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
          <span>Powered by LibreTranslate</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-5xl flex-1 flex flex-col">
        <Card className="border-0 shadow-xl bg-card/50 backdrop-blur-sm overflow-hidden flex flex-col md:flex-row h-auto md:h-[600px] relative ring-1 ring-border/50">
            
          {/* Source Side */}
          <div className="flex-1 flex flex-col p-6 md:p-8 border-b md:border-b-0 md:border-r border-border/50 bg-background/50">
            <div className="flex items-center justify-between mb-6">
              <Select value={sourceLang} onValueChange={setSourceLang}>
                <SelectTrigger className="w-[180px] border-0 bg-transparent hover:bg-accent/50 font-medium shadow-none focus:ring-0 pl-2">
                  <SelectValue placeholder="Select Language" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              {inputText && (
                 <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setInputText("")}
                    className="text-muted-foreground hover:text-foreground"
                 >
                    <RotateCcw className="w-4 h-4" />
                 </Button>
              )}
            </div>

            <div className="flex-1 relative">
              <Textarea
                placeholder="Type to translate..."
                className="w-full h-full min-h-[200px] text-2xl md:text-3xl leading-relaxed bg-transparent border-0 focus-visible:ring-0 resize-none p-0 placeholder:text-muted-foreground/30 font-light"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                        handleTranslate();
                    }
                }}
              />
            </div>

            <div className="mt-6 flex items-center justify-between">
               <span className="text-xs text-muted-foreground">{inputText.length} chars</span>
               {/* Mobile Translate Button (visible only on small screens) */}
               <Button 
                 className="md:hidden rounded-full w-full ml-4" 
                 onClick={handleTranslate} 
                 disabled={isLoading || !inputText}
               >
                 {isLoading ? "Translating..." : "Translate"}
               </Button>
            </div>
          </div>

          {/* Swap Button (Absolute Center) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full bg-background border shadow-sm hover:rotate-180 transition-transform duration-300"
              onClick={handleSwap}
            >
              <ArrowRightLeft className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>

          {/* Target Side */}
          <div className="flex-1 flex flex-col p-6 md:p-8 bg-muted/10">
            <div className="flex items-center justify-between mb-6">
              <Select value={targetLang} onValueChange={setTargetLang}>
                <SelectTrigger className="w-[180px] border-0 bg-transparent hover:bg-accent/50 font-medium shadow-none focus:ring-0 pl-2 text-primary">
                  <SelectValue placeholder="Select Language" />
                </SelectTrigger>
                <SelectContent>
                  {LANGUAGES.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard(outputText)}
                  disabled={!outputText}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="flex-1 relative">
               {isLoading ? (
                   <div className="absolute inset-0 flex items-start justify-start pt-2 animate-pulse">
                       <div className="space-y-3 w-full">
                           <div className="h-6 bg-muted-foreground/10 rounded w-3/4"></div>
                           <div className="h-6 bg-muted-foreground/10 rounded w-1/2"></div>
                           <div className="h-6 bg-muted-foreground/10 rounded w-5/6"></div>
                       </div>
                   </div>
               ) : (
                  <Textarea
                    readOnly
                    placeholder="Translation will appear here"
                    className="w-full h-full min-h-[200px] text-2xl md:text-3xl leading-relaxed bg-transparent border-0 focus-visible:ring-0 resize-none p-0 placeholder:text-muted-foreground/30 text-primary font-light"
                    value={outputText}
                  />
               )}
            </div>

            <div className="mt-6 flex justify-end">
                <Button 
                    size="lg" 
                    className="hidden md:flex rounded-full px-8 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                    onClick={handleTranslate}
                    disabled={isLoading || !inputText}
                >
                    {isLoading ? (
                        <span className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-current rounded-full animate-bounce" />
                            <span className="w-2 h-2 bg-current rounded-full animate-bounce delay-75" />
                            <span className="w-2 h-2 bg-current rounded-full animate-bounce delay-150" />
                        </span>
                    ) : (
                        <>
                           Translate <Sparkles className="w-4 h-4 ml-2" />
                        </>
                    )}
                </Button>
            </div>
          </div>
        </Card>
        
        <div className="mt-8 text-center md:text-left">
            <p className="text-sm text-muted-foreground/60">
                Tip: Press <kbd className="font-mono bg-muted/50 px-1 rounded text-foreground">Ctrl</kbd> + <kbd className="font-mono bg-muted/50 px-1 rounded text-foreground">Enter</kbd> to translate quickly.
            </p>
        </div>
      </main>
    </div>
  );
}
