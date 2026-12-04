import React, { useState, useMemo } from 'react';
import {
  Search,
  Building2,
  Plus,
  Lock,
  Unlock,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ChevronRight,
  BookOpen,
  Filter,
  X,
  ShieldCheck,
  LayoutGrid,
  MessageSquarePlus,
  Copy,
  Check
} from 'lucide-react';

// --- DADOS INICIAIS REALISTAS DA SEPROMI ---
const SETORES_INICIAIS = [
  {
    id: 'suppct',
    sigla: 'SUPPCT',
    nome: 'Superintendência de Políticas para Povos e Comunidades Tradicionais',
    categoria: 'Superintendência',
    responsavel: 'Coordenação Geral SUPPCT',
    contato: 'suppct@sepromi.ba.gov.br | Ramal 4120',
    competencias:
      'Coordenação, articulação e monitoramento das políticas públicas estaduais voltadas aos povos e comunidades tradicionais da Bahia.',
    frentes: [
      'Articulação Territorial',
      'Políticas de Etnodesenvolvimento',
      'Gestão de Conselhos Estaduais'
    ]
  },
  {
    id: 'ccq',
    sigla: 'CCQ',
    nome: 'Coordenação de Comunidades Quilombolas',
    categoria: 'Coordenação Finalística',
    responsavel: 'Ponto Focal CCQ',
    contato: 'quilombolas@sepromi.ba.gov.br | Ramal 4125',
    competencias:
      'Acompanhamento de demandas territoriais, certificação, editais de fomento e escutas sociais junto às comunidades remanescentes de quilombos.',
    frentes: ['Escutas Territoriais', 'Editais de Fomento', 'Apoio à Regularização']
  },
  {
    id: 'cpt',
    sigla: 'CPT',
    nome: 'Coordenação de Povos de Terreiro',
    categoria: 'Coordenação Finalística',
    responsavel: 'Ponto Focal CPT',
    contato: 'terreiros@sepromi.ba.gov.br | Ramal 4130',
    competencias:
      'Promoção da liberdade religiosa, mapeamento e fortalecimento institucional e cultural das comunidades tradicionais de matriz africana.',
    frentes: [
      'Mapeamento de Terreiros',
      'Enfrentamento ao Racismo Religioso',
      'Editais Culturais'
    ]
  },
  {
    id: 'cffp',
    sigla: 'CFFP',
    nome: 'Coordenação de Fundos e Fechos de Pasto',
    categoria: 'Coordenação Finalística',
    responsavel: 'Ponto Focal CFFP',
    contato: 'fechodepastos@sepromi.ba.gov.br | Ramal 4135',
    competencias:
      'Articulação interinstitucional (CDA/SDR/INEMA) para proteção territorial, ambiental e produtiva das comunidades de Fundo e Fecho de Pasto.',
    frentes: [
      'Articulação Fundiária',
      'Convênios Produtivos',
      'Monitoramento de Conflitos'
    ]
  },
  {
    id: 'apg',
    sigla: 'APG',
    nome: 'Assessoria de Planejamento e Gestão',
    categoria: 'Assessoria / Gestão',
    responsavel: 'Equipe Técnica APG',
    contato: 'apg@sepromi.ba.gov.br | Ramal 4105',
    competencias:
      'Planejamento orçamentário, PPA, elaboração e monitoramento de planos de trabalho, convênios e indicadores de gestão da Secretaria.',
    frentes: ['Planos de Trabalho', 'Monitoramento PPA', 'Instrução de Convênios']
  },
  {
    id: 'dg',
    sigla: 'DG',
    nome: 'Diretoria Geral',
    categoria: 'Diretoria / Meio',
    responsavel: 'Núcleo Administrativo DG',
    contato: 'dg@sepromi.ba.gov.br | Ramal 4101',
    competencias:
      'Gestão administrativa, financeira, licitações, contratos, logística, pessoas e suporte operacional a todas as unidades da SEPROMI.',
    frentes: ['Licitações e Contratos', 'Diárias e Passagens', 'Infraestrutura e TI']
  },
  {
    id: 'crnm',
    sigla: 'CRNM',
    nome: 'Centro de Referência de Combate ao Racismo e à Intolerância Religiosa Nelson Mandela',
    categoria: 'Atendimento Especializado',
    responsavel: 'Equipe Multidisciplinar CRNM',
    contato: 'crnm@sepromi.ba.gov.br | Ramal 4150',
    competencias:
      'Acolhimento psicossocial e orientação jurídica gratuita às vítimas de racismo e intolerância religiosa, além de ações educativas.',
    frentes: [
      'Acolhimento Jurídico e Psicossocial',
      'Encaminhamento em Rede',
      'Campanhas Educativas'
    ]
  }
];

const FICHAS_INICIAIS = [
  {
    id: 'f1',
    titulo: 'Cronograma de Escutas Territoriais — Comunidades Quilombolas (2º Semestre)',
    tipo: 'Projeto / Ação',
    status: 'Em andamento',
    setorDono: 'ccq',
    setoresEnvolvidos: ['suppct', 'dg'],
    territorios: 'Territórios Velho Chico, Sisal e Recôncavo',
    resumo:
      'Ciclo de escutas presenciais com associações quilombolas para levantar demandas prioritárias de infraestrutura e acesso a políticas estaduais.',
    dependencia:
      'Aguardando emissão de diárias e reserva de veículos pela DG para a etapa do Velho Chico.',
    sei: '056.1234.2026.0001482-90',
    visibilidade: 'publico',
    atualizadoEm: 'Hoje, 09:40',
    autorAtualizacao: 'Ponto Focal CCQ',
    timeline: [
      {
        data: 'Hoje, 09:40',
        autor: 'Ponto Focal CCQ',
        texto: 'Publicado calendário fechado dos municípios de Bom Jesus da Lapa e Paratinga.'
      },
      {
        data: 'Ontem, 16:15',
        autor: 'Núcleo Administrativo DG',
        texto: 'Solicitação de transporte recebida e em análise de frota.'
      },
      {
        data: '12/05/2026',
        autor: 'Coordenação Geral SUPPCT',
        texto: 'Roteiro metodológico das escutas validado.'
      }
    ]
  },
  {
    id: 'f2',
    titulo: 'Guia Rápido: Como Montar Plano de Trabalho para Convênios e Termos de Fomento',
    tipo: 'Fluxo / Guia',
    status: 'Concluído',
    setorDono: 'apg',
    setoresEnvolvidos: ['dg', 'suppct'],
    territorios: 'Toda a Secretaria',
    resumo:
      'Passo a passo padronizado com checklist de documentos obrigatórios, prazos mínimos de tramitação no SEI e modelo editável de cronograma físico-financeiro.',
    dependencia: null,
    sei: '056.1234.2026.0000891-12',
    visibilidade: 'publico',
    atualizadoEm: 'Ontem, 14:20',
    autorAtualizacao: 'Equipe Técnica APG',
    timeline: [
      {
        data: 'Ontem, 14:20',
        autor: 'Equipe Técnica APG',
        texto: 'Versão 2.1 publicada com novo modelo de planilha orçamentária.'
      }
    ]
  },
  {
    id: 'f3',
    titulo:
      'Edital de Apoio a Festividades e Patrimônio Cultural dos Povos de Terreiro',
    tipo: 'Projeto / Ação',
    status: 'Aguardando outro setor',
    setorDono: 'cpt',
    setoresEnvolvidos: ['apg', 'dg'],
    territorios: 'Salvador, RMS e Interior',
    resumo:
      'Seleção pública para apoio financeiro e logístico a eventos tradicionais de matriz africana no segundo semestre.',
    dependencia:
      'Aguardando parecer técnico-orçamentário da APG e validação da minuta pela PGE/DG.',
    sei: '056.1234.2026.0002104-55',
    visibilidade: 'publico',
    atualizadoEm: 'Há 2 dias',
    autorAtualizacao: 'Ponto Focal CPT',
    timeline: [
      {
        data: 'Há 2 dias',
        autor: 'Ponto Focal CPT',
        texto: 'Minuta do edital encaminhada via SEI para análise de dotação na APG.'
      },
      {
        data: '05/05/2026',
        autor: 'Ponto Focal CPT',
        texto: 'Conclusão das reuniões com representantes do Conselho Estadual.'
      }
    ]
  },
  {
    id: 'f4',
    titulo: 'Articulação Interinstitucional — Demandas de Fecho de Pastos (Oeste Baiano)',
    tipo: 'Projeto / Ação',
    status: 'Em andamento',
    setorDono: 'cffp',
    setoresEnvolvidos: ['suppct'],
    territorios: 'Correntina, Santa Maria da Vitória e Jaborandi',
    resumo:
      'Mesa permanente de acompanhamento junto à CDA/SDR e INEMA para celeridade nos processos de certificação e proteção de áreas de uso comum.',
    dependencia: null,
    sei: '056.1234.2026.0001770-08',
    visibilidade: 'publico',
    atualizadoEm: 'Há 3 dias',
    autorAtualizacao: 'Ponto Focal CFFP',
    timeline: [
      {
        data: 'Há 3 dias',
        autor: 'Ponto Focal CFFP',
        texto: 'Ata da reunião conjunta com CDA/SDR anexada ao processo.'
      }
    ]
  },
  {
    id: 'f5',
    titulo:
      'Acompanhamento de Casos Jurídicos e Psicossociais — Relatório Mensal (Sigilo LGPD)',
    tipo: 'Atendimento Restrito',
    status: 'Em andamento',
    setorDono: 'crnm',
    setoresEnvolvidos: [],
    territorios: 'Capital e Interior',
    resumo:
      'Registro interno de 18 novos acolhimentos realizados no mês, com encaminhamento à Defensoria Pública e Ministério Público (dados individualizados protegidos por sigilo legal).',
    dependencia: null,
    sei: '056.1234.2026.0002999-01 (Acesso Restrito)',
    visibilidade: 'restrito',
    atualizadoEm: 'Hoje, 11:05',
    autorAtualizacao: 'Equipe Multidisciplinar CRNM',
    timeline: [
      {
        data: 'Hoje, 11:05',
        autor: 'Equipe Multidisciplinar CRNM',
        texto:
          'Atualizada planilha sigilosa de encaminhamentos à DPE-BA (3 casos prioritários).'
      }
    ]
  },
  {
    id: 'f6',
    titulo: 'Calendário de Fechamento de Folha, Diárias e Requisições de Material',
    tipo: 'Fluxo / Guia',
    status: 'Concluído',
    setorDono: 'dg',
    setoresEnvolvidos: ['apg'],
    territorios: 'Interno SEPROMI',
    resumo:
      'Datas limite mensais para envio de solicitações de diárias (mínimo 7 dias úteis de antecedência) e pedidos de material de expediente.',
    dependencia: null,
    sei: null,
    visibilidade: 'publico',
    atualizadoEm: 'Há 4 dias',
    autorAtualizacao: 'Núcleo Administrativo DG',
    timeline: [
      {
        data: 'Há 4 dias',
        autor: 'Núcleo Administrativo DG',
        texto:
          'Tabela de prazos do 2º semestre disponibilizada para todas as coordenações.'
      }
    ]
  }
];

const STATUS_CONFIG = {
  'Em andamento': {
    color: 'bg-blue-50 text-blue-900 border-blue-200',
    icon: Clock
  },
  'Aguardando outro setor': {
    color: 'bg-amber-100 text-amber-950 border-amber-300',
    icon: AlertCircle
  },
  Concluído: {
    color: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    icon: CheckCircle2
  }
};

export default function App() {
  const [abaAtiva, setAbaAtiva] = useState('panorama');
  const [busca, setBusca] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('Todos');
  const [setorSelecionado, setSetorSelecionado] = useState(null);
  const [fichas, setFichas] = useState(FICHAS_INICIAIS);
  const [fichaModal, setFichaModal] = useState(null);
  const [modalNovaFicha, setModalNovaFicha] = useState(false);
  const [perfilAutorizadoLGPD, setPerfilAutorizadoLGPD] = useState(false);
  const [novaAtualizacaoTexto, setNovaAtualizacaoTexto] = useState('');
  const [seiCopiado, setSeiCopiado] = useState(false);

  const [novaFicha, setNovaFicha] = useState({
    titulo: '',
    tipo: 'Projeto / Ação',
    status: 'Em andamento',
    setorDono: 'ccq',
    setoresEnvolvidos: [],
    territorios: '',
    resumo: '',
    dependencia: '',
    sei: '',
    visibilidade: 'publico'
  });

  const getSetor = (id) =>
    SETORES_INICIAIS.find((s) => s.id === id) || {
      sigla: id.toUpperCase(),
      nome: id
    };

  const fichasFiltradas = useMemo(() => {
    return fichas.filter((f) => {
      if (abaAtiva === 'conhecimento' && f.tipo !== 'Fluxo / Guia') return false;
      if (
        setorSelecionado &&
        f.setorDono !== setorSelecionado &&
        !f.setoresEnvolvidos.includes(setorSelecionado)
      ) {
        return false;
      }
      if (filtroStatus !== 'Todos' && f.status !== filtroStatus) return false;

      if (busca.trim() !== '') {
        const termo = busca.toLowerCase();
        const dono = getSetor(f.setorDono);
        return (
          f.titulo.toLowerCase().includes(termo) ||
          f.resumo.toLowerCase().includes(termo) ||
          (f.territorios && f.territorios.toLowerCase().includes(termo)) ||
          (f.sei && f.sei.toLowerCase().includes(termo)) ||
          dono.sigla.toLowerCase().includes(termo) ||
          dono.nome.toLowerCase().includes(termo)
        );
      }
      return true;
    });
  }, [fichas, abaAtiva, setorSelecionado, filtroStatus, busca]);

  const handleCopiarSei = (numeroSei) => {
    if (!numeroSei) return;
    navigator.clipboard?.writeText(numeroSei);
    setSeiCopiado(true);
    setTimeout(() => setSeiCopiado(false), 2000);
  };

  const handleAdicionarAtualizacao = (e) => {
    e.preventDefault();
    if (!novaAtualizacaoTexto.trim() || !fichaModal) return;

    const novaEntrada = {
      data: 'Agora mesmo',
      autor: 'Você (Ponto Focal)',
      texto: novaAtualizacaoTexto.trim()
    };

    const atualizadas = fichas.map((item) => {
      if (item.id === fichaModal.id) {
        const atualizado = {
          ...item,
          atualizadoEm: 'Agora mesmo',
          autorAtualizacao: 'Você (Ponto Focal)',
          timeline: [novaEntrada, ...item.timeline]
        };
        setFichaModal(atualizado);
        return atualizado;
      }
      return item;
    });

    setFichas(atualizadas);
    setNovaAtualizacaoTexto('');
  };

  const handleCriarFicha = (e) => {
    e.preventDefault();
    if (!novaFicha.titulo.trim() || !novaFicha.resumo.trim()) return;

    const criada = {
      ...novaFicha,
      id: `f-${Date.now()}`,
      atualizadoEm: 'Agora mesmo',
      autorAtualizacao: `Ponto Focal ${getSetor(novaFicha.setorDono).sigla}`,
      timeline: [
        {
          data: 'Agora mesmo',
          autor: `Ponto Focal ${getSetor(novaFicha.setorDono).sigla}`,
          texto: 'Ficha cadastrada no Mural Vivo da SEPROMI.'
        }
      ]
    };

    setFichas([criada, ...fichas]);
    setModalNovaFicha(false);
    setNovaFicha({
      titulo: '',
      tipo: 'Projeto / Ação',
      status: 'Em andamento',
      setorDono: 'ccq',
      setoresEnvolvidos: [],
      territorios: '',
      resumo: '',
      dependencia: '',
      sei: '',
      visibilidade: 'publico'
    });
  };

  const toggleSetorEnvolvido = (id) => {
    setNovaFicha((prev) => {
      const existe = prev.setoresEnvolvidos.includes(id);
      return {
        ...prev,
        setoresEnvolvidos: existe
          ? prev.setoresEnvolvidos.filter((s) => s !== id)
          : [...prev.setoresEnvolvidos, id]
      };
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* BLOCO FIXO UNIFICADO (HEADER + NAV) — EVITA SOBREPOSIÇÃO EM QUALQUER ALTURA */}
      <div className="sticky top-0 z-30 shadow-sm">
        <header className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 text-white">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500 text-stone-950 flex items-center justify-center font-extrabold text-lg shrink-0">
                S
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-bold text-base sm:text-lg tracking-tight leading-none text-white">
                    Mural Vivo SEPROMI
                  </h1>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400 text-stone-950 font-bold">
                    MVP
                  </span>
                </div>
                <p className="text-xs text-stone-200 mt-0.5">
                  Mapa de Conhecimento e Integração entre Setores
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setPerfilAutorizadoLGPD(!perfilAutorizadoLGPD)}
                title="Alternar simulação de permissão para dados sigilosos (LGPD)"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  perfilAutorizadoLGPD
                    ? 'bg-emerald-900 border-emerald-400 text-white'
                    : 'bg-stone-800 border-stone-500 text-white hover:bg-stone-700'
                }`}
              >
                {perfilAutorizadoLGPD ? (
                  <>
                    <Unlock className="w-3.5 h-3.5 text-emerald-300" />
                    <span className="hidden sm:inline">Visão:</span> Setor Autorizado
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-amber-300" />
                    <span className="hidden sm:inline">Visão:</span> Servidor Geral
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setModalNovaFicha(true)}
                className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold px-3.5 py-2 rounded-lg text-xs sm:text-sm transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Publicar / Atualizar</span>
              </button>
            </div>
          </div>

          {/* BARRA DE BUSCA ÚNICA */}
          <div className="bg-stone-950/80 border-t border-white/10 px-4 py-2.5">
            <div className="max-w-6xl mx-auto relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Busque por tema, setor ou processo (ex: Quilombolas, Terreiros, Fecho de Pastos, Convênio, SEI)..."
                className="w-full bg-white text-slate-900 placeholder-slate-500 pl-10 pr-9 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              {busca && (
                <button
                  type="button"
                  onClick={() => setBusca('')}
                  aria-label="Limpar busca"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* NAVEGAÇÃO PRINCIPAL */}
        <nav className="bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 flex items-center gap-1 sm:gap-4 overflow-x-auto">
            <button
              type="button"
              onClick={() => {
                setAbaAtiva('panorama');
                setSetorSelecionado(null);
              }}
              className={`flex items-center gap-2 py-3 px-3 border-b-2 text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                abaAtiva === 'panorama' && !setorSelecionado
                  ? 'border-amber-800 text-amber-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              Panorama (Feed entre Setores)
            </button>

            <button
              type="button"
              onClick={() => setAbaAtiva('setores')}
              className={`flex items-center gap-2 py-3 px-3 border-b-2 text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                abaAtiva === 'setores' || setorSelecionado
                  ? 'border-amber-800 text-amber-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              <Building2 className="w-4 h-4" />
              Mapa de Setores ({SETORES_INICIAIS.length})
            </button>

            <button
              type="button"
              onClick={() => {
                setAbaAtiva('conhecimento');
                setSetorSelecionado(null);
              }}
              className={`flex items-center gap-2 py-3 px-3 border-b-2 text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                abaAtiva === 'conhecimento'
                  ? 'border-amber-800 text-amber-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Base de Conhecimento e Fluxos
            </button>
          </div>
        </nav>
      </div>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-6xl w-full mx-auto px-4 py-6 flex-1">
        {abaAtiva === 'setores' && !setorSelecionado ? (
          <div>
            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-900">
                Carta de Serviços Interna e Diretório de Setores
              </h2>
              <p className="text-sm text-slate-600">
                Toque em um setor para ver o que ele faz, quem responde e todas as ações em andamento.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SETORES_INICIAIS.map((setor) => {
                const qtdAcoes = fichas.filter(
                  (f) =>
                    f.setorDono === setor.id ||
                    f.setoresEnvolvidos.includes(setor.id)
                ).length;

                return (
                  <div
                    key={setor.id}
                    onClick={() => {
                      setSetorSelecionado(setor.id);
                      setAbaAtiva('panorama');
                    }}
                    className="bg-white rounded-xl border border-slate-200 p-5 hover:border-amber-600 hover:shadow-md transition cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-1 rounded-md bg-amber-100 text-amber-950 font-bold text-xs tracking-wide border border-amber-200">
                          {setor.sigla}
                        </span>
                        <span className="text-xs text-slate-600 font-medium">
                          {setor.categoria}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-base leading-snug mb-2">
                        {setor.nome}
                      </h3>
                      <p className="text-xs text-slate-700 leading-relaxed mb-4">
                        {setor.competencias}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {setor.frentes.map((frente, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] bg-slate-100 text-slate-800 font-medium px-2 py-0.5 rounded-md"
                          >
                            {frente}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-600 truncate max-w-[65%]">
                        {setor.contato}
                      </span>
                      <span className="text-amber-900 font-bold flex items-center gap-1">
                        {qtdAcoes} {qtdAcoes === 1 ? 'ficha' : 'fichas'}
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            {setorSelecionado && (
              <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-amber-950">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded bg-amber-900 text-white text-xs font-bold">
                      {getSetor(setorSelecionado).sigla}
                    </span>
                    <h2 className="font-bold text-amber-950 text-base">
                      {getSetor(setorSelecionado).nome}
                    </h2>
                  </div>
                  <p className="text-xs text-amber-900 mb-1">
                    {getSetor(setorSelecionado).competencias}
                  </p>
                  <p className="text-xs font-semibold text-amber-950">
                    Contato direto: {getSetor(setorSelecionado).contato}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSetorSelecionado(null)}
                  className="self-start sm:self-center px-3.5 py-2 bg-amber-900 text-white rounded-lg text-xs font-semibold hover:bg-amber-800 whitespace-nowrap cursor-pointer"
                >
                  Mostrar todos os setores
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-semibold text-slate-600 mr-1 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5" /> Status:
                </span>
                {['Todos', 'Em andamento', 'Aguardando outro setor', 'Concluído'].map(
                  (st) => (
                    <button
                      type="button"
                      key={st}
                      onClick={() => setFiltroStatus(st)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                        filtroStatus === st
                          ? 'bg-stone-900 text-white'
                          : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>

              <span className="text-xs text-slate-600">
                Exibindo <strong>{fichasFiltradas.length}</strong> registro(s)
              </span>
            </div>

            {fichasFiltradas.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
                <p className="text-slate-800 font-semibold mb-1">
                  Nenhuma informação encontrada com esses filtros.
                </p>
                <p className="text-xs text-slate-500">
                  Tente limpar a busca ou selecionar outro status.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fichasFiltradas.map((ficha) => {
                  const dono = getSetor(ficha.setorDono);
                  const statusInfo =
                    STATUS_CONFIG[ficha.status] || STATUS_CONFIG['Em andamento'];
                  const StatusIcon = statusInfo.icon;
                  const bloqueadoLGPD =
                    ficha.visibilidade === 'restrito' && !perfilAutorizadoLGPD;

                  return (
                    <article
                      key={ficha.id}
                      onClick={() => setFichaModal(ficha)}
                      className="bg-white rounded-xl border border-slate-200 p-5 hover:border-amber-600 hover:shadow-md transition cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSetorSelecionado(ficha.setorDono);
                              }}
                              className="px-2 py-0.5 rounded bg-stone-900 text-white text-xs font-bold hover:bg-amber-900 transition cursor-pointer"
                            >
                              {dono.sigla}
                            </button>
                            <span className="text-xs text-slate-700 bg-slate-100 px-2 py-0.5 rounded font-medium">
                              {ficha.tipo}
                            </span>
                            {ficha.visibilidade === 'restrito' && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-900 border border-rose-200">
                                <Lock className="w-3 h-3" /> Sigilo LGPD
                              </span>
                            )}
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${statusInfo.color}`}
                          >
                            <StatusIcon className="w-3 h-3" />
                            {ficha.status}
                          </span>
                        </div>

                        <h3 className="font-bold text-slate-900 text-base leading-snug mb-2">
                          {ficha.titulo}
                        </h3>

                        {bloqueadoLGPD ? (
                          <div className="bg-slate-100 border border-slate-200 rounded-lg p-3 mb-3 text-xs text-slate-700 flex items-start gap-2">
                            <ShieldCheck className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                            <span>
                              Conteúdo detalhado protegido pela LGPD. Visível
                              apenas para servidores autorizados do setor{' '}
                              <strong>{dono.sigla}</strong>.
                            </span>
                          </div>
                        ) : (
                          <p className="text-sm text-slate-700 leading-relaxed mb-3 line-clamp-3">
                            {ficha.resumo}
                          </p>
                        )}

                        {!bloqueadoLGPD && ficha.dependencia && (
                          <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-3 text-xs text-amber-950 flex items-start gap-2">
                            <ArrowRight className="w-3.5 h-3.5 text-amber-800 shrink-0 mt-0.5" />
                            <span>
                              <strong>Conexão/Pendência:</strong>{' '}
                              {ficha.dependencia}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                        <div className="flex items-center gap-2 truncate">
                          {ficha.setoresEnvolvidos.length > 0 && (
                            <span className="truncate">
                              Com:{' '}
                              <strong>
                                {ficha.setoresEnvolvidos
                                  .map((s) => getSetor(s).sigla)
                                  .join(', ')}
                              </strong>
                            </span>
                          )}
                          {ficha.sei && !bloqueadoLGPD && (
                            <span className="text-slate-500 hidden sm:inline">
                              • SEI vinculado
                            </span>
                          )}
                        </div>
                        <span className="whitespace-nowrap text-slate-500">
                          Atualizado: {ficha.atualizadoEm}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* MODAL: DETALHE DA FICHA + LINHA DO TEMPO */}
      {fichaModal && (
        <div
          onClick={() => setFichaModal(null)}
          className="fixed inset-0 bg-slate-950/60 z-40 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 text-slate-900"
          >
            <div className="p-5 sm:p-6 border-b border-slate-200 flex items-start justify-between gap-4 sticky top-0 bg-white z-10">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1.5">
                  <span className="px-2.5 py-0.5 rounded bg-stone-900 text-white text-xs font-bold">
                    {getSetor(fichaModal.setorDono).sigla}
                  </span>
                  <span className="text-xs font-medium text-slate-600">
                    {fichaModal.tipo}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                      STATUS_CONFIG[fichaModal.status]?.color
                    }`}
                  >
                    {fichaModal.status}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {fichaModal.titulo}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFichaModal(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {fichaModal.visibilidade === 'restrito' &&
              !perfilAutorizadoLGPD ? (
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-5 text-sm text-rose-950">
                  <div className="flex items-center gap-2 font-bold mb-1">
                    <Lock className="w-4 h-4" /> Acesso Restrito (LGPD)
                  </div>
                  <p className="text-xs leading-relaxed text-rose-900">
                    Esta ficha contém dados sensíveis de atendimento
                    individualizado. Para simular o acesso da equipe autorizada,
                    altere o botão de visão no topo da tela para{' '}
                    <strong>Setor Autorizado</strong>.
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Resumo Executivo
                    </h4>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {fichaModal.resumo}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
                    <div>
                      <span className="text-slate-500 block mb-0.5">
                        Setor Responsável
                      </span>
                      <strong className="text-slate-900">
                        {getSetor(fichaModal.setorDono).nome}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-0.5">
                        Territórios / Abrangência
                      </span>
                      <strong className="text-slate-900">
                        {fichaModal.territorios || 'Não especificado'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-0.5">
                        Setores Envolvidos
                      </span>
                      <strong className="text-slate-900">
                        {fichaModal.setoresEnvolvidos.length > 0
                          ? fichaModal.setoresEnvolvidos
                              .map((s) => getSetor(s).sigla)
                              .join(', ')
                          : 'Apenas setor dono'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-500 block mb-0.5">
                        Referência no SEI
                      </span>
                      {fichaModal.sei ? (
                        <button
                          type="button"
                          onClick={() => handleCopiarSei(fichaModal.sei)}
                          className="inline-flex items-center gap-1.5 font-mono font-bold text-amber-950 bg-amber-100 hover:bg-amber-200 px-2 py-0.5 rounded transition cursor-pointer"
                        >
                          {fichaModal.sei}
                          {seiCopiado ? (
                            <Check className="w-3 h-3 text-emerald-800" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      ) : (
                        <span className="text-slate-600">
                          Sem processo SEI vinculado
                        </span>
                      )}
                    </div>
                  </div>

                  {fichaModal.dependencia && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950">
                      <strong className="block mb-0.5">
                        Dependência / Próximo Passo entre Setores:
                      </strong>
                      {fichaModal.dependencia}
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Linha do Tempo de Atualizações
                    </h4>

                    <form
                      onSubmit={handleAdicionarAtualizacao}
                      className="flex gap-2 mb-4"
                    >
                      <input
                        type="text"
                        value={novaAtualizacaoTexto}
                        onChange={(e) =>
                          setNovaAtualizacaoTexto(e.target.value)
                        }
                        placeholder="Registrar andamento rápido (ex: Parecer enviado para DG)..."
                        className="flex-1 bg-white text-slate-900 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                      <button
                        type="submit"
                        className="bg-stone-900 hover:bg-stone-800 text-white px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                      >
                        <MessageSquarePlus className="w-3.5 h-3.5" />
                        Registrar
                      </button>
                    </form>

                    <div className="space-y-3 border-l-2 border-slate-200 ml-2 pl-4">
                      {fichaModal.timeline.map((ev, idx) => (
                        <div key={idx} className="relative">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-700 absolute -left-[21px] top-1.5 ring-4 ring-white" />
                          <div className="text-[11px] text-slate-500">
                            <strong className="text-slate-800">{ev.autor}</strong> •{' '}
                            {ev.data}
                          </div>
                          <p className="text-xs text-slate-800 mt-0.5">
                            {ev.texto}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PUBLICAÇÃO RÁPIDA */}
      {modalNovaFicha && (
        <div
          onClick={() => setModalNovaFicha(false)}
          className="fixed inset-0 bg-slate-950/60 z-40 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 text-slate-900"
          >
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900 text-lg">
                  Publicar no Mural Vivo
                </h2>
                <p className="text-xs text-slate-600">
                  Cadastro rápido em menos de 2 minutos
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalNovaFicha(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCriarFicha} className="p-5 space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Título da Ação, Projeto ou Documento *
                </label>
                <input
                  type="text"
                  required
                  value={novaFicha.titulo}
                  onChange={(e) =>
                    setNovaFicha({ ...novaFicha, titulo: e.target.value })
                  }
                  placeholder="Ex: Reunião Técnica sobre Editais de Etnodesenvolvimento"
                  className="w-full bg-white text-slate-900 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Setor Dono
                  </label>
                  <select
                    value={novaFicha.setorDono}
                    onChange={(e) =>
                      setNovaFicha({ ...novaFicha, setorDono: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-xs bg-white text-slate-900"
                  >
                    {SETORES_INICIAIS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.sigla} - {s.nome.slice(0, 28)}...
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Tipo
                  </label>
                  <select
                    value={novaFicha.tipo}
                    onChange={(e) =>
                      setNovaFicha({ ...novaFicha, tipo: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-xs bg-white text-slate-900"
                  >
                    <option>Projeto / Ação</option>
                    <option>Fluxo / Guia</option>
                    <option>Comunicado Interno</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Status Atual
                  </label>
                  <select
                    value={novaFicha.status}
                    onChange={(e) =>
                      setNovaFicha({ ...novaFicha, status: e.target.value })
                    }
                    className="w-full border border-slate-300 rounded-lg px-2.5 py-2 text-xs bg-white text-slate-900"
                  >
                    <option>Em andamento</option>
                    <option>Aguardando outro setor</option>
                    <option>Concluído</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Resumo em Linguagem Simples *
                </label>
                <textarea
                  rows={3}
                  required
                  value={novaFicha.resumo}
                  onChange={(e) =>
                    setNovaFicha({ ...novaFicha, resumo: e.target.value })
                  }
                  placeholder="Explique objetivamente o que está sendo feito para que qualquer servidor entenda..."
                  className="w-full bg-white text-slate-900 border border-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Nº Processo SEI (Opcional)
                  </label>
                  <input
                    type="text"
                    value={novaFicha.sei}
                    onChange={(e) =>
                      setNovaFicha({ ...novaFicha, sei: e.target.value })
                    }
                    placeholder="Ex: 056.1234.2026.0000000-00"
                    className="w-full bg-white text-slate-900 border border-slate-300 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Territórios / Público
                  </label>
                  <input
                    type="text"
                    value={novaFicha.territorios}
                    onChange={(e) =>
                      setNovaFicha({
                        ...novaFicha,
                        territorios: e.target.value
                      })
                    }
                    placeholder="Ex: Recôncavo, Oeste, Toda Secretaria"
                    className="w-full bg-white text-slate-900 border border-slate-300 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Setores Envolvidos / Dependências
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {SETORES_INICIAIS.filter(
                    (s) => s.id !== novaFicha.setorDono
                  ).map((s) => {
                    const ativo = novaFicha.setoresEnvolvidos.includes(s.id);
                    return (
                      <button
                        type="button"
                        key={s.id}
                        onClick={() => toggleSetorEnvolvido(s.id)}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition cursor-pointer ${
                          ativo
                            ? 'bg-amber-900 text-white border-amber-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {s.sigla}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200 gap-3 flex-wrap">
                <label className="flex items-center gap-2 text-xs text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={novaFicha.visibilidade === 'restrito'}
                    onChange={(e) =>
                      setNovaFicha({
                        ...novaFicha,
                        visibilidade: e.target.checked ? 'restrito' : 'publico'
                      })
                    }
                    className="rounded border-slate-300"
                  />
                  <span>
                    Marcar como <strong>Sigilo LGPD</strong> (apenas setor
                    autorizado)
                  </span>
                </label>

                <button
                  type="submit"
                  className="bg-amber-900 hover:bg-amber-800 text-white font-semibold px-4 py-2 rounded-lg text-xs shadow cursor-pointer"
                >
                  Publicar Ficha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}