import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Scale, 
  Shield, 
  Users, 
  Award, 
  Clock, 
  Heart, 
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Star,
  CheckCircle,
  User
} from 'lucide-react';

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = ['Início', 'Áreas de Atuação', 'Sobre Nós', 'Depoimentos', 'Contato'];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-gray-900 shadow-lg' : 'bg-gray-900/95 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Scale className="h-8 w-8 text-yellow-500" />
            <span className="text-xl font-bold text-white">João Claudio Corrêa</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} 
                 className="text-gray-300 hover:text-yellow-500 transition-colors duration-200 font-medium">
                {item}
              </a>
            ))}
            <button className="bg-yellow-600 hover:bg-yellow-700 text-black px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg">
              Fale com um Especialista
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-800 transition-colors text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-gray-900 shadow-lg border-t border-gray-800">
            <nav className="flex flex-col p-4">
              {menuItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
                   className="py-3 text-gray-300 hover:text-yellow-500 border-b border-gray-800 last:border-b-0">
                  {item}
                </a>
              ))}
              <button className="mt-4 bg-yellow-600 text-black px-6 py-3 rounded-lg font-semibold">
                Fale com um Especialista
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// Hero Banner Component
const HeroBanner = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=139&oauth2_token_id=57447761" type="video/mp4" />
        </video>
      </div>
      
      {/* Background Video Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-black/90 to-gray-900/95"></div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="space-y-8 text-left lg:text-left">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Defendendo Seus Direitos com 
                <span className="text-yellow-500 block">Firmeza e Experiência</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed">
                Assessoria jurídica especializada em Demissões, Horas Extras, 
                Acidentes de Trabalho e Assédio.
              </p>

              <div className="flex flex-col sm:flex-row gap-6 pt-8">
                <button className="bg-yellow-600 hover:bg-yellow-700 text-black px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl">
                  Agende uma Consulta
                </button>
                <button className="border-2 border-white/70 hover:border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300">
                  Conheça Nossa Atuação
                </button>
              </div>
            </div>
            
            {/* Right side - Lawyer photo */}
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src="https://ik.imagekit.io/mjuwwrhum/joao-serio.png?updatedAt=1755745522672" 
                  alt="Advogado especialista em direito trabalhista"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl border-4 border-white/20"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gray-600/20 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Service Card Component
const ServiceCard = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => {
  return (
    <div className="group animate-card bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 shadow-lg hover:shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 border border-gray-700 hover:border-yellow-500/50">
      <div className="mb-6">
        <div className="bg-gray-700 group-hover:bg-yellow-600 w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-500 transform group-hover:rotate-12 group-hover:scale-110">
          <Icon className="h-8 w-8 text-yellow-500 group-hover:text-black transition-all duration-500" />
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">{title}</h3>
      <p className="text-gray-300 leading-relaxed group-hover:text-gray-100 transition-colors duration-300">{description}</p>
    </div>
  );
};

// Areas de Atuacao Component
const AreasAtuacao = () => {
  const services = [
    {
      icon: Scale,
      title: "Demissão Injusta",
      description: "Reversão de demissões sem justa causa e busca por indenizações adequadas."
    },
    {
      icon: Clock,
      title: "Horas Extras Não Pagas",
      description: "Recuperação de valores relativos a horas extras não remuneradas."
    },
    {
      icon: Shield,
      title: "Acidente de Trabalho",
      description: "Assistência completa em casos de acidentes e doenças ocupacionais."
    },
    {
      icon: Heart,
      title: "Assédio Moral e Sexual",
      description: "Proteção e reparação em casos de assédio no ambiente de trabalho."
    },
    {
      icon: CheckCircle,
      title: "Reversão de Justa Causa",
      description: "Contestação de demissões por justa causa injustificadas."
    },
    {
      icon: TrendingUp,
      title: "Equiparação Salarial",
      description: "Garantia de salários justos através da equiparação salarial."
    }
  ];

  return (
    <section id="areas-de-atuacao" className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-yellow-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-yellow-400 rounded-full blur-2xl animate-bounce"></div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-slide-down">
            Áreas de Atuação
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-slide-up delay-200">
            Especialização completa em direito trabalhista para proteger seus direitos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {services.map((service, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Diferenciais Component
const Diferenciais = () => {
  const diferentials = [
    {
      icon: Award,
      title: "Especialização Exclusiva",
      description: "Foco total em direito do trabalho com anos de experiência especializada"
    },
    {
      icon: Clock,
      title: "Análise Rápida do Caso",
      description: "Avaliação ágil e precisa do seu caso para decisões estratégicas eficazes"
    },
    {
      icon: Heart,
      title: "Atendimento Humanizado",
      description: "Tratamento personalizado e empático em todos os momentos do processo"
    },
    {
      icon: TrendingUp,
      title: "Compromisso com Resultados",
      description: "Dedicação total para alcançar os melhores resultados possíveis"
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Nossos Diferenciais
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            O que nos torna únicos na defesa dos seus direitos trabalhistas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {diferentials.map((item, index) => (
            <div key={index} className="text-center group animate-card" style={{ animationDelay: `${index * 150}ms` }}>
              <div className="bg-gray-800 group-hover:bg-yellow-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-500 transform group-hover:scale-125 group-hover:rotate-12 group-hover:shadow-lg group-hover:shadow-yellow-500/50">
                <item.icon className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">{item.title}</h3>
              <p className="text-gray-300 leading-relaxed group-hover:text-gray-100 transition-colors duration-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Results Carousel Component
const ResultsCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const results = [
    { number: "500+", label: "Causas Vencidas", description: "Sucessos conquistados para nossos clientes" },
    { number: "95%", label: "Taxa de Sucesso", description: "Em acordos e sentenças favoráveis" },
    { number: "R$ 50M+", label: "Recuperados", description: "Em valores para trabalhadores" },
    { number: "15+", label: "Anos de Experiência", description: "Defendendo direitos trabalhistas" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % results.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Resultados que Falam por Si
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Números que demonstram nossa excelência e compromisso
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {results.map((result, index) => (
                <div key={index} className="w-full flex-shrink-0 bg-gradient-to-br from-yellow-600 to-yellow-700 p-12 text-center text-black">
                  <h3 className="text-6xl md:text-7xl font-bold mb-4">{result.number}</h3>
                  <h4 className="text-2xl md:text-3xl font-semibold mb-2">{result.label}</h4>
                  <p className="text-black/80 text-lg">{result.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {results.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  currentSlide === index ? 'bg-yellow-600' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials Component
const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const testimonials = [
    {
      name: "Maria S., Analista",
      text: "Profissionais extremamente competentes e dedicados. Conseguiram reverter minha demissão por justa causa e ainda recuperar valores de horas extras não pagas. Recomendo totalmente!",
      rating: 5
    },
    {
      name: "João P., Operador",
      text: "Após um acidente de trabalho, fiquei perdido sobre meus direitos. O escritório me deu todo o suporte necessário e conseguiu uma indenização justa. Excelente atendimento!",
      rating: 5
    },
    {
      name: "Ana C., Supervisora",
      text: "Sofri assédio moral por meses. Os advogados foram muito empáticos e profissionais, conseguindo não apenas resolver o caso, mas também garantir minha dignidade de volta.",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="depoimentos" className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Floating animation elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-20 w-16 h-16 bg-yellow-500 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-12 h-12 bg-yellow-400 rounded-full animate-float delay-1000"></div>
        <div className="absolute bottom-20 left-40 w-20 h-20 bg-yellow-600 rounded-full animate-float delay-2000"></div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-slide-down">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-slide-up delay-200">
            Depoimentos reais de pessoas que tiveram seus direitos protegidos
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 md:p-12 shadow-2xl border border-gray-700 transform hover:scale-105 transition-all duration-500">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 text-yellow-400 fill-current animate-pulse" style={{ animationDelay: `${i * 100}ms` }} />
                ))}
              </div>
              
              <blockquote className="text-lg md:text-xl text-gray-200 leading-relaxed mb-8 italic animate-fade-in">
                "{testimonials[currentTestimonial].text}"
              </blockquote>
              
              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 bg-yellow-600 rounded-full flex items-center justify-center animate-pulse">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonials[currentTestimonial].name}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 transform hover:scale-125 ${
                  currentTestimonial === index ? 'bg-yellow-500 shadow-lg shadow-yellow-500/50' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// About Section Component
const AboutSection = () => {
  return (
    <section id="sobre-nos" className="py-20 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-yellow-500/20 to-transparent animate-pulse"></div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left side - Lawyer photo */}
          <div className="relative order-2 lg:order-1 animate-slide-left">
            <div className="relative">
              <img 
                src="https://ik.imagekit.io/mjuwwrhum/joao-camisa-azul.png?updatedAt=1755812268403" 
                alt="Advogado em seu escritório"
                className="w-full rounded-2xl shadow-2xl transform hover:scale-105 transition-all duration-500 border-2 border-gray-700 hover:border-yellow-500"
              />
              {/* Overlay with professional info */}
              <div className="absolute bottom-6 left-6 right-6 bg-gray-900/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-yellow-500/30 animate-fade-in delay-500">
                <h4 className="font-bold text-white text-lg">João Claudio Corrêa</h4>
                <p className="text-yellow-500">Especialista em Direito Trabalhista</p>
                <p className="text-sm text-gray-300 mt-1">OAB/SP: 123.456</p>
              </div>
            </div>
          </div>
      
          {/* Right side - Text content */}
          <div className="space-y-8 order-1 lg:order-2 animate-slide-right">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-slide-down">
                Sobre Nós
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-6 animate-fade-in delay-300">
                Com mais de 10 anos de experiência exclusiva em direito trabalhista, 
                nosso escritório se dedica integralmente à defesa dos direitos dos trabalhadores.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed mb-6 animate-fade-in delay-500">
                Nossa missão é simples: defender o trabalhador com ética, transparência e 
                combatividade, garantindo que cada cliente receba a atenção e representação 
                que merece.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed animate-fade-in delay-700">
                Acreditamos que todos os trabalhadores têm direito a condições justas e 
                dignas, e nos dedicamos incansavelmente para fazer valer esses direitos.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-in delay-1000">
              <div className="text-center p-4 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-lg border border-gray-700 hover:border-yellow-500 transition-all duration-300 transform hover:scale-105">
                <div className="text-3xl font-bold text-yellow-500 animate-pulse">10+</div>
                <div className="text-gray-300">Anos de Experiência</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-lg border border-gray-700 hover:border-yellow-500 transition-all duration-300 transform hover:scale-105">
                <div className="text-3xl font-bold text-yellow-500 animate-pulse delay-200">500+</div>
                <div className="text-gray-300">Casos Resolvidos</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg shadow-lg border border-gray-700 hover:border-yellow-500 transition-all duration-300 transform hover:scale-105">
                <div className="text-3xl font-bold text-yellow-500 animate-pulse delay-400">100%</div>
                <div className="text-gray-300">Dedicação</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Values section below */}
        <div className="mt-16 animate-fade-in delay-1200">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 text-white border border-gray-700 shadow-2xl">
            <div className="text-center mb-8 animate-slide-up">
              <Scale className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-3xl font-bold">Nossos Valores</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center animate-card">
                <CheckCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4 animate-pulse" />
                <h4 className="font-semibold text-xl mb-2">Ética Profissional</h4>
                <p className="text-gray-300">Conduta exemplar em todos os processos</p>
              </div>
              <div className="text-center animate-card delay-200">
                <CheckCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4 animate-pulse delay-200" />
                <h4 className="font-semibold text-xl mb-2">Transparência</h4>
                <p className="text-gray-300">Clareza total em cada etapa do processo</p>
              </div>
              <div className="text-center animate-card delay-400">
                <CheckCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4 animate-pulse delay-400" />
                <h4 className="font-semibold text-xl mb-2">Combatividade</h4>
                <p className="text-gray-300">Luta incansável pelos seus direitos</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Section Component
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contato" className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-40 h-40 bg-yellow-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-yellow-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 animate-slide-down">
            Entre em Contato
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-slide-up delay-200">
            Agende sua consulta e tire suas dúvidas sobre direitos trabalhistas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-gray-700 animate-slide-left">
            <h3 className="text-2xl font-bold text-white mb-6">Envie sua Mensagem</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-300 font-semibold mb-2">Nome Completo</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-300 text-white placeholder-gray-400"
                  placeholder="Seu nome completo"
                />
              </div>
              <div>
                <label className="block text-gray-300 font-semibold mb-2">E-mail</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-300 text-white placeholder-gray-400"
                  placeholder="seu@email.com"
                />
              </div>
              <div>
                <label className="block text-gray-300 font-semibold mb-2">Telefone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-300 text-white placeholder-gray-400"
                  placeholder="(11) 99999-9999"
                />
              </div>
              <div>
                <label className="block text-gray-300 font-semibold mb-2">Mensagem</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-300 resize-none text-white placeholder-gray-400"
                  placeholder="Descreva seu caso ou dúvida..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-600 hover:bg-yellow-700 text-black px-6 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/50"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8 animate-slide-right">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Contato Rápido</h3>
              <div className="space-y-6">
                <a href="https://wa.me/5511999999999" className="flex items-center space-x-4 p-4 bg-green-900/30 rounded-lg hover:bg-green-800/50 transition-all duration-300 group transform hover:scale-105 border border-green-700/50 hover:border-green-500">
                  <MessageSquare className="h-8 w-8 text-green-600" />
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-green-400">WhatsApp</h4>
                    <p className="text-gray-300">(11) 99999-9999</p>
                  </div>
                </a>
                <a href="tel:+5511999999999" className="flex items-center space-x-4 p-4 bg-blue-900/30 rounded-lg hover:bg-blue-800/50 transition-all duration-300 group transform hover:scale-105 border border-blue-700/50 hover:border-blue-500">
                  <Phone className="h-8 w-8 text-blue-400" />
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-blue-400">Telefone</h4>
                    <p className="text-gray-300">(11) 3333-4444</p>
                  </div>
                </a>
                <a href="mailto:contato@escritorio.com.br" className="flex items-center space-x-4 p-4 bg-yellow-900/30 rounded-lg hover:bg-yellow-800/50 transition-all duration-300 group transform hover:scale-105 border border-yellow-700/50 hover:border-yellow-500">
                  <Mail className="h-8 w-8 text-yellow-600" />
                  <div>
                    <h4 className="font-semibold text-white group-hover:text-yellow-400">E-mail</h4>
                    <p className="text-gray-300">contato@escritorio.com.br</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-2xl border border-gray-700">
              <h3 className="text-2xl font-bold text-white mb-6">Localização</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-yellow-500 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Endereço:</p>
                    <p className="text-gray-300">
                      Av. Paulista, 1234 - Conjunto 567<br/>
                      Bela Vista, São Paulo - SP<br/>
                      CEP: 01310-100
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-yellow-500 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Horário de Atendimento:</p>
                    <p className="text-gray-300">
                      Segunda a Sexta: 08:00 às 18:00<br/>
                      Sábado: 08:00 às 12:00
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Contact Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Scale className="h-8 w-8 text-yellow-500" />
              <span className="text-xl font-bold">[Nome do Escritório]</span>
            </div>
            <div className="space-y-3 text-gray-300">
              <p className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Av. Paulista, 1234 - São Paulo/SP</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>(11) 3333-4444</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contato@escritorio.com.br</span>
              </p>
              <p className="text-sm">OAB/SP: 123.456</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Úteis</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#inicio" className="hover:text-yellow-500 transition-colors">Início</a></li>
              <li><a href="#areas-de-atuacao" className="hover:text-yellow-500 transition-colors">Áreas de Atuação</a></li>
              <li><a href="#sobre-nos" className="hover:text-yellow-500 transition-colors">Sobre Nós</a></li>
              <li><a href="#depoimentos" className="hover:text-yellow-500 transition-colors">Depoimentos</a></li>
              <li><a href="#contato" className="hover:text-yellow-500 transition-colors">Contato</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Demissão Injusta</li>
              <li>Horas Extras</li>
              <li>Acidente de Trabalho</li>
              <li>Assédio Moral</li>
              <li>Equiparação Salarial</li>
              <li>Reversão de Justa Causa</li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Horário de Atendimento</h3>
            <div className="space-y-2 text-gray-300">
              <p>Segunda a Sexta:</p>
              <p className="text-yellow-500">08:00 às 18:00</p>
              <p>Sábado:</p>
              <p className="text-yellow-500">08:00 às 12:00</p>
              <p className="mt-4 text-sm">
                Atendimento 24h pelo WhatsApp para emergências
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} [Nome do Escritório]. Todos os direitos reservados.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-yellow-500 transition-colors">
              Política de Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  useEffect(() => {
    // Smooth scrolling for anchor links
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => observer.observe(section));

    // Observe cards and interactive elements
    const cards = document.querySelectorAll('.animate-card');
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <Header />
      <HeroBanner />
      <AreasAtuacao />
      <Diferenciais />
      <ResultsCarousel />
      <Testimonials />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;