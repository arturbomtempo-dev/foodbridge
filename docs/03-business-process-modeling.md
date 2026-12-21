<a name="business-process-modeling"></a>

# 3. Modelagem do processo de negócio

## 3.1. Análise da situação atual

Atualmente, existem algumas soluções tecnológicas que abordam o desperdício de alimentos e a doação para organizações sociais, mas essas iniciativas geralmente estão limitadas por desafios logísticos, falta de integração entre as partes envolvidas e sistemas pouco flexíveis para lidar com a dinâmica de doações.

### 3.1.1. Bancos de Alimentos

Os Bancos de Alimentos são uma das principais formas de doação de alimentos no Brasil e em várias outras partes do mundo. Em modelos tradicionais, esses bancos operam a partir da coleta de alimentos excedentes de mercados, restaurantes e supermercados. A distribuição é realizada manualmente, e a gestão é muitas vezes feita através de processos manuais ou planilhas, o que torna o trabalho mais demorado e suscetível a erros. Esse sistema, apesar de seu impacto positivo, apresenta desafios relacionados à eficiência, como a falta de um sistema de controle de estoque em tempo real e a dificuldade de mapear as necessidades das organizações sociais receptoras. A maioria dos bancos de alimentos ainda depende de grandes equipes e trabalho manual para operar.

### 3.1.2. Movimentos e Plataformas de Redistribuição

Além dos Bancos de Alimentos, existem movimentos e plataformas de redistribuição como o “Too Good To Go” [3.1] e a “OLIO” [3.2], que conectam diretamente consumidores e empresas com ONGs ou indivíduos que necessitam de alimentos. O “Too Good To Go”, por exemplo, atua como uma plataforma que permite que consumidores comprem alimentos excedentes de restaurantes e supermercados com descontos, ajudando a reduzir o desperdício. Já a “OLIO” conecta vizinhos e comerciantes locais com pessoas que podem precisar de alimentos não consumidos. Essas plataformas têm se expandido rapidamente, principalmente na Europa e nos EUA, demonstrando um grande potencial de uso de tecnologia na redução do desperdício alimentar.

Entretanto, esses sistemas têm limitações, como a falta de uma coordenação direta com bancos de alimentos e organizações sociais específicas. Além disso, muitas dessas plataformas operam com geolocalização para consumidores finais e não necessariamente com foco na doação para entidades assistenciais.

### 3.1.3. Aplicações de Gestão de Doações

Algumas plataformas como o “Feeding America” [3.3] nos Estados Unidos estão utilizando soluções de software avançadas para gerenciar a distribuição de alimentos de maneira mais eficiente. Através de sistemas baseados em dados, estas plataformas são capazes de conectar diretamente doadores a instituições carentes, com a ajuda de um banco de dados de alimentos e uma plataforma digital que permite a gestão em tempo real das doações. Essas plataformas, no entanto, ainda são limitadas em alguns aspectos, como a falta de integração com fornecedores locais e a necessidade de um sistema que unifique os dados de todos os participantes (doadores, organizações receptoras e consumidores).

### 3.1.4. Falta de Avaliação Interna de Sistemas de Doações

A ausência de um sistema estruturado de avaliação nas plataformas de doação dificulta a análise da confiabilidade dos doadores e a qualidade do atendimento prestado. Sem esse mecanismo, torna-se desafiador identificar melhorias e otimizar o processo, o que pode resultar em menor engajamento dos usuários, como ocorre em outros contextos que enfrentam desafios na implementação de feedback contínuo [3.4]. Além disso, plataformas que utilizam dados para distribuir recursos estrategicamente demonstram que um sistema de avaliação eficaz pode maximizar o impacto das doações e garantir que os alimentos cheguem a quem realmente precisa [3.5].

### 3.1.5. Desafios e Oportunidades

As plataformas de doação enfrentam desafios como a falta de integração entre os diferentes atores envolvidos e a segurança alimentar. Além disso, a ausência de um sistema estruturado de avaliação dos doadores dificulta a análise da confiabilidade e qualidade do atendimento prestado. Nesse cenário, a introdução de sistemas de feedback eficazes oferece uma oportunidade significativa para melhorar a experiência do usuário e a eficiência do processo. Permitir que usuários avaliem os doadores após cada doação ajuda a identificar problemas, garantir maior transparência e aprimorar a plataforma continuamente. Um ambiente de feedback seguro pode aumentar a confiança e o engajamento, promovendo melhorias contínuas e maior satisfação dos usuários. A implementação de sistemas internos de avaliação pode fornecer dados cruciais para a melhoria do processo, ajudando a garantir que os recursos sejam distribuídos de forma mais eficiente e justa.

## 3.2. Descrição geral da proposta de solução

### Descrição Geral do Projeto

Este projeto propõe uma plataforma colaborativa que conecta estabelecimentos comerciais dispostos a doar alimentos excedentes a organizações sociais que redistribuem esses alimentos para comunidades vulneráveis. A plataforma facilita o processo de doação, criando um ambiente de conexão direta e segura entre os doadores e as organizações, eliminando intermediários e garantindo que alimentos de boa qualidade sejam reaproveitados.

O funcionamento da plataforma é simples e eficiente: os estabelecimentos cadastram suas doações, informando título, quantidade, datas de fabricação e de validade e uma imagem dos alimentos. As organizações sociais consultam as doações disponíveis, solicitam as que atendem às suas necessidades e, após o aceite do doador, combinam a retirada diretamente com ele. A plataforma centraliza os doadores e organiza o processo inicial da doação, permitindo que as organizações encontrem e escolham os melhores doadores para suas necessidades. Além disso, conta com um sistema de avaliação dos doadores, onde as organizações podem fornecer feedback após a doação, avaliando a confiabilidade, o atendimento e a qualidade dos alimentos doados. Essas avaliações ajudam a identificar doadores de confiança, auxiliando as organizações na tomada de decisões sobre futuras doações.

### Limites do Projeto

Embora a solução proposta seja eficaz na conectividade entre doadores e organizações, existem limitações em termos de escalabilidade e acesso em áreas remotas. A logística de transporte e a gestão de grandes volumes de doações podem ser um desafio em regiões com infraestrutura limitada. A plataforma também depende da adesão de uma quantidade significativa de doadores e organizações para alcançar seu potencial máximo, o que pode demandar mais tempo e esforço de engajamento.

### Oportunidades de Melhorias

- **Parcerias logísticas:** estabelecer parcerias com empresas de transporte ou ONGs especializadas para otimizar o processo de coleta e entrega das doações, reduzindo custos e ampliando a cobertura geográfica.
- **Incentivos e gamificação:** criar um sistema de recompensas para incentivar a adesão contínua dos doadores, por exemplo, com benefícios fiscais ou reconhecimento público, além de gamificação para aumentar a participação das organizações sociais.
- **Monitoramento de impacto:** ampliar as estatísticas atuais com relatórios periódicos, como o volume de alimentos doados e o número de pessoas atendidas, permitindo que doadores e organizações acompanhem o impacto real das doações ao longo do tempo.

### Alinhamento com Estratégias de Negócio

O projeto está alinhado com as tendências de responsabilidade social e sustentabilidade, áreas cada vez mais valorizadas pelas empresas. A solução proposta também contribui para a construção de um futuro mais sustentável e justo, o que se alinha às estratégias corporativas de impacto social e de responsabilidade empresarial.

## 3.3. Modelagem dos processos

| Processo | Documento                                                               |
| -------- | ----------------------------------------------------------------------- |
| 1        | [Gerenciamento de Doador](processes/01-donor-management.md)             |
| 2        | [Gerenciamento de Organização](processes/02-organization-management.md) |
| 3        | [Gerenciamento de Doação](processes/03-donation-management.md)          |
| 4        | [Avaliação de Doação](processes/04-donation-evaluation.md)              |

<a name="references"></a>

## Referências

**[3.1]** _TOO GOOD TO GO. **Combatendo o desperdício de alimentos com tecnologia**. Disponível em: [Too Good To Go](https://toogoodtogo.com). Acesso em: 17 fev. 2025._

**[3.2]** _OLIO. **Conectando vizinhos e empresas para combater o desperdício alimentar**. Disponível em: [OLIO](https://olioex.com). Acesso em: 17 fev. 2025._

**[3.3]** _FEEDING AMERICA. **Usando dados para distribuir alimentos para os necessitados**. Disponível em: [Feeding America](https://www.feedingamerica.org). Acesso em: 17 fev. 2025._

**[3.4]** _PSICO SMART. **Desafios e soluções na implementação do feedback 360 graus em ambientes corporativos**. Disponível em: [Psico Smart](https://psico-smart.com/pt/blogs/blog-quais-sao-os-principais-desafios-enfrentados-na-adocao-de-ferramentas-de-feedback-continuo-135376). Acesso em: 19 mar. 2025._

**[3.5]** _VORECOL. **Usando dados para distribuir alimentos para os necessitados**. Disponível em: [Vorecol](https://vorecol.com/pt/blogs/blog-desafios-e-solucoes-na-implementacao-do-feedback-360-graus-em-ambientes-corporativos-156977). Acesso em: 19 mar. 2025._
