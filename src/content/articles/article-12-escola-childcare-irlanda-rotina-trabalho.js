import {
  ArticleCallout,
  ArticleFaq,
  ArticleFaqItem,
  ArticleLink,
  ArticleSteps,
  ArticleTable,
} from "@/components/article";

const article = {
  slug: "escola-childcare-irlanda-rotina-trabalho",
  title: "Escola e childcare na Irlanda: como encaixar isso na rotina de trabalho",
  seoTitle: "Escola e childcare na Irlanda: guia para famílias que trabalham",
  seoDescription: "Como planejar escola e childcare na Irlanda junto com trabalho, moradia e transporte. Veja as perguntas que precisam ser respondidas antes de escolher bairro.",
  excerpt: "O problema não termina ao conseguir vaga na escola: horários, deslocamento e childcare definem se a rotina dos adultos realmente fecha.",
  category: "familia",
  tags: ["Escola Irlanda","Childcare","NCS","Família","Trabalho"],
  author: "jonatha-teixeira",
  date: "2026-08-20",
  updatedAt: "2026-08-20",
  heroImage: "/assets/og/articles/escola-childcare-irlanda-rotina-trabalho.webp",
  heroImageAlt: "Famílias chegando a uma escola na Irlanda pela manhã",
  featured: false,
  draft: false,
  readTime: "8 min",
  showLastReviewed: true,
  sources: [
  {
    "title": "National Childcare Scheme:",
    "url": "https://www.ncs.gov.ie/"
  },
  {
    "title": "Citizens Information:",
    "url": "https://www.citizensinformation.ie/"
  },
  {
    "title": "Department of Education:",
    "url": "https://www.gov.ie/en/organisation/department-of-education/"
  }
],
  content: (
    <>
      <p>{"Para uma família recém-chegada, a pergunta não é apenas:"}</p>
      
      <ArticleCallout
        type="practical"
        title="A pergunta operacional"
        items={[
          {
            title: "Pergunta inicial",
            description: "\"como matricular meu filho?\"",
          },
          {
            title: "Pergunta que resolve a rotina",
            description: "\"como escola, trabalho e deslocamento vão caber no mesmo dia?\"",
          },
        ]}
      />
      
      <h2>{"Comece pelos horários"}</h2>
      
      <p>{"Antes de escolher bairro, descubra:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"horário da escola;"}</li>
        <li>{"horário de entrada no trabalho;"}</li>
        <li>{"horário de saída;"}</li>
        <li>{"tempo de deslocamento;"}</li>
        <li>{"necessidade de cobertura antes/depois das aulas."}</li>
      </ul>
      
      <p>{"É aí que childcare entra."}</p>
      
      <h2>{"Escola não é childcare de dia inteiro"}</h2>
      
      <p>{"O horário escolar pode terminar muito antes do expediente de um adulto."}</p>
      
      <p>{"Dependendo da idade da criança e da rotina da família, pode ser necessário:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"early childcare;"}</li>
        <li>{"after-school;"}</li>
        <li>{"childminder;"}</li>
        <li>{"creche/serviço específico."}</li>
      </ul>
      
      <h2>{"National Childcare Scheme"}</h2>
      
      <p>{"O National Childcare Scheme oferece subsídios para childcare elegível."}</p>
      
      <p>{"Não confunda duas perguntas:"}</p>
      
      <ol className="list-decimal pl-6">
        <li>{"temos direito a algum subsídio?"}</li>
        <li>{"há vaga em um serviço compatível com nossa rotina?"}</li>
      </ol>
      
      <p>{"Dinheiro e disponibilidade são problemas diferentes."}</p>
      
      <h2>{"Escolha do bairro"}</h2>
      
      <p>{"Uma boa área familiar precisa funcionar em quatro mapas:"}</p>
      
      <ArticleSteps items={[
        {
          "title": "escola;"
        },
        {
          "title": "childcare;"
        },
        {
          "title": "trabalho;"
        },
        {
          "title": "transporte."
        }
      ]} />
      
      <p>{"Se um desses mapas não fecha, o bairro pode não ser adequado mesmo sendo \"bom para famílias\"."}</p>
      
      <h2>{"Um exemplo"}</h2>
      
      <p>{"Imagine:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"escola termina 14h;"}</li>
        <li>{"adulto A trabalha até 17h;"}</li>
        <li>{"adulto B até 18h;"}</li>
        <li>{"commute é 45 minutos."}</li>
      </ul>
      
      <p>{"Sem after-school, a rotina simplesmente não fecha."}</p>
      
      <p>{"Agora compare com um aluguel €200 mais caro perto de escola e childcare. A diferença pode ser menor que o custo de transporte e cuidado adicional."}</p>
      
      <h2>{"Quando procurar?"}</h2>
      
      <p>{"Quanto antes você tiver shortlist de cidades/bairros, mais cedo pode entender:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"processo de admissão;"}</li>
        <li>{"disponibilidade;"}</li>
        <li>{"serviços próximos;"}</li>
        <li>{"custos."}</li>
      </ul>
      
      <p>{"Não espere assinar aluguel para descobrir que a logística é inviável."}</p>
      
      <h2>{"Trabalho remoto e híbrido"}</h2>
      
      <p>{"Para famílias, flexibilidade pode ter valor financeiro direto."}</p>
      
      <p>{"Um dia a menos de commute pode reduzir:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"childcare;"}</li>
        <li>{"transporte;"}</li>
        <li>{"necessidade de segundo carro;"}</li>
        <li>{"estresse de horários."}</li>
      </ul>
      
      <p>{"Considere isso ao comparar propostas de emprego."}</p>
      
      <h2>{"Perguntas para fazer antes de fechar uma casa"}</h2>
      
      <ul className="list-disc pl-6">
        <li>{"quais escolas ficam em distância realista?"}</li>
        <li>{"como é o processo de matrícula?"}</li>
        <li>{"há childcare/after-school?"}</li>
        <li>{"existe transporte?"}</li>
        <li>{"quem busca a criança?"}</li>
        <li>{"qual plano B se um adulto atrasar?"}</li>
        <li>{"o trajeto funciona no inverno?"}</li>
        <li>{"precisamos de carro?"}</li>
      </ul>
      
      <p>{"Se você não consegue responder, ainda não conhece suficientemente o bairro."}</p>
      <ArticleLink
        type="internal"
        items={[
          { href: "/artigos/mudar-irlanda-com-filhos-planejamento", label: "Mudar para a Irlanda com filhos: o que muda no planejamento" },
          { href: "/artigos/5-cidades-irlanda-familia-cidadao-europeu", label: "As 5 cidades da Irlanda que mais fazem sentido para uma família nesse perfil" },
        ]}
      />
    </>
  ),
};

export default article;
