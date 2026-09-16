import {
  ArticleCallout,
  ArticleChecklist,
  ArticleFaq,
  ArticleFaqItem,
  ArticleLink,
  ArticleTable,
} from "@/components/article";
import ResumeArticleCta from "@/components/article/ResumeArticleCta";

const article = {
  slug: "mudar-irlanda-cidadania-europeia-passo-a-passo",
  title: "Mudar para a Irlanda com cidadania europeia: passo a passo da preparação aos primeiros meses",
  seoTitle: "Mudar para a Irlanda com cidadania europeia: passo a passo",
  seoDescription: "Veja o passo a passo para mudar para a Irlanda com cidadania europeia: documentos, moradia, trabalho, PPS Number, família, escola e primeiros passos.",
  primaryKeyword: "mudar para Irlanda com cidadania europeia passo a passo",
  secondaryKeywords: ["mudar para Irlanda com cidadania europeia", "morar na Irlanda com cidadania europeia", "como morar na Irlanda sendo cidadão europeu", "ir para Irlanda com passaporte europeu", "mudança para Irlanda cidadão europeu"],
  searchIntent: "Informacional / guia sequencial",
  excerpt: "Da preparação ainda no Brasil aos primeiros meses no país: veja em que ordem organizar documentos, dinheiro, moradia, trabalho, PPS Number, família e outras etapas para se estabelecer na Irlanda como cidadão europeu.",
  category: "planejamento",
  tags: ["Cidadania europeia", "Morar na Irlanda", "Mudança para Irlanda", "Irlanda", "União Europeia", "Primeiros passos"],
  author: "jonatha-teixeira",
  date: "2026-09-16",
  updatedAt: "2026-09-16",
  lastReviewed: "2026-09",
  heroImage: "/assets/og/articles/mudar-irlanda-cidadania-europeia-passo-a-passo.webp",
  heroImageAlt: "Família chegando à Irlanda para iniciar nova etapa de vida",
  featured: true,
  draft: false,
  readTime: "12 min",
  showLastReviewed: true,
  sources: [
    { title: "Immigration Service Delivery — EU Treaty Rights", url: "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/rights-and-entitlements/eu-treaty-rights/" },
    { title: "Revenue — Starting your first job", url: "https://www.revenue.ie/en/jobs-and-pensions/starting-your-first-job/index.aspx" },
    { title: "Revenue — Emergency Tax", url: "https://www.revenue.ie/en/jobs-and-pensions/emergency-tax/index.aspx" },
    { title: "Department of Social Protection — Get a PPS Number", url: "https://www.gov.ie/en/department-of-social-protection/services/get-a-personal-public-service-pps-number/" },
  ],
  content: (
    <>
      <p>Ter cidadania de outro país da União Europeia, do EEE ou da Suíça facilita a parte migratória e profissional da mudança para a Irlanda. Você não precisa obter previamente um employment permit irlandês para aceitar um emprego.</p>
      <p>Isso não significa simplesmente comprar uma passagem. Documentos, reserva financeira, acomodação, endereço, trabalho, PPS Number, conta bancária e, quando aplicável, a residência de familiares não europeus precisam ser planejados juntos.</p>
      <ArticleCallout type="important">
        <p>Use este artigo como mapa geral. Algumas etapas são sequenciais; outras podem — e muitas vezes devem — avançar ao mesmo tempo.</p>
      </ArticleCallout>

      <h2>O que a cidadania europeia muda</h2>
      <p>O cidadão europeu pode exercer o direito de livre circulação na Irlanda. Para permanências mais longas, entram as regras aplicáveis de EU Treaty Rights: trabalho, atividade autônoma, estudo em determinadas condições ou recursos suficientes.</p>
      <p>O direito do cidadão europeu e a situação migratória de um cônjuge ou familiar não europeu não são automaticamente iguais.</p>
      <ArticleLink type="internal" items={[
        { href: "/artigos/trabalhar-irlanda-cidadania-europeia", label: "Entenda o que muda para trabalhar na Irlanda com cidadania europeia" },
        { href: "/artigos/cidadao-europeu-familia-nao-europeia-planejar-mudanca-irlanda", label: "Veja como planejar a mudança quando a família é mista" },
      ]} />
      <ArticleCallout type="warning">
        <p>Este guia trata principalmente de quem possui cidadania de outro país da UE/EEE/Suíça. As regras de EU Treaty Rights não funcionam da mesma forma para um cidadão irlandês vivendo na própria Irlanda.</p>
      </ArticleCallout>

      <h2>O que resolver ainda no Brasil</h2>
      <p>Antes de viajar, organize documentos, dinheiro, estratégia de chegada e preparação profissional. A meta não é deixar todo o processo concluído, mas saber o que pode começar imediatamente e quais etapas dependem da presença na Irlanda.</p>
      <ArticleChecklist title="Documentos e preparação inicial" items={[
        "Passaporte ou documento europeu válido",
        "Documentos pessoais brasileiros que continuarão sendo utilizados",
        "Certidões de casamento e nascimento, quando aplicável",
        "Diplomas e certificados profissionais relevantes",
        "Versões digitais e cópias de segurança dos documentos importantes",
        "Reserva para passagem, acomodação, depósito, transporte e período sem salário",
        "CV em inglês, LinkedIn e referências profissionais",
      ]} />
      <p>Não traduza, apostile ou solicite documentos indiscriminadamente. Primeiro verifique o requisito do procedimento em que o documento será usado.</p>
      <ArticleLink type="internal" items={[
        { href: "/artigos/documentos-stamp-4-eufam-checklist", label: "Se houver familiar não europeu, confira o checklist de documentos do Stamp 4 EUFAM" },
        { href: "/artigos/quanto-dinheiro-preparar-mudar-irlanda-familia", label: "Estruture a reserva financeira da mudança para a Irlanda" },
      ]} />

      <h2>Ir primeiro ou viajar com a família?</h2>
      <p>O cidadão europeu pode ir primeiro para procurar trabalho, moradia e organizar a estrutura local. Viajar junto evita uma separação temporária, mas concentra acomodação, emprego, escola e documentação no mesmo período.</p>
      <p>Não há resposta universal: compare custo, reserva, suporte familiar, idade das crianças e a necessidade de iniciar a residência de um familiar não europeu.</p>
      <ArticleLink type="internal" items={[{ href: "/artigos/ir-todos-juntos-ou-cidadao-europeu-ir-primeiro", label: "Compare os dois cenários: ir todos juntos ou o cidadão europeu ir primeiro" }]} />

      <h2>As etapas acontecem em paralelo</h2>
      <ArticleTable caption="Dependências comuns durante a instalação" columns={[{ key: "etapa", label: "Etapa" }, { key: "quando", label: "Quando pode começar" }, { key: "depende", label: "O que influencia" }]} rows={[
        { etapa: "Acomodação temporária", quando: "Antes da viagem", depende: "Planejamento e orçamento" },
        { etapa: "Busca por emprego", quando: "Ainda no Brasil", depende: "CV, perfil e disponibilidade" },
        { etapa: "Busca por aluguel", quando: "Assim que fizer sentido", depende: "Renda, referências e mercado" },
        { etapa: "Proof of address", quando: "Após obter endereço aceito", depende: "Requisitos da instituição" },
        { etapa: "PPS Number", quando: "Quando houver necessidade válida", depende: "Identidade, endereço e motivo" },
        { etapa: "Familiar não europeu", quando: "Depois da chegada", depende: "Vínculo e Treaty Rights" },
      ]} />

      <h2>Chegada, moradia e proof of address</h2>
      <p>Hotel, hostel, apart-hotel ou quarto temporário podem funcionar como ponte para visitar imóveis e organizar documentos. Ter onde ficar não é necessariamente o mesmo que possuir proof of address aceito por um serviço.</p>
      <p>Guarde correspondências e documentos oficiais relacionados ao endereço e confirme os requisitos antes de usá-los como comprovante.</p>
      <ArticleLink type="internal" items={[
        { href: "/artigos/acomodacao-temporaria-irlanda-enquanto-procura-aluguel", label: "Planeje a acomodação temporária enquanto procura um aluguel definitivo" },
        { href: "/artigos/como-conseguir-moradia-irlanda-recem-chegado", label: "Saiba como procurar moradia sendo recém-chegado" },
        { href: "/artigos/comprovante-endereco-irlanda-o-que-guardar", label: "Veja o que pode ajudar a construir seu proof of address" },
      ]} />

      <h2>PPS Number, trabalho e conta bancária</h2>
      <p>O PPS Number é usado na interação com serviços públicos e tributação. A solicitação exige identidade, prova de endereço e uma razão válida. Quando começar o primeiro emprego, organize PPSN, myAccount e registro no Revenue para reduzir o risco de Emergency Tax.</p>
      <p>Conta bancária, salário e impostos dependem dos requisitos da instituição e da sua situação. Confirme as regras atuais diretamente com os órgãos e instituições responsáveis.</p>
      <ArticleLink type="internal" items={[
        { href: "/artigos/pps-number-quando-pedir-para-que-serve", label: "Entenda quando pedir o PPS Number e para que ele serve" },
        { href: "/artigos/conta-bancaria-irlanda-recem-chegado", label: "Veja o que considerar ao abrir conta bancária" },
        { href: "/artigos/emergency-tax-irlanda-como-sair", label: "Entenda por que acontece a Emergency Tax" },
      ]} />

      <h2>Família não europeia: uma segunda jornada</h2>
      <p>O familiar não europeu pode precisar solicitar o reconhecimento do direito de residência como membro da família do cidadão europeu. A categoria familiar, a documentação e a situação do cidadão europeu exercendo Treaty Rights fazem parte da análise.</p>
      <p>Não trate “tirar o Stamp 4” como o primeiro passo: primeiro entenda o vínculo, o formulário aplicável, as provas de endereço e atividade e o procedimento realizado na Irlanda.</p>
      <ArticleLink type="internal" items={[
        { href: "/artigos/eu-treaty-rights-cidadao-europeu-irlanda", label: "Entenda os EU Treaty Rights na Irlanda" },
        { href: "/artigos/stamp-4-eufam-guia-familiar-nao-europeu-irlanda", label: "Veja o guia do Stamp 4 EUFAM" },
        { href: "/artigos/chegando-irlanda-cidadao-europeu-conjuge-nao-europeu", label: "Planeje a chegada com cônjuge não europeu" },
      ]} />

      <h2>Trabalho, escola e estabilização</h2>
      <p>Comece a pesquisar vagas antes do embarque. Um CV em inglês e adaptado ao cargo ajuda o recrutador a identificar rapidamente sua experiência. Com crianças, escolha cidade e bairro considerando emprego, moradia, escola, childcare e transporte em conjunto.</p>
      <ResumeArticleCta />
      <ArticleChecklist title="Mapa dos primeiros meses" items={["Instalar-se na acomodação inicial", "Intensificar a busca por moradia", "Continuar candidaturas a emprego", "Organizar documentos produzidos na Irlanda", "Construir proof of address", "Solicitar PPS Number quando houver necessidade válida", "Abrir conta conforme os requisitos disponíveis", "Organizar escola e childcare", "Registrar corretamente o primeiro emprego", "Reavaliar o orçamento com base na renda real"]} />
      <ArticleLink type="internal" items={[
        { href: "/artigos/como-fazer-curriculo-irlanda", label: "Monte e adapte seu currículo para o mercado irlandês" },
        { href: "/artigos/mudar-irlanda-com-filhos-planejamento", label: "Considere os pontos específicos de uma mudança com filhos" },
        { href: "/artigos/primeiros-dias-irlanda-o-que-resolver-primeiro", label: "Transforme o planejamento em ações para os primeiros dias" },
      ]} />

      <ArticleCallout type="important" title="Conclusão">
        <p>Mudar para a Irlanda com cidadania europeia fica mais simples quando a mudança é vista como várias trilhas que avançam juntas: documentos, dinheiro, moradia, trabalho, residência familiar e rotina. Use este guia como mapa e aprofunde cada etapa no conteúdo específico quando ela chegar.</p>
      </ArticleCallout>

      <ArticleFaq>
        <ArticleFaqItem question="Preciso de visto para morar na Irlanda se tenho cidadania europeia?"><p>Se você é cidadão de outro país da UE/EEE/Suíça, aplicam-se as regras de livre circulação, não o mesmo regime de visto e employment permit de nacionais de países terceiros. Para mais de três meses, existem condições de EU Treaty Rights.</p></ArticleFaqItem>
        <ArticleFaqItem question="Preciso conseguir emprego antes de me mudar?"><p>Não necessariamente. Porém, começar a busca antes pode reduzir o período financiado pela reserva e pode ser relevante para a situação da família dentro das regras aplicáveis.</p></ArticleFaqItem>
        <ArticleFaqItem question="Preciso ter endereço definitivo antes de viajar?"><p>Não. Acomodação temporária é uma estratégia possível. Ter onde ficar e possuir proof of address são questões diferentes.</p></ArticleFaqItem>
        <ArticleFaqItem question="Meu cônjuge não europeu pode morar comigo na Irlanda?"><p>Existem direitos para determinados familiares de cidadãos da UE/EEE/Suíça que exercem livre circulação, mas a relação e a situação do cidadão europeu precisam ser analisadas. O familiar possui procedimento próprio.</p></ArticleFaqItem>
        <ArticleFaqItem question="É melhor o cidadão europeu ir primeiro?"><p>Depende da reserva, da estrutura familiar e da estratégia. Ir primeiro pode facilitar emprego e moradia; viajar junto evita separação, mas concentra as necessidades.</p></ArticleFaqItem>
      </ArticleFaq>
    </>
  ),
};

export default article;
