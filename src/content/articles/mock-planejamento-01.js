import {
  ArticleCallout,
  ArticleChecklist,
  ArticleFaq,
  ArticleFaqItem,
  ArticleImage,
  ArticleLink,
  ArticleSteps,
  ArticleTable,
} from "@/components/article";

// TEMPORARY MOCK CONTENT - replace with real editorial article.
const article = {
  slug: "cidadao-europeu-familia-nao-europeia-planejar-mudanca",
  title: "Cidadão europeu + família não europeia: como planejar a mudança",
  seoTitle: "Como planejar a mudança familiar para a Irlanda | Plano Irlanda",
  seoDescription:
    "Artigo temporário para validar a estrutura editorial do Plano Irlanda.",
  excerpt:
    "Um ponto de partida para entender as principais etapas da mudança, da preparação inicial à organização da vida na Irlanda.",
  category: "planejamento",
  tags: ["Família", "Planejamento", "Irlanda"],
  author: "jonatha-teixeira",
  date: "2026-08-20",
  updatedAt: "2026-08-20",
  heroImage: "/assets/articles/mock-planejamento.svg",
  heroImageAlt: "Ilustração abstrata de um plano de mudança familiar.",
  featured: true,
  draft: true,
  readTime: "4 min",
  showLastReviewed: true,
  sources: [],
  content: (
    <>
      <p>
        Este é um conteúdo temporário usado apenas para validar a estrutura do
        artigo, o ritmo visual da página e os componentes editoriais.
      </p>

      <ArticleCallout type="important" title="Resposta rápida">
        <p>
          Este bloco demonstra como uma informação importante aparecerá em um
          artigo real, sem apresentar orientação migratória definitiva.
        </p>
      </ArticleCallout>

      <ArticleTable
        caption="Tabela temporária apenas para validação visual."
        columns={[
          { key: "criterio", label: "Critério" },
          { key: "opcaoA", label: "Opção A" },
          { key: "opcaoB", label: "Opção B" },
        ]}
        rows={[
          {
            id: "linha-1",
            criterio: "Organização",
            opcaoA: "Cenário temporário",
            opcaoB: "Cenário alternativo",
          },
          {
            id: "linha-2",
            criterio: "Documentos",
            opcaoA: "Lista curta",
            opcaoB: "Lista revisada",
          },
        ]}
      />

      <ArticleSteps
        items={[
          {
            title: "Mapear o cenário",
            description: "Etapa placeholder para testar processos sequenciais.",
          },
          {
            title: "Separar dúvidas",
            description: "Texto neutro para validar espaçamento e hierarquia.",
          },
          {
            title: "Revisar fontes",
            description: "Exemplo visual sem conteúdo editorial definitivo.",
          },
        ]}
      />

      <ArticleChecklist
        title="Checklist temporário"
        groups={[
          {
            title: "Antes do artigo real",
            items: ["Validar layout", "Conferir leitura em mobile"],
          },
          {
            title: "Depois",
            items: ["Substituir por conteúdo revisado"],
          },
        ]}
      />

      <ArticleImage
        src="/assets/articles/mock-planejamento.svg"
        alt="Ilustração abstrata de um plano de mudança familiar."
        caption="Imagem temporária usada para validar o componente editorial."
      />

      <ArticleLink href="/categoria/planejamento" type="internal">
        Explorar outros conteúdos temporários de planejamento
      </ArticleLink>

      <ArticleLink
        href="https://example.com"
        type="external"
        title="Exemplo externo"
      >
        Link externo placeholder para validar comportamento seguro
      </ArticleLink>

      <ArticleFaq title="Perguntas frequentes temporárias">
        <ArticleFaqItem question="Este é um artigo real?">
          <p>Não. Este mock existe apenas para demonstrar os componentes.</p>
        </ArticleFaqItem>
        <ArticleFaqItem question="As respostas são definitivas?">
          <p>Não. O conteúdo real será escrito e revisado em outra etapa.</p>
        </ArticleFaqItem>
      </ArticleFaq>

      <h2>Seção temporária</h2>
      <p>
        O artigo real será escrito em uma etapa futura, com fontes, contexto e
        revisão específica.
      </p>
    </>
  ),
};

export default article;
