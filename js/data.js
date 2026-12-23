/* LASER 2 · biblioteca de movimentos com peso corporal */
(function (root) {
  "use strict";
  var PROTOCOLO = {
  "nome": "Protocolo LASER",
  "versao": "2.0",
  "ordemSessoes": [
    "A",
    "B",
    "C"
  ],
  "sessoes": {
    "A": {
      "nome": "Base",
      "faisca": "A",
      "blocos": [
        [
          "1A",
          "2A"
        ],
        [
          "3A",
          "4A"
        ],
        [
          "5A",
          "6A"
        ],
        [
          "7A",
          "8A"
        ]
      ]
    },
    "B": {
      "nome": "Força",
      "faisca": "B",
      "blocos": [
        [
          "1B",
          "2B"
        ],
        [
          "3B",
          "4B"
        ],
        [
          "5B",
          "6A"
        ],
        [
          "7B",
          "8B1",
          "8B2"
        ]
      ]
    },
    "C": {
      "nome": "Amplitude",
      "faisca": "C",
      "blocos": [
        [
          "1C",
          "2C"
        ],
        [
          "3C",
          "4C"
        ],
        [
          "5C",
          "6C"
        ],
        [
          "7C",
          "8C",
          "8C2"
        ]
      ]
    }
  },
  "fases": {
    "adaptacao": {
      "nome": "Fase 1 — Adaptação",
      "ateSessao": 12,
      "series": [
        2,
        2,
        2,
        2
      ],
      "rir": "2–3"
    },
    "escultura": {
      "nome": "Fase 2 — Escultura",
      "series": [
        3,
        3,
        2,
        2
      ],
      "rir": "1–2"
    }
  },
  "versoes": {
    "completa": {
      "nome": "Completa",
      "minutos": "40–65",
      "blocos": [
        1,
        2,
        3,
        4
      ],
      "series": "fase",
      "aquecimento": "todos",
      "faisca": "opcional",
      "selo": "todos"
    },
    "expressa": {
      "nome": "Expressa",
      "minutos": "18–30",
      "blocos": [
        1,
        2
      ],
      "series": 2,
      "aquecimento": [
        0,
        2
      ],
      "faisca": "opcional",
      "selo": [
        2
      ]
    },
    "minima": {
      "nome": "Mínima",
      "minutos": "8–15",
      "blocos": [
        1,
        2
      ],
      "series": 1,
      "aquecimento": [
        0,
        2
      ],
      "faisca": "nao",
      "selo": [],
      "alvo": "2–3"
    }
  },
  "descanso": {
    "padraoSeg": 60,
    "pesadoSeg": 120,
    "texto": "Reserve 2–3 min entre séries exigentes do mesmo movimento e 1–2 min para os acessórios. Nos pares, a outra atividade também conta como descanso local. Alongue o intervalo se ainda estiver ofegante ou a técnica cair."
  },
  "cadencia": "Controle a descida por cerca de 2–3 s e volte com firmeza. A pausa é opcional. Trabalhe na amplitude que consegue controlar sem dor.",
  "regras": {
    "rir": "RIR significa repetições em reserva. Pare com 1–3 repetições possíveis e técnica estável. Não é preciso treinar até a falha.",
    "subir": "Na Completa ou Expressa, complete todas as séries do exercício no topo da faixa, com técnica boa e pelo menos 1 repetição em reserva. A próxima sessão pode subir um nível. Na Mínima ou na recuperação, a dificuldade não sobe.",
    "serieMecanica": "Abaixo da faixa? Descanse mais. Se ainda for difícil, escolha uma variação mais simples em Níveis. Não force repetições.",
    "dor": "Dor articular aguda? Interrompa o exercício. Procure avaliação se a dor persistir, for intensa ou houver inchaço.",
    "tecnica": "Só registre repetições que conseguiu controlar.",
    "nivelInicial": "Escolha uma variação que permita atingir a faixa indicada com controle e 2–3 repetições de reserva. Se estiver em dúvida, comece no nível 1 e ajuste."
  },
  "intensificadores": [
    "Nenhum",
    "Pausa de 3 s no ponto alongado (embaixo)",
    "Descida de 5 s",
    "1,5 rep: desce tudo, sobe até a metade, desce de novo, sobe tudo = 1 rep",
    "Faixa estendida até 25–30 reps"
  ],
  "aquecimento": [
    {
      "t": "Marche no lugar. Alterne os pés e mova os braços com naturalidade.",
      "seg": 30
    },
    {
      "t": "Faça 5 círculos com os braços para a frente e 5 para trás. Comece com círculos pequenos."
    },
    {
      "t": "Faça 8 agachamentos lentos. Deixe os calcanhares apoiados e os joelhos na direção dos pés."
    },
    {
      "t": "Em quatro apoios, arredonde as costas ao soltar o ar e desfaça a curva ao inspirar. Repita 5 vezes."
    },
    {
      "t": "Antes dos dois primeiros blocos, ensaie 5 repetições fáceis de cada movimento. Amplie o aquecimento quando precisar."
    }
  ],
  "faisca": {
    "fase1": "Comece leve. Você deve conseguir conversar durante o esforço.",
    "A": {
      "nome": "Marcha intervalada",
      "esforco": "Moderado e controlado, sem sprint.",
      "passos": [
        {
          "t": "Marcha leve",
          "seg": 30
        },
        {
          "t": "Marcha acelerada",
          "seg": 40
        },
        {
          "t": "Marcha leve",
          "seg": 30
        },
        {
          "t": "Marcha acelerada",
          "seg": 40
        },
        {
          "t": "Desacelere",
          "seg": 40
        }
      ]
    },
    "B": {
      "nome": "Passos laterais",
      "esforco": "Mantenha contato com o chão e controle a direção.",
      "passos": [
        {
          "t": "Marcha leve",
          "seg": 30
        },
        {
          "t": "Dê um passo de lado, aproxime os pés e volte. Não pule.",
          "seg": 45
        },
        {
          "t": "Marcha leve",
          "seg": 30
        },
        {
          "t": "Dê um passo de lado, aproxime os pés e volte. Não pule.",
          "seg": 45
        },
        {
          "t": "Volte à marcha leve",
          "seg": 30
        }
      ]
    },
    "C": {
      "nome": "Movimento contínuo",
      "esforco": "Moderado, no ritmo que permita falar em frases.",
      "passos": [
        {
          "t": "Marcha ativa",
          "seg": 60
        },
        {
          "t": "Aumente um pouco o passo, sem perder a estabilidade.",
          "seg": 60
        },
        {
          "t": "Marcha com braços alternados",
          "seg": 60
        },
        {
          "t": "Marcha leve",
          "seg": 60
        }
      ]
    }
  },
  "selo": [
    {
      "t": "Segure a posição de agachamento numa altura confortável. Use a parede como apoio.",
      "seg": 30
    },
    {
      "t": "Com a mão na parede e um pé atrás, avance um pouco o quadril sem arquear as costas. Alongue de leve.",
      "seg": 30,
      "porLado": true
    },
    {
      "t": "Ao lado da parede, fixe o olhar num ponto e tire um pé do chão. Use a mão para se equilibrar.",
      "seg": 30,
      "porLado": true
    },
    {
      "t": "Se for seguro, sente-se no chão e levante com apoio. Pule se houver risco de queda."
    }
  ],
  "faltas": [
    {
      "ateDias": 13,
      "acao": "nada",
      "texto": "Escolha A, B ou C e mantenha os níveis."
    },
    {
      "ateDias": 30,
      "acao": "reentrada",
      "texto": "Primeira sessão: até duas séries, RIR 3."
    },
    {
      "ateDias": null,
      "acao": "descer",
      "texto": "Reduza as séries e considere um nível abaixo por quatro sessões. Reavalie a recuperação."
    }
  ],
  "exercicios": {
    "1A": {
      "nome": "Agachamento — escada pistol",
      "slot": "Joelho",
      "musculos": "quadríceps, glúteos, adutores",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "pesado": true,
      "como": "Pés na largura dos ombros, pontas levemente para fora. Desça sentando entre os calcanhares, joelhos na direção dos pés, calcanhares no chão. Pausa de 1 s embaixo sem relaxar. Suba empurrando o chão.",
      "erros": "Joelhos caindo para dentro; calcanhar saindo do chão; descer rápido demais.",
      "niveis": [
        {
          "nome": "Agachamento com a mão na parede"
        },
        {
          "nome": "Agachamento livre em amplitude confortável"
        },
        {
          "nome": "Agachamento livre com pausa de 3 s embaixo"
        },
        {
          "nome": "Agachamento cossaco (peso numa perna, a outra estica ao lado)",
          "porLado": true
        },
        {
          "nome": "Agachamento patinador com o joelho livre atrás",
          "porLado": true
        },
        {
          "nome": "Pistol com uma mão na parede",
          "porLado": true
        },
        {
          "nome": "Pistol livre",
          "porLado": true
        }
      ]
    },
    "1B": {
      "nome": "Afundo — variações com os pés no chão",
      "slot": "Joelho",
      "musculos": "quadríceps, glúteo máximo, adutores",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "pesado": true,
      "como": "Passo largo, tronco levemente inclinado à frente. Desça até o joelho de trás quase tocar o chão. O joelho da frente pode passar da ponta do pé. Empurre com o pé da frente.",
      "erros": "Joelho da frente caindo para dentro; passo curto demais; quicar embaixo.",
      "niveis": [
        {
          "nome": "Afundo parado com uma mão na parede",
          "porLado": true
        },
        {
          "nome": "Afundo parado livre",
          "porLado": true
        },
        {
          "nome": "Afundo reverso (passo para trás e volta)",
          "porLado": true
        },
        {
          "nome": "Afundo parado com pausa de 3 s embaixo",
          "porLado": true
        },
        {
          "nome": "Afundo com pausa e descida de 4 s",
          "porLado": true
        },
        {
          "nome": "Afundo com apoio na parede e 1,5 repetição",
          "porLado": true
        }
      ]
    },
    "1C": {
      "nome": "Nórdico reverso e agachamento assistido",
      "slot": "Joelho",
      "musculos": "quadríceps (reto femoral)",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "Escolha amplitude confortável e sem dor. No nórdico, ajoelhe em superfície macia e incline o tronco a partir dos joelhos. No agachamento, use a parede como apoio. Alternativa: agachamento livre.",
      "erros": "Perder o controle da descida, insistir com dor no joelho ou forçar uma amplitude que ainda não domina.",
      "niveis": [
        {
          "nome": "Nórdico reverso parcial, de joelhos"
        },
        {
          "nome": "Sissy squat com mão na parede (na ponta dos pés, joelhos à frente, quadril estendido)"
        },
        {
          "nome": "Nórdico reverso com maior inclinação"
        },
        {
          "nome": "Sissy squat com apoio e pausa de 2 s"
        },
        {
          "nome": "Nórdico reverso com braços elevados"
        }
      ],
      "pesado": true,
      "cuidado": "Se não tolerar a posição ajoelhada, substitua por agachamento livre, sem dor.",
      "subirManual": true
    },
    "2A": {
      "nome": "Viúva-negra fechada",
      "slot": "Puxar",
      "musculos": "dorsal, redondo maior, deltoide posterior, romboides",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "Deitado de costas, joelhos dobrados, cotovelos a 90° junto ao corpo, antebraços para o teto. Pressione os cotovelos contra o chão: o tronco superior sobe e as escápulas se juntam e descem. 1 s no topo, desça em 3 s.",
      "erros": "Empurrar com as mãos em vez dos cotovelos; arquear a lombar; subir com impulso.",
      "niveis": [
        {
          "nome": "Joelhos dobrados"
        },
        {
          "nome": "Pernas estendidas"
        },
        {
          "nome": "Pernas estendidas + pausa de 3 s no topo"
        },
        {
          "nome": "Unilateral com ajuda do outro cotovelo",
          "porLado": true
        },
        {
          "nome": "Unilateral (outro braço cruzado no peito)",
          "porLado": true
        }
      ],
      "pesado": true
    },
    "2B": {
      "nome": "Remada contra a perna (autorresistida)",
      "slot": "Puxar",
      "musculos": "dorsal, costas médias, bíceps",
      "medida": "reps",
      "faixa": [
        8,
        12
      ],
      "como": "Sentado no chão, tronco ereto, um joelho dobrado. Segure atrás da coxa, perto do joelho, com a mão do mesmo lado. A perna tenta se afastar do peito; o braço rema o cotovelo para trás em ~3 s. Na volta a perna vence devagar em ~3 s com o braço resistindo.",
      "erros": "Fazer sem intenção real de força; girar o tronco; encolher o ombro.",
      "niveis": [
        {
          "nome": "Esforço 6 de 10",
          "porLado": true
        },
        {
          "nome": "Esforço 7 de 10",
          "porLado": true
        },
        {
          "nome": "Esforço 8 de 10",
          "porLado": true
        },
        {
          "nome": "Esforço 8 de 10 + 3 s de contração com o cotovelo atrás",
          "porLado": true
        },
        {
          "nome": "Esforço 9 de 10 + volta em 5 s",
          "porLado": true
        }
      ],
      "pesado": true
    },
    "2C": {
      "nome": "Costas altas — Y-T-W → viúva aberta",
      "slot": "Puxar",
      "musculos": "trapézio médio e inferior, romboides, deltoide posterior",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "No Y-T-W, deite de bruços e eleve os braços primeiro em Y, depois em T e em W, sem elevar o pescoço. Na viúva aberta, deite de costas e pressione os cotovelos no chão para erguer o tronco, mantendo os braços a 60–80°.",
      "erros": "Encolher os ombros em direção às orelhas; usar impulso.",
      "niveis": [
        {
          "nome": "Y-T-W de bruços (cada letra = 1 rep, 2 s no alto)"
        },
        {
          "nome": "Viúva-negra aberta, joelhos dobrados"
        },
        {
          "nome": "Viúva aberta, pernas estendidas"
        },
        {
          "nome": "Viúva aberta + pausa de 3 s no topo"
        },
        {
          "nome": "Viúva aberta unilateral assistida",
          "porLado": true
        }
      ],
      "pesado": true
    },
    "3A": {
      "nome": "Flexão — escada peito",
      "slot": "Empurrar",
      "musculos": "peitoral, tríceps, deltoide anterior, serrátil",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "Na parede, aproxime e afaste o peito, sem dobrar o quadril. No chão, alinhe o corpo e desça com os cotovelos a cerca de 45°. Empurre até estender os braços sem perder a postura.",
      "erros": "Quadril caindo; cotovelos abertos em T; meia descida.",
      "niveis": [
        {
          "nome": "Flexão na parede"
        },
        {
          "nome": "Flexão com joelhos no chão"
        },
        {
          "nome": "Flexão padrão"
        },
        {
          "nome": "Flexão com pausa de 2 s embaixo"
        },
        {
          "nome": "Flexão arqueiro",
          "porLado": true
        },
        {
          "nome": "Flexão pseudo-planche com inclinação à frente"
        },
        {
          "nome": "Flexão de um braço (pernas bem abertas)",
          "porLado": true
        }
      ],
      "pesado": true
    },
    "3B": {
      "nome": "Flexão pike",
      "slot": "Empurrar",
      "musculos": "deltoides anterior e lateral, tríceps, trapézio superior",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "Mãos na largura dos ombros. Eleve o quadril, flexione os cotovelos e desça só até onde houver controle, sem apoiar a cabeça. Volte empurrando o chão.",
      "erros": "Cabeça descendo entre as mãos; cotovelos abertos; perder o quadril alto.",
      "cuidado": "Não apoie a cabeça no chão. Se a posição invertida não for confortável ou segura, opte pela flexão na parede e procure orientação antes de avançar.",
      "niveis": [
        {
          "nome": "Pike parcial, pés afastados das mãos"
        },
        {
          "nome": "Pike em amplitude confortável"
        },
        {
          "nome": "Pike com pausa breve"
        },
        {
          "nome": "Pike com descida de 3 s"
        },
        {
          "nome": "Pike com pausa de 2 s"
        },
        {
          "nome": "Pike controlada de 1,5 repetição"
        }
      ],
      "pesado": true,
      "subirManual": true
    },
    "3C": {
      "nome": "Flexão fechada / tríceps",
      "slot": "Empurrar",
      "musculos": "tríceps, peitoral, deltoide anterior",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "Cotovelos junto ao corpo. Nas versões esfinge, parta da prancha sobre os antebraços e estenda os cotovelos até apoiar só nas mãos; volte devagar.",
      "erros": "Cotovelos abrindo; quadril subindo; descer sem controle.",
      "niveis": [
        {
          "nome": "Extensão de tríceps na parede (antebraços na parede → braços esticados)"
        },
        {
          "nome": "Flexão diamante de joelhos"
        },
        {
          "nome": "Flexão fechada (mãos na largura dos ombros, cotovelos colados)"
        },
        {
          "nome": "Flexão diamante"
        },
        {
          "nome": "Esfinge de joelhos (antebraços → mãos)"
        },
        {
          "nome": "Esfinge completa (pés no chão)"
        }
      ],
      "pesado": true
    },
    "4A": {
      "nome": "Ponte de glúteo — escada unilateral",
      "slot": "Quadril",
      "musculos": "glúteo máximo, posterior de coxa",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "Deitado, joelhos dobrados, pés perto do quadril. Encaixe a pelve e suba o quadril apertando o glúteo até ficar reto dos ombros aos joelhos. 2 s no topo, desça em 2 s.",
      "erros": "Arquear a lombar no topo; empurrar com a ponta dos pés.",
      "niveis": [
        {
          "nome": "Ponte bilateral"
        },
        {
          "nome": "Ponte bilateral com pés juntos + pausa de 3 s no topo"
        },
        {
          "nome": "Ponte unilateral",
          "porLado": true
        },
        {
          "nome": "Ponte unilateral com pausa de 3 s no topo",
          "porLado": true
        },
        {
          "nome": "Ponte unilateral com 1,5 rep",
          "porLado": true
        }
      ],
      "pesado": true
    },
    "4B": {
      "nome": "Stiff unilateral — posterior alongado",
      "slot": "Quadril",
      "musculos": "posterior de coxa, glúteo máximo, eretores",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "Em pé numa perna, joelho levemente dobrado e fixo. Leve o quadril para trás com as costas retas; tronco desce e a perna livre sobe atrás. Desça em 3 s até sentir uma tensão confortável atrás das coxas. Suba apertando o glúteo.",
      "erros": "Arredondar as costas; dobrar o joelho de apoio durante a descida; girar o quadril.",
      "niveis": [
        {
          "nome": "Bom-dia com as duas pernas, descida de 3 s"
        },
        {
          "nome": "Stiff unilateral com a ponta dos dedos na parede",
          "porLado": true
        },
        {
          "nome": "Stiff unilateral livre, descida de 3 s",
          "porLado": true
        },
        {
          "nome": "Stiff unilateral com braços à frente + pausa de 2 s embaixo",
          "porLado": true
        },
        {
          "nome": "Stiff unilateral com braços à frente + 1,5 rep",
          "porLado": true
        }
      ],
      "pesado": true
    },
    "4C": {
      "nome": "Ponte de isquiotibiais — perna estendida",
      "slot": "Quadril",
      "musculos": "posterior de coxa, glúteos",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "Deitado, apoio só nos calcanhares. Quanto mais estendidas as pernas, mais difícil. Suba o quadril sem arquear a lombar.",
      "erros": "Arquear a lombar; insistir com cãibra (volte 1 nível).",
      "niveis": [
        {
          "nome": "Ponte com calcanhares longe do quadril"
        },
        {
          "nome": "Caminhada de calcanhar (3–4 passinhos para longe e volta = 1 rep)"
        },
        {
          "nome": "Ponte de perna estendida bilateral"
        },
        {
          "nome": "Ponte de perna estendida unilateral",
          "porLado": true
        },
        {
          "nome": "Ponte de perna estendida unilateral + pausa de 3 s",
          "porLado": true
        }
      ],
      "pesado": true
    },
    "5A": {
      "nome": "Elevação lateral na parede",
      "slot": "Ombros",
      "musculos": "deltoide lateral",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "De lado para a parede, braço junto ao corpo, cotovelo a 90°, parte de fora do cotovelo na parede, pés afastados. Deixe o corpo reto inclinar até a parede (braço prensado). Empurre a parede com a lateral do cotovelo até voltar à vertical. Desça em 3 s. 1 pé = o comprimento do seu pé.",
      "erros": "Dobrar o quadril; empurrar com a mão em vez do cotovelo; encolher o ombro.",
      "niveis": [
        {
          "nome": "Pés a 1 pé da parede",
          "porLado": true
        },
        {
          "nome": "Pés a 2 pés da parede",
          "porLado": true
        },
        {
          "nome": "Pés a 3 pés da parede",
          "porLado": true
        },
        {
          "nome": "Inclinação lateral com pausa de 2 s",
          "porLado": true
        },
        {
          "nome": "Inclinação lateral com 1,5 repetição",
          "porLado": true
        }
      ]
    },
    "5B": {
      "nome": "Deltoide posterior na parede (viúva em pé)",
      "slot": "Ombros",
      "musculos": "deltoide posterior, trapézio médio, romboides",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "De costas para a parede, pés afastados, braços em T com cotovelos a 90° na altura dos ombros. Incline para trás, reto, até os cotovelos tocarem a parede. Empurre com os cotovelos até voltar à vertical. Desça em 3 s.",
      "erros": "Dobrar o quadril; encolher os ombros; cotovelos caindo.",
      "niveis": [
        {
          "nome": "Pés a 1 pé da parede"
        },
        {
          "nome": "Pés a 2 pés da parede"
        },
        {
          "nome": "Pés a 3 pés da parede"
        },
        {
          "nome": "Pés a 3 pés + pausa de 3 s com os cotovelos na parede"
        },
        {
          "nome": "Unilateral, pés a 2 pés",
          "porLado": true
        }
      ]
    },
    "5C": {
      "nome": "Elevação lateral na parede",
      "slot": "Ombros",
      "compartilhaNivelCom": "5A"
    },
    "6A": {
      "nome": "Rosca com a perna",
      "slot": "Braços",
      "musculos": "bíceps",
      "medida": "reps",
      "faixa": [
        8,
        12
      ],
      "como": "Em pé numa perna, costas na parede. Mãos entrelaçadas sob a coxa da outra perna, perto do joelho, palmas para cima. Traga o joelho ao peito só com a força dos braços em 3 s; desça em 3 s. Troque a perna de apoio a cada série.",
      "erros": "Ajudar com a perna; balançar o tronco; encurtar a descida.",
      "niveis": [
        {
          "nome": "Perna relaxada (só o peso dela)"
        },
        {
          "nome": "A perna empurra para baixo com força 5 de 10"
        },
        {
          "nome": "A perna empurra com força 7 de 10"
        },
        {
          "nome": "Força 8 de 10 + pausa de 2 s com o cotovelo a 90°"
        },
        {
          "nome": "Unilateral: uma mão só, perna empurrando 5 de 10",
          "porLado": true
        }
      ]
    },
    "6B1": {
      "nome": "Prancha nas pontas dos dedos",
      "slot": "Braços",
      "musculos": "flexores dos dedos, antebraço (preensão)",
      "medida": "seg",
      "faixa": [
        20,
        45
      ],
      "como": "Apoio na ponta dos 5 dedos, dedos levemente dobrados e firmes. Se doer a articulação dos dedos, use os punhos fechados.",
      "erros": "Dedos colapsando; prender a respiração.",
      "niveis": [
        {
          "nome": "Prancha alta de joelhos nas pontas dos dedos"
        },
        {
          "nome": "Prancha alta completa nas pontas dos dedos"
        },
        {
          "nome": "Flexão de joelhos nas pontas dos dedos",
          "medida": "reps",
          "faixa": [
            8,
            20
          ]
        },
        {
          "nome": "Flexão nas pontas dos dedos",
          "medida": "reps",
          "faixa": [
            8,
            20
          ]
        }
      ],
      "legado": true
    },
    "6B2": {
      "nome": "Pescoço isométrico (4 direções x 10 s)",
      "slot": "Braços",
      "musculos": "músculos do pescoço",
      "medida": "feito",
      "subirManual": true,
      "como": "A mão é a resistência: frente (mão na testa), trás (mãos atrás da cabeça), lado direito, lado esquerdo — 10 s cada. A cabeça não se move. Respire normalmente.",
      "erros": "Mover a cabeça; força acima do nível.",
      "cuidado": "Dor no pescoço ou hérnia cervical: pule este exercício.",
      "niveis": [
        {
          "nome": "Força 5 de 10"
        },
        {
          "nome": "Força 6 de 10"
        },
        {
          "nome": "Força 7 de 10"
        }
      ],
      "legado": true
    },
    "6C": {
      "nome": "Rosca martelo com a perna",
      "slot": "Braços",
      "musculos": "braquial, braquiorradial, bíceps",
      "medida": "reps",
      "faixa": [
        8,
        12
      ],
      "niveisDe": "6A",
      "como": "Igual à rosca com a perna, mas com as mãos uma de cada lado da coxa, dedos por baixo, polegares para cima (pegada neutra).",
      "erros": "Ajudar com a perna; balançar o tronco."
    },
    "7A": {
      "nome": "Anti-extensão (dead bug → canoa)",
      "slot": "Core",
      "musculos": "reto abdominal, transverso",
      "medida": "reps",
      "faixa": [
        8,
        15
      ],
      "como": "Controle a posição da lombar. Se ela perder contato com o chão, encerre a repetição ou a contagem do tempo.",
      "erros": "Lombar arqueando; prender a respiração.",
      "niveis": [
        {
          "nome": "Dead bug (braço e perna opostos estendem em 3 s)",
          "porLado": true
        },
        {
          "nome": "Dead bug com a perna estendida perto do chão",
          "porLado": true
        },
        {
          "nome": "Canoa grupada (joelhos dobrados)",
          "medida": "seg",
          "faixa": [
            20,
            45
          ]
        },
        {
          "nome": "Canoa com braços e pernas estendidos",
          "medida": "seg",
          "faixa": [
            20,
            45
          ]
        },
        {
          "nome": "Canoa com balanço (hollow rocks)",
          "faixa": [
            10,
            25
          ]
        }
      ]
    },
    "7B": {
      "nome": "Prancha lateral",
      "slot": "Core",
      "musculos": "oblíquos, quadrado lombar, glúteo médio",
      "medida": "seg",
      "faixa": [
        20,
        45
      ],
      "como": "Corpo reto da cabeça aos pés, cotovelo sob o ombro, quadril alto.",
      "erros": "Quadril caindo ou indo para trás.",
      "niveis": [
        {
          "nome": "Prancha lateral de joelhos",
          "porLado": true
        },
        {
          "nome": "Prancha lateral completa",
          "porLado": true
        },
        {
          "nome": "Prancha lateral com elevação de quadril",
          "medida": "reps",
          "faixa": [
            8,
            20
          ],
          "porLado": true
        },
        {
          "nome": "Prancha lateral estrela (perna de cima elevada)",
          "porLado": true
        },
        {
          "nome": "Estrela + elevação de quadril",
          "medida": "reps",
          "faixa": [
            8,
            20
          ],
          "porLado": true
        }
      ]
    },
    "7C": {
      "nome": "Abdominal — flexão do tronco e controle do quadril",
      "slot": "Core",
      "musculos": "reto abdominal, flexores do quadril",
      "medida": "reps",
      "faixa": [
        8,
        20
      ],
      "como": "Enrole a coluna (não só levante as pernas ou a cabeça). Desça em 3 s.",
      "erros": "Puxar o pescoço; usar impulso; lombar arqueando.",
      "niveis": [
        {
          "nome": "Abdominal curto com 2 s de contração"
        },
        {
          "nome": "Abdominal reverso (quadril sai do chão)"
        },
        {
          "nome": "Elevação de pernas com a lombar apoiada"
        },
        {
          "nome": "Canivete (V-up)"
        },
        {
          "nome": "L-sit com joelhos dobrados e apoio nas mãos",
          "medida": "seg",
          "faixa": [
            10,
            30
          ]
        }
      ]
    },
    "8A": {
      "nome": "Panturrilha inclinada na parede",
      "slot": "Panturrilha",
      "musculos": "gastrocnêmio",
      "medida": "reps",
      "faixa": [
        10,
        25
      ],
      "como": "Mãos na parede, corpo reto inclinado à frente, joelhos estendidos. Suba na ponta do pé o máximo, 1 s no topo, desça em 2 s, segure 2 s embaixo com o calcanhar no chão (alongado).",
      "erros": "Dobrar os joelhos; quicar embaixo; subir pela metade.",
      "niveis": [
        {
          "nome": "Bilateral"
        },
        {
          "nome": "Unilateral",
          "porLado": true
        },
        {
          "nome": "Unilateral + pausa de 3 s embaixo",
          "porLado": true
        },
        {
          "nome": "Unilateral + 1,5 rep",
          "porLado": true
        }
      ]
    },
    "8B1": {
      "nome": "Panturrilha de joelho dobrado (sóleo)",
      "slot": "Panturrilha",
      "musculos": "sóleo",
      "medida": "reps",
      "faixa": [
        10,
        25
      ],
      "como": "Mão na parede, joelho dobrado ~30–45° e mantido. Suba e desça na ponta do pé com pausa de 2 s embaixo.",
      "erros": "Esticar o joelho durante a subida.",
      "niveis": [
        {
          "nome": "Bilateral"
        },
        {
          "nome": "Unilateral",
          "porLado": true
        },
        {
          "nome": "Unilateral + pausa de 3 s embaixo",
          "porLado": true
        }
      ]
    },
    "8B2": {
      "nome": "Tibial na parede",
      "slot": "Panturrilha",
      "musculos": "tibial anterior",
      "medida": "reps",
      "faixa": [
        15,
        30
      ],
      "como": "Costas na parede, pernas retas, calcanhares afastados dela. Levante as pontas dos pés o máximo e desça devagar.",
      "erros": "Dobrar o quadril; movimento curto.",
      "niveis": [
        {
          "nome": "Calcanhares a 1 pé da parede"
        },
        {
          "nome": "Calcanhares a 2 pés da parede"
        },
        {
          "nome": "Calcanhares a 3 pés da parede"
        }
      ]
    },
    "8C": {
      "nome": "Panturrilha inclinada na parede",
      "slot": "Panturrilha",
      "compartilhaNivelCom": "8A"
    },
    "8C2": {
      "nome": "Tibial na parede",
      "slot": "Panturrilha",
      "compartilhaNivelCom": "8B2"
    }
  },
  "testes": [
    {
      "id": "flexoes",
      "nome": "Flexões controladas",
      "unidade": "reps",
      "nota": "Use a mesma variação e a mesma margem de esforço para comparar registros. Não force uma repetição máxima."
    },
    {
      "id": "sentarLevantar",
      "nome": "Sentar-levantar do chão",
      "unidade": "pontos (0–10)",
      "nota": "Opcional. Se houver risco de queda, não faça sem supervisão. Compare apenas tentativas feitas pelo mesmo método."
    },
    {
      "id": "equilibrioAberto",
      "nome": "Equilíbrio numa perna, olhos abertos",
      "unidade": "s",
      "nota": "Fique ao lado de um apoio firme e pare se se sentir instável."
    },
    {
      "id": "equilibrioFechado",
      "nome": "Equilíbrio com supervisão, olhos fechados",
      "unidade": "s",
      "nota": "Opcional. Apenas registre resultado de avaliação supervisionada. Não tente sozinho."
    },
    {
      "id": "cintura",
      "nome": "Cintura (na altura do umbigo)",
      "unidade": "cm"
    },
    {
      "id": "altura",
      "nome": "Altura",
      "unidade": "cm"
    },
    {
      "id": "fcRepouso",
      "nome": "Frequência cardíaca de repouso ao acordar",
      "unidade": "bpm",
      "nota": "Compare registros em condições semelhantes. O valor isolado não é diagnóstico."
    },
    {
      "id": "cooper",
      "nome": "Teste de Cooper supervisionado (12 min)",
      "unidade": "m",
      "opcional": true,
      "nota": "Opcional. Registre apenas uma avaliação já realizada com orientação. O VO₂máx é uma estimativa."
    }
  ],
  "calculos": {
    "cinturaAltura": "cintura ÷ altura",
    "vo2Cooper": "(cooper − 504.9) / 44.73"
  },
  "guia": [
    {
      "titulo": "As 10 regras",
      "texto": "1) Escolha A, B ou C. A sequência é uma sugestão. 2) Organize 2–3 treinos em dias não consecutivos. 3) Não compense uma falta com o dobro de séries. 4) Se faltou tempo, escolha a Expressa ou a Mínima. 5) Aqueça os movimentos que vai treinar. 6) Trabalhe em amplitude confortável. 7) Pare com 1–3 repetições em reserva. 8) Registre o que fez, não a meta. 9) Só aumente a dificuldade com técnica estável. 10) Combine força, alimentação suficiente, sono e atividade aeróbica."
    },
    {
      "titulo": "Por que funciona",
      "texto": "Com volume semelhante, corpo inteiro e treino dividido produzem ganhos parecidos. Aqui a opção pelo corpo inteiro distribui o estímulo mesmo quando a agenda muda. Em pessoas avançadas, cerca de 10 séries desafiadoras por músculo prioritário por semana é uma referência ajustável, não uma obrigação. Conte o trabalho real, não apenas sessões. A Mínima preserva a rotina, mas oferece bem menos volume."
    },
    {
      "titulo": "Pares e descanso",
      "texto": "Reserve 2–3 min entre séries exigentes do mesmo movimento e 1–2 min para os acessórios. Nos pares, a outra atividade também conta como descanso local. Alongue o intervalo se ainda estiver ofegante ou a técnica cair."
    },
    {
      "titulo": "Faltas",
      "texto": "Fez A na segunda e faltou na quarta? Na sexta, B é a sugestão, mas C também está livre. Ao concluir C, o app sugere A. Com 1–13 dias sem treino, escolha a sessão e ajuste o esforço. Com 14–30, a primeira sessão limita cada exercício a duas séries e sugere RIR 3. Acima disso, o app oferece um nível abaixo por quatro sessões. São regras práticas, não limites biológicos. Uma pausa longa pode reduzir a capacidade; após doença ou lesão, reavalie antes de voltar."
    },
    {
      "titulo": "Sinais de excesso",
      "texto": "Sono pior, irritabilidade, fadiga ou queda de rendimento por várias sessões? Descanse ou reduza a dose. O modo de recuperação limita as séries e usa RIR 3 nas três próximas sessões. Se os sintomas persistirem, procure orientação."
    },
    {
      "titulo": "Fora do treino",
      "texto": "Para adultos, a OMS recomenda 150–300 min por semana de aeróbico moderado ou 75–150 min vigoroso, ou combinação equivalente, além de fortalecer os grandes grupos musculares em pelo menos dois dias. Comece com o que tolera. Para pessoas idosas, inclua equilíbrio e força funcional em pelo menos três dias. A Faísca curta, sozinha, não completa a recomendação."
    },
    {
      "titulo": "Segurança",
      "texto": "Programa geral para adultos. Antes de treinar, peça orientação se houver doença instável, lesão, cirurgia recente, gestação ou retorno ao treino no pós-parto. Interrompa se sentir dor aguda, tontura ou mal-estar. Dor no peito, desmaio ou falta de ar intensa exigem atendimento de urgência. Não prenda a respiração."
    },
    {
      "titulo": "Honestidade",
      "texto": "Físico muito definido e saúde não são sinônimos. Alimentação insuficiente para a demanda do exercício pode afetar energia, ossos, hormônios e desempenho em qualquer pessoa. Fadiga persistente, alterações menstruais, queda importante da libido ou lesões recorrentes merecem avaliação. Não persiga um percentual de gordura extremo. Nenhum protocolo garante longevidade."
    }
  ]
};
  root.PROTOCOLO = PROTOCOLO;
  if (typeof module !== "undefined" && module.exports) module.exports = PROTOCOLO;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Orientação de técnica • As chaves são as mesmas do diário.
// A variação controla tanto a posição inicial quanto as ações da série.
(function (root) {
  "use strict";
  const tecnicas = Object.create(null);
  const meia = "Desça, suba até a metade, desça outra vez e só então suba por inteiro. Isso conta como uma repetição.";
  function ficha(id, inicio, preparo, passos, evite, alerta, facilite, dicas) {
    if (!tecnicas[id]) tecnicas[id] = [];
    dicas.forEach((nivel, i) => {
      tecnicas[id][inicio + i] = { preparo, passos, evite, alerta, facilite, nivel };
    });
  }
  function ler(id, nivel = 1) {
    const e = root.PROTOCOLO.exercicios;
    if (typeof id !== "string" || !Object.prototype.hasOwnProperty.call(e, id) || e[id].legado) return null;
    const ref = e[id].compartilhaNivelCom || id;
    const n = Number(nivel);
    if (!Number.isSafeInteger(n) || n < 1) return null;
    const t = tecnicas[ref]?.[n];
    return t ? { ...t, passos: t.passos.slice() } : null;
  }

  // 1 • Joelho
  ficha("1A", 1,
    "Pés na largura dos ombros, pontas levemente para fora. Distribua o peso entre calcanhar, base do dedão e base do dedo mínimo.",
    ["Dobre quadril e joelhos juntos.", "Desça com os joelhos na direção dos pés.", "Empurre o chão e solte o ar ao subir."],
    "Não desabe no fim da descida nem deixe os calcanhares levantarem.",
    "Encerre a série se perder o apoio dos pés ou sentir dor no joelho ou no quadril.",
    "Toque a parede com a mão e encurte a descida.",
    ["A parede ajuda no equilíbrio. Toque nela sem puxar o corpo com a mão.",
     "Tire a mão da parede. Use a maior profundidade que mantiver com conforto, sem perseguir uma altura fixa.",
     "Conte três segundos na parte baixa, respirando, antes de subir."]);
  ficha("1A", 4,
    "Afaste bem os pés. Mantenha as mãos à frente do peito e o peso distribuído entre os dois lados.",
    ["Leve o quadril para um lado.", "Dobre uma perna e alongue a outra.", "Empurre pelo pé da perna dobrada e volte ao centro."],
    "Não enrole o pé de apoio para dentro nem force a abertura das pernas.",
    "Pare se sentir dor na virilha ou se o calcanhar de apoio sair do chão.",
    "Faça uma transferência curta de peso com a mão na parede.",
    ["No cossaco, a perna que trabalha é a que dobra. Volte ao centro a cada repetição e repita do outro lado."]);
  ficha("1A", 5,
    "Em pé sobre uma perna, leve o outro pé para trás, com o joelho dobrado. Estenda os braços para se equilibrar.",
    ["Leve o quadril para trás.", "Aproxime o joelho livre do chão.", "Suba pelo pé da frente, sem impulso."],
    "Evite bater o joelho no chão ou girar o quadril.",
    "Interrompa se perder o equilíbrio ou sentir dor na perna de apoio.",
    "Toque a parede com os dedos ou mantenha a ponta do outro pé no chão.",
    ["No patinador, não é obrigatório encostar o joelho no chão. Pare onde ainda conseguir inverter o movimento."]);
  ficha("1A", 6,
    "Fique ao lado de uma parede. Apoie o peso num pé e leve a outra perna à frente, um pouco acima do chão.",
    ["Estenda os braços para se equilibrar.", "Dobre a perna de apoio sem levantar o calcanhar.", "Empurre o chão e volte a ficar em pé."],
    "Não caia para trás nem use um salto para sair da posição baixa.",
    "Pare se o joelho perder estabilidade ou se precisar se jogar para subir.",
    "Volte ao agachamento com os dois pés e pratique transferir parte do peso para um lado.",
    ["Mantenha uma mão na parede durante todo o pistol. Estenda à frente apenas o braço livre.",
     "Solte a mão só quando controlar a volta. Deixe a parede ao alcance e pratique os dois lados."]);

  const erroAfundo = "Não coloque os pés em linha como numa corda bamba nem quique no fim da descida.";
  const pareAfundo = "Pare se não conseguir manter o pé dianteiro apoiado ou se sentir dor no joelho.";
  const facilAfundo = "Use uma mão na parede e desça só alguns centímetros, sem dar passos.";
  const baseAfundo = "Um pé à frente e outro atrás, separados também na largura do quadril. Calcanhar de trás livre, pé da frente inteiro no chão.";
  const movAfundo = ["Dobre os dois joelhos.", "Desça o joelho de trás sem bater no chão.", "Suba pelo pé da frente, sem juntar as pernas."];
  ficha("1B", 1, baseAfundo, movAfundo, erroAfundo, pareAfundo, facilAfundo,
    ["Apoie a mão na parede ao lado. Troque a perna da frente ao completar um lado.",
     "Deixe as mãos livres. Mantenha os pés no mesmo lugar até terminar aquele lado."]);
  ficha("1B", 3,
    "Comece em pé com os pés afastados na largura do quadril. Confira se há espaço livre atrás.",
    ["Dê um passo para trás.", "Dobre os joelhos com o pé da frente firme.", "Empurre o chão e traga o pé de trás para junto do outro."],
    erroAfundo, pareAfundo, facilAfundo,
    ["No afundo reverso, conte pelo lado que permanece à frente. Faça o mesmo número com a outra perna."]);
  ficha("1B", 4, baseAfundo, movAfundo, erroAfundo, pareAfundo, facilAfundo,
    ["Permaneça três segundos embaixo sem apoiar o joelho de trás. Respire durante a pausa.",
     "Conte quatro segundos para descer. Faça uma pausa curta antes de subir.",
     "Mantenha a mão na parede. " + meia]);

  const pareNordico = "Interrompa se doer ajoelhar, se houver dor no joelho ou se perder o controle da volta.";
  const facilNordico = "Se ajoelhar não for confortável, use agachamento curto com apoio na parede, sem dor.";
  function nordico(n, dica) {
    ficha("1C", n,
      "Ajoelhe numa superfície confortável. Deixe os joelhos na largura do quadril e alinhe coxas, quadril e tronco.",
      ["Firme o abdômen.", "Incline o corpo inteiro para trás a partir dos joelhos.", "Use a frente das coxas para voltar."],
      "Evite sentar nos calcanhares, arquear a lombar ou soltar o corpo para trás.",
      pareNordico, facilNordico, [dica]);
  }
  function sissy(n, dica) {
    ficha("1C", n,
      "Em pé ao lado da parede, apoie uma mão e mantenha os pés paralelos em piso firme e seco.",
      ["Eleve os calcanhares com controle.", "Deixe os joelhos avançarem e incline o corpo para trás.", "Estenda os joelhos e apoie os calcanhares."],
      "Mantenha o apoio e evite forçar a profundidade ou jogar o quadril para trás.",
      "Pare se os pés escorregarem ou se houver dor no joelho ou tornozelo.",
      "Troque por agachamentos curtos com os dois calcanhares no chão.", [dica]);
  }
  nordico(1, "Comece com uma inclinação bem pequena. A distância é secundária: você precisa conseguir voltar sem impulso.");
  sissy(2, "O movimento em pé é diferente do ajoelhado. Faça uma descida curta antes de tentar aumentar o alcance.");
  nordico(3, "Aumente a inclinação só enquanto a volta for suave. Não use o ângulo do desenho como meta.");
  sissy(4, "Com apoio na parede, sustente dois segundos na parte baixa. Só use amplitude que já domina.");
  nordico(5, "Erga os braços sem abrir as costelas. Se a lombar arquear, traga os braços ao peito e diminua a inclinação.");

  // 2 • Costas
  function viuva(id, inicio, aberta, dicas) {
    const pos = aberta ? "Abra os braços em diagonal, abaixo da linha dos ombros." : "Mantenha os cotovelos perto das costelas.";
    ficha(id, inicio, "Deite de costas. " + pos + " Dobre os cotovelos, antebraços apontando para o teto.",
      ["Pressione o chão com os cotovelos.", "Aproxime as escápulas e erga um pouco o peito.", "Volte devagar, sem deixar o tronco cair."],
      "Não empurre com a cabeça ou com as mãos. Mantenha o quadril no chão.",
      "Pare se sentir pressão no pescoço ou dor nos ombros.",
      "Dobre os joelhos e apenas pressione os dois cotovelos, sem tentar levantar o peito.",
      dicas);
  }
  viuva("2A", 1, false,
    ["Pés no chão e joelhos dobrados. Eleve só a parte alta das costas e mantenha por um segundo.",
     "Estique as pernas e deixe os calcanhares apoiados, sem empurrar o chão com os pés.",
     "Com as pernas esticadas, conte três segundos no alto e depois volte devagar."]);
  function viuvaUm(id, n, aberta, dicas) {
    ficha(id, n,
      "Deite de costas com os pés bem apoiados. " + (aberta ? "Afaste os cotovelos em diagonal, sem passar da linha dos ombros." : "Mantenha os cotovelos junto às costelas."),
      ["Pressione o cotovelo do lado ativo no chão.", "Erga o peito sem girar o tronco.", "Desça devagar e repita do outro lado."],
      "Não use o pescoço como apoio nem vire o peito para o lado que faz força.",
      "Pare se sentir dor no ombro ou se não conseguir deixar os dois lados do quadril apoiados.",
      "Volte a distribuir a pressão igualmente entre os dois cotovelos.", dicas);
  }
  viuvaUm("2A", 4, false,
    ["O outro cotovelo ajuda apenas o necessário para manter o peito voltado ao teto.",
     "Cruze o braço que descansa sobre o peito. O movimento pode ser pequeno; não force a altura."]);
  ficha("2B", 1,
    "Sente no chão. Segure a parte de trás da coxa com a mão do mesmo lado, acima da dobra do joelho. Deixe o pé livre para se mover.",
    ["Puxe a coxa para perto, levando o cotovelo para trás.", "Faça a perna resistir sem travar.", "Na volta, a perna afasta a mão e o braço freia."],
    "Não gire o tronco para puxar nem eleve o ombro em direção à orelha.",
    "Pare se doer o ombro ou se precisar dar trancos para vencer a resistência.",
    "Reduza a força da perna e apoie a outra mão no chão para se equilibrar.",
    ["Use resistência moderada, cerca de 6 em 10. Faça três segundos em cada direção.",
     "Suba para cerca de 7 em 10. Mantenha a mesma velocidade na ida e na volta.",
     "A perna oferece resistência firme, em torno de 8 em 10. Ainda precisa haver movimento nos dois sentidos.",
     "Com o cotovelo atrás, mantenha a tensão por três segundos antes de deixar a coxa se afastar.",
     "Use resistência alta, sem chegar à falha. Freie a volta por cinco segundos, respirando."]);
  ficha("2C", 1,
    "Deite de barriga para baixo e olhe para o chão. Mantenha o peito apoiado e os polegares voltados para cima.",
    ["Erga os braços em diagonal, formando um Y.", "Abaixe e abra os braços em T. Eleve e desça.", "Dobre os cotovelos em W. Eleve e desça de novo."],
    "Não levante o queixo nem compense arqueando as costas.",
    "Pare se sentir dor ou pinçamento no ombro ou tensão no pescoço.",
    "Faça uma elevação menor ou deslize os braços pelo chão, sem dor.",
    ["Segure dois segundos no alto de cada letra. Conte uma repetição por letra: Y, T e W somam três."]);
  viuva("2C", 2, true,
    ["Mantenha os joelhos dobrados e os pés no chão. Sinta as omoplatas se aproximarem.",
     "Estenda as pernas e deixe o quadril no chão. Levante só a parte alta das costas.",
     "Com as pernas estendidas, sustente o peito alto por três segundos antes de voltar."]);
  viuvaUm("2C", 5, true, ["O outro cotovelo ajuda de leve. Compare os lados sem aumentar a amplitude à força."]);

  // 3 • Empurrar
  const erroFlexao = "Evite afundar o quadril, abrir os cotovelos em T ou esticar o pescoço para chegar mais perto.";
  const pareFlexao = "Pare se houver dor no punho, ombro ou cotovelo, ou se o tronco perder o alinhamento.";
  const faciliteFlexao = "Faça a flexão na parede. Aproxime os pés da parede para diminuir o esforço.";
  ficha("3A", 1,
    "De frente para a parede, apoie as mãos à altura do peito, um pouco mais abertas que os ombros. Dê um pequeno passo para trás.",
    ["Mantenha cabeça, tronco e pernas em linha.", "Dobre os cotovelos e aproxime o peito da parede.", "Empurre a parede ao soltar o ar."],
    erroFlexao, pareFlexao, "Chegue mais perto da parede e dobre menos os cotovelos.",
    ["A distância dos pés regula o esforço. Mude essa distância antes da série, nunca no meio da descida."]);
  function flexao(id, n, preparo, dica) {
    ficha(id, n, preparo,
      ["Firme o abdômen e olhe para o chão.", "Desça o peito dobrando os cotovelos para trás.", "Empurre o chão e suba o corpo em bloco."],
      erroFlexao, pareFlexao, faciliteFlexao, [dica]);
  }
  const baseFlexao = "No chão, apoie as mãos um pouco além da largura dos ombros. Estenda as pernas, com as pontas dos pés apoiadas.";
  flexao("3A", 2, "Apoie as mãos e os joelhos no chão. Leve o quadril à frente até alinhar os ombros, quadril e joelhos.",
    "Apoie os joelhos, não as coxas. Conserve o corpo em linha até os joelhos na descida e na subida.");
  flexao("3A", 3, baseFlexao, "Os cotovelos apontam na diagonal para trás. Desça só até onde os ombros e o quadril conseguirem voltar juntos.");
  flexao("3A", 4, baseFlexao, "Segure dois segundos na parte baixa, sem descansar o peito no chão.");
  ficha("3A", 5,
    "Em prancha alta, afaste as mãos além da largura dos ombros e abra os pés para dar estabilidade.",
    ["Leve o peito em direção a uma mão.", "Dobre esse cotovelo e deixe o outro braço se alongar.", "Empurre a mão ativa e volte ao centro."],
    "Evite travar o cotovelo do braço que ajuda ou virar o quadril.",
    pareFlexao, "Aproxime as mãos e distribua mais peso pelo braço auxiliar.",
    ["O braço que dobra é o que trabalha. Conte as repetições de cada lado a partir do centro."]);
  flexao("3A", 6, "Em prancha alta, aproxime um pouco as mãos da linha da cintura. Direcione os dedos para uma posição confortável.",
    "Avance os ombros aos poucos em relação às mãos. Não force a inclinação nem mantenha a posição se os punhos incomodarem.");
  flexao("3A", 7, "Afaste bem os pés. Apoie uma mão sob o peito e mantenha a outra perto do chão para poder se apoiar.",
    "Só tire a mão auxiliar quando controlar toda a descida. Se o tronco girar, volte à flexão com duas mãos.");
  ficha("3B", 1,
    "Apoie as mãos no chão na largura dos ombros, dedos abertos. Com os pés no chão, levante o quadril formando um V invertido.",
    ["Mantenha o quadril alto.", "Leve a cabeça à frente das mãos, sem tocar no chão.", "Empurre o chão e estenda os braços."],
    "Não coloque peso sobre a cabeça nem deixe os cotovelos abrirem para os lados.",
    "Interrompa se sentir tontura, dor ou se não conseguir frear a descida antes de encostar a cabeça.",
    "Afaste os pés das mãos, dobre levemente os joelhos ou faça flexões na parede.",
    ["Faça uma descida curta. Mantenha os pés mais longe das mãos para aliviar a carga.",
     "Aumente a descida sem perder a capacidade de voltar. Não há obrigação de chegar perto do chão.",
     "Pare por um instante na parte baixa, ainda longe do chão.",
     "Conte três segundos para descer e empurre o chão sem dar impulso com as pernas.",
     "Sustente dois segundos embaixo, mantendo espaço entre a cabeça e o chão.",
     meia + " Mantenha a cabeça sempre sem apoio."]);
  ficha("3C", 1,
    "De frente para a parede, apoie palmas e antebraços paralelos, com os cotovelos à frente do peito. Afaste um pouco os pés.",
    ["Mantenha as palmas na parede.", "Estenda os cotovelos e afaste o corpo.", "Volte a encostar os antebraços devagar."],
    "Não force os punhos nem empurre com o quadril.",
    pareFlexao, "Aproxime os pés da parede e faça um movimento curto.",
    ["Só os cotovelos se afastam da parede. As palmas continuam no mesmo lugar."]);
  flexao("3C", 2, "Apoie os joelhos no chão e aproxime as mãos sob o peito. Alinhe o tronco com as coxas.",
    "Forme um pequeno triângulo entre polegares e indicadores se os punhos permitirem. Não é preciso encostar os dedos.");
  flexao("3C", 3, "Apoie as mãos no chão na largura dos ombros, pernas estendidas e pontas dos pés firmes.",
    "Mantenha os cotovelos perto das costelas e desça sem deixar os ombros avançarem para as orelhas.");
  flexao("3C", 4, "Em prancha alta, aproxime as mãos sob o peito. Mantenha os punhos confortáveis e os dedos abertos.",
    "Deixe um triângulo entre os dedos sem forçar o contato. Se os punhos reclamarem, aumente o espaço entre as mãos.");
  ficha("3C", 5,
    "Em prancha baixa, deixe os antebraços paralelos e as palmas no chão. Apoie os joelhos ou os pés, conforme a variação.",
    ["Pressione o chão com as duas palmas.", "Erga os dois cotovelos juntos até estender os braços.", "Devolva os antebraços ao chão com controle."],
    "Não suba um braço de cada vez nem deixe o quadril girar.",
    pareFlexao, "Treine primeiro a extensão dos cotovelos na parede.",
    ["Na esfinge de joelhos, mantenha ombros, quadril e joelhos alinhados.",
     "Mantenha os joelhos fora do chão e o corpo alinhado até os calcanhares."]);

  // 4 • Quadril e posteriores
  const erroPonte = "Não aumente a altura arqueando a lombar. Mantenha os dois lados do quadril nivelados.";
  const parePonte = "Pare se sentir dor nas costas ou no quadril, ou se começar uma cãibra.";
  const facilitePonte = "Aproxime os pés do corpo, apoie os dois e eleve menos o quadril.";
  const movPonte = ["Pressione o chão com os pés.", "Eleve o quadril até alinhar tronco e coxas.", "Desça devagar, sem relaxar de uma vez."];
  const movPonteUm = ["Pressione o chão com o calcanhar de apoio.", "Eleve o quadril sem deixar um lado cair.", "Desça em dois segundos e troque de lado ao fim da série."];
  const meiaPonte = "Suba, desça até a metade e suba outra vez. Volte ao chão para contar uma repetição.";
  ficha("4A", 1, "Deite de costas, dobre os joelhos e apoie os pés perto do quadril. Deixe os braços soltos ao lado do tronco.",
    movPonte, erroPonte, parePonte, facilitePonte,
    ["Mantenha os pés afastados na largura do quadril e aperte os glúteos por dois segundos no alto.",
     "Aproxime os pés entre si e conte três segundos no alto, respirando."]);
  ficha("4A", 3, "Deite de costas, dobre os joelhos e levante um pé, mantendo o joelho livre dobrado. Deixe os braços no chão.",
    movPonteUm, erroPonte, parePonte, facilitePonte,
    ["Deixe a perna livre parada. Não use o joelho elevado para dar impulso.",
     "No alto, segure três segundos com os dois lados da cintura na mesma altura.",
     meiaPonte]);
  const erroStiff = "Não arredonde as costas para alcançar o chão nem transforme a inclinação em agachamento.";
  const pareStiff = "Pare se perder o equilíbrio ou sentir dor em vez de tensão suave atrás da coxa.";
  ficha("4B", 1, "Fique em pé com os pés na largura do quadril, joelhos levemente dobrados e mãos sobre o quadril.",
    ["Empurre o quadril para trás.", "Incline o tronco e mantenha as costas alinhadas.", "Aperte os glúteos e volte a ficar em pé."],
    erroStiff, pareStiff, "Reduza a inclinação e fique perto da parede, com os dois pés firmes.",
    ["Conte três segundos para ir. O peso permanece distribuído pelo pé inteiro."]);
  ficha("4B", 2, "Fique em pé sobre uma perna perto da parede. Mantenha o joelho de apoio levemente dobrado e o olhar à frente no chão.",
    ["Leve o quadril para trás.", "Incline o tronco enquanto a perna livre vai para trás.", "Empurre o chão e volte sem girar o quadril."],
    erroStiff, pareStiff, "Toque a parede e mantenha a ponta do pé livre no chão, mais atrás.",
    ["Apoie os dedos na parede durante a repetição. Mantenha os dois lados da cintura voltados para o chão.",
     "Sem segurar a parede, leve três segundos para descer. O alcance vem do quadril, não da mão.",
     "Estenda os braços à frente e pause dois segundos no ponto mais baixo que conseguir controlar.",
     "Deixe os braços à frente. " + meia]);
  const erroPosterior = "Não deixe os calcanhares escorregarem ou a lombar arquear para ganhar altura.";
  ficha("4C", 1, "Deite de costas e deixe os calcanhares mais longe do quadril que numa ponte comum. Aponte os dedos dos pés para cima.",
    ["Firme os dois calcanhares no chão.", "Eleve o quadril sem arquear as costas.", "Volte devagar e mantenha os pés no lugar."],
    erroPosterior, parePonte, facilitePonte,
    ["Deixe os joelhos parcialmente dobrados. Quanto mais distantes os pés, maior a exigência atrás das coxas."]);
  ficha("4C", 2, "Deite de costas, dobre os joelhos e eleve o quadril com os calcanhares apoiados, pontas dos pés para cima.",
    ["Dê pequenos passos com os calcanhares para longe.", "Mantenha a cintura nivelada.", "Caminhe de volta sem deixar o quadril despencar."],
    erroPosterior, parePonte, "Faça um único passo curto de ida e volta ou mantenha os dois pés parados.",
    ["Afaste os pés em três ou quatro passinhos. A ida e a volta juntas contam como uma repetição."]);
  ficha("4C", 3, "Deite de costas com as pernas quase estendidas, mantendo uma pequena flexão dos joelhos e os calcanhares no chão.",
    ["Pressione os calcanhares no chão.", "Erga o quadril sem dobrar mais os joelhos.", "Abaixe o quadril com controle."],
    erroPosterior, parePonte, facilitePonte,
    ["Uma elevação pequena basta. Mantenha a distância dos calcanhares durante toda a série."]);
  ficha("4C", 4, "Deite de costas com o calcanhar de apoio distante e o joelho quase estendido. Tire o outro pé do chão.",
    movPonteUm, erroPosterior, parePonte, facilitePonte,
    ["Apoie os braços no chão e levante só até onde conseguir manter a cintura nivelada.",
     "Sustente três segundos no alto com um calcanhar só. Mantenha o quadril de frente para o teto."]);

  // 5 • Ombros
  const pareParede = "Pare ao primeiro sinal de escorregamento ou de dor no ombro ou no cotovelo.";
  const faciliteParede = "Aproxime os pés da parede e use uma inclinação menor, em piso seco e firme.";
  const distancias = [
    "Comece com os pés a cerca do comprimento de um pé da parede. Ajuste a distância para não escorregar.",
    "Use dois comprimentos do seu pé apenas como referência. Aumente a distância aos poucos.",
    "Se o piso permitir apoio firme, experimente até três comprimentos do seu pé. Não force a distância."
  ];
  ficha("5A", 1,
    "Fique de lado para a parede. Dobre o cotovelo junto ao tronco e apoie a parte de fora do braço, logo acima do cotovelo.",
    ["Incline o corpo inteiro para a parede.", "Empurre com a lateral do braço.", "Afaste o tronco sem levantar o ombro."],
    "Não empurre com a mão nem desloque o quadril sozinho.",
    pareParede, faciliteParede,
    [...distancias,
     "Pause dois segundos na inclinação, sem deixar o peso cair sobre o cotovelo.",
     "Use uma distância estável. Incline, afaste até a metade, incline de novo e volte. Conte uma repetição."]);
  ficha("5B", 1,
    "De costas para a parede, afaste um pouco os pés dela. Abra os braços na altura dos ombros e dobre os cotovelos.",
    ["Incline o corpo reto para trás.", "Pressione a parede com os cotovelos.", "Leve o tronco para a frente sem dobrar o quadril."],
    "Não empurre com a cabeça nem encolha os ombros.",
    pareParede, faciliteParede,
    [...distancias,
     "Sustente três segundos com os dois cotovelos na parede antes de empurrar.",
     "Use um cotovelo por vez e mantenha o peito de frente. Reduza a distância se começar a girar."]);

  // 6 • Flexão do cotovelo
  const dicasRosca = [
    "Relaxe a perna elevada. Os braços levantam apenas o peso dela, em cerca de três segundos.",
    "Faça a coxa pressionar as mãos para baixo com esforço moderado, cerca de 5 em 10.",
    "Aumente a pressão da coxa para cerca de 7 em 10. Mantenha o movimento suave na ida e na volta.",
    "Faça resistência firme, em torno de 8 em 10. Com os cotovelos em ângulo reto, conte dois segundos.",
    "Use uma mão de cada vez. Resista com a perna em torno de 5 em 10 e reduza a pressão se a pegada falhar."
  ];
  for (const id of ["6A", "6C"]) {
    const pegada = id === "6A" ? "Segure por baixo da coxa com as palmas para cima." : "Segure a coxa pelas laterais, dedos por baixo e polegares apontados para cima.";
    const erro = "Evite balançar o tronco, dobrar os punhos ou ajudar com a própria perna.";
    const alerta = "Pare se perder a estabilidade ou sentir dor no cotovelo ou punho.";
    const facilite = "Sente no chão e faça a rosca com as duas mãos sob a coxa, sem empurrar com a perna.";
    ficha(id, 1, "Apoie as costas na parede, com um pé firme no chão. Dobre o outro joelho. " + pegada,
      ["Aproxime os cotovelos das costelas.", "Dobre os cotovelos para erguer a coxa.", "Freie a descida e alterne a perna de apoio na série seguinte."],
      erro, alerta, facilite, dicasRosca.slice(0, 4));
    ficha(id, 5, "Apoie as costas na parede. Use a mão do lado da perna elevada, " + (id === "6A" ? "palma para cima, sob a coxa." : "polegar para cima e dedos sob a coxa."),
      ["Mantenha o cotovelo junto às costelas.", "Flexione o braço contra a resistência da coxa.", "Volte devagar e repita do outro lado."],
      erro, alerta, facilite, dicasRosca.slice(4));
  }

  // 7 • Tronco
  const erroAbd = "Não arqueie a lombar para chegar mais longe nem prenda a respiração.";
  const alertaAbd = "Encerre a série se a lombar se afastar do chão ou se sentir dor nas costas ou no pescoço.";
  ficha("7A", 1, "Deite de costas. Aponte os braços para o teto e leve os joelhos acima dos quadris com as pernas dobradas.",
    ["Solte o ar e mantenha a lombar apoiada.", "Estenda uma perna e o braço oposto.", "Traga os dois de volta e alterne os lados."],
    erroAbd, alertaAbd, "Deixe os braços quietos e aproxime um calcanhar do chão de cada vez, com o joelho dobrado.",
    ["Leve três segundos para afastar os membros. Conte as repetições de cada lado.",
     "Estenda a perna perto do chão só se o tronco ficar estável. Não há uma altura mínima obrigatória."]);
  ficha("7A", 3,
    "Deite de costas com as pernas dobradas. Traga as costelas em direção ao quadril e eleve um pouco os ombros.",
    ["Mantenha a lombar apoiada.", "Tire os pés do chão sem perder a posição.", "Sustente pelo tempo indicado, sem prender o ar."],
    erroAbd, alertaAbd, "Aproxime os joelhos do peito, baixe a cabeça ou apoie os pés entre tentativas.",
    ["Mantenha os joelhos dobrados e os braços estendidos ao lado das coxas.",
     "Leve os braços na direção das orelhas e estenda as pernas aos poucos. Suba os pés se a lombar começar a arquear."]);
  ficha("7A", 5,
    "Deite de costas e forme uma curva suave: ombros e pés elevados, braços ao lado das orelhas e abdômen firme.",
    ["Balance um pouco em direção aos ombros.", "Volte em direção ao quadril.", "Mantenha a mesma curva durante o balanço."],
    "Evite chutar as pernas, jogar os braços ou rolar sobre o pescoço.",
    "Interrompa se sentir dor ou se precisar dar impulso para continuar.",
    "Sustente a canoa sem balanço, com os joelhos dobrados.",
    ["Cada balanço de ida e volta vale uma repetição. Faça um arco pequeno e contínuo."]);
  const erroLat = "Não afunde o ombro de apoio nem deixe o peito girar para o chão.";
  const alertaLat = "Pare se sentir dor no ombro ou se não conseguir manter o quadril alinhado.";
  const faciliteLat = "Dobre os joelhos, use o antebraço como base e faça sustentações mais curtas.";
  function lateral(n, base, dica, move) {
    ficha("7B", n, "Deite de lado com o cotovelo sob o ombro e o antebraço no chão. " + base,
      move ? ["Empurre o chão com o antebraço.", "Abaixe um pouco o quadril sem desabar.", "Suba até alinhar o corpo e repita."] :
      ["Empurre o chão com o antebraço.", "Erga o quadril e mantenha o peito de frente.", "Sustente respirando, depois troque de lado."],
      erroLat, alertaLat, faciliteLat, [dica]);
  }
  lateral(1, "Dobre os joelhos para trás.", "Sustente uma linha dos ombros até os joelhos. O apoio fica no antebraço e no joelho de baixo.", false);
  lateral(2, "Estenda as pernas e apoie a lateral do pé de baixo.", "Mantenha cabeça, quadril e pés alinhados. O pé de cima pode ficar um pouco à frente para dar estabilidade.", false);
  lateral(3, "Estenda as pernas e tire o quadril do chão.", "Uma descida e uma subida do quadril contam como uma repetição. Faça os dois lados.", true);
  lateral(4, "Estenda as pernas e eleve a de cima depois de estabilizar o tronco.", "Mantenha a perna de cima suspensa, sem trazê-la para a frente nem rodar o pé para o teto.", false);
  lateral(5, "Eleve o quadril e mantenha a perna de cima suspensa.", "Mova o quadril sem embalar a perna livre. Conte cada retorno à linha reta.", true);
  ficha("7C", 1,
    "Deite de costas com os pés no chão, joelhos dobrados e braços estendidos em direção às coxas.",
    ["Solte o ar e aproxime as costelas do quadril.", "Tire os ombros do chão.", "Sustente dois segundos e desenrole devagar."],
    "Não puxe a cabeça para a frente nem tente sentar de uma vez.",
    "Pare se houver dor no pescoço ou nas costas.", "Mantenha as mãos nas coxas e faça uma elevação menor.",
    ["Não precisa tirar a lombar do chão. Preserve um pequeno espaço entre o queixo e o peito."]);
  ficha("7C", 2,
    "Deite de costas. Eleve os joelhos dobrados sobre o quadril e deixe os braços apoiados ao lado do corpo.",
    ["Solte o ar e aproxime os joelhos do tronco.", "Enrole a pelve e tire o quadril um pouco do chão.", "Desça devagar até voltar à posição inicial."],
    "Não balance as pernas nem role sobre o pescoço.",
    "Pare se sentir dor ou não conseguir controlar a descida do quadril.", "Mantenha o quadril no chão e mova só os joelhos.",
    ["O movimento é curto. Pense em aproximar o cós da calça das costelas."]);
  ficha("7C", 3, "Deite de costas com as pernas apontando para o teto e os braços ao lado do corpo.",
    ["Firme o abdômen.", "Baixe as pernas juntas até onde a lombar continuar apoiada.", "Solte o ar e erga as pernas de novo."],
    erroAbd, alertaAbd, "Dobre os joelhos e diminua o arco da descida.",
    ["Controle a descida por três segundos. Não é necessário tocar o chão com os calcanhares."]);
  ficha("7C", 4, "Deite de costas com as pernas estendidas, braços alongados e espaço livre ao redor.",
    ["Solte o ar e eleve o tronco e as pernas.", "Leve as mãos em direção aos pés.", "Abaixe tronco e pernas ao mesmo tempo, sem cair."],
    "Não dê impulso com os braços nem jogue a cabeça para a frente.",
    "Pare se sentir dor nas costas ou se não conseguir frear a descida.", "Dobre os joelhos e alcance as coxas em vez dos pés.",
    ["No canivete, não é preciso tocar os pés. Uma subida seguida do retorno controlado conta como uma repetição."]);
  ficha("7C", 5, "Sente no chão com os joelhos dobrados. Apoie as palmas ao lado do quadril e abra os dedos.",
    ["Pressione o chão e afaste os ombros das orelhas.", "Eleve o quadril e traga os joelhos para perto.", "Tire os pés do chão e sustente respirando."],
    "Não trave a respiração nem balance as pernas para manter o corpo no ar.",
    "Pare se sentir dor no punho, ombro ou cotovelo ou se as mãos perderem apoio.",
    "Deixe um ou os dois calcanhares apoiados e pratique somente elevar o quadril.",
    ["Conte segundos, não repetições. Encerre o tempo quando os pés voltarem ao chão."]);

  // 8 • Panturrilhas e parte da frente da canela
  function panturrilha(id, flex, dicas) {
    const preparo = "De frente para a parede, apoie as mãos e incline o corpo como uma peça única. " +
      (flex ? "Dobre um pouco os joelhos e mantenha esse ângulo." : "Mantenha os joelhos estendidos sem forçar o encaixe.");
    const passos = ["Pressione a frente do pé contra o chão.", "Eleve o calcanhar e pare um instante.", "Desça devagar até o calcanhar tocar o chão."];
    const erro = flex ? "Não estique o joelho ao subir nem deixe o tornozelo tombar para fora." :
      "Não dobre o joelho para ganhar impulso nem deixe o peso ir todo para o dedo mínimo.";
    const alerta = "Pare se perder o apoio dos pés ou sentir dor no tornozelo ou atrás do calcanhar.";
    const facilite = "Fique mais perto da parede e use os dois pés, com uma elevação menor.";
    ficha(id, 1, preparo, passos, erro, alerta, facilite, dicas.slice(0, 1));
    ficha(id, 2, preparo + " Tire um pé do chão.", passos, erro, alerta, facilite, dicas.slice(1));
  }
  const dicasPanturrilha = ["Use os dois pés e erga os calcanhares juntos. Respire durante a pausa de dois segundos embaixo.",
    "Trabalhe uma perna por vez. Troque de lado após terminar as repetições e mantenha o mesmo ritmo.",
    "Conte três segundos embaixo com o calcanhar apoiado. Não force o alongamento."];
  panturrilha("8A", false, [...dicasPanturrilha, "Suba até a metade, desça, suba até o alto e volte ao chão. Essa sequência conta como uma repetição."]);
  panturrilha("8B1", true, dicasPanturrilha);
  ficha("8B2", 1,
    "Encoste as costas na parede, pés paralelos e calcanhares à frente do quadril. Mantenha os joelhos relaxados.",
    ["Deixe os calcanhares apoiados.", "Puxe a frente dos pés em direção às canelas.", "Volte devagar, sem bater os pés."],
    "Não dobre o tronco para a frente nem levante apenas os dedos dos pés.",
    "Pare se sentir dor na canela ou se os calcanhares começarem a deslizar.",
    "Aproxime os calcanhares da parede e reduza a altura da elevação.", distancias);

  root.LASER_TECNICA = Object.freeze({ get: ler });
})(typeof globalThis !== "undefined" ? globalThis : this);
