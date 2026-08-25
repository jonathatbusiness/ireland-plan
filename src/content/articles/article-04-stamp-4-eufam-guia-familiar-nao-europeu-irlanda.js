import {
  ArticleCallout,
  ArticleFaq,
  ArticleFaqItem,
  ArticleLink,
  ArticleHighlightItem,
  ArticleSteps,
  ArticleTable,
} from "@/components/article";

const article = {
  slug: "stamp-4-eufam-guia-familiar-nao-europeu-irlanda",
  title: "Stamp 4 EUFAM: guia para o familiar não europeu na Irlanda",
  seoTitle: "Stamp 4 EUFAM na Irlanda: guia para familiar não europeu",
  seoDescription: "Entenda o Stamp 4 EUFAM, quem pode solicitar residência como familiar de cidadão europeu na Irlanda, Treaty Rights, aplicação, documentos e próximos passos.",
  excerpt: "O Stamp 4 EU-FAM é a permissão associada ao direito de residência de familiares elegíveis de cidadãos europeus que exercem livre circulação na Irlanda.",
  category: "imigracao",
  tags: ["Stamp 4 EUFAM","EU Treaty Rights","Cônjuge não europeu","Imigração Irlanda"],
  author: "jonatha-teixeira",
  date: "2026-08-20",
  updatedAt: "2026-08-20",
  heroImage: "/assets/og/articles/stamp-4-eufam-guia-familiar-nao-europeu-irlanda.webp",
  heroImageAlt: "Documentos organizados para processo de residência de familiar de cidadão europeu na Irlanda",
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
    "title": "Immigration Service Delivery — Glossary:",
    "url": "https://www.irishimmigration.ie/registering-your-immigration-permission/information-on-registering/glossary-of-immigration-terms/"
  },
  {
    "title": "Immigration Service Delivery — Joining an EEA or Swiss National:",
    "url": "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/"
  }
],
  content: (
    <>
      <p>{"O Stamp 4 EU-FAM é frequentemente descrito como \"o visto do cônjuge de europeu\", mas essa simplificação esconde o que realmente determina o processo."}</p>
      
      <ArticleCallout type="important" title="Resposta rápida"><p>{"o familiar não europeu pode obter direito de residência na Irlanda com base nos EU Treaty Rights quando se enquadra na relação familiar prevista e o cidadão europeu está exercendo seus direitos de livre circulação no país. A aplicação para Residence Card é feita estando na Irlanda."}</p></ArticleCallout>
      
      <h2>{"O que é o Stamp 4 EU-FAM?"}</h2>
      
      <p>{"Na terminologia do Immigration Service Delivery, o familiar não EEA aprovado como qualifying family member pode receber um Stamp 4 EU-FAM, correspondente ao Residence Card de familiar de cidadão da União."}</p>
      
      <p>{"Com essa permissão, não é necessário employment permit ou business permission para trabalhar."}</p>
      
      <h2>{"Quem pode ser qualifying family member?"}</h2>
      
      <p>{"A página atual do ISD inclui, entre outros:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"cônjuge ou civil partner;"}</li>
        <li>{"descendentes diretos até 21 anos;"}</li>
        <li>{"descendentes diretos dependentes com 21 anos ou mais;"}</li>
        <li>{"determinados ascendentes diretos dependentes."}</li>
      </ul>
      
      <p>{"Há também a categoria de permitted family member, que pode abranger de facto partner e outros familiares em situações específicas."}</p>
      
      <p>{"Não trate \"união estável brasileira\" como tradução jurídica automática de de facto partner. O enquadramento deve seguir os critérios irlandeses."}</p>
      
      <h2>{"O cidadão europeu precisa estar fazendo o quê?"}</h2>
      
      <p>{"Para permanência superior a três meses, o cidadão europeu precisa estar exercendo Treaty Rights."}</p>
      
      <p>{"As principais bases indicadas pelo ISD são:"}</p>
      
      <ul className="list-disc pl-6">
        <li>{"empregado;"}</li>
        <li>{"autônomo;"}</li>
        <li>{"estudante, quando aplicável e cumpridas as condições;"}</li>
        <li>{"autossuficiente."}</li>
      </ul>
      
      <p>{"Para famílias que chegam para trabalhar, emprego costuma ser a situação mais simples de compreender e documentar."}</p>
      
      <h2>{"A aplicação é feita do Brasil?"}</h2>
      
      <p>{"Não."}</p>
      
      <p>{"A página oficial informa que o pedido de EU Treaty Rights é in-country: o familiar deve estar na Irlanda para solicitar a permissão."}</p>
      
      <p>{"Além disso, para a aplicação como qualifying family member, tanto o familiar quanto o cidadão europeu devem estar vivendo na Irlanda."}</p>
      
      <h2>{"Qual formulário?"}</h2>

      <ArticleCallout type="important" title="Atenção a orientações antigas">
        <p>{"Você ainda pode encontrar dicas online dizendo que a solicitação do Stamp 4 EUFAM/EU Treaty Rights é feita por correspondência, com envio de formulário e documentos pelo correio. Esse era um caminho comum em orientações antigas, mas o processo foi atualizado: hoje, a orientação principal para EUTR1 e EUTR1A é fazer a aplicação pelo ISD Customer Portal, com envio online das informações e documentos."}</p>
        <p>{"O formulário em papel ainda pode aparecer como alternativa em alguns casos, mas tende a ser menos prático e não oferece o mesmo acompanhamento pelo portal. Antes de iniciar, confirme sempre a página oficial do ISD."}</p>
      </ArticleCallout>

      <ArticleHighlightItem icon="file">
        <p>
        {"Para qualifying family member, a orientação atual é utilizar o Form EUTR1 pelo "}
        <a className="font-semibold text-[color:var(--orange)]" href="https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/eu-treaty-rights/" target="_blank" rel="noreferrer">
          ISD Customer Portal
        </a>
        {"."}
        </p>
      </ArticleHighlightItem>
      
      <ArticleHighlightItem icon="file">
        <p>{"Para permitted family member, a referência é o Form EUTR1A."}</p>
      </ArticleHighlightItem>
      
      <p>{"Sempre confirme no portal oficial antes de iniciar, porque processos e interfaces podem mudar."}</p>
      
      <h2>{"Fluxo prático"}</h2>
      
      <ArticleSteps items={[
        {
          "title": "cidadão europeu e familiar estão na Irlanda;"
        },
        {
          "title": "confirmar categoria familiar;"
        },
        {
          "title": "confirmar Treaty Right exercido pelo cidadão europeu;"
        },
        {
          "title": "criar/acessar conta no ISD Customer Portal;"
        },
        {
          "title": "selecionar a aplicação adequada;"
        },
        {
          "title": "preencher os dados;"
        },
        {
          "title": "anexar documentação;"
        },
        {
          "title": "submeter;"
        },
        {
          "title": "acompanhar pelo portal;"
        },
        {
          "title": "responder a pedidos de documentos adicionais;"
        },
        {
          "title": "se aprovado, seguir as instruções de registro da permissão."
        }
      ]} />
      
      <h2>{"Que documentos esperar?"}</h2>
      
      <p>{"A lista depende da situação."}</p>
      
      <p>{"Em um cenário de cônjuge + cidadão europeu empregado, prepare-se para demonstrar quatro blocos."}</p>
      
      <h3>{"Identidade"}</h3>
      
      <ul className="list-disc pl-6">
        <li>{"passaportes/documentos de identidade."}</li>
      </ul>
      
      <h3>{"Relação familiar"}</h3>
      
      <ul className="list-disc pl-6">
        <li>{"certidão de casamento e documentação pertinente."}</li>
      </ul>
      
      <h3>{"Residência"}</h3>
      
      <ul className="list-disc pl-6">
        <li>{"evidências do endereço e de que ambos vivem na Irlanda."}</li>
      </ul>
      
      <h3>{"Treaty Rights"}</h3>
      
      <ul className="list-disc pl-6">
        <li>{"evidências de emprego e atividade do cidadão europeu."}</li>
      </ul>
      
      <p>{"O processo oficial pode solicitar documentação adicional. Não transforme uma checklist de experiência pessoal em lista universal."}</p>
      
      <h2>{"E se ainda não houver contrato de aluguel definitivo?"}</h2>
      
      <p>{"Esse é um problema comum de recém-chegados."}</p>
      
      <p>{"O ponto importante é guardar desde o primeiro dia evidências reais de residência e endereço. Dependendo da situação, diferentes documentos podem ajudar a demonstrar onde a pessoa vive."}</p>
      
      <p>{"O Department of Social Protection, por exemplo, aceita para PPSN documentos como tenancy agreement, utility bill, documento oficial, bank statement e, em determinadas situações, confirmação de terceiro."}</p>
      
      <p>{"Isso não significa que a lista do PPSN substitui a exigência migratória; mostra apenas por que organizar prova de endereço desde a chegada é estratégico."}</p>
      
      <h2>{"Quanto tempo leva?"}</h2>
      
      <p>{"O ISD informa atualmente que uma decisão pode levar até seis meses."}</p>
      
      <p>{"Isso não significa que todo caso levará exatamente seis meses."}</p>
      
      <p>{"Experiências reais podem mostrar períodos menores ou etapas intermediárias, mas prazo observado em um caso não é prazo oficial para o próximo."}</p>
      
      <h2>{"Existe permissão temporária?"}</h2>
      
      <p>{"O ISD prevê possibilidade de temporary immigration permission em determinados cenários. Para permitted family members, a página oficial explica expressamente que o Ministro pode decidir conceder uma permissão temporária enquanto a aplicação é processada, e documentação insuficiente pode impedir essa concessão."}</p>
      
      <p>{"Para qualquer caso individual, não assuma direito automático a trabalhar durante a espera sem verificar a permissão efetivamente concedida."}</p>
      
      <h2>{"Depois da aprovação"}</h2>
      
      <p>{"A aprovação não termina necessariamente no clique do portal."}</p>
      
      <p>{"O ISD orienta o aprovado a:"}</p>
      
      <ArticleSteps items={[
        {
          "title": "receber a approval letter;"
        },
        {
          "title": "registrar a permissão conforme instruções;"
        },
        {
          "title": "levar os documentos exigidos;"
        },
        {
          "title": "comparecer com o familiar EEA quando a carta exigir."
        }
      ]} />
      
      <p>{"Depois do registro, o familiar passa a ter a documentação correspondente à sua permissão."}</p>
      
      <h2>{"O erro mais comum de planejamento"}</h2>
      
      <ArticleCallout
        type="practical"
        title="A sequência real"
        items={[
          {
            title: "Planejamento frágil",
            description: "chegar → pedir Stamp 4 → vida resolvida.",
          },
          {
            title: "Planejamento mais realista",
            description: "chegar → comprovar relação + residência + Treaty Rights → aplicar → atravessar o processamento → registrar a permissão.",
          },
        ]}
      />
      
      <p>{"Planeje dinheiro, trabalho e moradia levando isso em conta."}</p>
      
      <ArticleFaq title="Perguntas frequentes">
      <ArticleFaqItem question="O Stamp 4 EU-FAM exige employment permit?"><p>{"Depois de concedido e registrado, não. O ISD informa que o titular não precisa de employment permit ou business permission para trabalhar."}</p></ArticleFaqItem>
      <ArticleFaqItem question="Posso solicitar EU Treaty Rights ainda no Brasil?"><p>{"Não para a Residence Card descrita aqui. A aplicação é feita estando na Irlanda."}</p></ArticleFaqItem>
      <ArticleFaqItem question="O cidadão europeu precisa obrigatoriamente estar empregado?"><p>{"Não. Emprego é uma das formas de exercício de Treaty Rights. Existem outras condições previstas."}</p></ArticleFaqItem>
      <ArticleFaqItem question="Um Residence Card emitido por outro país da UE vale para morar permanentemente na Irlanda?"><p>{"O ISD informa que um residence card emitido por outro Estado-Membro não autoriza por si só a permanência de longo prazo na Irlanda; o Residence Card para residência irlandesa deve ser emitido pelas autoridades irlandesas."}</p></ArticleFaqItem>
      </ArticleFaq>
      <ArticleLink
        type="internal"
        items={[
          { href: "/artigos/eu-treaty-rights-cidadao-europeu-irlanda", label: "EU Treaty Rights: o que o cidadão europeu precisa cumprir na Irlanda" },
          { href: "/artigos/chegando-irlanda-cidadao-europeu-conjuge-nao-europeu", label: "Chegando à Irlanda: cidadão europeu + cônjuge não europeu" },
          { href: "/artigos/conjuge-nao-europeu-trabalhar-enquanto-aguarda-stamp-4-eufam", label: "O cônjuge não europeu pode trabalhar enquanto aguarda o Stamp 4 EUFAM?" },
          { href: "/artigos/pps-number-quando-pedir-para-que-serve", label: "PPS Number: quando pedir, para que serve e o que o recém-chegado precisa saber" },
        ]}
      />
    </>
  ),
};

export default article;
