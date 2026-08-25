import {
  ArticleCallout,
  ArticleChecklist,
  ArticleLink,
  ArticleTable,
} from "@/components/article";
import ResumeArticleCta from "@/components/article/ResumeArticleCta";

const article = {
  slug: "como-fazer-curriculo-irlanda",
  title: "Como fazer um currículo para a Irlanda: modelo, estrutura e dicas para adaptar seu CV",
  seoTitle: "Currículo Irlanda: como fazer seu CV + modelo e dicas",
  seoDescription: "Aprenda como fazer um currículo para a Irlanda: estrutura, modelo, o que colocar e retirar, ATS, experiências e como adaptar o CV para cada vaga.",
  primaryKeyword: "currículo Irlanda",
  secondaryKeywords: [
    "modelo de currículo Irlanda",
    "como fazer currículo na Irlanda",
    "currículo para Irlanda",
    "currículo na Irlanda",
    "CV Irlanda",
    "currículo padrão irlandês",
    "CV padrão irlandês",
    "formato de CV para Irlanda",
    "exemplo de currículo Irlanda",
  ],
  searchIntent: "Informacional + ferramenta",
  excerpt: "Um bom CV para a Irlanda não é o que conta toda a sua história: é o que torna mais fácil para o recrutador encontrar as informações relevantes para aquela vaga. Veja como estruturar, selecionar e adaptar seu currículo.",
  category: "trabalho",
  tags: ["Currículo Irlanda", "CV Irlanda", "Currículo irlandês", "Emprego Irlanda", "ATS", "Currículo em inglês"],
  author: "jonatha-teixeira",
  date: "2026-08-25",
  updatedAt: "2026-08-25",
  heroImage: "/assets/og/articles/como-fazer-curriculo-irlanda.webp",
  heroImageAlt: "Profissional preparando currículo para candidatura a emprego na Irlanda",
  featured: true,
  draft: false,
  readTime: "11 min",
  showLastReviewed: true,
  hideAutoResumeCta: true,
  sources: [
    { title: "QQI / NARIC Ireland", url: "https://www.qqi.ie/what-we-do/qqi-awards/recognition-of-foreign-qualifications" },
    { title: "Citizens Information — employment", url: "https://www.citizensinformation.ie/en/employment/" },
    { title: "Diretrizes editoriais do Gerador de Currículo Irlanda", url: "" },
  ],
  content: (
    <>
      <p>{"Não existe um único modelo obrigatório de currículo irlandês que todo candidato precise copiar. O que funciona é uma combinação muito mais simples: um CV claro, em inglês, fácil de ler e adaptado à vaga para a qual você está se candidatando."}</p>
      <p>{"Isso também significa que um bom currículo não precisa contar toda a sua vida profissional."}</p>
      <p>{"A informação mais importante é aquela que ajuda o recrutador a responder rapidamente: “Essa pessoa faz sentido para esta vaga?”"}</p>

      <ArticleCallout type="important" title="O essencial">
        <p>{"Use um documento simples, em inglês, normalmente com uma ou duas páginas, sem foto ou informações pessoais desnecessárias. Destaque Profile, Skills, experiências, formação e cursos conforme a relevância para a vaga — e adapte o CV antes de cada candidatura."}</p>
      </ArticleCallout>

      <h2>{"Existe um modelo de currículo irlandês?"}</h2>
      <p>{"Não existe um layout oficial obrigatório para todas as candidaturas na Irlanda."}</p>
      <p>{"Quando alguém procura por “modelo de currículo Irlanda” ou “CV padrão irlandês”, o mais útil não é encontrar um arquivo visual específico para copiar, mas entender como organizar as informações que um recrutador precisa encontrar."}</p>

      <ArticleChecklist
        title="Estrutura segura para grande parte das candidaturas"
        items={[
          "Contact Details",
          "Professional Profile / Personal Summary",
          "Key Skills",
          "Professional Experience",
          "Education",
          "Certifications & Training, quando relevantes",
          "Additional Information, quando necessária",
          "References",
        ]}
      />

      <p>{"Nem todas essas seções precisam aparecer em todos os currículos. Uma seção não deve existir apenas porque o template possui espaço para ela."}</p>
      <p>{"O currículo deve se adaptar ao candidato e à vaga, não o contrário."}</p>

      <ResumeArticleCta />

      <h2>{"A regra mais importante: relevância vale mais que quantidade"}</h2>
      <p>{"Um erro comum é tratar o CV como um arquivo permanente contendo absolutamente tudo que a pessoa já fez. Para candidatura, isso pode trabalhar contra você."}</p>
      <p>{"Se a mesma pessoa se candidata a uma vaga de Barista e depois a Business Analyst, o histórico continua sendo o mesmo. O currículo não."}</p>
      <p>{"Um bom CV é um documento vivo. Profile, Skills, experiências enfatizadas, cursos, informações adicionais e até o espaço dedicado a cada seção podem mudar conforme a candidatura."}</p>

      <h2>{"Currículo para Cleaner ou Barista é diferente de um currículo profissional?"}</h2>
      <p>{"Não é necessário criar dois conceitos completamente diferentes de currículo. A estrutura básica pode continuar semelhante. O que muda é o peso das informações."}</p>

      <ArticleTable
        caption="O peso das informações muda conforme a vaga."
        columns={[
          { key: "entrada", label: "Para funções operacionais/de entrada" },
          { key: "profissional", label: "Para funções profissionais/especializadas" },
        ]}
        rows={[
          { entrada: "Experiência prática", profissional: "Experiência especializada" },
          { entrada: "Atendimento ao cliente", profissional: "Resultados e impacto" },
          { entrada: "Organização e rotina", profissional: "Ferramentas e metodologias" },
          { entrada: "Trabalho em equipe", profissional: "Conhecimento técnico" },
          { entrada: "Segurança e procedimentos", profissional: "Formação relevante" },
          { entrada: "Disponibilidade", profissional: "Certificações" },
          { entrada: "Confiabilidade", profissional: "LinkedIn" },
          { entrada: "Transferable skills", profissional: "Portfólio, quando aplicável" },
        ]}
      />

      <p>{"Para uma vaga de Cleaner, uma pós-graduação sem relação com a função pode simplesmente consumir espaço. Para uma vaga especializada, a mesma formação pode ser uma das informações mais importantes do currículo."}</p>
      <p>{"A pergunta não é “Essa informação é boa?”. É “Essa informação fortalece esta candidatura?”"}</p>

      <h2>{"Contact Details: o que colocar no topo do CV"}</h2>
      <p>{"O início deve permitir que o recrutador identifique e contate você facilmente: nome, localização, telefone, e-mail, LinkedIn quando relevante e portfólio quando relevante."}</p>
      <p>{"Evite transformar essa área em ficha cadastral. Não há necessidade de incluir por padrão foto, data de nascimento, gênero, estado civil ou nacionalidade."}</p>
      <ArticleCallout
        type="warning"
        title="Atenção ao endereço no CV"
        items={[
          "Não coloque rua, número, complemento ou endereço completo no currículo.",
          "Use apenas cidade e país, por exemplo: Dublin, Ireland ou São Paulo, Brazil.",
          "Não invente uma localização na Irlanda. Se ainda estiver no Brasil, informe sua localização real e, quando fizer sentido, a previsão de mudança.",
        ]}
      />

      <h2>{"Nacionalidade ou direito de trabalhar na Irlanda?"}</h2>
      <p>{"Se a informação for relevante para eliminar uma dúvida do recrutador, work authorisation é mais útil que nacionalidade."}</p>
      <p>{"Um cidadão europeu pode informar de forma curta: “EU citizen — eligible to work in Ireland without an employment permit.”"}</p>
      <p>{"O objetivo não é destacar nacionalidade, mas esclarecer uma questão prática da contratação. Se não houver necessidade de informar isso, a linha pode simplesmente não existir."}</p>

      <h2>{"Ainda estou no Brasil. Qual endereço devo colocar?"}</h2>
      <p>{"Use sua localização verdadeira. Não invente um endereço na Irlanda para parecer que já está no país."}</p>
      <p>{"Quando a mudança estiver planejada, pode ser útil indicar isso de maneira objetiva, por exemplo: “São Paulo, Brazil — Relocating to Dublin, Ireland in October 2026”."}</p>

      <h2>{"Como escrever o Professional Profile"}</h2>
      <p>{"O Professional Profile — também chamado de Personal Summary em alguns modelos — é um resumo curto do candidato. Ele não deveria ser uma coleção de adjetivos."}</p>
      <p>{"Evite algo genérico como: “Motivated, dynamic and hardworking professional looking for a challenging opportunity in a great company.” Esse texto praticamente poderia pertencer a qualquer pessoa."}</p>
      <p>{"O Profile deve responder quem é você profissionalmente, qual experiência ou competência é relevante e para que tipo de função seu perfil está sendo apresentado."}</p>

      <ArticleCallout
        type="practical"
        title="Exemplos de Professional Profile"
        items={[
          {
            title: "Função operacional",
            description: "Customer service professional with experience in fast-paced retail environments, handling customers, payments and daily store routines. Strong teamwork and organisational skills, with experience following procedures and maintaining service standards.",
          },
          {
            title: "Função especializada",
            description: "Instructional Designer with experience developing digital learning solutions for corporate environments using Articulate Storyline, Rise and multimedia tools. Background in learning content development, stakeholder collaboration and implementation of training materials.",
          },
        ]}
      />

      <h2>{"Key Skills: não faça uma lista de tudo que você sabe"}</h2>
      <p>{"A seção de Key Skills serve para o recrutador identificar rapidamente competências relevantes. Ela não é inventário pessoal."}</p>
      <p>{"Antes de preencher a seção, observe a vaga. Se aparecem repetidamente requisitos como customer service, teamwork, cash handling e food safety, essas informações podem ser mais importantes para aquela candidatura do que habilidades tecnicamente mais sofisticadas."}</p>
      <p>{"Em uma vaga profissional, podem aparecer stakeholder management, Articulate Storyline, data analysis, project management, SAP ou Figma. A seleção deve refletir a candidatura."}</p>

      <h2>{"Como organizar a experiência profissional"}</h2>
      <p>{"A experiência normalmente é apresentada da mais recente para a mais antiga. Para cada experiência, deixe claro cargo, empresa, período e principais responsabilidades, contribuições ou resultados relevantes."}</p>
      <p>{"Uma experiência recente e diretamente relacionada pode receber vários bullets. Uma experiência antiga e pouco relacionada pode ser resumida."}</p>

      <h2>{"Não tenho experiência nessa área. O que coloco?"}</h2>
      <p>{"É aqui que entram as transferable skills. O cargo anterior não precisa ter o mesmo nome para demonstrar competências úteis."}</p>
      <p>{"Uma pessoa que trabalhou em loja pode ter experiência com customer service, cash handling, stock organisation, teamwork, working under pressure e following procedures."}</p>
      <p>{"O objetivo não é mudar o que aconteceu. A ideia é identificar o que aquela experiência realmente demonstra e apresentar o aspecto relevante para a vaga atual."}</p>

      <h2>{"Nunca invente resultados para melhorar os bullets"}</h2>
      <p>{"Números são excelentes quando são reais. Quando você não possui a informação, não invente."}</p>
      <p>{"É perfeitamente possível escrever um bom bullet descrevendo responsabilidade, contexto e impacto sem fabricar métricas. O objetivo é melhorar a apresentação da experiência, não criar uma versão fictícia dela."}</p>

      <h2>{"E quando tive vários cargos na mesma empresa?"}</h2>
      <p>{"Se houve progressão, mostrar os cargos separadamente pode tornar o crescimento profissional visível. Fundir tudo em um único cargo pode esconder justamente uma informação positiva da trajetória."}</p>

      <h2>{"O recrutador irlandês não conhece a empresa brasileira onde trabalhei"}</h2>
      <p>{"Para empresas muito conhecidas internacionalmente, contexto adicional provavelmente é desnecessário. Para uma organização brasileira desconhecida fora do país, uma descrição curta pode ajudar, principalmente em candidaturas profissionais."}</p>
      <p>{"Isso deve ocupar uma linha curta e existir apenas quando realmente ajuda o leitor a entender o contexto da experiência."}</p>

      <h2>{"Preciso explicar gaps no currículo?"}</h2>
      <p>{"Nem todo intervalo precisa de justificativa extensa. Quando houver um gap relevante, ele pode ser explicado de maneira objetiva se existir algo real para dizer: estudos, career break, cuidado familiar, desenvolvimento profissional ou relocation."}</p>
      <p>{"Explique quando necessário, mas não invente uma atividade para preencher o período."}</p>

      <h2>{"Education: preciso colocar toda a minha formação?"}</h2>
      <p>{"Não. A formação segue a mesma lógica de relevância."}</p>
      <p>{"Para uma candidatura profissional, graduação, pós-graduação ou formação técnica relacionada pode ser central. Para determinada função operacional, uma formação acadêmica sem qualquer relação com o trabalho pode não acrescentar nada."}</p>

      <h2>{"Não invente uma equivalência irlandesa para seu diploma"}</h2>
      <p>{"Uma graduação brasileira não deve receber automaticamente no CV uma equivalência irlandesa que você decidiu por conta própria."}</p>
      <p>{"Se for necessário demonstrar comparabilidade de uma qualificação estrangeira, consulte a fonte oficial adequada, como QQI/NARIC Ireland."}</p>

      <h2>{"Certifications & Training"}</h2>
      <p>{"Cursos e certificações também devem passar pelo filtro de relevância. Para funções operacionais, um treinamento prático diretamente relacionado à atividade pode valer mais naquele CV do que uma formação acadêmica sem relação."}</p>
      <p>{"Para funções profissionais, priorize certificações e treinamentos que reforcem conhecimento técnico, ferramentas, metodologias e requisitos da vaga."}</p>

      <h2>{"Devo colocar meu nível de inglês no currículo?"}</h2>
      <p>{"Não obrigatoriamente. Se a vaga pede explicitamente determinado nível ou certificação, informar pode ser útil."}</p>
      <p>{"Em outros casos, colocar “English: B1” ou “English: B2” pode introduzir uma classificação antes mesmo de o recrutador conversar com você."}</p>
      <p>{"Se a função exige atendimento, reuniões, escrita ou interação constante, seu inglês precisa ser funcional para exercer o trabalho. A decisão é apenas sobre se uma classificação formal acrescenta algo ao CV."}</p>

      <h2>{"Additional Information: coloque apenas quando houver informação adicional"}</h2>
      <p>{"Essa seção pode ser útil para informações como work authorisation, driving licence, disponibilidade, horários, treinamento relevante e outras condições diretamente úteis à vaga."}</p>
      <p>{"Ela não precisa existir porque um template possui o título “Additional Information”. Se não há nada relevante, remova."}</p>

      <h2>{"Hobbies, interesses e referências"}</h2>
      <p>{"Hobbies não são obrigatórios. Podem fazer sentido para candidatos jovens, primeiro emprego, currículos com pouca experiência ou interesses genuinamente relevantes."}</p>
      <p>{"Também não é necessário colocar nome, telefone e e-mail de referências no CV por padrão. Quando fizer sentido, “References available on request.” pode ser suficiente."}</p>

      <h2>{"Uma ou duas páginas?"}</h2>
      <p>{"Não existe vantagem em preencher duas páginas apenas porque duas páginas são aceitáveis. Uma página pode ser suficiente quando é primeiro emprego, há pouca experiência, a vaga é operacional ou o histórico relevante cabe confortavelmente."}</p>
      <p>{"Duas páginas podem fazer sentido quando existe experiência profissional relevante suficiente, projetos precisam de contexto, formação e certificações realmente importam ou reduzir para uma página removeria informação útil."}</p>
      <p>{"Uma página forte é melhor que duas páginas preenchidas artificialmente."}</p>

      <h2>{"Como deixar o currículo mais fácil para ATS e recrutadores"}</h2>
      <p>{"Um CV não precisa parecer uma peça de design. Para a maioria das candidaturas, prefira uma coluna, texto real, headings claros, bullets simples, hierarquia tipográfica consistente, espaço suficiente entre seções e tamanho A4."}</p>
      <p>{"Evite depender de barras de nível, gráficos, estrelas, infográficos, sidebars complexas, elementos decorativos e informações importantes dentro de imagens."}</p>
      <p>{"Um currículo simples também é mais fácil para uma pessoa escanear rapidamente."}</p>

      <h2>{"O mesmo currículo deve ser enviado para todas as vagas?"}</h2>
      <p>{"Não. Isso talvez seja mais importante que escolher entre dois templates."}</p>
      <p>{"Antes de uma candidatura relevante, revise Profile, Key Skills, Experience, Education, Certifications e Additional Information. Não significa reescrever o documento inteiro toda vez. Significa manter um CV-base e adaptar as partes que determinam sua relevância."}</p>

      <ArticleChecklist
        title="Checklist antes de enviar o currículo"
        items={[
          "Está em inglês?",
          "A vaga-alvo fica clara?",
          "O Profile é específico?",
          "As Skills são relevantes?",
          "A experiência mais útil recebe mais destaque?",
          "Há alguma informação desnecessária?",
          "Há métricas que você não conseguiria comprovar?",
          "O endereço/localização é verdadeiro?",
          "Work authorisation está clara quando necessário?",
          "Foto, idade, gênero, estado civil e nacionalidade foram evitados?",
          "A formação mostrada ajuda nessa candidatura?",
          "O layout continua simples e legível?",
          "O documento cabe em uma ou duas páginas sem enchimento?",
          "Você revisou o CV para esta vaga?",
        ]}
      />

      <h2>{"Crie seu currículo para a Irlanda"}</h2>
      <p>{"Entender as regras é uma coisa. Aplicá-las ao próprio histórico costuma ser a parte difícil."}</p>
      <p>{"O Gerador de Currículo para a Irlanda foi estruturado justamente em torno da lógica deste guia: em vez de simplesmente despejar todas as informações do candidato em um template, ele considera o tipo de vaga procurada e ajuda a priorizar aquilo que tende a ser mais relevante para aquela candidatura."}</p>
      <p>{"Ele pode ser usado tanto para funções operacionais e de entrada quanto para funções profissionais e especializadas."}</p>

      <ResumeArticleCta />

      <h2>{"E a Cover Letter?"}</h2>
      <p>{"A Cover Letter é um documento separado. Quando utilizada, deve complementar o currículo em vez de repetir seu conteúdo."}</p>
      <p>{"Uma estrutura curta de três ou quatro parágrafos costuma ser suficiente para apresentar a candidatura, relacionar experiência aos requisitos, demonstrar interesse específico pela vaga/empresa e indicar interesse em entrevista."}</p>
      <p>{"Assim como o CV, uma Cover Letter forte deve ser adaptada à candidatura."}</p>
      <ArticleLink
        type="internal"
        items={[
          { href: "/artigos/como-procurar-emprego-irlanda-estando-brasil", label: "Como procurar emprego na Irlanda ainda estando no Brasil" },
          { href: "/artigos/pps-number-quando-pedir-para-que-serve", label: "PPS Number: quando pedir, para que serve e o que o recém-chegado precisa saber" },
          { href: "/artigos/primeiro-salario-irlanda-income-tax-usc-prsi-payslip", label: "Primeiro salário na Irlanda: Income Tax, USC, PRSI e payslip" },
          { href: "/artigos/emergency-tax-irlanda-como-sair", label: "Emergency Tax na Irlanda: por que acontece e como sair dele" },
        ]}
      />
    </>
  ),
};

export default article;
