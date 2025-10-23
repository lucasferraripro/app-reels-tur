import { useState, useEffect } from 'react';
import { Play, Star, Smartphone, Zap, Headphones, CreditCard, Check, X, Menu, User, Settings, LogOut, Filter, Search, Volume2, Download, ExternalLink, Pause, SkipBack, SkipForward } from 'lucide-react';
import { templates, scripts, quizQuestions, getQuizResult } from '@/lib/data';
import { generateScript, generateTTS, processPayment } from '@/lib/utils';
import { Template, User as UserType, QuizResult } from '@/lib/types';

export default function TravelAgencyApp() {
  const [currentView, setCurrentView] = useState<'landing' | 'auth' | 'dashboard' | 'template' | 'generator' | 'quiz' | 'payment' | 'profile'>('landing');
  const [user, setUser] = useState<UserType | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<{script: string; caption: string; title: string} | null>(null);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'pix'>('card');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [audioPlayer, setAudioPlayer] = useState<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showAudioModal, setShowAudioModal] = useState(false);

  // Simular usuário logado para demo
  useEffect(() => {
    const demoUser: UserType = {
      id: '1',
      email: 'demo@agencia.com',
      name: 'Agência Demo',
      plan: 'free',
      templatesUsed: 1,
      audiosGenerated: 1,
      scriptsGenerated: 1,
      trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    };
    setUser(demoUser);
  }, []);

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = filterCategory === 'all' || template.category === filterCategory;
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const freeTemplates = filteredTemplates.filter(t => !t.isPremium);
  const premiumTemplates = filteredTemplates.filter(t => t.isPremium);

  const handleAuth = (email: string, password: string) => {
    const newUser: UserType = {
      id: Date.now().toString(),
      email,
      name: email.split('@')[0],
      plan: 'free',
      templatesUsed: 0,
      audiosGenerated: 0,
      scriptsGenerated: 0,
      trialEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    };
    setUser(newUser);
    setCurrentView('dashboard');
  };

  const handleTemplateSelect = (template: Template) => {
    if (template.isPremium && user?.plan === 'free' && user.templatesUsed >= 7) {
      alert('Você atingiu o limite do seu plano, faça o upgrade para continuar usando o Reels Tur');
      setCurrentView('payment');
      return;
    }
    if (template.isPremium && user?.plan === 'free') {
      setCurrentView('payment');
      return;
    }
    setSelectedTemplate(template);
    setCurrentView('template');
    if (user && !template.isPremium) {
      setUser({...user, templatesUsed: user.templatesUsed + 1});
    }
  };

  const handleGenerateScript = async () => {
    if (!selectedTemplate || (user?.plan === 'free' && user.scriptsGenerated >= 1)) {
      alert('Você atingiu o limite do seu plano, faça o upgrade para continuar usando o Reels Tur');
      setCurrentView('payment');
      return;
    }
    
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const content = generateScript(
      selectedTemplate.title.split(' - ')[0],
      'casais',
      'persuasivo'
    );
    
    setGeneratedContent(content);
    setIsGenerating(false);
    if (user) {
      setUser({...user, scriptsGenerated: user.scriptsGenerated + 1});
    }
  };

  const handleGenerateAudio = async () => {
    if (!generatedContent || (user?.plan === 'free' && user.audiosGenerated >= 1)) {
      alert('Você atingiu o limite do seu plano, faça o upgrade para continuar usando o Reels Tur');
      setCurrentView('payment');
      return;
    }
    
    setIsGeneratingAudio(true);
    try {
      const audioUrl = await generateTTS({
        text: generatedContent.script,
        voice: 'feminina',
        speed: 1,
        destination: selectedTemplate?.title.split(' - ')[0] || ''
      });
      setAudioUrl(audioUrl);
      
      if (user) {
        setUser({...user, audiosGenerated: user.audiosGenerated + 1});
      }
    } catch (error) {
      console.error('Erro ao gerar áudio:', error);
    }
    setIsGeneratingAudio(false);
  };

  const handleQuizAnswer = (points: number) => {
    const newAnswers = [...quizAnswers, points];
    setQuizAnswers(newAnswers);
    
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1);
    } else {
      const totalPoints = newAnswers.reduce((sum, points) => sum + points, 0);
      const result = getQuizResult(totalPoints);
      setQuizResult(result);
    }
  };

  const handlePayment = async () => {
    // Redirecionar para Hotmart
    window.open('https://pay.hotmart.com/S102575817L?checkoutMode=10', '_blank');
    // Simular sucesso para demo
    if (user) {
      setUser({
        ...user,
        plan: 'premium',
        subscriptionDate: new Date()
      });
      setCurrentView('dashboard');
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setQuizResult(null);
  };

  const playAudio = () => {
    if (audioUrl && !audioPlayer) {
      const audio = new Audio(audioUrl);
      setAudioPlayer(audio);
      audio.play();
      setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
    } else if (audioPlayer) {
      if (isPlaying) {
        audioPlayer.pause();
        setIsPlaying(false);
      } else {
        audioPlayer.play();
        setIsPlaying(true);
      }
    }
  };

  const skipBackward = () => {
    if (audioPlayer) {
      audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 10);
    }
  };

  const skipForward = () => {
    if (audioPlayer) {
      audioPlayer.currentTime = Math.min(audioPlayer.duration, audioPlayer.currentTime + 10);
    }
  };