import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  ArrowLeft, 
  Languages,
  MessageSquare,
  Settings,
  Play,
  Pause,
  RotateCcw
} from "lucide-react";
import { Link } from "react-router-dom";

const VoiceAIPage = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [currentTranscript, setCurrentTranscript] = useState("");
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  // Dummy languages data
  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "hi", name: "Hindi", flag: "🇮🇳" },
    { code: "ta", name: "Tamil", flag: "🇮🇳" },
    { code: "te", name: "Telugu", flag: "🇮🇳" },
    { code: "bn", name: "Bengali", flag: "🇮🇳" },
    { code: "mr", name: "Marathi", flag: "🇮🇳" },
    { code: "gu", name: "Gujarati", flag: "🇮🇳" },
    { code: "kn", name: "Kannada", flag: "🇮🇳" }
  ];

  // Dummy conversation history
  const conversationHistory = [
    {
      type: "user",
      text: "मुझे डेवलपर की नौकरी चाहिए",
      language: "hi",
      timestamp: "2:45 PM"
    },
    {
      type: "ai",
      text: "I found 15 developer positions that match your profile. Would you like me to show you the top matches?",
      language: "en",
      timestamp: "2:45 PM"
    },
    {
      type: "user",
      text: "Yes, show me remote positions",
      language: "en",
      timestamp: "2:46 PM"
    },
    {
      type: "ai",
      text: "Here are 8 remote developer positions. The top match is a Senior React Developer role at TechCorp with 95% compatibility.",
      language: "en",
      timestamp: "2:46 PM"
    }
  ];

  // Sample responses for different languages
  const sampleResponses = {
    en: "Hello! I'm your AI career assistant. I can help you find jobs, prepare for interviews, and guide your career journey. How can I assist you today?",
    hi: "नमस्ते! मैं आपका AI करियर सहायक हूं। मैं आपको नौकरी खोजने, इंटरव्यू की तैयारी करने और आपके करियर की राह दिखाने में मदद कर सकता हूं।",
    ta: "வணக்கம்! நான் உங்கள் AI தொழில் உதவியாளர். வேலை தேடுதல், நேர்காணல் தயாரிப்பு மற்றும் உங்கள் தொழில் பயணத்தில் உங்களுக்கு உதவ முடியும்।",
    te: "నమస్కారం! నేను మీ AI కెరీర్ అసిస్టెంట్. ఉద్యోగాలు వెతకడం, ఇంటర్వ్యూ తయారీ చేయడం మరియు మీ కెరీర్ ప్రయాణంలో మీకు సహాయం చేయగలను।"
  };

  const handleStartListening = () => {
    setIsListening(true);
    setCurrentTranscript("Listening...");
    
    // Simulate speech recognition
    setTimeout(() => {
      const sampleInputs = {
        en: "I'm looking for a software developer job",
        hi: "मुझे सॉफ्टवेयर डेवलपर की नौकरी चाहिए",
        ta: "எனக்கு ஒரு மென்பொருள் டெவலப்பர் வேலை வேண்டும்",
        te: "నాకు సాఫ్ట్‌వేర్ డెవలపర్ ఉద్యోగం కావాలి"
      };
      setCurrentTranscript(sampleInputs[selectedLanguage] || sampleInputs.en);
      setIsListening(false);
    }, 3000);
  };

  const handleStopListening = () => {
    setIsListening(false);
    setCurrentTranscript("");
  };

  const handlePlayResponse = () => {
    setIsSpeaking(true);
    // Simulate text-to-speech
    setTimeout(() => {
      setIsSpeaking(false);
    }, 5000);
  };

  const selectedLanguageData = languages.find(lang => lang.code === selectedLanguage);

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            Voice-to-Voice AI
          </h1>
          <p className="text-muted-foreground mt-2">
            Communicate naturally in your preferred language with our AI career assistant
          </p>
        </div>

        <Tabs defaultValue="voice-chat" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="voice-chat">Voice Chat</TabsTrigger>
            <TabsTrigger value="conversation">Conversation History</TabsTrigger>
            <TabsTrigger value="settings">Voice Settings</TabsTrigger>
          </TabsList>

          {/* Voice Chat Tab */}
          <TabsContent value="voice-chat" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Voice Interface */}
              <div className="lg:col-span-2">
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Mic className="w-5 h-5 mr-2" />
                        Voice Assistant
                      </span>
                      <Badge variant="secondary" className="flex items-center">
                        {selectedLanguageData?.flag} {selectedLanguageData?.name}
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Voice Controls */}
                    <div className="text-center space-y-6">
                      <div className="relative">
                        <div className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center cursor-pointer transition-all duration-300 ${
                          isListening 
                            ? 'bg-destructive text-destructive-foreground animate-pulse' 
                            : 'bg-primary text-primary-foreground hover:scale-105'
                        }`}
                        onClick={isListening ? handleStopListening : handleStartListening}
                        >
                          {isListening ? (
                            <MicOff className="w-12 h-12" />
                          ) : (
                            <Mic className="w-12 h-12" />
                          )}
                        </div>
                        {isListening && (
                          <div className="absolute inset-0 w-32 h-32 rounded-full border-4 border-destructive animate-ping mx-auto" />
                        )}
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-semibold mb-2">
                          {isListening ? "Listening..." : "Tap to speak"}
                        </h3>
                        <p className="text-muted-foreground">
                          {isListening 
                            ? "Speak naturally in your preferred language" 
                            : "Press and hold the microphone to start speaking"}
                        </p>
                      </div>
                    </div>

                    {/* Transcript Display */}
                    {currentTranscript && (
                      <div className="bg-accent/50 rounded-lg p-4 border-l-4 border-l-primary">
                        <h4 className="font-medium mb-2">Your Input:</h4>
                        <p className="text-foreground">{currentTranscript}</p>
                      </div>
                    )}

                    {/* AI Response */}
                    {currentTranscript && !isListening && (
                      <div className="bg-success/10 rounded-lg p-4 border-l-4 border-l-success">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">AI Response:</h4>
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="outline" onClick={handlePlayResponse}>
                              {isSpeaking ? (
                                <>
                                  <Pause className="w-3 h-3 mr-1" />
                                  Speaking...
                                </>
                              ) : (
                                <>
                                  <Play className="w-3 h-3 mr-1" />
                                  Play
                                </>
                              )}
                            </Button>
                            {voiceEnabled ? (
                              <Volume2 className="w-4 h-4 text-success" />
                            ) : (
                              <VolumeX className="w-4 h-4 text-muted-foreground" />
                            )}
                          </div>
                        </div>
                        <p className="text-foreground">
                          {sampleResponses[selectedLanguage] || sampleResponses.en}
                        </p>
                      </div>
                    )}

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" className="h-auto p-4 text-left">
                        <div>
                          <div className="font-medium">Find Jobs</div>
                          <div className="text-sm text-muted-foreground">Search for opportunities</div>
                        </div>
                      </Button>
                      <Button variant="outline" className="h-auto p-4 text-left">
                        <div>
                          <div className="font-medium">Interview Prep</div>
                          <div className="text-sm text-muted-foreground">Practice questions</div>
                        </div>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Language Selection & Tips */}
              <div className="space-y-6">
                {/* Language Selection */}
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Languages className="w-5 h-5 mr-2" />
                      Language
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map((lang) => (
                          <SelectItem key={lang.code} value={lang.code}>
                            <span className="flex items-center">
                              {lang.flag} {lang.name}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>

                {/* Tips */}
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle>Voice Tips</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm space-y-2">
                      <div className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                        <span>Speak clearly and at a normal pace</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                        <span>Use natural, conversational language</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                        <span>Ask specific questions for better results</span>
                      </div>
                      <div className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2" />
                        <span>Switch languages anytime during conversation</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Status */}
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle>Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Microphone</span>
                      <Badge className="bg-success text-success-foreground">Ready</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Voice Output</span>
                      <Badge className={voiceEnabled ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"}>
                        {voiceEnabled ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">AI Assistant</span>
                      <Badge className="bg-primary text-primary-foreground">Online</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Conversation History Tab */}
          <TabsContent value="conversation">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Recent Conversations
                  </span>
                  <Button variant="outline" size="sm">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Clear History
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {conversationHistory.map((message, index) => (
                    <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-4 rounded-lg ${
                        message.type === 'user' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs opacity-75">
                            {message.type === 'user' ? 'You' : 'AI Assistant'}
                          </span>
                          <span className="text-xs opacity-75">{message.timestamp}</span>
                        </div>
                        <p className="text-sm">{message.text}</p>
                        <Badge variant="outline" className="mt-2 text-xs">
                          {languages.find(lang => lang.code === message.language)?.flag} {message.language.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    Voice Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Voice Output</h4>
                        <p className="text-sm text-muted-foreground">Enable AI voice responses</p>
                      </div>
                      <Button
                        variant={voiceEnabled ? "default" : "outline"}
                        size="sm"
                        onClick={() => setVoiceEnabled(!voiceEnabled)}
                      >
                        {voiceEnabled ? "Enabled" : "Disabled"}
                      </Button>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Speech Speed</h4>
                      <div className="flex items-center space-x-4">
                        <span className="text-sm">Slow</span>
                        <div className="flex-1 h-2 bg-muted rounded-full">
                          <div className="w-3/5 h-2 bg-primary rounded-full" />
                        </div>
                        <span className="text-sm">Fast</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium mb-2">Volume</h4>
                      <div className="flex items-center space-x-4">
                        <VolumeX className="w-4 h-4 text-muted-foreground" />
                        <div className="flex-1 h-2 bg-muted rounded-full">
                          <div className="w-4/5 h-2 bg-primary rounded-full" />
                        </div>
                        <Volume2 className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-hover">
                <CardHeader>
                  <CardTitle>Supported Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { feature: "Job Search", languages: "8 languages", status: "active" },
                      { feature: "Interview Preparation", languages: "8 languages", status: "active" },
                      { feature: "Career Guidance", languages: "8 languages", status: "active" },
                      { feature: "Resume Review", languages: "Coming soon", status: "coming" },
                      { feature: "Salary Negotiation", languages: "Coming soon", status: "coming" }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <h4 className="font-medium">{item.feature}</h4>
                          <p className="text-sm text-muted-foreground">{item.languages}</p>
                        </div>
                        <Badge variant={item.status === 'active' ? 'default' : 'outline'}>
                          {item.status === 'active' ? 'Active' : 'Coming Soon'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default VoiceAIPage;