import {
  ArticleCallout,
  ArticleFaq,
  ArticleFaqItem,
  ArticleLink,
  ArticleSteps,
  ArticleTable,
} from "@/components/article";

const article = {
  slug: "pps-number-quando-pedir-para-que-serve",
  title: "PPS Number: quando pedir, para que serve e o que o recém-chegado precisa saber",
  seoTitle: "PPS Number na Irlanda: como pedir e para que serve",
  seoDescription: "Guia do PPS Number para recém-chegados: quem precisa, como solicitar online, documentos de identidade e endereço e relação com emprego e Revenue.",
  excerpt: "O PPSN conecta o recém-chegado a emprego, tributação e serviços públicos. Entenda quando solicitar e quais provas preparar.",
  category: "trabalho",
  tags: ["PPS Number","PPSN","Revenue","Trabalho Irlanda","Documentos Irlanda"],
  author: "jonatha-teixeira",
  date: "2026-08-20",
  updatedAt: "2026-08-20",
  heroImage: "/assets/og/articles/pps-number-quando-pedir-para-que-serve.webp",
  heroImageAlt: "Documentos e formulário digital para solicitar PPS Number na Irlanda",
  featured: false,
  draft: false,
  readTime: "8 min",
  showLastReviewed: true,
  sources: [
  {
    "title": "Department of Social Protection — Get a PPS Number:",
    "url": "https://www.gov.ie/en/department-of-social-protection/services/get-a-personal-public-service-pps-number/"
  },
  {
    "title": "Revenue — Starting your first job:",
    "url": "https://www.revenue.ie/en/jobs-and-pensions/starting-your-first-job/what-you-should-do.aspx"
  }
],
  content: (
    <>
      <p>{"O Personal Public Service Number (PPSN) é um identificador usado para acessar serviços públicos e interagir com órgãos do Estado irlandês."}</p>
      
      <p>{"Para quem chega para trabalhar, ele aparece muito cedo."}</p>
      
      <ArticleCallout type="important" title="Resposta rápida"><p>{"adultos podem solicitar o PPSN online pelo MyWelfare. É necessário demonstrar identidade, endereço e um motivo válido para precisar do número — emprego é um desses motivos."}</p></ArticleCallout>
      
      <h2>{"Para que serve?"}</h2>
      
      <p>{"O Department of Social Protection cita usos como:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"emprego;"}</li>
        <li>{"benefícios sociais;"}</li>
        <li>{"determinadas interações com serviços públicos;"}</li>
        <li>{"driver licence;"}</li>
        <li>{"cursos;"}</li>
        <li>{"outros serviços de órgãos autorizados."}</li>
      </ul>
      
      <p>{"Ele não é um \"documento de imigração\"."}</p>
      
      <h2>{"Como solicitar"}</h2>
      
      <p>{"A orientação atual permite solicitação online pelo MyWelfare com conta MyGovID."}</p>
      
      <p>{"Prepare três blocos:"}</p>
      
      <h3>{"Identidade"}</h3>
      
      <p>{"Para cidadão EU/EEA, passaporte atual ou national identity card são exemplos aceitos."}</p>
      
      <p>{"Para não EU/EEA, a página oficial lista passaporte atual ou documento de viagem aplicável."}</p>
      
      <h3>{"Endereço"}</h3>
      
      <p>{"O documento deve demonstrar nome e endereço e, em regra, ser recente."}</p>
      
      <p>{"Exemplos oficiais incluem:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"utility bill;"}</li>
        <li>{"documento/carta oficial;"}</li>
        <li>{"bank statement;"}</li>
        <li>{"lease/tenancy agreement;"}</li>
        <li>{"confirmação oficial de endereço por terceiro."}</li>
      </ul>
      
      <p>{"Se estiver hospedado com amigos ou parentes, a orientação oficial prevê combinação de household bill e confirmação do titular."}</p>
      
      <h3>{"Motivo"}</h3>
      
      <p>{"Você precisa mostrar por que necessita do PPSN."}</p>
      
      <p>{"Emprego é uma razão reconhecida."}</p>
      
      <h2>{"Preciso esperar ter casa definitiva?"}</h2>
      
      <p>{"Não necessariamente."}</p>
      
      <p>{"O importante é conseguir demonstrar o endereço real de acordo com as regras."}</p>
      
      <p>{"Isso é mais um motivo para guardar documentação da acomodação inicial."}</p>
      
      <h2>{"PPSN e primeiro emprego"}</h2>
      
      <p>{"Ao começar seu primeiro emprego, o Revenue orienta registrar-se para Income Tax."}</p>
      
      <p>{"Você precisará:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"PPSN;"}</li>
        <li>{"myAccount;"}</li>
        <li>{"dados do emprego."}</li>
      </ul>
      
      <p>{"Depois disso, o Revenue emite/atualiza informações tributárias e disponibiliza o RPN ao empregador."}</p>
      
      <h2>{"E se eu começar sem tudo pronto?"}</h2>
      
      <p>{"Você pode ser tributado em emergency basis se o empregador não tiver o Revenue Payroll Notification apropriado."}</p>
      
      <p>{"Regularize cedo."}</p>
      
      <h2>{"PPSN para criança"}</h2>
      
      <p>{"Crianças que vivem na Irlanda mas não nasceram no país podem precisar de solicitação feita pelo responsável."}</p>
      
      <p>{"A orientação do DSP informa que um dos pais/responsáveis precisa ter PPSN antes de solicitar o da criança e será necessário demonstrar a relação."}</p>
      
      <h2>{"PPSN não é Public Services Card"}</h2>
      
      <p>{"Os conceitos se relacionam, mas não são sinônimos."}</p>
      
      <p>{"Não espere \"ter um cartão\" para considerar que o número existe."}</p>
      
      <h2>{"Checklist"}</h2>
      
      <ul className="list-disc pl-6">
        <li>{"criar MyGovID;"}</li>
        <li>{"preparar identidade;"}</li>
        <li>{"preparar prova de endereço;"}</li>
        <li>{"preparar prova do motivo;"}</li>
        <li>{"solicitar no MyWelfare;"}</li>
        <li>{"acompanhar;"}</li>
        <li>{"depois, organizar Revenue quando começar a trabalhar."}</li>
      </ul>
      <ArticleLink
        type="internal"
        items={[
          { href: "/artigos/trabalhar-irlanda-cidadania-europeia", label: "Trabalhar na Irlanda com cidadania europeia: o que muda na prática" },
          { href: "/artigos/primeiros-dias-irlanda-o-que-resolver-primeiro", label: "Primeiros dias na Irlanda: o que resolver primeiro" },
        ]}
      />
    </>
  ),
};

export default article;
