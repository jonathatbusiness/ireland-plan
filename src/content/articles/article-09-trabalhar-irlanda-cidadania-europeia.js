import {
  ArticleCallout,
  ArticleFaq,
  ArticleFaqItem,
  ArticleLink,
  ArticleSteps,
  ArticleTable,
} from "@/components/article";

const article = {
  slug: "trabalhar-irlanda-cidadania-europeia",
  title: "Trabalhar na Irlanda com cidadania europeia: o que muda na prática",
  seoTitle: "Trabalhar na Irlanda com cidadania europeia: guia prático",
  seoDescription: "Cidadão europeu precisa de visto para trabalhar na Irlanda? Veja o que muda, PPSN, Revenue, primeiro emprego e documentação para começar.",
  excerpt: "A cidadania europeia remove a barreira do employment permit, mas ainda existem etapas administrativas importantes para começar a trabalhar corretamente.",
  category: "trabalho",
  tags: ["Trabalho Irlanda","Cidadania europeia","PPSN","Revenue"],
  author: "jonatha-teixeira",
  date: "2026-08-20",
  updatedAt: "2026-08-20",
  heroImage: "/assets/og/articles/trabalhar-irlanda-cidadania-europeia.webp",
  heroImageAlt: "Profissional trabalhando em escritório na Irlanda",
  featured: true,
  draft: false,
  readTime: "8 min",
  showLastReviewed: true,
  sources: [
  {
    "title": "Immigration Service Delivery — EU Treaty Rights:",
    "url": "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/eu-treaty-rights/"
  },
  {
    "title": "Revenue — Starting your first job:",
    "url": "https://www.revenue.ie/en/jobs-and-pensions/starting-your-first-job/"
  },
  {
    "title": "Revenue — Moving to Ireland:",
    "url": "https://www.revenue.ie/en/life-events-and-personal-circumstances/moving-to-or-from-ireland/moving-or-returning-to-ireland/"
  }
],
  content: (
    <>
      <p>{"Se você é cidadão da União Europeia, EEE ou Suíça, não precisa de employment permit para trabalhar na Irlanda."}</p>
      
      <p>{"Isso elimina uma das maiores barreiras enfrentadas por candidatos internacionais."}</p>
      
      <p>{"Mas \"poder trabalhar\" e \"estar administrativamente pronto para receber salário corretamente\" são coisas diferentes."}</p>
      
      <h2>{"O que a cidadania europeia muda"}</h2>
      
      <p>{"Para vagas comuns, você pode se apresentar como alguém com direito de trabalhar na Irlanda sem sponsorship de employment permit."}</p>
      
      <p>{"Isso aumenta o universo de empregadores possíveis e reduz fricção no recrutamento."}</p>
      
      <p>{"No CV e em candidaturas em que isso for relevante, deixe claro de forma objetiva:"}</p>
      
      <ArticleCallout type="practical"><p>{"EU citizen — eligible to work in Ireland without employment permit."}</p></ArticleCallout>
      
      <h2>{"Preciso ter PPSN antes de conseguir emprego?"}</h2>
      
      <p>{"Não transforme o PPSN em pré-condição absoluta para começar a procurar vaga."}</p>
      
      <p>{"O próprio Department of Social Protection lista \"take up employment\" como uma razão para solicitar PPSN."}</p>
      
      <p>{"Na prática, emprego e PPSN podem fazer parte da mesma fase de instalação."}</p>
      
      <h2>{"Primeiro emprego: Revenue"}</h2>
      
      <p>{"Ao começar seu primeiro emprego na Irlanda, o Revenue orienta:"}</p>
      
      <ArticleSteps items={[
        {
          "title": "obter PPSN, se ainda não tiver;"
        },
        {
          "title": "criar myAccount;"
        },
        {
          "title": "registrar o primeiro emprego;"
        },
        {
          "title": "consultar o Tax Credit Certificate."
        }
      ]} />
      
      <p>{"Depois, o Revenue disponibiliza ao empregador o Revenue Payroll Notification para que os descontos corretos sejam feitos."}</p>
      
      <h2>{"Emergency Tax"}</h2>
      
      <p>{"Se a informação tributária ainda não estiver corretamente ligada ao emprego, você pode cair em Emergency Tax."}</p>
      
      <p>{"Por isso, não deixe Revenue para \"resolver depois\"."}</p>
      
      <p>{"O primeiro salário é justamente quando dinheiro tende a ser mais necessário."}</p>
      
      <h2>{"O que será descontado"}</h2>
      
      <p>{"Em emprego PAYE, normalmente entram:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"Income Tax;"}</li>
        <li>{"USC;"}</li>
        <li>{"PRSI."}</li>
      </ul>
      
      <p>{"O salário bruto não é o salário disponível para aluguel e despesas."}</p>
      
      <p>{"Faça planejamento financeiro com renda líquida."}</p>
      
      <h2>{"Procurar do Brasil ou só depois de chegar?"}</h2>
      
      <p>{"Começar do Brasil faz sentido."}</p>
      
      <p>{"Mesmo que muitas empresas prefiram candidatos já na Irlanda, você pode:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"adaptar CV;"}</li>
        <li>{"identificar empresas;"}</li>
        <li>{"conversar com recruiters;"}</li>
        <li>{"testar sua faixa salarial;"}</li>
        <li>{"entender exigências;"}</li>
        <li>{"chegar com pipeline de candidaturas."}</li>
      </ul>
      
      <p>{"Para quem possui cidadania europeia, a ausência de necessidade de sponsorship deve ser explicitada."}</p>
      
      <h2>{"Endereço irlandês"}</h2>
      
      <p>{"Não invente endereço."}</p>
      
      <p>{"Quando estiver no Brasil, diga a localização real e a data/condição de relocation quando relevante."}</p>
      
      <p>{"Depois da chegada, atualize CV e LinkedIn."}</p>
      
      <h2>{"A vantagem estratégica para a família"}</h2>
      
      <p>{"Se o cidadão europeu consegue iniciar renda antes da chegada dos demais, ele transforma a mudança familiar."}</p>
      
      <p>{"Passa a existir:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"renda local;"}</li>
        <li>{"payslips;"}</li>
        <li>{"documentação de Treaty Rights;"}</li>
        <li>{"referência de emprego;"}</li>
        <li>{"melhor posição para disputar aluguel."}</li>
      </ul>
      
      <p>{"Por isso, trabalho não é apenas carreira nesse projeto. É infraestrutura migratória e financeira."}</p>
      <ArticleLink
        type="internal"
        items={[
          { href: "/artigos/eu-treaty-rights-cidadao-europeu-irlanda", label: "EU Treaty Rights: o que o cidadão europeu precisa cumprir na Irlanda" },
          { href: "/artigos/pps-number-quando-pedir-para-que-serve", label: "PPS Number: quando pedir, para que serve e o que o recém-chegado precisa saber" },
          { href: "/artigos/ir-todos-juntos-ou-cidadao-europeu-ir-primeiro", label: "Ir todos juntos ou o cidadão europeu ir primeiro?" },
        ]}
      />
      <ArticleLink type="internal" items={[{ href: "/artigos/mudar-irlanda-cidadania-europeia-passo-a-passo", label: "Siga o passo a passo geral da mudança para a Irlanda" }]} />
    </>
  ),
};

export default article;
