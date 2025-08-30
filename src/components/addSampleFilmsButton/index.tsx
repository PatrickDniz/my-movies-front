"use client";

import * as S from "./styles";

type Film = {
  titulo: string;
  ano_lancamento: string;
  genero: string;
  sinopse: string;
  poster_url: string;
};

const sampleFilms: Film[] = [
  {
    titulo: "Quateto Fantástico",
    ano_lancamento: "2025",
    genero: "Ação",
    sinopse:
      "Quarteto Fantástico: Primeiros Passos é o futuro filme da Marvel baseado nos famosos quadrinhos lançados em 1961 por Stan Lee e Jack Kirby. A história acompanha um grupo de astronautas que passa por uma tempestade de raios cósmicos durante seu voo experimental. Ao retornar à Terra, os tripulantes descobrem que possuem novas e bizarras habilidades. Reed Richards pode esticar seu corpo. Sua noiva, Susan Storm, ganha a habilidade de se tornar invisível. Seu irmão mais novo, Johnny Storm, adquiriu o poder de controlar o fogo e voar. Já o piloto Ben Grimm foi transformado em um monstro rochoso, dotado de uma incrível força. Ao tentar compreender seus poderes, eles terão que lidar com novas ameaças que testam seus verdadeiros poderes.",
    poster_url:
      "https://br.web.img3.acsta.net/c_310_420/img/57/e0/57e051a8f6184b1a6ea14854e191817c.jpg",
  },
  {
    titulo: "Como Treinar o seu Dragão",
    ano_lancamento: "2025",
    genero: "Aventura, Fantasia, Ação",
    sinopse:
      "Na acidentada ilha de Berk, onde vikings e dragões convivem em constante conflito, vive Soluço (Mason Thames), um jovem imaginativo e subestimado pelo pai, o Chefe Stoico (Gerard Butler). Diferente de seus conterrâneos, Soluço não possui habilidade para caçar dragões, mas busca provar seu valor. Tudo muda quando ele derruba um temido Fúria da Noite, mas, em vez de matá-lo, forma uma improvável amizade com o dragão, a quem chama de Banguela. Esse laço revela a verdadeira natureza dos dragões, desafiando séculos de tradições e crenças da sociedade viking. Com a corajosa Astrid (Nico Parker) e o excêntrico ferreiro Bocão Bonarroto (Nick Frost), Soluço lidera uma jornada de transformação, questionando o medo que separa os dois mundos. Quando uma antiga ameaça ressurge, colocando em risco tanto os vikings quanto os dragões, a amizade de Soluço e Banguela se torna a única esperança de unir os dois lados. A história aborda coragem, liderança e a busca pela paz, enquanto redefine o significado de heroísmo. Baseado na animação da DreamWorks, Como Treinar o Seu Dragão, este live-action traz ação, emoção e um olhar renovado sobre a clássica jornada do jovem viking que ousou mudar o destino de sua vila.",
    poster_url:
      "https://br.web.img2.acsta.net/c_310_420/img/2c/59/2c5907be8f52c06b3cba679cd43d2ed7.jpg",
  },
  {
    titulo: "Homem-Aranha no Aranhaverso",
    ano_lancamento: "2019",
    genero: "Animação, Ação, Família",
    sinopse:
      "Em Homem-Aranha no Aranhaverso, Miles Morales é um jovem negro do Brooklyn que se tornou o Homem-Aranha inspirado no legado de Peter Parker, já falecido. Entretanto, ao visitar o túmulo de seu ídolo em uma noite chuvosa, ele é surpreendido com a presença do próprio Peter, vestindo o traje do herói aracnídeo sob um sobretudo. A surpresa fica ainda maior quando Miles descobre que ele veio de uma dimensão paralela, assim como outras versões do Homem-Aranha.",
    poster_url:
      "https://br.web.img3.acsta.net/c_310_420/pictures/18/12/05/16/28/3718855.jpg",
  },
  {
    titulo: "Matrix",
    ano_lancamento: "1999",
    genero: "Ação, Ficção Científica",
    sinopse:
      "Em um futuro próximo, Thomas Anderson (Keanu Reeves), um jovem programador de computador que mora em um cubículo escuro, é atormentado por estranhos pesadelos nos quais encontra-se conectado por cabos e contra sua vontade, em um imenso sistema de computadores do futuro. Em todas essas ocasiões, acorda gritando no exato momento em que os eletrodos estão para penetrar em seu cérebro. À medida que o sonho se repete, Anderson começa a ter dúvidas sobre a realidade. Por meio do encontro com os misteriosos Morpheus (Laurence Fishburne) e Trinity (Carrie-Anne Moss), Thomas descobre que é, assim como outras pessoas, vítima do Matrix, um sistema inteligente e artificial que manipula a mente das pessoas, criando a ilusão de um mundo real enquanto usa os cérebros e corpos dos indivíduos para produzir energia. Morpheus, entretanto, está convencido de que Thomas é Neo, o aguardado messias capaz de enfrentar o Matrix e conduzir as pessoas de volta à realidade e à liberdade.",
    poster_url:
      "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/91/08/82/20128877.JPG",
  },
  {
    titulo: "Click",
    ano_lancamento: "2006",
    genero: "Comédia, Drama, Fantasia",
    sinopse:
      "Em Click, Michael Newman (Adam Sandler) é casado com Donna (Kate Beckinsale) e tem dois filhos. Ele tem dificuldades em ver sua família, visto que passa bastante tempo no escritório de arquitetura em que trabalha, no intuito de chamar a atenção de seu chefe (David Hasselhoff). Porém, após entrar em uma loja com intuito de comprar um novo controle remoto para sua casa, parece ter encontrado uma solução para seu problema. Isso porque, ao chegar no local, conhece o excêntrico funcionário Morty (Christopher Walken), e acaba comprando um controle remoto experimental, com a promessa de facilitar sua vida. Michael logo descobre que o controle possui outras funções, como abafar o som dos latidos de seu cachorro e também adiantar os fatos de sua própria vida, o que mudará as coisas para sempre, não necessariamente para melhor.",
    poster_url:
      "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/87/03/15/19871286.jpg",
  },
  {
    titulo: "Eu Sou A Lenda",
    ano_lancamento: "2008",
    genero: "Ficção Científica",
    sinopse:
      "Um terrível vírus incurável, criado pelo homem, dizimou a população de Nova York. Robert Neville (Will Smith) é um cientista brilhante que, sem saber como, tornou-se imune ao vírus. Há 3 anos ele percorre a cidade enviando mensagens de rádio, na esperança de encontrar algum sobrevivente. Robert é sempre acompanhado por vítimas mutantes do vírus, que aguardam o momento certo para atacá-lo. Paralelamente ele realiza testes com seu próprio sangue, buscando encontrar um meio de reverter os efeitos do vírus.",
    poster_url:
      "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/91/08/87/20128900.jpg",
  },
  {
    titulo: "O Livro de Eli",
    ano_lancamento: "2010",
    genero: "Ficção Científica",
    sinopse:
      "Em um futuro não muito distante, 30 anos após o término da última guerra. Eli (Denzel Washington) é um homem solitário, que percorre a América do Norte devastada. Ele apenas deseja paz, mas ao ser desafiado não foge à luta. Seu principal objetivo é proteger a esperança da humanidade, a qual guarda consigo há 30 anos, sendo que para tanto faz o que for preciso para sobreviver. O único que compreende seu intento é Carnegie (Gary Oldman), o autoproclamado déspota de uma cidade repleta de ladrões. Ao mesmo tempo Solara (Mila Kunis), a filha da companheira de Carnegie (Jennifer Beals), fica fascinada com Eli pela possibilidade de que ele lhe mostre o que há além dos domínios que conhece. Só que Carnegie está disposto a impedir sua cruzada, para recuperar Solara e também conseguir o valioso objeto que Eli protege.",
    poster_url:
      "https://br.web.img2.acsta.net/c_310_420/medias/nmedia/18/87/31/82/19874259.jpg",
  },
  {
    titulo: "O Senhor dos Anéis - A Sociedade do Anel",
    ano_lancamento: "2002",
    genero: "Fantasia, Aventura",
    sinopse:
      "Numa terra fantástica e única, chamada Terra-Média, um hobbit (seres de estatura entre 80 cm e 1,20 m, com pés peludos e bochechas um pouco avermelhadas) recebe de presente de seu tio o Um Anel, um anel mágico e maligno que precisa ser destruído antes que caia nas mãos do mal. Para isso o hobbit Frodo (Elijah Woods) terá um caminho árduo pela frente, onde encontrará perigo, medo e personagens bizarros. Ao seu lado para o cumprimento desta jornada aos poucos ele poderá contar com outros hobbits, um elfo, um anão, dois humanos e um mago, totalizando 9 pessoas que formarão a Sociedade do Anel.",
    poster_url:
      "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/92/91/32/20224832.jpg",
  },
  {
    titulo: "Rocky Balboa",
    ano_lancamento: "2007",
    genero: "Drama, Ação",
    sinopse:
      "A glória faz parte do passado para Rocky Balboa (Sylvester Stallone). Dono do restaurante Adrian's, batizado em homenagem à sua falecida esposa, Rocky passa as noites contando aos clientes histórias de sua época de lutador. Rocky Jr. (Milo Ventimiglia), seu filho, não dá muita atenção ao pai, preferindo cuidar de sua própria vida. Sua vida muda após uma simulação de computador colocar Mason Dixon (Antonio Tarver), o atual campeão mundial dos pesos pesados, enfrentando Rocky em seu auge. Dixon fez fama pela facilidade com a qual conseguiu o título, mas como nunca encarou um oponente que realmente o desafiasse é considerado por muita gente como um lutador muito técnico, mas sem alma. A simulação faz com que o agente de Dixon resolva realizar a luta, oferecendo a Rocky uma nova chance de voltar aos ringues.",
    poster_url:
      "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/91/95/32/20171186.jpg",
  },
  {
    titulo: "Hora do Rush 3",
    ano_lancamento: "2007",
    genero: "Ação, Comédia",
    sinopse:
      "Em A Hora do Rush 3, o embaixador Han (Tzi Ma) está em Paris, prestes a revelar evidências sobre o trabalho da Tríade, o mais poderoso e conhecido sindicato do crime do planeta. Ele descobriu a identidade de Shy Shen, o responsável pela organização, e está disposto a revelá-la para o Tribunal Mundial do Crime. Entretanto a Tríade deseja manter esta informação em segredo e para tanto decide usar todas as possibilidades que dispõe. Para ajudar Soo Yung (Jingchu Zhang), a filha do embaixador, o inspetor-chefe Lee (Jackie Chan) e o detetive James Carter (Chris Tucker) viajam até a França. Em Paris, sem conhecer a cidade nem o idioma, eles precisam evitar que uma conspiração mundial aconteça.\n\nConfira a classificação indicativa no Portal Online da Cultura Digital.",
    poster_url:
      "https://br.web.img3.acsta.net/c_310_420/medias/nmedia/18/90/18/92/20085043.jpg",
  },
];

type Props = {
  handleAddFilm: (film: Film) => Promise<void>;
};

export function AddSampleFilmsButton({ handleAddFilm }: Props) {
  const handleClick = async () => {
    for (const film of sampleFilms) {
      await handleAddFilm(film);
    }
  };

  return <S.Container><S.Button onClick={handleClick}>Adicionar Lista de Filmes de Exemplo</S.Button></S.Container>;
}
