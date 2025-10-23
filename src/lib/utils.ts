import { TTSRequest } from './types';

// Simulação de API TTS (em produção seria ElevenLabs, Google Cloud, etc.)
export const generateTTS = async (request: TTSRequest): Promise<string> => {
  // Simula delay de API
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Retorna URL simulada do áudio gerado
  return `https://example-tts-api.com/audio/${Date.now()}.mp3`;
};

// Gerador de scripts baseado nos dados dos PDFs
export const generateScript = (destination: string, audience: string, tone: string): {
  script: string;
  caption: string;
  title: string;
} => {
  const hooks = [
    `Poucas pessoas sabem, mas ${destination}...`,
    `Você sabia que ${destination} esconde...`,
    `${destination} não é só o que você vê nas fotos...`,
    `O segredo de ${destination} que ninguém conta...`,
    `Por que ${destination} está virando febre?`
  ];

  const ctas = [
    'Reserve já sua viagem dos sonhos! Chame no WhatsApp.',
    'Garanta sua vaga no paraíso! Vagas limitadas.',
    'Não perca essa oportunidade única! Entre em contato.',
    'Viva essa experiência incrível! Fale conosco agora.',
    'Transforme seus sonhos em realidade! Reserve hoje.'
  ];

  const hook = hooks[Math.floor(Math.random() * hooks.length)];
  const cta = ctas[Math.floor(Math.random() * ctas.length)];

  const script = `${hook}

${getDestinationDescription(destination, audience, tone)}

${cta}`;

  const caption = `✈️ ${destination} te espera! ${getHashtags(destination)} #Viagem #TurismoNacional`;
  const title = `${destination.toUpperCase()}: O Destino que Vai Mudar Sua Vida!`;

  return { script, caption, title };
};

const getDestinationDescription = (destination: string, audience: string, tone: string): string => {
  const descriptions: Record<string, string> = {
    'maragogi': 'Com águas cristalinas e piscinas naturais de corais, você vai mergulhar em um paraíso que parece ter saído de um sonho. Imagine nadar entre peixes coloridos a apenas 2 metros da superfície!',
    'fernando de noronha': 'Um paraíso exclusivo onde golfinhos dançam ao amanhecer e o pôr do sol mais bonito do Brasil acontece todos os dias. Águas com visibilidade de 50 metros e praias que são patrimônio mundial.',
    'jericoacoara': 'Dunas gigantes, lagoas de água doce e o melhor pôr do sol do mundo. Um lugar onde o tempo para e a natureza mostra toda sua força. Kitesurf, buggy e muito mais te esperam!',
    'paris': 'Cafés escondidos, jardins secretos e o melhor croissant da cidade longe das multidões. Descubra a Paris dos parisienses com roteiros exclusivos que vão transformar sua viagem.',
    'maldivas': 'Bangalôs sobre águas cristalinas, spa de luxo e serviço 5 estrelas. Um paraíso onde cada momento é uma experiência única e inesquecível.',
    'default': `${destination} oferece experiências únicas que vão marcar sua vida para sempre. Paisagens deslumbrantes, cultura rica e momentos que viram memórias eternas.`
  };

  const key = destination.toLowerCase().replace(/\s+/g, '');
  return descriptions[key] || descriptions['default'];
};

const getHashtags = (destination: string): string => {
  const hashtagMap: Record<string, string> = {
    'maragogi': '#Maragogi #Alagoas #PiscinasNaturais',
    'fernando de noronha': '#FernandoDeNoronha #Paraiso #Golfinhos',
    'jericoacoara': '#Jericoacoara #Ceara #Dunas',
    'paris': '#Paris #Europa #Franca',
    'maldivas': '#Maldivas #Luxo #Paraiso',
    'default': '#Destino #Viagem'
  };

  const key = destination.toLowerCase().replace(/\s+/g, '');
  return hashtagMap[key] || hashtagMap['default'];
};

// Simulação de pagamento
export const processPayment = async (planType: 'pro' | 'premium', paymentMethod: 'card' | 'pix'): Promise<{
  success: boolean;
  transactionId?: string;
  error?: string;
}> => {
  // Simula processamento
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  // Simula sucesso em 90% dos casos
  if (Math.random() > 0.1) {
    return {
      success: true,
      transactionId: `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
  } else {
    return {
      success: false,
      error: 'Erro no processamento do pagamento. Tente novamente.'
    };
  }
};