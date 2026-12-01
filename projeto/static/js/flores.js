
const flores = [
    {
        "id": 1,
        "nome": "Rosa",
        "imagem": "/static/imagens/flores/1.png",
        "significado": "Amor",
        "historia": "A rosa aparece em diversas culturas como símbolo de amor e afeição.",
        "combinacoes": "Hálito de bebê e centáurea."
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
        "id": 3,
        "nome": "Lírio",
        "imagem": "/static/imagens/flores/3.png",
        "significado": "Pureza",
        "historia": "O lírio é associado à pureza e à inocência, sendo usado em diferentes tradições como símbolo de virtude.",
        "combinacoes": "Hálito de bebê."
    },
    {
        "id": 4,
        "nome": "Amarílis",
        "imagem": "/static/imagens/flores/4.png",
        "significado": "Orgulho",
        "historia": "Seus caules altos e flores grandes se destacam sobre as outras plantas. Essa aparência imponente levou os vitorianos a relacioná-la ao orgulho.",
        "combinacoes": "Hortênsia e clematis."
    },
    {
        "id": 5,
        "nome": "Anêmona",
        "imagem": "/static/imagens/flores/5.png",
        "significado": "Amor abandonado",
        "historia": "Na mitologia grega, a anêmona teria nascido das lágrimas de Afrodite após a morte de Adônis.",
        "combinacoes": "Camélia e mil-folhas."
    },
    {
        "id": 6,
        "nome": "Flor de macieira",
        "imagem": "/static/imagens/flores/6.png",
        "significado": "Preferência",
        "historia": "O significado vem da maçã de ouro da mitologia grega, oferecida à mais bela e disputada por três deusas.",
        "combinacoes": "Amor-perfeito e zínia."
    },
    {
        "id": 7,
        "nome": "Asfódelo",
        "imagem": "/static/imagens/flores/7.png",
        "significado": "Meus arrependimentos te seguem até o túmulo",
        "historia": "Na mitologia grega, o asfódelo crescia no mundo dos mortos e ficou associado ao arrependimento e ao submundo.",
        "combinacoes": "Cipreste, calêndula e alecrim."
    },
    {
        "id": 8,
        "nome": "Áster",
        "imagem": "/static/imagens/flores/8.png",
        "significado": "Delicadeza",
        "historia": "Suas pétalas longas e finas ao redor do centro amarelo lembram uma aparência delicada.",
        "combinacoes": "Margarida e botão-de-ouro."
    },
    {
        "id": 9,
        "nome": "Azálea",
        "imagem": "/static/imagens/flores/9.png",
        "significado": "Fragilidade; Temperança",
        "historia": "A flor é delicada e dura pouco; suas raízes também não toleram excesso de água, explicando a associação com a temperança.",
        "combinacoes": "Hortelã, floco de neve e urze."
    },
    {
        "id": 10,
        "nome": "Hálito de bebê",
        "imagem": "/static/imagens/flores/10.png",
        "significado": "Pureza; Inocência",
        "historia": "Suas pequenas flores delicadas e seu aspecto semelhante à renda fizeram dela uma presença comum em buquês de casamento e celebrações de nascimento.",
        "combinacoes": "Lírio e renda da Rainha Ana."
    },
    {
        "id": 11,
        "nome": "Manjericão",
        "imagem": "/static/imagens/flores/11.png",
        "significado": "Ódio",
        "historia": "Os gregos relacionavam suas folhas abertas às mandíbulas do basilisco, criatura lendária cujo olhar era mortal.",
        "combinacoes": "Lavanda e oleandro."
    },
    {
        "id": 12,
        "nome": "Begônia",
        "imagem": "/static/imagens/flores/12.png",
        "significado": "Retribuir um favor; Aviso",
        "historia": "Foi nomeada em homenagem a Michel Bégon. O nome também foi relacionado à ideia de afastar alguém, dando origem ao sentido de aviso.",
        "combinacoes": "Ervilha-de-cheiro e oleandro."
    },
    {
        "id": 13,
        "nome": "Beladona",
        "imagem": "/static/imagens/flores/13.png",
        "significado": "Silêncio",
        "historia": "A planta venenosa era usada como veneno na Antiguidade. Seu nome científico também remete à figura mitológica que cortava o fio da vida.",
        "combinacoes": "Aquilégia e begônia."
    },
    {
        "id": 14,
        "nome": "Campainha azul",
        "imagem": "/static/imagens/flores/14.png",
        "significado": "Humildade; Fidelidade",
        "historia": "Suas flores em forma de sino se curvam para baixo, aparência interpretada como sinal de humildade e fidelidade.",
        "combinacoes": "Peônia e passiflora."
    },
    {
        "id": 15,
        "nome": "Botão-de-ouro",
        "imagem": "/static/imagens/flores/15.png",
        "significado": "Você é radiante de charme",
        "historia": "Uma brincadeira vitoriana consistia em segurar a flor sob o queixo: o reflexo amarelo era associado ao gosto por manteiga.",
        "combinacoes": "Prímula e datura."
    },
    {
        "id": 16,
        "nome": "Camélia",
        "imagem": "/static/imagens/flores/16.png",
        "significado": "Saudades de você",
        "historia": "O significado é relacionado ao romance A Dama das Camélias, cuja história apresenta um amor separado e uma despedida triste.",
        "combinacoes": "Narciso e zínia."
    },
    {
        "id": 17,
        "nome": "Cravo",
        "imagem": "/static/imagens/flores/17.png",
        "significado": "Amor eterno de mãe; Mágoa",
        "historia": "Segundo a tradição cristã, os cravos surgiram onde caíram as lágrimas de Maria durante a crucificação de Jesus.",
        "combinacoes": "Hortelã e floco de neve."
    },
    {
        "id": 18,
        "nome": "Taboa",
        "imagem": "/static/imagens/flores/18.png",
        "significado": "Paz e prosperidade",
        "historia": "A associação pode estar ligada aos muitos usos práticos da planta, empregada na fabricação de cestos, isolamento, combustível e alimento.",
        "combinacoes": "Trigo e louro."
    },
    {
        "id": 19,
        "nome": "Camomila",
        "imagem": "/static/imagens/flores/19.png",
        "significado": "Energia na adversidade",
        "historia": "Conhecida por usos medicinais desde o Egito antigo, a camomila é relacionada ao descanso, à recuperação e à força para enfrentar dificuldades.",
        "combinacoes": "Cornus, rosa e urtiga."
    },
    {
        "id": 20,
        "nome": "Crisântemo",
        "imagem": "/static/imagens/flores/20.png",
        "significado": "Condolências",
        "historia": "Por florescer no outono, é usado em funerais e túmulos em diversos países europeus, tornando-se símbolo de conforto no luto.",
        "combinacoes": "Salgueiro e gladíolo."
    },
    {
        "id": 21,
        "nome": "Clematis",
        "imagem": "/static/imagens/flores/21.png",
        "significado": "Criatividade; Inteligência",
        "historia": "Sua capacidade de escalar paredes e encontrar caminhos em terrenos difíceis inspirou a associação com inteligência e engenhosidade.",
        "combinacoes": "Alecrim, trevo e visco."
    },
    {
        "id": 22,
        "nome": "Trevo",
        "imagem": "/static/imagens/flores/22.png",
        "significado": "Boa sorte",
        "historia": "Trevos, especialmente os de quatro folhas, são associados à sorte em tradições irlandesas antigas.",
        "combinacoes": "Urze, trigo, flor de macieira e dente-de-leão."
    },
    {
        "id": 23,
        "nome": "Aquilégia",
        "imagem": "/static/imagens/flores/23.png",
        "significado": "Loucura",
        "historia": "A flor lembra o chapéu de um bobo da corte e seu nome é associado à personagem Columbina, ligada à figura do tolo.",
        "combinacoes": "Asfódelo e protea."
    },
    {
        "id": 24,
        "nome": "Centáurea",
        "imagem": "/static/imagens/flores/24.png",
        "significado": "Esperança no amor",
        "historia": "Uma tradição dizia que um jovem apaixonado poderia usar a flor: se ela murchasse rapidamente, o amor não seria correspondido.",
        "combinacoes": "Lilás e doce William."
    },
    {
        "id": 25,
        "nome": "Prímula",
        "imagem": "/static/imagens/flores/25.png",
        "significado": "Graça vencedora",
        "historia": "Uma lenda conta que as chaves do céu caíram à Terra e se transformaram em prímulas, também chamadas de flores-chave.",
        "combinacoes": "Espinheiro e madressilva."
    },
    {
        "id": 26,
        "nome": "Açafrão",
        "imagem": "/static/imagens/flores/26.png",
        "significado": "Alegria; Alegria juvenil",
        "historia": "Floresce entre as primeiras plantas, mesmo no frio, anunciando a primavera e simbolizando a alegria da juventude.",
        "combinacoes": "Margarida e botão-de-ouro."
    },
    {
        "id": 27,
        "nome": "Cipreste",
        "imagem": "/static/imagens/flores/27.png",
        "significado": "Morte; Luto",
        "historia": "Desde a Antiguidade, a árvore é plantada em cemitérios e relacionada ao luto; um mito grego conta a transformação de Ciparisso em cipreste.",
        "combinacoes": "Calêndula, hera e flor de laranjeira."
    },
    {
        "id": 28,
        "nome": "Narciso",
        "imagem": "/static/imagens/flores/28.png",
        "significado": "Amor não correspondido",
        "historia": "Na lenda grega, Narciso se apaixona pelo próprio reflexo e morre sem conseguir se afastar dele; a flor nasce em seu túmulo.",
        "combinacoes": "Trevo e ervilha-de-cheiro."
    },
    {
        "id": 29,
        "nome": "Dália",
        "imagem": "/static/imagens/flores/29.png",
        "significado": "Amor eterno; Compromisso",
        "historia": "Por florescer por muito tempo e ser usada em buquês de casamento, a dália passou a representar longevidade e compromisso.",
        "combinacoes": "Tulipa e murta."
    },
    {
        "id": 30,
        "nome": "Margarida",
        "imagem": "/static/imagens/flores/30.png",
        "significado": "Inocência; Infância; Pureza",
        "historia": "A flor aparece em tradições nórdicas, celtas e romanas ligada à maternidade, às crianças e à preservação da inocência.",
        "combinacoes": "Hálito de bebê, peônia e violeta."
    },
        {
        "id": 31,
        "nome": "Dente-de-leão",
        "imagem": "/static/imagens/flores/31.png",
        "significado": "Adivinhação",
        "historia": "A flor é associada a práticas populares de adivinhação e à tentativa de descobrir acontecimentos futuros.",
        "combinacoes": "Samambaia, dedaleira e azevinho."
    },
    {
        "id": 32,
        "nome": "Datura",
        "imagem": "/static/imagens/flores/32.png",
        "significado": "Encantos enganosos",
        "historia": "A planta é ligada a encantamentos e à aparência enganadora, servindo como alerta contra charme que esconde intenções.",
        "combinacoes": "Absinto e cardo."
    },
    {
        "id": 33,
        "nome": "Cornus",
        "imagem": "/static/imagens/flores/33.png",
        "significado": "Nosso amor superará a adversidade",
        "historia": "A flor representa a confiança de que o amor pode resistir a dificuldades e obstáculos.",
        "combinacoes": "Heléboro e acônito."
    },
    {
        "id": 34,
        "nome": "Edelweiss",
        "imagem": "/static/imagens/flores/34.png",
        "significado": "Coragem; Audácia",
        "historia": "A planta cresce em ambientes montanhosos difíceis, o que contribuiu para sua associação com coragem e ousadia.",
        "combinacoes": "Lírio e louro."
    },
    {
        "id": 35,
        "nome": "Eucalipto",
        "imagem": "/static/imagens/flores/35.png",
        "significado": "Proteção",
        "historia": "O eucalipto é relacionado à proteção e ao fortalecimento dos laços entre pessoas.",
        "combinacoes": "Urze e outras flores de amizade."
    },
    {
        "id": 36,
        "nome": "Não-me-esqueças",
        "imagem": "/static/imagens/flores/36.png",
        "significado": "Não me esqueça",
        "historia": "Seu nome e suas pequenas flores azuis reforçam a ideia de lembrança e de manter alguém presente nos pensamentos.",
        "combinacoes": "Eucalipto e espinheiro."
    },
    {
        "id": 37,
        "nome": "Dedaleira",
        "imagem": "/static/imagens/flores/37.png",
        "significado": "Enigmas; Segredos",
        "historia": "A forma incomum das flores e as associações folclóricas da planta contribuíram para seu significado misterioso.",
        "combinacoes": "Dente-de-leão e azevinho."
    },
    {
        "id": 38,
        "nome": "Gladíolo",
        "imagem": "/static/imagens/flores/38.png",
        "significado": "Você perfura meu coração",
        "historia": "O nome remete à espada, e a forma pontuda da planta foi associada à dor emocional e ao coração ferido.",
        "combinacoes": "Crisântemo e salgueiro."
    },
    {
        "id": 39,
        "nome": "Espinheiro",
        "imagem": "/static/imagens/flores/39.png",
        "significado": "Ter esperança",
        "historia": "A planta é associada à expectativa de melhora e à esperança diante de uma nova situação.",
        "combinacoes": "Prímula e mil-folhas."
    },
    {
        "id": 40,
        "nome": "Urze",
        "imagem": "/static/imagens/flores/40.png",
        "significado": "Sorte; Proteção",
        "historia": "A urze é ligada a crenças populares de boa sorte e proteção, especialmente em viagens e novos projetos.",
        "combinacoes": "Cravo e trevo."
    },
    {
        "id": 41,
        "nome": "Heléboro",
        "imagem": "/static/imagens/flores/41.png",
        "significado": "Venceremos o escândalo e a calúnia",
        "historia": "A flor representa a força para superar rumores, escândalos e julgamentos sociais.",
        "combinacoes": "Cornus e outras flores de encorajamento."
    },
    {
        "id": 42,
        "nome": "Cicuta",
        "imagem": "/static/imagens/flores/42.png",
        "significado": "Morte",
        "historia": "A cicuta é conhecida por sua toxicidade e por sua associação histórica com a morte, incluindo a execução de Sócrates.",
        "combinacoes": "Flores associadas ao luto."
    },
    {
        "id": 43,
        "nome": "Azevinho",
        "imagem": "/static/imagens/flores/43.png",
        "significado": "Previsão",
        "historia": "O azevinho, sempre-verde e resistente, foi associado à capacidade de antecipar e se preparar para o futuro.",
        "combinacoes": "Dente-de-leão e boca-de-dragão."
    },
    {
        "id": 44,
        "nome": "Madressilva",
        "imagem": "/static/imagens/flores/44.png",
        "significado": "Devoção; Afeição",
        "historia": "Por se entrelaçar e envolver outras plantas, a madressilva simboliza vínculos fortes, devoção e afeição.",
        "combinacoes": "Prímula e doce William."
    },
    {
        "id": 45,
        "nome": "Jacinto",
        "imagem": "/static/imagens/flores/45.png",
        "significado": "Por favor, me perdoe",
        "historia": "O significado está ligado a histórias mitológicas de perda e arrependimento, tornando a flor um pedido de perdão.",
        "combinacoes": "Beladona e arruda."
    },
    {
        "id": 46,
        "nome": "Hortênsia",
        "imagem": "/static/imagens/flores/46.png",
        "significado": "Arrogância; Insensibilidade",
        "historia": "A grande quantidade de flores em seus cachos foi interpretada como ostentação, enquanto sua aparência também foi ligada à frieza.",
        "combinacoes": "Amarílis e azálea."
    },
    {
        "id": 47,
        "nome": "Hissopo",
        "imagem": "/static/imagens/flores/47.png",
        "significado": "Limpeza",
        "historia": "A planta aparece em tradições religiosas e antigas práticas de purificação, originando sua associação com limpeza.",
        "combinacoes": "Ervilha-de-cheiro e orquídea."
    },
    {
        "id": 48,
        "nome": "Íris",
        "imagem": "/static/imagens/flores/48.png",
        "significado": "Valor; Sabedoria; Fé",
        "historia": "Associada à mensageira dos deuses na mitologia grega, a íris representa comunicação, fé e sabedoria.",
        "combinacoes": "Madressilva e lírio."
    },
    {
        "id": 49,
        "nome": "Hera",
        "imagem": "/static/imagens/flores/49.png",
        "significado": "Fidelidade; Apego",
        "historia": "Por se prender e crescer junto a outras estruturas, a hera representa fidelidade e apego duradouro.",
        "combinacoes": "Flor de laranjeira e tulipa."
    },
    {
        "id": 50,
        "nome": "Jasmim",
        "imagem": "/static/imagens/flores/50.png",
        "significado": "Amabilidade; Alegria",
        "historia": "Seu perfume agradável e suas flores delicadas contribuíram para a associação com gentileza e alegria.",
        "combinacoes": "Zínia."
    },
    {
        "id": 51,
        "nome": "Sapatinho-de-senhora",
        "imagem": "/static/imagens/flores/51.png",
        "significado": "Capricho",
        "historia": "A forma incomum da flor foi relacionada a caprichos e escolhas particulares.",
        "combinacoes": "Dedaleira e visco."
    },
    {
        "id": 52,
        "nome": "Espora",
        "imagem": "/static/imagens/flores/52.png",
        "significado": "Leveza",
        "historia": "A flor é associada à leveza e à descontração, podendo transmitir uma mensagem de ânimo.",
        "combinacoes": "Absinto e jacinto."
    },
    {
        "id": 53,
        "nome": "Louro",
        "imagem": "/static/imagens/flores/53.png",
        "significado": "Glória; Vitória; Sucesso",
        "historia": "Na Antiguidade, coroas de louro eram usadas para homenagear vencedores e pessoas de destaque.",
        "combinacoes": "Taboa, íris e protea."
    },
    {
        "id": 54,
        "nome": "Lavanda",
        "imagem": "/static/imagens/flores/54.png",
        "significado": "Desconfiança",
        "historia": "Apesar de seu perfume, a lavanda é usada no livro para expressar desconfiança, especialmente em relações de negócios.",
        "combinacoes": "Girassol e manjericão."
    },
    {
        "id": 55,
        "nome": "Lilás",
        "imagem": "/static/imagens/flores/55.png",
        "significado": "Primeiro amor; Reminiscência",
        "historia": "A floração primaveril e seu perfume são associados às lembranças e à emoção do primeiro amor.",
        "combinacoes": "Centáurea."
    },
    {
        "id": 56,
        "nome": "Lírio-do-vale",
        "imagem": "/static/imagens/flores/56.png",
        "significado": "Retorno à felicidade",
        "historia": "A flor anuncia a primavera e foi associada ao retorno da alegria após um período difícil.",
        "combinacoes": "Papoula e floco de neve."
    },
    {
        "id": 57,
        "nome": "Magnólia",
        "imagem": "/static/imagens/flores/57.png",
        "significado": "Dignidade",
        "historia": "A aparência elegante e resistente da magnólia contribuiu para sua associação com dignidade.",
        "combinacoes": "Orquídea."
    },
    {
        "id": 58,
        "nome": "Calêndula",
        "imagem": "/static/imagens/flores/58.png",
        "significado": "Pesar",
        "historia": "A flor é ligada ao luto e à tristeza em tradições antigas, sendo usada para expressar pesar.",
        "combinacoes": "Cipreste e hera."
    },
    {
        "id": 59,
        "nome": "Cominho",
        "imagem": "/static/imagens/flores/59.png",
        "significado": "Consolação",
        "historia": "A planta é associada ao conforto e à consolação em momentos de dificuldade.",
        "combinacoes": "Flores de encorajamento."
    },
    {
        "id": 60,
        "nome": "Visco",
        "imagem": "/static/imagens/flores/60.png",
        "significado": "Superando todas as dificuldades",
        "historia": "Por permanecer verde em condições difíceis, o visco representa resistência e capacidade de superar obstáculos.",
        "combinacoes": "Amarílis e sapatinho-de-senhora."
    },
        {
        "id": 61,
        "nome": "Acônito",
        "imagem": "/static/imagens/flores/61.png",
        "significado": "Cavalheirismo",
        "historia": "A flor é associada à coragem e à atitude nobre diante de desafios.",
        "combinacoes": "Madressilva, cornus e visco."
    },
    {
        "id": 62,
        "nome": "Murta",
        "imagem": "/static/imagens/flores/62.png",
        "significado": "Amor",
        "historia": "A murta é tradicionalmente relacionada ao amor e aparece em costumes ligados a casamentos.",
        "combinacoes": "Dália."
    },
    {
        "id": 63,
        "nome": "Urtiga",
        "imagem": "/static/imagens/flores/63.png",
        "significado": "Crueldade",
        "historia": "A planta causa ardência ao toque, característica que explica sua associação simbólica com crueldade.",
        "combinacoes": "Oleandro e petúnia."
    },
    {
        "id": 64,
        "nome": "Carvalho",
        "imagem": "/static/imagens/flores/64.png",
        "significado": "Bravura",
        "historia": "O carvalho foi venerado por sua força e longevidade, tornando-se símbolo de coragem e bravura.",
        "combinacoes": "Clematis."
    },
    {
        "id": 65,
        "nome": "Oleandro",
        "imagem": "/static/imagens/flores/65.png",
        "significado": "Cuidado",
        "historia": "Por ser uma planta tóxica, o oleandro funciona como alerta para agir com cautela.",
        "combinacoes": "Azálea e girassol."
    },
    {
        "id": 66,
        "nome": "Azeitona",
        "imagem": "/static/imagens/flores/66.png",
        "significado": "Paz",
        "historia": "A oliveira é um antigo símbolo de paz, associado a conciliação e tranquilidade.",
        "combinacoes": "Espinheiro e arruda."
    },
    {
        "id": 67,
        "nome": "Flor de laranjeira",
        "imagem": "/static/imagens/flores/67.png",
        "significado": "Amor eterno",
        "historia": "Muito usada em casamentos na era vitoriana, a flor de laranjeira passou a simbolizar amor duradouro.",
        "combinacoes": "Cornus e hera."
    },
    {
        "id": 68,
        "nome": "Orquídea",
        "imagem": "/static/imagens/flores/68.png",
        "significado": "Elegância; Beleza",
        "historia": "Sua aparência incomum e refinada fez da orquídea um símbolo de elegância e beleza.",
        "combinacoes": "Camélia e magnólia."
    },
    {
        "id": 69,
        "nome": "Amor-perfeito",
        "imagem": "/static/imagens/flores/69.png",
        "significado": "Você ocupa meus pensamentos",
        "historia": "O nome da flor está ligado à ideia de pensar em alguém e manter essa pessoa na memória.",
        "combinacoes": "Crisântemo e não-me-esqueças."
    },
    {
        "id": 70,
        "nome": "Passiflora",
        "imagem": "/static/imagens/flores/70.png",
        "significado": "Fé",
        "historia": "A flor foi interpretada por tradições cristãs como símbolo da Paixão de Cristo, tornando-se associada à fé.",
        "combinacoes": "Campainha azul e espinheiro."
    },
    {
        "id": 71,
        "nome": "Peônia",
        "imagem": "/static/imagens/flores/71.png",
        "significado": "Timidez",
        "historia": "A peônia foi relacionada à timidez em histórias e crenças populares sobre sua aparência e comportamento.",
        "combinacoes": "Jacinto e violeta."
    },
    {
        "id": 72,
        "nome": "Petúnia",
        "imagem": "/static/imagens/flores/72.png",
        "significado": "Raiva; Ressentimento",
        "historia": "A petúnia é usada para expressar sentimentos negativos e descontentamento.",
        "combinacoes": "Absinto e alecrim."
    },
    {
        "id": 73,
        "nome": "Papoula",
        "imagem": "/static/imagens/flores/73.png",
        "significado": "Sono eterno",
        "historia": "A papoula é associada ao sono e à morte, em parte por seus efeitos sedativos e por seu uso em rituais de luto.",
        "combinacoes": "Floco de neve e dália."
    },
    {
        "id": 74,
        "nome": "Protea",
        "imagem": "/static/imagens/flores/74.png",
        "significado": "Transformação",
        "historia": "Seu nome remete ao deus Proteu, capaz de mudar de forma, e por isso simboliza transformação.",
        "combinacoes": "Louro e lírio-do-vale."
    },
    {
        "id": 75,
        "nome": "Renda da Rainha Ana",
        "imagem": "/static/imagens/flores/75.png",
        "significado": "Santuário",
        "historia": "A aparência delicada e rendada da flor foi associada à proteção e ao acolhimento.",
        "combinacoes": "Taboa e flor de macieira."
    },
    {
        "id": 76,
        "nome": "Alecrim",
        "imagem": "/static/imagens/flores/76.png",
        "significado": "Lembrança; Sabedoria",
        "historia": "O alecrim é tradicionalmente usado como símbolo de memória e recordação, além de ser associado à sabedoria.",
        "combinacoes": "Açafrão e clematis."
    },
    {
        "id": 77,
        "nome": "Arruda",
        "imagem": "/static/imagens/flores/77.png",
        "significado": "Arrependimento",
        "historia": "A arruda aparece em tradições antigas ligada ao arrependimento e ao pedido de perdão.",
        "combinacoes": "Jacinto, salgueiro e crisântemo."
    },
    {
        "id": 78,
        "nome": "Boca-de-dragão",
        "imagem": "/static/imagens/flores/78.png",
        "significado": "Presunção",
        "historia": "A forma da flor e antigas crenças populares contribuíram para sua associação com presunção e orgulho excessivo.",
        "combinacoes": "Asfódelo e azevinho."
    },
    {
        "id": 79,
        "nome": "Floco de neve",
        "imagem": "/static/imagens/flores/79.png",
        "significado": "Consolação; Esperança",
        "historia": "Por florescer no frio e anunciar a chegada de dias mais amenos, representa esperança e consolo.",
        "combinacoes": "Cravo e visco."
    },
    {
        "id": 80,
        "nome": "Ervilha-de-cheiro",
        "imagem": "/static/imagens/flores/80.png",
        "significado": "Obrigado por um momento adorável",
        "historia": "Seu perfume suave era associado à alegria de receber visitas e ao prazer de compartilhar bons momentos.",
        "combinacoes": "Hissopo, orquídea e zínia."
    },
    {
        "id": 81,
        "nome": "Doce William",
        "imagem": "/static/imagens/flores/81.png",
        "significado": "Galantaria",
        "historia": "O nome é relacionado à cortesia e à galanteria, sendo a flor usada para expressar consideração.",
        "combinacoes": "Eucalipto e madressilva."
    },
    {
        "id": 82,
        "nome": "Tanásia",
        "imagem": "/static/imagens/flores/82.png",
        "significado": "Hostilidade",
        "historia": "A tanásia é usada para transmitir hostilidade e sentimentos de oposição.",
        "combinacoes": "Anêmona e boca-de-dragão."
    },
    {
        "id": 83,
        "nome": "Cardo",
        "imagem": "/static/imagens/flores/83.png",
        "significado": "Misantropia",
        "historia": "Sua aparência espinhosa e defensiva contribuiu para a associação com aversão às pessoas.",
        "combinacoes": "Alecrim e amor-perfeito."
    },
    {
        "id": 84,
        "nome": "Tulipa",
        "imagem": "/static/imagens/flores/84.png",
        "significado": "Eu declaro meu amor por você",
        "historia": "A tulipa é apresentada como uma declaração direta de amor, associada a sentimentos românticos.",
        "combinacoes": "Botão-de-ouro e hera."
    },
    {
        "id": 85,
        "nome": "Violeta",
        "imagem": "/static/imagens/flores/85.png",
        "significado": "Modéstia",
        "historia": "Por crescer próxima ao chão e ter aparência discreta, a violeta simboliza modéstia.",
        "combinacoes": "Campainha azul e louro."
    },
    {
        "id": 86,
        "nome": "Trigo",
        "imagem": "/static/imagens/flores/86.png",
        "significado": "Riquezas; Abundância",
        "historia": "O trigo representa prosperidade por ser uma fonte essencial de alimento e símbolo de colheita farta.",
        "combinacoes": "Trevo e begônia."
    },
    {
        "id": 87,
        "nome": "Salgueiro",
        "imagem": "/static/imagens/flores/87.png",
        "significado": "Luto",
        "historia": "O salgueiro, com seus ramos pendentes, foi associado à tristeza, à saudade e ao luto.",
        "combinacoes": "Não-me-esqueças, cipreste e gladíolo."
    },
    {
        "id": 88,
        "nome": "Absinto",
        "imagem": "/static/imagens/flores/88.png",
        "significado": "Amargura",
        "historia": "O nome da planta vem de uma palavra grega relacionada ao amargor; textos antigos também a associam a esse sentimento.",
        "combinacoes": "Espora, jacinto e beladona."
    },
    {
        "id": 89,
        "nome": "Mil-folhas",
        "imagem": "/static/imagens/flores/89.png",
        "significado": "Cura para um coração partido",
        "historia": "A tradição atribui ao herói Aquiles o uso da planta para tratar ferimentos, ligando-a à cura e à recuperação.",
        "combinacoes": "Espinheiro e protea."
    },
    {
        "id": 90,
        "nome": "Zínia",
        "imagem": "/static/imagens/flores/90.png",
        "significado": "Amizade eterna",
        "historia": "Por ser fácil de cultivar e produzir muitas flores, a zínia simbolizava amizades duradouras e a lembrança de amigos distantes.",
        "combinacoes": "Jasmim e camomila."
    }
];

// Funções gerais dos modais

function fecharModal(id) {
    document.getElementById(id).style.display = "none";
}

// DICIONÁRIO

function carregarDicionario() {
    const lista = document.getElementById("lista-flores");

    if (!lista) return;

    lista.innerHTML = "";

    flores.forEach(flor => {
        lista.innerHTML += `
            <div class="card-flor" onclick="abrirDetalhes(${flor.id})">
                <img src="${flor.imagem}" alt="${flor.nome}">
                <h3>${flor.nome}</h3>
                <p>${flor.significado}</p>
            </div>
        `;
    });
}

function abrirDetalhes(id) {
    const flor = flores.find(f => f.id === id);

    if (!flor) return;

    document.getElementById("detalhe-imagem").src = flor.imagem;
    document.getElementById("detalhe-nome").textContent = flor.nome;
    document.getElementById("detalhe-significado").textContent = flor.significado;
    document.getElementById("detalhe-historia").textContent = flor.historia;
    document.getElementById("detalhe-combinacoes").textContent = flor.combinacoes;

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
