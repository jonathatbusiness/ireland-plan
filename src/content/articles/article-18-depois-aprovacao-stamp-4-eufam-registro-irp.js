import { ArticleCallout, ArticleChecklist, ArticleLink } from "@/components/article";

const article = {
  slug: "depois-aprovacao-stamp-4-eufam-registro-irp",
  title: "Depois da aprovação do Stamp 4 EUFAM: registro, IRP e próximos passos",
  seoTitle: "Stamp 4 EUFAM aprovado: registro, IRP e próximos passos",
  seoDescription: "Recebeu aprovação do EU Treaty Rights? Veja approval letter, registro da permissão, IRP e cuidados para evitar gaps.",
  excerpt: "A aprovação não é a última tarefa: siga a carta do ISD e registre a permissão prontamente.",
  category: "imigracao",
  tags: ["Stamp 4 EUFAM", "IRP", "Registro", "Residence Card"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/depois-aprovacao-stamp-4-eufam-registro-irp.webp",
  heroImageAlt: "Casal caminhando em Dublin após concluir etapa administrativa",
  featured: false,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "Immigration Service Delivery — EU Treaty Rights", url: "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/eu-treaty-rights/" },
    { title: "Immigration Service Delivery — Registering your immigration permission", url: "https://www.irishimmigration.ie/registering-your-immigration-permission/" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Depois da approval letter, siga as instruções para registrar a permissão. O ISD recomenda fazer isso prontamente para evitar gaps."}</p>
      </ArticleCallout>
      <p>{"Leia a carta inteira: tipo, validade, local, documentos e eventual necessidade de o familiar europeu acompanhar."}</p>
      <p>{"A orientação atual do ISD descreve o registro após aprovação e os documentos básicos, mas sua carta é a instrução aplicável ao caso."}</p>
      <p>{"Com Stamp 4 EU-FAM registrado, o titular pode trabalhar sem employment permit conforme as regras oficiais."}</p>
      <p>{"Guarde aplicação, comunicações, approval letter e dados de registro. Eles serão úteis em renovação e eventual Permanent Residence Card."}</p>

      <ArticleChecklist
        title="Checklist"
        items={[
          "ler approval letter;",
          "realizar/agendar registro conforme instrução atual;",
          "levar documentos exigidos;",
          "guardar comprovantes;",
          "atualizar situações em que o status seja relevante;",
          "anotar validade e revisar antes do vencimento.",
        ]}
      />
      <ArticleLink
        type="internal"
        items={[
          { href: "/artigos/stamp-4-eufam-guia-familiar-nao-europeu-irlanda", label: "Stamp 4 EUFAM: guia para o familiar não europeu na Irlanda" },
          { href: "/artigos/quanto-tempo-demora-stamp-4-eufam-etapas", label: "Quanto tempo demora o Stamp 4 EUFAM?" },
        ]}
      />
    </>
  ),
};

export default article;
