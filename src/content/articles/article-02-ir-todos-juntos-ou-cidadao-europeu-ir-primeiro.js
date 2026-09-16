import {
  ArticleCallout,
  ArticleFaq,
  ArticleFaqItem,
  ArticleLink,
  ArticleSteps,
  ArticleTable,
} from "@/components/article";

const article = {
  slug: "ir-todos-juntos-ou-cidadao-europeu-ir-primeiro",
  title: "Ir todos juntos ou o cidadão europeu ir primeiro?",
  seoTitle: "Irlanda: ir todos juntos ou o europeu ir primeiro?",
  seoDescription: "Compare duas estratégias para mudar para a Irlanda em família: todos juntos ou cidadão europeu primeiro. Veja custos, moradia, trabalho e imigração.",
  excerpt: "A melhor estratégia depende menos de imigração isoladamente e mais de quanto risco financeiro e operacional a família consegue absorver.",
  category: "planejamento",
  tags: ["Planejamento","Família","Cidadania europeia","Mudança Irlanda"],
  author: "jonatha-teixeira",
  date: "2026-08-20",
  updatedAt: "2026-08-20",
  heroImage: "/assets/og/articles/ir-todos-juntos-ou-cidadao-europeu-ir-primeiro.webp",
  heroImageAlt: "Comparação entre mudança individual e mudança familiar para a Irlanda",
  featured: false,
  draft: false,
  readTime: "8 min",
  showLastReviewed: true,
  sources: [
  {
    "title": "Immigration Service Delivery — EU Treaty Rights:",
    "url": "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/eu-treaty-rights/"
  },
  {
    "title": "Department of Social Protection — PPS Number:",
    "url": "https://www.gov.ie/en/department-of-social-protection/services/get-a-personal-public-service-pps-number/"
  },
  {
    "title": "Revenue — Starting your first job:",
    "url": "https://www.revenue.ie/en/jobs-and-pensions/starting-your-first-job/"
  }
],
  content: (
    <>
      <p>{"Para uma família em que um integrante é cidadão europeu e os demais não são, ir todos juntos não é automaticamente melhor — e mandar o europeu primeiro também não é uma regra."}</p>
      
      <p>{"A escolha depende principalmente de renda, moradia, reserva financeira, crianças e da capacidade da família de tolerar uma separação temporária."}</p>
      
      <ArticleCallout type="important" title="Resposta rápida"><p>{"se ainda não existe emprego nem moradia definidos, a ida antecipada do cidadão europeu tende a reduzir o risco financeiro. Se emprego, acomodação e documentação já estão suficientemente encaminhados, ir juntos pode fazer mais sentido."}</p></ArticleCallout>
      
      <h2>{"Comparação rápida"}</h2>
      
      <ArticleTable
        caption="Comparação rápida entre chegar todos juntos ou em etapas."
        columns={[
          { key: "criterio", label: "Critério" },
          { key: "todos", label: "Todos juntos" },
          { key: "primeiro", label: "Europeu primeiro" },
        ]}
        rows={[
          { id: "custo", criterio: "Custo inicial", todos: "Maior", primeiro: "Menor na Irlanda, mas pode haver custo duplicado" },
          { id: "moradia", criterio: "Moradia", todos: "Precisa atender a família desde o início", primeiro: "Pode começar com solução menor" },
          { id: "emprego", criterio: "Pressão por emprego", todos: "Alta", primeiro: "Concentrada em uma pessoa" },
          { id: "separacao", criterio: "Separação familiar", todos: "Não", primeiro: "Sim, temporária" },
          { id: "escola", criterio: "Escola/childcare", todos: "Precisa ser resolvido cedo", primeiro: "Pode ser pesquisado antes da chegada" },
          { id: "documentacao", criterio: "Documentação local", todos: "Todos chegam com pouca infraestrutura local", primeiro: "Europeu pode preparar parte da base" },
          { id: "renda", criterio: "Segunda renda", todos: "Não deve ser presumida", primeiro: "Família pode chegar após maior estabilização" },
        ]}
      />
      
      <h2>{"Quando o cidadão europeu ir primeiro tende a funcionar melhor"}</h2>
      
      <p>{"Essa estratégia ganha força quando:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"ninguém possui emprego garantido;"}</li>
        <li>{"a reserva financeira é limitada;"}</li>
        <li>{"o mercado de aluguel é uma preocupação central;"}</li>
        <li>{"a família precisa de dois ou três quartos;"}</li>
        <li>{"existem crianças;"}</li>
        <li>{"o familiar não europeu não poderá ser tratado como renda imediata;"}</li>
        <li>{"a pessoa que vai primeiro consegue viver temporariamente com custo menor."}</li>
      </ul>
      
      <p>{"O objetivo não é \"mandar alguém para a Irlanda\". É criar uma cabeça de ponte."}</p>
      
      <p>{"Essa primeira pessoa pode validar:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"cidade;"}</li>
        <li>{"mercado de trabalho;"}</li>
        <li>{"transporte;"}</li>
        <li>{"bairros;"}</li>
        <li>{"aluguel;"}</li>
        <li>{"documentação;"}</li>
        <li>{"distância real entre casa e emprego."}</li>
      </ul>
      
      <h2>{"Quando todos juntos pode ser melhor"}</h2>
      
      <p>{"Ir juntos pode fazer sentido quando:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"há emprego já contratado;"}</li>
        <li>{"existe acomodação adequada;"}</li>
        <li>{"a reserva é confortável;"}</li>
        <li>{"a separação familiar teria custo emocional ou logístico muito alto;"}</li>
        <li>{"há condições de sustentar o período de regularização;"}</li>
        <li>{"a família prefere aceitar custo financeiro maior para evitar duas mudanças."}</li>
      </ul>
      
      <p>{"Também evita duplicar algumas despesas de viagem e instalação."}</p>
      
      <h2>{"O ponto crítico: não conte com duas rendas imediatamente"}</h2>
      
      <p>{"O cidadão europeu pode trabalhar sem employment permit."}</p>
      
      <p>{"O familiar não europeu, porém, precisa observar a situação migratória aplicável. O Residence Card sob EU Treaty Rights é solicitado na Irlanda e o processo oficial pode levar até seis meses."}</p>
      
      <p>{"Mesmo que exista possibilidade de permissão temporária durante o processamento, o orçamento conservador deve funcionar sem presumir que ela será concedida rapidamente."}</p>
      
      <h2>{"A moradia muda completamente a equação"}</h2>
      
      <p>{"Uma pessoa sozinha consegue considerar:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"quarto;"}</li>
        <li>{"house share;"}</li>
        <li>{"acomodação temporária pequena;"}</li>
        <li>{"localização menos adequada para criança."}</li>
      </ul>
      
      <p>{"Uma família não."}</p>
      
      <p>{"Ao chegar com todos, o imóvel precisa funcionar simultaneamente como:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"casa;"}</li>
        <li>{"endereço documental;"}</li>
        <li>{"acesso ao trabalho;"}</li>
        <li>{"acesso à escola;"}</li>
        <li>{"base da rotina."}</li>
      </ul>
      
      <p>{"Isso aumenta o custo e reduz o número de imóveis aceitáveis."}</p>
      
      <h2>{"E se houver criança?"}</h2>
      
      <p>{"A ida antecipada de um dos adultos pode permitir pesquisar escola e bairro antes da chegada."}</p>
      
      <p>{"Mas existe uma contrapartida: o responsável que permanece no Brasil absorve sozinho a rotina familiar durante esse período."}</p>
      
      <p>{"Inclua esse custo na decisão. Nem tudo aparece em euros."}</p>
      
      <h2>{"Como definir uma meta para a reunificação"}</h2>
      
      <p>{"Se o europeu for primeiro, não use apenas uma data arbitrária como \"três meses depois\"."}</p>
      
      <p>{"Use critérios."}</p>
      
      <p>{"A família viaja quando uma combinação mínima estiver atingida:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"renda iniciada;"}</li>
        <li>{"acomodação compatível ou estratégia concreta de acomodação;"}</li>
        <li>{"endereço utilizável;"}</li>
        <li>{"documentação local em andamento;"}</li>
        <li>{"reserva remanescente suficiente;"}</li>
        <li>{"plano de escola/childcare;"}</li>
        <li>{"entendimento da rota migratória do familiar."}</li>
      </ul>
      
      <p>{"Assim, a data é consequência da preparação."}</p>
      
      <h2>{"Três cenários"}</h2>
      
      <h3>{"Cenário A — emprego garantido + moradia encaminhada"}</h3>
      
      <p>{"Tendência: todos juntos se torna muito mais viável."}</p>
      
      <h3>{"Cenário B — sem emprego + reserva moderada"}</h3>
      
      <p>{"Tendência: europeu primeiro reduz exposição."}</p>
      
      <h3>{"Cenário C — boa reserva, mas crianças e pet"}</h3>
      
      <p>{"A questão deixa de ser apenas dinheiro. Moradia adequada pode ser o gargalo, e uma chegada em etapas pode facilitar."}</p>
      
      <h2>{"A pergunta correta"}</h2>
      
      <ArticleCallout
        type="practical"
        title="Troque a pergunta"
        items={[
          {
            title: "Em vez de",
            description: "\"qual estratégia é melhor?\"",
          },
          {
            title: "Pergunte",
            description: "\"qual estratégia deixa menos problemas críticos acontecendo ao mesmo tempo?\"",
          },
        ]}
      />
      
      <p>{"Esse é o critério mais útil."}</p>
      <ArticleLink
        type="internal"
        items={[
          { href: "/artigos/cidadao-europeu-familia-nao-europeia-planejar-mudanca-irlanda", label: "Cidadão europeu + família não europeia: como planejar a mudança para a Irlanda" },
          { href: "/artigos/quanto-dinheiro-preparar-mudar-irlanda-familia", label: "Quanto dinheiro preparar para mudar para a Irlanda em família?" },
          { href: "/artigos/chegando-irlanda-cidadao-europeu-conjuge-nao-europeu", label: "Chegando à Irlanda: cidadão europeu + cônjuge não europeu" },
          { href: "/artigos/como-conseguir-moradia-irlanda-recem-chegado", label: "Como conseguir moradia na Irlanda sendo recém-chegado" },
        ]}
      />
      <ArticleLink type="internal" items={[{ href: "/artigos/mudar-irlanda-cidadania-europeia-passo-a-passo", label: "Consulte o guia completo da mudança para a Irlanda" }]} />
    </>
  ),
};

export default article;
