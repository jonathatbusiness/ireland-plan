import {
  ArticleCallout,
  ArticleFaq,
  ArticleFaqItem,
  ArticleLink,
  ArticleSteps,
  ArticleTable,
} from "@/components/article";

const article = {
  slug: "primeiros-dias-irlanda-o-que-resolver-primeiro",
  title: "Primeiros dias na Irlanda: o que resolver primeiro",
  seoTitle: "Primeiros dias na Irlanda: checklist do recém-chegado",
  seoDescription: "O que resolver primeiro ao chegar à Irlanda: endereço, telefone, transporte, emprego, PPSN, Revenue, moradia e documentação familiar.",
  excerpt: "Os primeiros dias não precisam ser uma corrida aleatória. Resolva primeiro o que desbloqueia as próximas etapas da mudança.",
  category: "vida-pratica",
  tags: ["Primeiros dias Irlanda","PPSN","Moradia","Trabalho","Documentos"],
  author: "jonatha-teixeira",
  date: "2026-08-20",
  updatedAt: "2026-08-20",
  heroImage: "/assets/og/articles/primeiros-dias-irlanda-o-que-resolver-primeiro.webp",
  heroImageAlt: "Recém-chegado organizando documentos e tarefas nos primeiros dias na Irlanda",
  featured: true,
  draft: false,
  readTime: "8 min",
  showLastReviewed: true,
  sources: [
  {
    "title": "Department of Social Protection — PPS Number:",
    "url": "https://www.gov.ie/en/department-of-social-protection/services/get-a-personal-public-service-pps-number/"
  },
  {
    "title": "Revenue — Starting your first job:",
    "url": "https://www.revenue.ie/en/jobs-and-pensions/starting-your-first-job/"
  },
  {
    "title": "Immigration Service Delivery — EU Treaty Rights:",
    "url": "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/eu-treaty-rights/"
  },
  {
    "title": "Transport for Ireland:",
    "url": "https://www.transportforireland.ie/"
  },
  {
    "title": "Residential Tenancies Board:",
    "url": "https://www.rtb.ie/"
  }
],
  content: (
    <>
      <p>{"Os primeiros dias na Irlanda têm dezenas de pequenas tarefas. Se você tentar resolver tudo ao mesmo tempo, gasta energia sem necessariamente avançar."}</p>
      
      <ArticleCallout type="important" title="Resposta rápida"><p>{"priorize o que desbloqueia outras coisas: endereço, comunicação, transporte, trabalho, PPSN/Revenue e documentação de residência. Compras e detalhes de conforto vêm depois."}</p></ArticleCallout>
      
      <h2>{"Primeiras 24--48 horas"}</h2>
      
      <h3>{"Confirme sua acomodação"}</h3>
      
      <p>{"Guarde:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"booking;"}</li>
        <li>{"contrato;"}</li>
        <li>{"recibos;"}</li>
        <li>{"confirmação de endereço."}</li>
      </ul>
      
      <h3>{"Tenha telefone e internet"}</h3>
      
      <p>{"Você precisará receber:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"contatos de emprego;"}</li>
        <li>{"códigos;"}</li>
        <li>{"mensagens de landlords;"}</li>
        <li>{"comunicações de serviços."}</li>
      </ul>
      
      <h3>{"Entenda seu transporte"}</h3>
      
      <p>{"Antes de comprar qualquer coisa, descubra como realmente fará os deslocamentos."}</p>
      
      <p>{"Se estiver em Dublin, pesquise Leap Card e rede TFI. Em outras cidades, veja ônibus e rail aplicáveis."}</p>
      
      <h2>{"Primeira semana"}</h2>
      
      <h3>{"Se está procurando emprego"}</h3>
      
      <ul className="list-disc pl-6">
        <li>{"atualizar localização no CV/LinkedIn;"}</li>
        <li>{"informar que já está na Irlanda;"}</li>
        <li>{"intensificar candidaturas;"}</li>
        <li>{"marcar conversas;"}</li>
        <li>{"entender commute antes de aceitar."}</li>
      </ul>
      
      <h3>{"Se já começou emprego"}</h3>
      
      <p>{"Priorize PPSN e Revenue."}</p>
      
      <p>{"O Revenue orienta novos trabalhadores a registrar o primeiro emprego para evitar Emergency Tax."}</p>
      
      <h3>{"Comece a construir prova de endereço"}</h3>
      
      <p>{"Não jogue fora correspondência útil."}</p>
      
      <p>{"Organize pasta digital por mês."}</p>
      
      <h2>{"Moradia de longo prazo"}</h2>
      
      <p>{"Comece cedo, mas não transforme desespero em decisão."}</p>
      
      <p>{"Tenha:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"documentos;"}</li>
        <li>{"referências;"}</li>
        <li>{"prova de emprego quando disponível;"}</li>
        <li>{"orçamento máximo;"}</li>
        <li>{"bairros alternativos."}</li>
      </ul>
      
      <p>{"Responda rápido a anúncios, mas valide antes de pagar."}</p>
      
      <h2>{"Para o familiar não europeu"}</h2>
      
      <p>{"Se a permanência será baseada em EU Treaty Rights:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"confirmar formulário correto;"}</li>
        <li>{"organizar documentos;"}</li>
        <li>{"acompanhar atividade do cidadão europeu;"}</li>
        <li>{"reunir prova de residência;"}</li>
        <li>{"preparar aplicação no ISD Customer Portal."}</li>
      </ul>
      
      <p>{"Não espere a acomodação temporária terminar para começar a entender o processo."}</p>
      
      <h2>{"Para famílias com crianças"}</h2>
      
      <p>{"Enquanto um adulto resolve trabalho/documentação, outro fluxo precisa começar:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"shortlist de escolas;"}</li>
        <li>{"childcare;"}</li>
        <li>{"bairros;"}</li>
        <li>{"transporte."}</li>
      </ul>
      
      <p>{"Evite fechar casa sem verificar essa rotina."}</p>
      
      <h2>{"Ordem sugerida"}</h2>
      
      <ArticleSteps items={[
        {
          "title": "acomodação e endereço;"
        },
        {
          "title": "telefone/internet;"
        },
        {
          "title": "transporte;"
        },
        {
          "title": "trabalho;"
        },
        {
          "title": "PPSN;"
        },
        {
          "title": "Revenue;"
        },
        {
          "title": "documentação de EU Treaty Rights;"
        },
        {
          "title": "busca de moradia definitiva;"
        },
        {
          "title": "escola/childcare;"
        },
        {
          "title": "serviços e rotina permanente."
        }
      ]} />
      
      <p>{"A ordem pode mudar conforme a situação, mas o princípio é o mesmo: resolver primeiro o que desbloqueia mais coisas."}</p>
      
      <h2>{"O que pode esperar"}</h2>
      
      <ul className="list-disc pl-6">
        <li>{"decoração;"}</li>
        <li>{"compras grandes;"}</li>
        <li>{"carro sem necessidade comprovada;"}</li>
        <li>{"contratos longos de serviços;"}</li>
        <li>{"decisões permanentes sobre bairro antes de conhecer commute."}</li>
      </ul>
      
      <h2>{"Crie uma pasta de instalação"}</h2>
      
      <p>{"Estrutura sugerida:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"Identidade"}</li>
        <li>{"Trabalho"}</li>
        <li>{"Revenue"}</li>
        <li>{"PPSN"}</li>
        <li>{"Moradia"}</li>
        <li>{"Imigração"}</li>
        <li>{"Escola"}</li>
        <li>{"Saúde"}</li>
        <li>{"Recibos"}</li>
      </ul>
      
      <p>{"A organização parece exagero até o momento em que o mesmo documento é solicitado pela terceira vez."}</p>
      
      <h2>{"Primeiros 30 dias: objetivo real"}</h2>
      
      <p>{"Não é \"estar totalmente estabelecido\"."}</p>
      
      <p>{"É chegar ao ponto em que:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"existe renda ou pipeline forte;"}</li>
        <li>{"documentação está andando;"}</li>
        <li>{"a moradia definitiva está sendo buscada com critério;"}</li>
        <li>{"a família entende a cidade;"}</li>
        <li>{"as próximas decisões são baseadas em informação real."}</li>
      </ul>
      <ArticleLink
        type="internal"
        items={[
          { href: "/artigos/chegando-irlanda-cidadao-europeu-conjuge-nao-europeu", label: "Chegando à Irlanda: cidadão europeu + cônjuge não europeu" },
          { href: "/artigos/como-conseguir-moradia-irlanda-recem-chegado", label: "Como conseguir moradia na Irlanda sendo recém-chegado" },
          { href: "/artigos/trabalhar-irlanda-cidadania-europeia", label: "Trabalhar na Irlanda com cidadania europeia: o que muda na prática" },
          { href: "/artigos/pps-number-quando-pedir-para-que-serve", label: "PPS Number: quando pedir, para que serve e o que o recém-chegado precisa saber" },
        ]}
      />
      <ArticleLink type="internal" items={[{ href: "/artigos/mudar-irlanda-cidadania-europeia-passo-a-passo", label: "Entenda onde os primeiros dias se encaixam na mudança completa" }]} />
    </>
  ),
};

export default article;
