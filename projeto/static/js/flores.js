
const flores = [
    {
        "id": 88,
        "nome": "Absinto",
        "imagem": "/static/imagens/flores/88.png",
        "significado": "Amargura",
        "historia": "Conhecido pelo sabor extremamente amargo e pelo aroma intenso, o absinto aparece em tradições antigas associado à amargura, à desilusão e a experiências difíceis. Na linguagem das flores, sua presença funciona como uma mensagem direta de desencanto.",
        "combinacoes": "Espora para expressar leveza depois de uma decepção\njacinto para pedir perdão\nbeladona para reforçar uma mensagem de cautela."
    },
    {
        "id": 26,
        "nome": "Açafrão",
        "imagem": "/static/imagens/flores/26.png",
        "significado": "Alegria; Alegria juvenil",
        "historia": "O açafrão está entre as primeiras flores a surgir durante o frio, até mesmo na neve. Suas pétalas coloridas anunciam a chegada da primavera e representam a alegria e a juventude.",
        "combinacoes": "Margarida para o início de um novo ano escolar\nbotão-de-ouro como presente para uma jovem amiga encantadora."
    },
    {
        "id": 61,
        "nome": "Acônito",
        "imagem": "/static/imagens/flores/61.png",
        "significado": "Cavalheirismo",
        "historia": "Também chamado de matalobos, o acônito possui flores imponentes e uma longa reputação ligada a lendas e venenos. No livro, seu significado é cavalheirismo: uma referência à coragem e à nobreza demonstradas diante de situações perigosas. A planta é tóxica, por isso deve ser admirada sem ser ingerida ou manuseada sem cuidado.",
        "combinacoes": "Madressilva para representar devoção\ncornus para afirmar que o amor supera dificuldades\nvisco para desejar proteção."
    },
    {
        "id": 76,
        "nome": "Alecrim",
        "imagem": "/static/imagens/flores/76.png",
        "significado": "Lembrança; Sabedoria",
        "historia": "Desde a Grécia Antiga, o alecrim é associado à memória e à sabedoria. Estudiosos gregos usavam coroas da planta durante os exames para ajudar a recordar seus estudos. Essa associação também aparece em Hamlet, de Shakespeare.",
        "combinacoes": "Açafrão para recordar o passado\nclematis para demonstrar confiança em atividades acadêmicas."
    },
    {
        "id": 4,
        "nome": "Amarílis",
        "imagem": "/static/imagens/flores/4.png",
        "significado": "Orgulho",
        "historia": "Os vitorianos relacionavam a amarílis ao orgulho por causa de seus caules altos e flores grandes, que se destacam acima das outras plantas. Sua resistência também reforça essa associação.",
        "combinacoes": "Hortênsia para representar orgulho e ostentação\nclematis para incentivar alguém a ter orgulho de sua inteligência."
    },
    {
        "id": 69,
        "nome": "Amor-perfeito",
        "imagem": "/static/imagens/flores/69.png",
        "significado": "Você ocupa meus pensamentos",
        "historia": "O amor-perfeito recebeu esse nome por sua associação com pensamentos e lembranças afetuosas. Suas pétalas parecem formar um pequeno rosto, o que ajudou a aproximá-lo da ideia de alguém que permanece nos pensamentos. Na tradição vitoriana, era uma forma delicada de dizer que se pensa constantemente em outra pessoa.",
        "combinacoes": "Não-me-esqueças para reforçar uma lembrança duradoura\nalecrim para simbolizar memória\nlilás para recordar o primeiro amor."
    },
    {
        "id": 5,
        "nome": "Anêmona",
        "imagem": "/static/imagens/flores/5.png",
        "significado": "Amor abandonado",
        "historia": "Na mitologia grega, acredita-se que a anêmona tenha surgido das lágrimas de Afrodite, que chorava a morte de seu amado Adônis. Por isso, a flor passou a representar o amor abandonado.",
        "combinacoes": "Camélia para demonstrar saudade do que poderia ter acontecido\nmil-folhas para ajudar a curar um coração partido."
    },
    {
        "id": 23,
        "nome": "Aquilégia",
        "imagem": "/static/imagens/flores/23.png",
        "significado": "Loucura",
        "historia": "As flores da aquilégia têm esporões que lembram pequenos chapéus ou adereços de bobos da corte. Essa aparência inspirou sua associação com a tolice e a imprudência na linguagem das flores. Em representações cristãs, suas pétalas também foram relacionadas a pombas, mostrando como os significados podem variar conforme a tradição.",
        "combinacoes": "Espora para uma atitude despreocupada\ndatura para alertar sobre decisões imprudentes\ncardo para expressar desaprovação."
    },
    {
        "id": 77,
        "nome": "Arruda",
        "imagem": "/static/imagens/flores/77.png",
        "significado": "Arrependimento",
        "historia": "Embora o nome da planta não tenha relação etimológica com a palavra inglesa associada ao arrependimento, os vitorianos usavam a arruda, de cheiro amargo, para transmitir essa mensagem. Muitas vezes era enviada como aviso ou ameaça, sugerindo que alguém se arrependeria do que fez.",
        "combinacoes": "Jacinto para pedir perdão\nsalgueiro e crisântemo como presente para um amigo que está passando por uma perda."
    },
    {
        "id": 7,
        "nome": "Asfódelo",
        "imagem": "/static/imagens/flores/7.png",
        "significado": "Meus arrependimentos te seguem até o túmulo",
        "historia": "Na mitologia grega, os asfódelos eram associados ao mundo dos mortos. A flor aparece na Odisseia, de Homero, como parte dos campos do submundo, onde ficavam as almas. Essa ligação fez com que representasse arrependimentos que acompanham alguém até o túmulo.",
        "combinacoes": "Cipreste ou calêndula para representar luto e desespero\nalecrim para simbolizar lembrança eterna."
    },
    {
        "id": 8,
        "nome": "Áster",
        "imagem": "/static/imagens/flores/8.png",
        "significado": "Delicadeza",
        "historia": "O significado de delicadeza do áster está relacionado à sua aparência. Suas numerosas pétalas finas e compridas envolvem cuidadosamente o centro amarelo da flor.",
        "combinacoes": "Margarida para presentear uma jovem\nbotão-de-ouro para elogiar o comportamento encantador de alguém."
    },
    {
        "id": 9,
        "nome": "Azálea",
        "imagem": "/static/imagens/flores/9.png",
        "significado": "Fragilidade; Temperança",
        "historia": "A azálea é admirada por suas flores abundantes, mas algumas espécies exigem condições específicas de cultivo e não toleram bem o excesso de água. Na floriografia, essa delicadeza foi relacionada à fragilidade e à necessidade de agir com moderação. Também pode funcionar como um lembrete para ter cuidado em períodos difíceis.",
        "combinacoes": "Floco de neve para oferecer consolo\nurze para desejar proteção\noleandro para reforçar um aviso de cautela."
    },
    {
        "id": 66,
        "nome": "Azeitona",
        "imagem": "/static/imagens/flores/66.png",
        "significado": "Paz",
        "historia": "A expressão oferecer um ramo de oliveira representa uma tentativa de reconciliação e paz. Sua origem está na história bíblica da Arca de Noé, quando uma pomba retornou trazendo um ramo de oliveira, indicando que as águas estavam baixando e que a terra estava próxima.",
        "combinacoes": "Espinheiro e arruda para pedir perdão\nrenda da Rainha Ana como presente de inauguração de uma casa."
    },
        {
        "id": 43,
        "nome": "Azevinho",
        "imagem": "/static/imagens/flores/43.png",
        "significado": "Previsão",
        "historia": "O azevinho mantém suas folhas verdes durante o inverno e produz frutos vermelhos que se destacam na estação fria. Por resistir a condições adversas, tornou-se símbolo de proteção, perseverança e preparação para o futuro. Seus ramos também são tradicionalmente usados em decorações de inverno.",
        "combinacoes": "Visco para representar proteção\ndente-de-leão para falar de desejos e possibilidades futuras\nespinheiro para transmitir esperança."
    },
    {
        "id": 12,
        "nome": "Begônia",
        "imagem": "/static/imagens/flores/12.png",
        "significado": "Retribuir um favor; Aviso",
        "historia": "O botânico francês Charles Plumier deu à begônia esse nome em homenagem a Michel Bégon, político e colecionador de plantas. Na linguagem das flores, ela também pode transmitir um aviso.",
        "combinacoes": "Ervilha-de-cheiro como presente para o anfitrião de uma festa\noleandro para reforçar um aviso de cautela."
    },
    {
        "id": 13,
        "nome": "Beladona",
        "imagem": "/static/imagens/flores/13.png",
        "significado": "Silêncio",
        "historia": "A beladona é uma planta de aparência atraente, mas extremamente tóxica. Seu nome científico, Atropa belladonna, faz referência a Átropos, uma das Parcas da mitologia grega, responsável por cortar o fio da vida. Essa combinação de beleza e perigo explica sua associação simbólica com silêncio, mistério e ameaça.",
        "combinacoes": "Cicuta para uma mensagem sombria\ndedaleira para representar segredos\nlavanda para expressar desconfiança."
    },
    {
        "id": 78,
        "nome": "Boca-de-dragão",
        "imagem": "/static/imagens/flores/78.png",
        "significado": "Presunção",
        "historia": "As flores da boca-de-dragão lembram pequenas bocas que se abrem quando pressionadas lateralmente. Essa aparência curiosa alimentou lendas populares sobre proteção contra falsidade e, na linguagem das flores, contribuiu para sua associação com presunção e orgulho. É uma flor ornamental muito usada em jardins.",
        "combinacoes": "Begônia para transmitir um aviso\ncardo para demonstrar antipatia\ndedaleira para indicar que há algo escondido."
    },
    {
        "id": 15,
        "nome": "Botão-de-ouro",
        "imagem": "/static/imagens/flores/15.png",
        "significado": "Você é radiante de charme",
        "historia": "As flores amarelas e brilhantes do botão-de-ouro chamam a atenção nos campos e jardins. Uma brincadeira popular consiste em aproximá-las do queixo: o reflexo amarelo seria sinal de que a pessoa gosta de manteiga. Na linguagem das flores, a aparência radiante inspirou a mensagem de que alguém é encantador.",
        "combinacoes": "Áster para elogiar a delicadeza\nmargarida para destacar a inocência\ntulipa para acompanhar uma declaração de amor."
    },
    {
        "id": 58,
        "nome": "Calêndula",
        "imagem": "/static/imagens/flores/58.png",
        "significado": "Pesar",
        "historia": "Quando as nuvens se acumulam ou a noite chega, a calêndula se curva e deixa a cabeça pender. Ao se abrir novamente sob a luz do sol, as gotas de orvalho em suas pétalas parecem lágrimas. No México, é usada nas celebrações do Dia dos Mortos, tradição ligada a antigos rituais astecas.",
        "combinacoes": "Salgueiro para indicar tristeza pela perda de alguém querido\narruda para pedir desculpas pela dor causada."
    },
    {
        "id": 16,
        "nome": "Camélia",
        "imagem": "/static/imagens/flores/16.png",
        "significado": "Saudades de você",
        "historia": "A camélia ganhou destaque na cultura europeia no século XIX e ficou especialmente conhecida pela associação com o romance A Dama das Camélias, de Alexandre Dumas Filho. A história de amor marcada pela separação ajudou a aproximar a flor de sentimentos de saudade e lembranças de alguém ausente.",
        "combinacoes": "Anêmona para expressar saudade do que poderia ter sido\norquídea para demonstrar admiração\nhera para representar um vínculo duradouro."
    },
    {
        "id": 19,
        "nome": "Camomila",
        "imagem": "/static/imagens/flores/19.png",
        "significado": "Energia na adversidade",
        "historia": "A camomila é conhecida há séculos por seu uso tradicional em infusões e cuidados caseiros. Sua capacidade de crescer em ambientes variados e sua associação popular com tranquilidade ajudaram a construir o significado de força diante das dificuldades. Na linguagem das flores, representa energia para enfrentar períodos adversos.",
        "combinacoes": "Louro para desejar força para superar obstáculos\nzínia para valorizar uma amizade resistente\nalecrim para oferecer apoio e lembrança."
    },
    {
        "id": 14,
        "nome": "Campainha azul",
        "imagem": "/static/imagens/flores/14.png",
        "significado": "Humildade; Fidelidade",
        "historia": "As flores pendentes em forma de sino parecem inclinar a cabeça, característica que inspirou sua associação com humildade. Em algumas tradições da linguagem das flores, a campainha azul também representa fidelidade e constância, como uma promessa de permanecer ao lado de alguém.",
        "combinacoes": "Íris para reconhecer a sabedoria de alguém\njacinto para pedir perdão com humildade\nhera para reforçar a fidelidade."
    },
    {
        "id": 83,
        "nome": "Cardo",
        "imagem": "/static/imagens/flores/83.png",
        "significado": "Misantropia",
        "historia": "Os espinhos do cardo funcionam como defesa contra animais e fazem a planta parecer difícil de se aproximar. Essa aparência contribuiu para sua associação com misantropia, desconfiança e afastamento das pessoas. Na tradição cristã, cardos e espinhos também aparecem ligados às dificuldades da vida após a expulsão do Éden.",
        "combinacoes": "Alecrim para mostrar que você não esqueceu uma ofensa\namor-perfeito para acompanhar alguém após uma desilusão\nurtiga para expressar ressentimento."
    },
    {
        "id": 64,
        "nome": "Carvalho",
        "imagem": "/static/imagens/flores/64.png",
        "significado": "Bravura",
        "historia": "O carvalho é uma árvore de crescimento lento, madeira resistente e vida longa. Por essas características, foi venerado por diferentes povos europeus e associado à força, à coragem e à estabilidade. Na linguagem das flores, seus ramos podem representar apoio firme e resistência diante de desafios.",
        "combinacoes": "Edelweiss para encorajar alguém a enfrentar um desafio\nnão-me-esqueças para simbolizar um vínculo que resiste à distância\nlouro para celebrar uma conquista."
    },
    {
        "id": 24,
        "nome": "Centáurea",
        "imagem": "/static/imagens/flores/24.png",
        "significado": "Esperança no amor",
        "historia": "Uma tradição popular dizia que um jovem apaixonado deveria usar uma centáurea. Se a flor murchasse rapidamente, seu amor não seria correspondido; se continuasse florescendo, havia esperança de reciprocidade.",
        "combinacoes": "Lilás como presente para um primeiro amor\ndoce William para mostrar que você sempre será verdadeiro."
    },
    {
        "id": 42,
        "nome": "Cicuta",
        "imagem": "/static/imagens/flores/42.png",
        "significado": "Morte",
        "historia": "A cicuta é uma planta altamente venenosa, historicamente associada à morte pela execução de Sócrates na Grécia Antiga. Sua reputação atravessou a literatura e a história, fazendo dela um símbolo de perigo e fim. Por sua toxicidade, não deve ser ingerida nem utilizada em preparações caseiras.",
        "combinacoes": "Cipreste para representar luto\ncalêndula para expressar pesar\nbeladona para compor uma mensagem de perigo e silêncio."
    },
    {
        "id": 27,
        "nome": "Cipreste",
        "imagem": "/static/imagens/flores/27.png",
        "significado": "Morte; Luto",
        "historia": "O cipreste é associado à morte e ao luto desde a Antiguidade e continua sendo frequentemente plantado em cemitérios. Em um mito grego, Ciparisso, tomado pela dor após matar acidentalmente seu cervo de estimação, foi transformado em um cipreste.",
        "combinacoes": "Calêndula e hera para uma amiga enlutada\nflor de laranjeira para indicar devoção eterna a um ente querido falecido."
    },
    {
        "id": 21,
        "nome": "Clematis",
        "imagem": "/static/imagens/flores/21.png",
        "significado": "Criatividade; Inteligência",
        "historia": "A clematis recebeu seu nome em referência à sua habilidade de escalar paredes e treliças. Sua capacidade de encontrar caminhos em terrenos difíceis contribuiu para sua associação com inteligência e engenhosidade.",
        "combinacoes": "Alecrim e trevo como presente de boa sorte antes de um exame\nvisco para mostrar que a inteligência ajudará a superar desafios."
    },
    {
        "id": 59,
        "nome": "Cominho",
        "imagem": "/static/imagens/flores/59.png",
        "significado": "Consolação",
        "historia": "O cominho é uma erva aromática usada há milhares de anos na culinária e em práticas tradicionais. Suas sementes eram valorizadas por seu sabor marcante e por usos populares ligados ao conforto digestivo. Na linguagem simbólica do projeto, pode representar acolhimento e consolo oferecidos em momentos difíceis.",
        "combinacoes": "Camomila para oferecer conforto\ hortelã para transmitir consolo\nalecrim para lembrar que alguém não está sozinho."
    },
    {
        "id": 33,
        "nome": "Cornus",
        "imagem": "/static/imagens/flores/33.png",
        "significado": "Nosso amor superará a adversidade",
        "historia": "O cornus é um arbusto ou pequena árvore ornamental, conhecido por suas flores discretas e brácteas vistosas em algumas espécies. Sua resistência e capacidade de florescer após períodos frios inspiram a ideia de perseverança. Na linguagem das flores, representa a confiança de que o amor pode superar adversidades.",
        "combinacoes": "Espinheiro para demonstrar esperança no relacionamento\nhera para simbolizar fidelidade\nflor de laranjeira para celebrar um amor duradouro."
    },
    {
        "id": 17,
        "nome": "Cravo",
        "imagem": "/static/imagens/flores/17.png",
        "significado": "Amor eterno de mãe; Mágoa",
        "historia": "O cravo é cultivado há séculos e aparece em pinturas, celebrações religiosas e tradições familiares. Uma lenda cristã conta que floresceu onde caíram as lágrimas de Maria durante a crucificação de Jesus. Por isso, algumas tradições o associam ao amor materno, à saudade e à devoção.",
        "combinacoes": "Murta para celebrar o amor familiar\nlírio para representar pureza\ncalêndula para acompanhar uma mensagem de pesar."
    },
    {
        "id": 20,
        "nome": "Crisântemo",
        "imagem": "/static/imagens/flores/20.png",
        "significado": "Condolências",
        "historia": "O crisântemo tem grande importância cultural em países asiáticos e também é associado ao outono em várias regiões. Em partes da Europa, tornou-se comum em arranjos funerários e homenagens aos mortos. Por isso, pode representar lembrança, respeito e conforto durante o luto, embora seus significados variem entre culturas.",
        "combinacoes": "Calêndula para expressar pesar\nsalgueiro para representar tristeza\nalecrim para preservar a lembrança de alguém."
    },
        {
        "id": 29,
        "nome": "Dália",
        "imagem": "/static/imagens/flores/29.png",
        "significado": "Amor eterno; Compromisso",
        "historia": "A dália é originária do México e se destaca pela variedade de formas e cores. Foi levada à Europa no fim do século XVIII e rapidamente se tornou popular em jardins e arranjos. Sua floração vistosa e duradoura inspirou associações com compromisso, dignidade e vínculos que permanecem.",
        "combinacoes": "Murta para representar amor e compromisso\nhera para simbolizar fidelidade\nrosa para declarar afeto."
    },
    {
        "id": 32,
        "nome": "Datura",
        "imagem": "/static/imagens/flores/32.png",
        "significado": "Encantos enganosos",
        "historia": "A datura produz flores grandes, muitas vezes perfumadas, que se abrem principalmente à noite. Apesar da aparência ornamental, várias partes da planta são tóxicas e podem causar intoxicação grave. Seu aspecto misterioso e sua toxicidade contribuíram para associações com encantos enganosos, perigo e sedução que esconde riscos.",
        "combinacoes": "Beladona para reforçar uma mensagem de perigo\nlavanda para expressar desconfiança\ncardo para indicar que a aparência pode enganar."
    },
    {
        "id": 37,
        "nome": "Dedaleira",
        "imagem": "/static/imagens/flores/37.png",
        "significado": "Enigmas; Segredos",
        "historia": "A dedaleira possui flores tubulares que lembram pequenos dedos ou dedais alinhados em uma haste. Seu nome em inglês, foxglove, inspirou lendas sobre raposas e seres encantados que usariam as flores como luvas. A planta contém substâncias tóxicas que afetam o coração, o que reforça sua imagem de beleza misteriosa e perigosa.",
        "combinacoes": "Lavanda para aconselhar alguém a reconsiderar uma escolha\ndatura para alertar sobre falsas aparências\nbeladona para representar segredo e perigo."
    },
    {
        "id": 31,
        "nome": "Dente-de-leão",
        "imagem": "/static/imagens/flores/31.png",
        "significado": "Adivinhação",
        "historia": "O dente-de-leão é conhecido por suas sementes leves, que se espalham com o vento quando a esfera branca amadurece. Esse movimento inspirou brincadeiras e práticas populares de adivinhação, como soprar a flor para imaginar desejos ou prever acontecimentos. Por isso, pode simbolizar esperança, desejo e curiosidade sobre o futuro.",
        "combinacoes": "Trevo para desejar boa sorte\nazevinho para representar preparação\nflor de macieira para expressar preferência."
    },
    {
        "id": 81,
        "nome": "Doce William",
        "imagem": "/static/imagens/flores/81.png",
        "significado": "Galantaria",
        "historia": "A origem do nome é incerta e pode estar ligada a diferentes figuras históricas chamadas William. A flor ficou associada à galanteria, sendo relacionada aos jovens corteses e cavalheiros das histórias populares inglesas.",
        "combinacoes": "Eucalipto para proteger alguém querido em tempos difíceis\nmadressilva para representar compromisso em um relacionamento."
    },
    {
        "id": 34,
        "nome": "Edelweiss",
        "imagem": "/static/imagens/flores/34.png",
        "significado": "Coragem; Audácia",
        "historia": "Como floresce no alto dos Alpes, colher a edelweiss pode ser perigoso. Por isso, conseguir essa flor para alguém amado era considerado uma demonstração de coragem e devoção.",
        "combinacoes": "Lírio e louro para uma amiga que está começando uma nova carreira\ndoce William para demonstrar coragem galante."
    },
    {
        "id": 80,
        "nome": "Ervilha-de-cheiro",
        "imagem": "/static/imagens/flores/80.png",
        "significado": "Obrigado por um momento adorável",
        "historia": "A ervilha-de-cheiro é cultivada principalmente por suas flores delicadas e perfume adocicado. Tornou-se popular em jardins europeus no século XIX e passou a ser usada em pequenos buquês oferecidos após visitas e encontros agradáveis. Na linguagem das flores, representa gratidão pelo prazer de compartilhar um momento.",
        "combinacoes": "Zínia para agradecer uma amizade\norquídea para valorizar a companhia de alguém\nhissopo para desejar bons encontros."
    },
    {
        "id": 39,
        "nome": "Espinheiro",
        "imagem": "/static/imagens/flores/39.png",
        "significado": "Ter esperança",
        "historia": "Na mitologia grega, Himeneu, deus das cerimônias de casamento, carregava um espinheiro considerado sagrado em uma tocha. As noivas da Grécia Antiga também usavam suas flores nos buquês e nos cabelos, associando a planta à esperança no amor.",
        "combinacoes": "Camélia para indicar esperança de que um amor perdido retorne\nflor de laranjeira para mostrar esperança de que o destinatário retribua seu afeto."
    },
    {
        "id": 52,
        "nome": "Espora",
        "imagem": "/static/imagens/flores/52.png",
        "significado": "Leveza",
        "historia": "Conhecida em inglês como larkspur, a espora tem flores delicadas que se elevam em hastes e sementes que lembram a pata de uma cotovia. Sua aparência leve e o movimento das flores ao vento inspiraram associações com descontração e despreocupação. No livro, sua mensagem é ligada à leviandade.",
        "combinacoes": "Protea para lembrar que dias melhores podem chegar\nbegônia para mostrar que um desentendimento ficou para trás\naquilégia para representar brincadeira e falta de seriedade."
    },
    {
        "id": 35,
        "nome": "Eucalipto",
        "imagem": "/static/imagens/flores/35.png",
        "significado": "Proteção",
        "historia": "Originário principalmente da Austrália, o eucalipto reúne espécies conhecidas pelo aroma das folhas e pelo crescimento vigoroso. Em diferentes culturas, seus ramos perfumados são usados em ambientes e arranjos, o que favoreceu sua associação simbólica com proteção e cuidado. Seu significado no projeto destaca a ideia de oferecer abrigo a alguém.",
        "combinacoes": "Renda da Rainha Ana para representar acolhimento\nvisco para desejar proteção\nmurta para demonstrar cuidado com a família."
    },
    {
        "id": 79,
        "nome": "Floco de neve",
        "imagem": "/static/imagens/flores/79.png",
        "significado": "Consolação; Esperança",
        "historia": "O floco de neve é uma das flores que podem surgir ainda no inverno, atravessando o frio antes da chegada da primavera. Sua floração precoce tornou-se imagem de esperança e renovação depois de um período difícil. Na linguagem das flores, transmite consolo e a promessa de dias melhores.",
        "combinacoes": "Calêndula para reconhecer a tristeza\nlírio-do-vale para anunciar o retorno da felicidade\ncamomila para oferecer força."
    },
    {
        "id": 67,
        "nome": "Flor de laranjeira",
        "imagem": "/static/imagens/flores/67.png",
        "significado": "Amor eterno",
        "historia": "As flores brancas e perfumadas da laranjeira são tradicionalmente associadas à pureza e ao casamento. A rainha Vitória usou flores de laranjeira em seu casamento com o príncipe Albert, ajudando a popularizar o costume entre noivas vitorianas. Desde então, a flor passou a representar união e amor duradouro.",
        "combinacoes": "Murta para celebrar o casamento\nhera para simbolizar fidelidade\ncornus para afirmar que o amor resistirá às dificuldades."
    },
    {
        "id": 6,
        "nome": "Flor de macieira",
        "imagem": "/static/imagens/flores/6.png",
        "significado": "Preferência",
        "historia": "A associação da maçã à preferência vem do mito da Maçã de Ouro da Discórdia. Éris lançou uma maçã em uma cerimônia, e Hera, Atena e Afrodite disputaram o título de mais bela. Páris escolheu Afrodite, decisão que contribuiu para a Guerra de Troia.",
        "combinacoes": "Amor-perfeito para mostrar que você está pensando no destinatário\nzínia para presentear uma melhor amiga."
    },
    {
        "id": 2,
        "nome": "Girassol",
        "imagem": "/static/imagens/flores/2.png",
        "significado": "Falsas riquezas",
        "historia": "Na história do livro, os incas associavam o girassol ao deus Sol. Os conquistadores espanhóis confundiram campos de girassóis com tesouros de ouro, originando a ideia de falsas riquezas.",
        "combinacoes": "Lavanda para indicar desconfiança em um parceiro de negócios."
    },
    {
        "id": 38,
        "nome": "Gladíolo",
        "imagem": "/static/imagens/flores/38.png",
        "significado": "Você perfura meu coração",
        "historia": "O nome gladíolo vem do latim gladius, que significa espada. Suas folhas compridas e pontiagudas lembram lâminas, origem do apelido lírio-espada. Na linguagem das flores, essa forma inspirou a mensagem intensa de que alguém perfura o coração, especialmente em situações de amor não correspondido ou sofrimento afetivo.",
        "combinacoes": "Mil-folhas para ajudar a curar um coração partido\nanêmona e narciso para representar amor não correspondido\ncalêndula para acompanhar alguém em luto."
    },
        {
        "id": 10,
        "nome": "Hálito de bebê",
        "imagem": "/static/imagens/flores/10.png",
        "significado": "Pureza; Inocência",
        "historia": "A gipsofila recebeu o nome popular de hálito de bebê por suas pequenas flores e aparência delicada. No fim do século XIX, passou a ser usada com frequência em buquês de casamento, nos quais lembra a renda de um véu. Também aparece em arranjos para celebrar o nascimento de uma criança, reforçando os sentidos de pureza e inocência.",
        "combinacoes": "Lírio para presentear novos pais\nrenda da Rainha Ana para agradecer a alguém que protege uma criança\nrosa branca para representar pureza."
    },
    {
        "id": 41,
        "nome": "Heléboro",
        "imagem": "/static/imagens/flores/41.png",
        "significado": "Venceremos o escândalo e a calúnia",
        "historia": "O heléboro é uma planta resistente, conhecida por florescer durante o inverno. Sua capacidade de sobreviver ao frio e florescer em condições difíceis inspirou associações com perseverança e superação. Em tradições antigas, também foi relacionado a práticas medicinais e histórias de proteção.",
        "combinacoes": "Hera para representar fidelidade diante de dificuldades\nlouro para simbolizar vitória sobre obstáculos\nvisco para desejar proteção."
    },
    {
        "id": 49,
        "nome": "Hera",
        "imagem": "/static/imagens/flores/49.png",
        "significado": "Fidelidade; Apego",
        "historia": "A hera é uma planta trepadeira que se prende firmemente a paredes, árvores e outras superfícies. Essa característica fez com que fosse associada à fidelidade, ao apego e aos relacionamentos duradouros. Na Antiguidade, também era relacionada a divindades e celebrações.",
        "combinacoes": "Dália para representar um relacionamento duradouro\nheléboro para afirmar que nada ficará entre o casal\nflor de laranjeira para simbolizar amor eterno."
    },
    {
        "id": 50,
        "nome": "Hissopo",
        "imagem": "/static/imagens/flores/50.png",
        "significado": "Sacrifício",
        "historia": "O hissopo é uma planta aromática mencionada em textos religiosos antigos e associada a rituais de purificação. Seu uso simbólico atravessou diferentes tradições, aproximando a planta de ideias de sacrifício, limpeza espiritual e renovação.",
        "combinacoes": "Ervilha-de-cheiro para agradecer um momento especial\nalecrim para representar lembrança e dedicação\nlírio para simbolizar pureza."
    },
    {
        "id": 51,
        "nome": "Hortênsia",
        "imagem": "/static/imagens/flores/51.png",
        "significado": "Orgulho; Ostentação",
        "historia": "A hortênsia produz grandes conjuntos de flores que chamam a atenção pela forma arredondada e pelas cores variadas. Sua aparência volumosa contribuiu para associações com orgulho e ostentação na linguagem das flores.",
        "combinacoes": "Amarílis para reforçar o orgulho\nmagnólia para representar dignidade\ncardo para expressar desaprovação."
    },
    {
        "id": 53,
        "nome": "Íris",
        "imagem": "/static/imagens/flores/53.png",
        "significado": "Sabedoria; Fé",
        "historia": "A íris recebeu o nome da deusa grega do arco-íris, mensageira dos deuses. Suas flores apresentam diversas cores e formas, sendo associadas à comunicação, à sabedoria e à fé. Em algumas tradições, também representa esperança e boas notícias.",
        "combinacoes": "Passiflora para reforçar a fé\njasmim para demonstrar admiração pela bondade de alguém\ncampainha azul para reconhecer a sabedoria."
    },
    {
        "id": 54,
        "nome": "Jacinto",
        "imagem": "/static/imagens/flores/54.png",
        "significado": "Perdão; Tristeza",
        "historia": "Na mitologia grega, Jacinto era um jovem amado pelo deus Apolo. Após sua morte acidental, uma flor nasceu do sangue derramado, recebendo seu nome. Por isso, o jacinto foi associado à tristeza, à lembrança e também ao pedido de perdão.",
        "combinacoes": "Arruda para pedir desculpas\npeônia para demonstrar timidez ao se reconciliar\ncalêndula para expressar pesar."
    },
    {
        "id": 55,
        "nome": "Jasmim",
        "imagem": "/static/imagens/flores/55.png",
        "significado": "Amabilidade; Alegria",
        "historia": "O jasmim é conhecido por suas flores delicadas e perfume marcante. Em diferentes culturas, é utilizado em celebrações, cerimônias e decorações. Seu aroma agradável contribuiu para sua associação com alegria, gentileza e carinho.",
        "combinacoes": "Íris para admirar a força de uma amiga\naçafrão para representar uma pessoa gentil e generosa\nzínia para celebrar uma amizade alegre."
    },
    {
        "id": 56,
        "nome": "Lavanda",
        "imagem": "/static/imagens/flores/56.png",
        "significado": "Desconfiança",
        "historia": "A lavanda é conhecida por seu perfume e por seu uso tradicional em sachês, banhos e produtos aromáticos. Apesar de sua associação moderna com calma e tranquilidade, na linguagem vitoriana das flores também podia transmitir desconfiança e cautela.",
        "combinacoes": "Oleandro para aconselhar cuidado\nbeladona para reforçar uma mensagem de segredo\ndatura para alertar sobre falsas aparências."
    },
    {
        "id": 57,
        "nome": "Lilás",
        "imagem": "/static/imagens/flores/57.png",
        "significado": "Primeiro amor; Reminiscência",
        "historia": "Na mitologia grega, a ninfa Syringa foi transformada em um arbusto de lilás para escapar do deus Pã. Na era vitoriana, a flor também era associada à lembrança do primeiro amor e à nostalgia. Viúvas podiam utilizá-la para recordar pessoas queridas.",
        "combinacoes": "Acônito para representar um amor verdadeiro\nmargarida e áster para simbolizar a inocência do primeiro amor\ntulipa para acompanhar uma declaração amorosa."
    },
    {
        "id": 58,
        "nome": "Lírio",
        "imagem": "/static/imagens/flores/58.png",
        "significado": "Pureza; Majestade",
        "historia": "O lírio aparece em diversas tradições religiosas e artísticas como símbolo de pureza e nobreza. Na arte cristã, é frequentemente associado à Virgem Maria. Sua forma elegante e suas pétalas destacadas também contribuíram para sua ligação com majestade e respeito.",
        "combinacoes": "Hálito de bebê para celebrar o nascimento de uma criança\nmagnólia para demonstrar respeito\nlouro para desejar sucesso."
    },
    {
        "id": 59,
        "nome": "Lírio-do-vale",
        "imagem": "/static/imagens/flores/59.png",
        "significado": "Retorno da felicidade",
        "historia": "Uma lenda cristã conta que lírios-do-vale surgiram das lágrimas de São Leonardo durante sua luta contra um dragão. A flor também aparece em tradições europeias como sinal de primavera e renovação, sendo associada ao retorno da felicidade.",
        "combinacoes": "Protea para transformar uma situação ruim em algo positivo\nmil-folhas para acalmar um coração partido\nfloco de neve para anunciar dias melhores."
    },
    {
        "id": 60,
        "nome": "Louro",
        "imagem": "/static/imagens/flores/60.png",
        "significado": "Glória; Vitória; Sucesso",
        "historia": "Na mitologia grega, Dafne foi transformada em um loureiro para escapar de Apolo. O deus passou a usar uma coroa feita de seus ramos, tradição que se espalhou como símbolo de vitória e reconhecimento. Na Antiguidade, coroas de louro eram oferecidas a poetas, atletas e guerreiros vitoriosos.",
        "combinacoes": "Carvalho e edelweiss para representar bravura\ncamomila para transmitir energia diante das dificuldades."
    },
    {
        "id": 44,
        "nome": "Madressilva",
        "imagem": "/static/imagens/flores/44.png",
        "significado": "Devoção",
        "historia": "A madressilva é uma trepadeira que se enrola em suportes e pode crescer envolvendo outras plantas. Sua forma de crescimento inspirou associações com laços afetivos, devoção e união. Seu perfume também é frequentemente relacionado a lembranças e encontros amorosos.",
        "combinacoes": "Acônito para representar cavalheirismo\nprímula para demonstrar carinho ao conhecer a família de alguém\nhera para simbolizar fidelidade."
    },
    {
        "id": 57,
        "nome": "Magnólia",
        "imagem": "/static/imagens/flores/57.png",
        "significado": "Dignidade",
        "historia": "As magnólias estão entre as linhagens mais antigas de plantas com flores ainda existentes. Suas flores grandes e vistosas aparecem em árvores e arbustos que podem viver por muitos anos. A aparência nobre e a resistência da planta ajudaram a consolidar sua associação com dignidade e respeito.",
        "combinacoes": "Orquídea para demonstrar admiração\nlouro para celebrar uma conquista\ncamélia para homenagear alguém especial."
    },
    {
        "id": 11,
        "nome": "Manjericão",
        "imagem": "/static/imagens/flores/11.png",
        "significado": "Ódio",
        "historia": "O manjericão é uma erva aromática muito usada na culinária mediterrânea e asiática. Seu nome tem origem no grego basilikón, relacionado à realeza, mas antigas crenças europeias também o associaram a sentimentos intensos e até hostis. Na linguagem das flores do livro, representa ódio, uma mensagem bem diferente de seu uso cotidiano como tempero.",
        "combinacoes": "Absinto para expressar amargura\nurtiga para demonstrar ressentimento\nlavanda para indicar desconfiança."
    },
    {
        "id": 30,
        "nome": "Margarida",
        "imagem": "/static/imagens/flores/30.png",
        "significado": "Inocência; Infância; Pureza",
        "historia": "A margarida é encontrada em diversas tradições europeias e aparece ligada à inocência, à infância e à pureza. Seu centro amarelo cercado por pétalas claras inspirou imagens de simplicidade e espontaneidade. Também é conhecida por brincadeiras populares de retirar suas pétalas para tentar descobrir se alguém corresponde a um sentimento amoroso.",
        "combinacoes": "Hálito de bebê para celebrar a infância\náster para presentear uma jovem\nbotão-de-ouro para elogiar o charme de alguém."
    },
    {
        "id": 89,
        "nome": "Mil-folhas",
        "imagem": "/static/imagens/flores/89.png",
        "significado": "Cura para um coração partido",
        "historia": "A mil-folhas, ou mil-folhas-comum, tem uma longa história de uso medicinal tradicional. Segundo a mitologia, o herói Aquiles teria utilizado a planta para tratar ferimentos de seus soldados, origem de seu nome científico Achillea. Essa associação com o cuidado de feridas inspirou seu significado de cura para um coração partido.",
        "combinacoes": "Anêmona para consolar alguém após uma perda amorosa\nespinheiro para transmitir esperança\nprotea para anunciar transformação e recuperação."
    },
    {
        "id": 62,
        "nome": "Murta",
        "imagem": "/static/imagens/flores/62.png",
        "significado": "Amor",
        "historia": "A murta é um arbusto aromático associado desde a Antiguidade a Afrodite, deusa grega do amor, e a divindades relacionadas à beleza e à fertilidade. Seus ramos perfumados foram usados em coroas e celebrações matrimoniais. Por essa tradição, tornou-se um símbolo de amor e união duradoura.",
        "combinacoes": "Dália para representar compromisso\nflor de laranjeira para celebrar o casamento\nhera para simbolizar fidelidade."
    },
    {
        "id": 36,
        "nome": "Não-me-esqueças",
        "imagem": "/static/imagens/flores/36.png",
        "significado": "Não me esqueça",
        "historia": "O nome da flor vem de um conto popular alemão sobre um casal apaixonado. Ao tentar colher flores azuis para sua amada, o jovem caiu em um rio e, levado pela correnteza, lançou as flores para ela gritando para que não o esquecesse.",
        "combinacoes": "Zínia para uma amiga que está se mudando\nespora para dizer 'lembre-se dos bons tempos'\ncarvalho para um relacionamento à distância."
    },
    {
        "id": 28,
        "nome": "Narciso",
        "imagem": "/static/imagens/flores/28.png",
        "significado": "Amor não correspondido",
        "historia": "Na mitologia grega, Narciso era um jovem caçador que se apaixonou pelo próprio reflexo na água. Incapaz de abandonar sua imagem, acabou morrendo, e um narciso floresceu para marcar seu túmulo.",
        "combinacoes": "Trevo para demonstrar esperança de mudança\nervilha-de-cheiro para indicar que está desistindo de um romance mal-sucedido."
    },
    {
        "id": 65,
        "nome": "Oleandro",
        "imagem": "/static/imagens/flores/65.png",
        "significado": "Cuidado",
        "historia": "O oleandro é um arbusto ornamental de flores vistosas, mas todas as partes da planta contêm substâncias tóxicas. Sua beleza acompanhada de perigo fez com que fosse associado à cautela na linguagem das flores. O significado funciona como um aviso para avaliar riscos antes de tomar decisões.",
        "combinacoes": "Azálea para alertar sobre uma escolha delicada\ngirassol para advertir contra uma decisão financeira arriscada\nlavanda para expressar desconfiança."
    },
    {
        "id": 68,
        "nome": "Orquídea",
        "imagem": "/static/imagens/flores/68.png",
        "significado": "Elegância; Beleza",
        "historia": "As pétalas coloridas, delicadas e bem formadas da orquídea evocam elegância e beleza. Na era vitoriana, a flor tornou-se um luxo exótico, pois era cara e acessível principalmente às pessoas ricas.",
        "combinacoes": "Camélia para uma amiga de quem você sente falta\nmagnólia como presente para alguém que você admira."
    },
    {
        "id": 73,
        "nome": "Papoula",
        "imagem": "/static/imagens/flores/73.png",
        "significado": "Sono eterno",
        "historia": "A papoula é conhecida por suas flores delicadas e por sementes muito pequenas. Algumas espécies, como a papoula-do-ópio, contêm substâncias com efeitos sedativos, enquanto a papoula-vermelha se tornou símbolo de memória dos mortos em guerras, especialmente após a Primeira Guerra Mundial. Por isso, pode representar sono, consolo, lembrança e luto, conforme a tradição.",
        "combinacoes": "Cipreste para expressar luto\ncalêndula para acompanhar uma mensagem de pesar\nnão-me-esqueças para preservar a memória de alguém."
    },
    {
        "id": 70,
        "nome": "Passiflora",
        "imagem": "/static/imagens/flores/70.png",
        "significado": "Fé",
        "historia": "A passiflora, também chamada flor-da-paixão, recebeu esse nome de missionários cristãos que interpretaram partes de sua estrutura como símbolos da Paixão de Cristo. Os filamentos foram associados à coroa de espinhos, e outras partes da flor, aos elementos da crucificação. Essa leitura religiosa ajudou a aproximá-la de significados ligados à fé e à perseverança.",
        "combinacoes": "Íris para representar fé\nespinheiro para transmitir esperança\nhortelã para oferecer consolo em tempos difíceis."
    },
    {
        "id": 71,
        "nome": "Peônia",
        "imagem": "/static/imagens/flores/71.png",
        "significado": "Timidez",
        "historia": "A peônia é cultivada há séculos na Ásia e na Europa, tanto por suas flores volumosas quanto por seu valor ornamental. Em diferentes tradições, foi associada à honra, à prosperidade e ao romance. Na floriografia vitoriana, porém, seu significado mais conhecido é a timidez, como se a flor exuberante escondesse um sentimento reservado.",
        "combinacoes": "Jacinto para pedir perdão com delicadeza\nvioleta para representar modéstia\nrosa para expressar afeto."
    },
    {
        "id": 72,
        "nome": "Petúnia",
        "imagem": "/static/imagens/flores/72.png",
        "significado": "Raiva; Ressentimento",
        "historia": "A petúnia é uma planta ornamental conhecida por florescer abundantemente durante períodos quentes. Apesar de sua aparência alegre, na linguagem das flores apresentada no livro ela representa raiva e ressentimento. A associação pode ser entendida como uma mensagem de descontentamento que contrasta com a aparência vistosa da planta.",
        "combinacoes": "Absinto para expressar amargura\narruda para indicar arrependimento\nalecrim para mostrar que uma ofensa não foi esquecida."
    },
    {
        "id": 25,
        "nome": "Prímula",
        "imagem": "/static/imagens/flores/25.png",
        "significado": "Graça vencedora",
        "historia": "A prímula floresce no início da primavera e seu nome está ligado à ideia de primeira flor. Uma lenda europeia conta que as chaves de São Pedro caíram do céu e deram origem a um conjunto de flores douradas, motivo pelo qual algumas espécies são chamadas de flores-chave. Na floriografia, sua mensagem é graça vencedora.",
        "combinacoes": "Espinheiro para desejar esperança em uma nova fase\nmadressilva para demonstrar carinho ao conhecer a família de alguém\naçafrão para celebrar um começo."
    },
    {
        "id": 74,
        "nome": "Protea",
        "imagem": "/static/imagens/flores/74.png",
        "significado": "Transformação",
        "historia": "A protea recebeu o nome de Proteu, personagem da mitologia grega capaz de mudar de forma. A grande variedade de formatos e cores das espécies reforça essa ligação com transformação e adaptação. Por isso, tornou-se um símbolo de mudança, renovação e capacidade de atravessar fases diferentes da vida.",
        "combinacoes": "Mil-folhas para representar recuperação\nespora para anunciar dias melhores\nlouro para celebrar uma transformação bem-sucedida."
    },
    {
        "id": 75,
        "nome": "Renda da Rainha Ana",
        "imagem": "/static/imagens/flores/75.png",
        "significado": "Santuário",
        "historia": "A renda da Rainha Ana é uma planta silvestre cujas pequenas flores brancas formam uma estrutura delicada semelhante a uma renda. Suas folhas finamente divididas e a forma de ninho de sua inflorescência inspiraram associações com abrigo e proteção. Na linguagem das flores, representa um lugar seguro e acolhedor.",
        "combinacoes": "Taboa para presentear alguém que está se mudando\nflor de macieira para celebrar uma casa nova\nhálito de bebê para agradecer o cuidado com uma criança."
    },
    {
        "id": 63,
        "nome": "Rosa",
        "imagem": "/static/imagens/flores/63.png",
        "significado": "Amor; Beleza",
        "historia": "A rosa é uma das flores mais antigas e conhecidas como símbolo de amor. Na mitologia grega, foi associada a Afrodite, deusa do amor e da beleza. Suas diferentes cores também passaram a transmitir mensagens variadas, como paixão, amizade, pureza e respeito.",
        "combinacoes": "Murta para representar amor duradouro\nlírio para simbolizar pureza\ncamélia para expressar saudade."
    },
    {
        "id": 40,
        "nome": "Salgueiro",
        "imagem": "/static/imagens/flores/40.png",
        "significado": "Tristeza",
        "historia": "Os ramos pendentes do salgueiro parecem formar uma árvore que chora, característica que inspirou sua associação com tristeza e luto. Sua imagem aparece em poemas e obras literárias como símbolo de saudade e sofrimento.",
        "combinacoes": "Calêndula para expressar pesar\ncrisântemo para oferecer condolências\nalecrim para preservar a lembrança de alguém."
    },
    {
        "id": 84,
        "nome": "Sapatinho-de-senhora",
        "imagem": "/static/imagens/flores/84.png",
        "significado": "Capricho",
        "historia": "O sapatinho-de-senhora é uma orquídea conhecida pelo formato curioso de sua flor, que lembra um pequeno sapato. Algumas espécies são difíceis de cultivar e exigem condições específicas, o que contribuiu para sua associação com capricho e exigência.",
        "combinacoes": "Espinheiro para desejar um bom resultado\nboca-de-dragão para encorajar alguém em uma situação imprevisível."
    },
    {
        "id": 85,
        "nome": "Taboa",
        "imagem": "/static/imagens/flores/85.png",
        "significado": "Prosperidade",
        "historia": "A taboa cresce em áreas alagadas e é reconhecida por suas hastes altas e espigas marrons. Por ser uma planta resistente e útil em diferentes atividades humanas, pode ser associada à prosperidade, à estabilidade e à capacidade de aproveitar os recursos disponíveis.",
        "combinacoes": "Renda da Rainha Ana para desejar proteção no novo lar\ntrigo para representar abundância\n trevo para desejar boa sorte."
    },
    {
        "id": 86,
        "nome": "Tanásia",
        "imagem": "/static/imagens/flores/86.png",
        "significado": "Resistência",
        "historia": "A tanásia é uma planta de flores amarelas pequenas, tradicionalmente utilizada em jardins e em práticas populares. Seu nome está relacionado à palavra grega athanasia, que significa imortalidade. Essa origem contribuiu para sua associação com resistência e longevidade.",
        "combinacoes": "Carvalho para representar força\nlouro para celebrar a vitória\nalecrim para simbolizar lembrança duradoura."
    },
    {
        "id": 87,
        "nome": "Trevo",
        "imagem": "/static/imagens/flores/87.png",
        "significado": "Boa sorte",
        "historia": "O trevo é associado à sorte, especialmente quando apresenta quatro folhas. Na tradição irlandesa, o trevo de três folhas também foi utilizado por São Patrício para explicar a Santíssima Trindade. Com o tempo, encontrar um trevo de quatro folhas tornou-se sinal de boa fortuna.",
        "combinacoes": "Urze e trigo para desejar sucesso em um novo negócio\nflor de macieira e dente-de-leão para representar desejos que se realizam."
    },
    {
        "id": 90,
        "nome": "Trigo",
        "imagem": "/static/imagens/flores/90.png",
        "significado": "Abundância",
        "historia": "O trigo é uma das plantas cultivadas mais antigas do mundo e está ligado à alimentação e à sobrevivência de diversas civilizações. Suas espigas cheias de grãos simbolizam colheita, fartura e prosperidade.",
        "combinacoes": "Trevo para desejar boa sorte\n taboa para representar prosperidade\nflor de macieira para celebrar novos começos."
    },
    {
        "id": 91,
        "nome": "Tulipa",
        "imagem": "/static/imagens/flores/91.png",
        "significado": "Declaração de amor",
        "historia": "A tulipa tornou-se especialmente popular na Europa durante o século XVII, quando a chamada tulipomania tomou conta dos Países Baixos. Sua beleza e raridade fizeram com que fosse associada ao amor e à declaração de sentimentos.",
        "combinacoes": "Lilás para representar o primeiro amor\nbotão-de-ouro para elogiar o charme de alguém\nrosa para declarar paixão."
    },
    {
        "id": 92,
        "nome": "Urtiga",
        "imagem": "/static/imagens/flores/92.png",
        "significado": "Crueldade",
        "historia": "A urtiga é conhecida pelos pelos que causam irritação e ardência ao entrar em contato com a pele. Essa característica inspirou sua associação com crueldade, ressentimento e sentimentos que machucam.",
        "combinacoes": "Cardo para expressar antipatia\npetúnia para demonstrar ressentimento\nabsinto para representar amargura."
    },
    {
        "id": 93,
        "nome": "Urze",
        "imagem": "/static/imagens/flores/93.png",
        "significado": "Proteção",
        "historia": "A urze é uma planta resistente que cresce em terrenos difíceis, como charnecas e regiões montanhosas. Sua capacidade de sobreviver em ambientes pouco favoráveis ajudou a associá-la à proteção, à resistência e à boa sorte.",
        "combinacoes": "Trevo para desejar sorte\nvisco para representar proteção\ncarvalho para simbolizar força."
    },
    {
        "id": 94,
        "nome": "Violeta",
        "imagem": "/static/imagens/flores/94.png",
        "significado": "Modéstia",
        "historia": "A violeta é uma flor pequena que costuma crescer próxima ao solo, muitas vezes escondida entre folhas. Essa aparência discreta inspirou sua associação com modéstia, humildade e simplicidade. Também aparece em diversas histórias e tradições ligadas à fidelidade.",
        "combinacoes": "Peônia para representar timidez\ncampainha azul para simbolizar humildade\nhera para demonstrar fidelidade."
    },
    {
        "id": 95,
        "nome": "Visco",
        "imagem": "/static/imagens/flores/95.png",
        "significado": "Proteção",
        "historia": "O visco é uma planta que cresce sobre árvores e permaneceu associado a tradições antigas de proteção e boa sorte. Em algumas culturas europeias, seus ramos eram considerados especiais e utilizados em celebrações de inverno. O costume de beijar alguém sob o visco também se popularizou como símbolo de afeto.",
        "combinacoes": "Azevinho para desejar proteção\nhera para representar fidelidade\nmadressilva para demonstrar devoção."
    },
    {
        "id": 89,
        "nome": "Zínia",
        "imagem": "/static/imagens/flores/89.png",
        "significado": "Amizade eterna",
        "historia": "A zínia é uma flor resistente e fácil de cultivar, que pode produzir sementes capazes de gerar novas plantas. Essa capacidade de florescer novamente ajudou a associá-la à amizade duradoura e aos laços que permanecem mesmo com a distância.",
        "combinacoes": "Jasmim para representar uma amizade alegre\ncamomila para simbolizar uma amizade que supera dificuldades\nervilha-de-cheiro para agradecer a companhia de alguém."
    }
];


const categoriasFlores = {
    "Desculpas e perdão": [
        "Asfódelo",
        "Campainha azul",
        "Aquilégia",
        "Dedaleira",
        "Jacinto",
        "Hera",
        "Espora",
        "Calêndula",
        "Azeitona",
        "Peônia",
        "Protea",
        "Arruda",
        "Rua",
        "Boca-de-leão",
        "Girassol"
    ],

    "Encorajamento": [
        "Amarílis",
        "Camomila",
        "Clematis",
        "Trevo",
        "Açafrão",
        "Cornus",
        "Edelweiss",
        "Espinheiro",
        "Urze",
        "Mesclado",
        "Heléboro",
        "Azevinho",
        "Íris",
        "Espora",
        "Louro",
        "Lírio do Vale",
        "Magnólia",
        "Cominho",
        "Como",
        "Visco",
        "Acônito",
        "Monkshood",
        "Carvalho",
        "Amor-perfeito",
        "Maracujá",
        "Renda da Rainha Ana",
        "Alecrim",
        "Floco de neve",
        "Mil-folhas"
    ],

    "Fé e espiritualidade": [
        "Hálito do bebê",
        "Campainha azul",
        "Cravo",
        "Camomila",
        "Prímula",
        "Dente-de-leão",
        "Samambaia",
        "Íris",
        "Maracujá"
    ],

    "Amizade": [
        "Flor de macieira",
        "Áster",
        "Campainha azul",
        "Botão-de-ouro",
        "Camélia",
        "Taboa",
        "Clematis",
        "Prímula",
        "Açafrão",
        "Edelweiss",
        "Eucalipto",
        "Não-me-esqueças",
        "Espinheiro",
        "Urze",
        "Mesclado",
        "Heléboro",
        "Madressilva",
        "Hissopo",
        "Íris",
        "Hera",
        "Jasmim",
        "Espora",
        "Louro",
        "Lírio",
        "Lírio do Vale",
        "Magnólia",
        "Cominho",
        "Como",
        "Visco",
        "Acônito",
        "Monkshood",
        "Carvalho",
        "Azeitona",
        "Orquídea",
        "Amor-perfeito",
        "Alecrim",
        "Ervilha-de-cheiro",
        "Doce William",
        "Violeta",
        "Zínia",
        "Zinnia"
    ],

    "Gratidão": [
        "Begônia",
        "Madressilva",
        "Íris",
        "Lírio",
        "Carvalho",
        "Ervilha-de-cheiro",
        "Violeta",
        "Trigo",
        "Zínia",
        "Zinnia"
    ],

    "Luto e simpatia": [
        "Asfódelo",
        "Azaleia",
        "Azálea",
        "Cravo",
        "Camomila",
        "Crisântemo",
        "Cipreste",
        "Não-me-esqueças",
        "Gladíolo",
        "Espinheiro",
        "Cicuta",
        "Lírio do Vale",
        "Calêndula",
        "Cominho",
        "Como",
        "Amor-perfeito",
        "Papoula",
        "Floco de neve",
        "Salgueiro",
        "Mil-folhas"
    ],

    "Desgosto": [
        "Anêmona",
        "Azaleia",
        "Azálea",
        "Manjericão",
        "Camélia",
        "Cravo",
        "Camomila",
        "Crisântemo",
        "Cipreste",
        "Narciso",
        "Datura",
        "Gladíolo",
        "Jacinto",
        "Hortênsia",
        "Sapatinho de Senhora",
        "Lírio do Vale",
        "Calêndula",
        "Arruda",
        "Rua",
        "Floco de neve",
        "Tanásia",
        "Cardo",
        "Salgueiro",
        "Absinto",
        "Mil-folhas"
    ],

    "Amor e romance": [
        "Flor de macieira",
        "Botão-de-ouro",
        "Camélia",
        "Camomila",
        "Centáurea",
        "Dália",
        "Cornus",
        "Edelweiss",
        "Eucalipto",
        "Não-me-esqueças",
        "Espinheiro",
        "Urze",
        "Mesclado",
        "Heléboro",
        "Madressilva",
        "Hera",
        "Lilás",
        "Lírio",
        "Acônito",
        "Monkshood",
        "Murta",
        "Flor de Laranjeira",
        "Orquídea",
        "Amor-perfeito",
        "Peônia",
        "Rosa",
        "Doce William",
        "Tulipa"
    ],

    "Pais e filhos": [
        "Amarílis",
        "Áster",
        "Hálito do bebê",
        "Campainha azul",
        "Cravo",
        "Açafrão",
        "Margarida",
        "Eucalipto",
        "Urze",
        "Mesclado",
        "Lírio",
        "Murta",
        "Renda da Rainha Ana"
    ],

    "Aviso e desagrado": [
        "Manjericão",
        "Begônia",
        "Beladona",
        "Botão-de-ouro",
        "Aquilégia",
        "Datura",
        "Samambaia",
        "Dedaleira",
        "Heléboro",
        "Cicuta",
        "Hortênsia",
        "Lavanda",
        "Magnólia",
        "Urtiga",
        "Oleandro",
        "Petúnia",
        "Papoula",
        "Arruda",
        "Rua",
        "Boca-de-leão",
        "Girassol",
        "Tanásia",
        "Cardo",
        "Absinto"
    ],

    "Desejos de bem e felicitações": [
        "Amarílis",
        "Flor de macieira",
        "Cravo",
        "Taboa",
        "Clematis",
        "Trevo",
        "Prímula",
        "Açafrão",
        "Dália",
        "Margarida",
        "Edelweiss",
        "Eucalipto",
        "Não-me-esqueças",
        "Espinheiro",
        "Urze",
        "Mesclado",
        "Heléboro",
        "Sapatinho de Senhora",
        "Louro",
        "Lírio",
        "Azeitona",
        "Maracujá",
        "Protea",
        "Renda da Rainha Ana",
        "Rosa",
        "Alecrim",
        "Tulipa"
    ]
};


// Normaliza os nomes para facilitar a comparação
function normalizarNome(nome) {
    return nome
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// Retorna as categorias de uma flor
function obterCategorias(flor) {
    const nomeFlor = normalizarNome(flor.nome);

    return Object.keys(categoriasFlores).filter(categoria => {
        return categoriasFlores[categoria].some(nome => {
            return normalizarNome(nome) === nomeFlor;
        });
    });
}

function carregarDicionario() {
    filtrarDicionario();
}

function filtrarDicionario() {
    const lista = document.getElementById("lista-flores");

    if (!lista) return;

    const categoriaSelecionada =
        document.getElementById("filtro-categoria").value;

    lista.innerHTML = "";

    const floresFiltradas = flores.filter(flor => {
        const categorias = obterCategorias(flor);

        return categoriaSelecionada === "todas" ||
            categorias.includes(categoriaSelecionada);
    });

    floresFiltradas.forEach(flor => {
        lista.innerHTML += `
            <div class="card-flor" onclick="abrirDetalhes(${flor.id})">
                <img src="${flor.imagem}" alt="${flor.nome}">
                <h3>${flor.nome}</h3>
                <p>${flor.significado}</p>
            </div>
        `;
    });

    if (floresFiltradas.length === 0) {
        lista.innerHTML = "<p>Nenhuma flor encontrada nesta categoria.</p>";
    }
}
// Funções gerais dos modais

function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}

// DICIONÁRIO

function abrirDetalhes(id) {
    const flor = flores.find(f => f.id === id);

    if (!flor) return;

    document.getElementById("detalhe-imagem").src = flor.imagem;
    document.getElementById("detalhe-nome").textContent = flor.nome;
    document.getElementById("detalhe-significado").textContent = flor.significado;
    document.getElementById("detalhe-historia").textContent = flor.historia;

    const combinacoes = document.getElementById("detalhe-combinacoes");
    combinacoes.textContent = flor.combinacoes;
    combinacoes.style.whiteSpace = "pre-line";

    document.getElementById("modal-detalhes").style.display = "flex";
}
// CRIAÇÃO DE BUQUÊS

let slotSelecionado = null;

function carregarSelecao() {
    const lista = document.getElementById("lista-selecao");

    if (!lista) return;

    lista.innerHTML = "";

    flores.forEach(flor => {
        lista.innerHTML += `
            <div class="card-flor" onclick="selecionarFlor(${flor.id})">
                <img src="${flor.imagem}" alt="${flor.nome}">
                <h3>${flor.nome}</h3>
                <p>${flor.significado}</p>
            </div>
        `;
    });
}

function abrirSelecao(slot) {
    slotSelecionado = slot;
    document.getElementById("modal-selecao").style.display = "flex";
}

function selecionarFlor(id) {
    const flor = flores.find(f => f.id === id);

    if (!flor || slotSelecionado === null) return;

    const numero = slotSelecionado;

    document.getElementById("slot-" + numero).innerHTML = `
        <img src="${flor.imagem}" alt="${flor.nome}">
        <span>${flor.nome}</span>
    `;

    document.getElementById("flor" + numero).value = flor.nome;

    fecharModal("modal-selecao");
    slotSelecionado = null;
}

// Inicialização

document.addEventListener("DOMContentLoaded", function () {
    carregarDicionario();
    carregarSelecao();
});
