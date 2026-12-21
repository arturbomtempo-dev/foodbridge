<a name="introduction"></a>

# FoodBridge

**Artur Bomtempo Colen, abcolen@sga.pucminas.br**

**Beatriz Camila Martins Silva, beatriz.camila@sga.pucminas.br**

**Eduarda Vieira Gonçalves, eduarda.goncalves.1537827@sga.pucminas.br**

**Eric Gregório Leal, egleal@sga.pucminas.br**

**Giuliano Libanio Beghini Percope, giuliano.beghini@sga.pucminas.br**

**João Victor Pinheiro de Vasconcelos, joao.vasconcelos.1472157@sga.pucminas.br**

**Laura Campos Pontara Lopes, laura.lopes@sga.pucminas.br**

---

Professores:

**Eveline Alonso Veloso**

**Juliana Amaral Baroni de Carvalho**

---

_Curso de Engenharia de Software_

_Instituto de Informática e Ciências Exatas, Pontifícia Universidade Católica de Minas Gerais (PUC Minas), Belo Horizonte, MG, Brasil_

---

## Resumo

A FoodBridge é uma plataforma web que conecta estabelecimentos doadores de alimentos a organizações sociais de forma direta, segura e eficiente. Seu propósito é reduzir o desperdício de alimentos e combater a insegurança alimentar, facilitando a redistribuição de produtos ainda próprios para o consumo.

O sistema contempla funcionalidades como cadastro e autenticação de usuários, registro de alimentos disponíveis para doação, gerenciamento de solicitações por parte das organizações e acompanhamento de indicadores relacionados aos doadores. A plataforma também permite a emissão de avaliações e comentários pelas organizações, gerando um índice de confiabilidade que contribui para a construção de uma rede segura e transparente. Além disso, oferece análises sobre as causas sociais mais atendidas e o perfil das doações realizadas, permitindo um direcionamento estratégico dos recursos para áreas com maior demanda.

Com isso, a FoodBridge fortalece o elo entre doadores e instituições sociais, ampliando o impacto positivo de cada doação.

# 1. Introdução

Este documento apresenta o esboço e a documentação de um projeto para o desenvolvimento de uma plataforma digital que visa facilitar a doação de alimentos por estabelecimentos comerciais para ações sociais. O objetivo principal da plataforma é conectar esses estabelecimentos com organizações sociais, que redistribuem alimentos para comunidades em situação de vulnerabilidade. Embora a plataforma em si não esteja incluída neste documento, serão detalhados os conceitos, requisitos e processos que embasam o desenvolvimento da solução.

## 1.1 Contextualização

O desperdício de alimentos é um problema crescente que afeta a segurança alimentar e o meio ambiente globalmente. Segundo dados da FAO em 2021, aproximadamente 931 milhões de toneladas de alimentos são desperdiçadas anualmente, o que representa 17% da produção mundial disponível para consumo (FAO, 2021) [1.1]. No Brasil, cerca de 55,4 milhões de toneladas de alimentos são descartadas a cada ano, resultando em perdas econômicas e ambientais, conforme relatado pelo Pacto Contra a Fome em 2023 (PACTO CONTRA A FOME, 2023) [1.2].

Estabelecimentos comerciais que manipulam e vendem alimentos são grandes responsáveis por esse desperdício, o que aumenta a urgência de soluções colaborativas. De acordo com uma pesquisa da Edenred em 2024, 93% dos brasileiros manifestam preocupação com o desperdício de alimentos nesses estabelecimentos, uma taxa superior à média global de 76% (EDENRED, 2024) [1.3]. Iniciativas como a “Campanha Prato Limpo”, promovida pela Sociedade Nacional de Agricultura em 2023, demonstram a eficácia de ações direcionadas, com a redução do desperdício em até 60% em empresas de alimentação corporativa (SOCIEDADE NACIONAL DE AGRICULTURA, 2023) [1.4].

Este trabalho propõe o desenvolvimento de uma plataforma digital para conectar estabelecimentos com organizações sociais, promovendo a doação de alimentos em boas condições, ainda adequados para consumo, e contribuindo para a redução do desperdício. A solução está alinhada ao ODS 12 da ONU, que visa padrões de consumo e produção sustentáveis, e se insere no contexto de responsabilidade social corporativa e uso de tecnologias para solucionar problemas sociais.

## 1.2 Problema

Apesar do interesse de empresas em doar alimentos, muitas enfrentam dificuldades para conectar suas ofertas de doações a organizações sociais. A falta de um canal direto e acessível torna o processo burocrático e ineficiente. Além disso, a ausência de uma estrutura logística organizada restringe a atuação das organizações sociais, dificultando que os alimentos cheguem de forma eficiente às comunidades em situação de vulnerabilidade.

## 1.3 Objetivo geral

Desenvolver uma aplicação para conectar estabelecimentos doadores de alimentos com organizações sociais, facilitando a redistribuição de alimentos de boa qualidade.

### 1.3.1 Objetivos específicos

Os objetivos específicos serão baseados nos quatro processos presentes na aplicação.

#### 1.3.1.1 Gerenciamento de Doador

Desenvolver um sistema eficiente para o registro de estabelecimentos doadores, garantindo um processo simples e seguro para o cadastramento e gerenciamento de suas doações.

#### 1.3.1.2 Gerenciamento de Organização

Criar um mecanismo de inscrição para organizações sociais que receberão as doações, possibilitando a verificação de sua elegibilidade e a gestão de seus pedidos na plataforma.

#### 1.3.1.3 Gerenciamento da Doação

Desenvolver um fluxo estruturado que permita ao doador oferecer alimentos, registrando a doação realizada e aguardando o aceite da organização social. O doador poderá, ainda, realizar novas contribuições conforme necessário, facilitando um processo contínuo de doações, conforme as necessidades das organizações.

#### 1.3.1.4 Avaliação de Doação

Implementar um sistema de avaliação dos doadores pelas organizações sociais após a doação, permitindo a atribuição de notas e feedback. Os relatórios exibirão a classificação de cada doador, auxiliando na análise de sua confiabilidade e qualidade do atendimento.

## 1.4 Justificativas

A insegurança alimentar é uma realidade alarmante no Brasil. Embora existam programas governamentais, eles nem sempre conseguem atender a toda a população necessitada. As ONGs desempenham um papel essencial ao complementar esses esforços, mas enfrentam desafios para se manterem operantes devido à escassez de recursos financeiros e à falta de doações regulares. [1.6]

Ao mesmo tempo, diversas empresas públicas e privadas demonstram interesse em contribuir com causas sociais, mas encontram dificuldades em estabelecer conexões confiáveis com organizações legítimas e necessitadas [1.9]. A FoodBridge surge como uma solução eficaz para conectar empresas dispostas a doar alimentos a organizações sociais cadastradas e verificadas.

A plataforma simplifica e potencializa a cultura da doação de alimentos de boa qualidade, promovendo transparência e confiança para todos os envolvidos. Dessa forma, a iniciativa busca impactar positivamente a sociedade, fortalecendo redes de solidariedade e incentivando a construção de um futuro mais justo e sustentável.

<a name="references"></a>

## Referências

**[1.1]** - _FAO. **The State of Food Security and Nutrition in the World**. Rome: Food and Agriculture Organization of the United Nations, 2021. Disponível em: [FAO](https://www.fao.org/publications). Acesso em: 17 fev. 2025._

**[1.2]** - _PACTO CONTRA A FOME. **Relatório sobre desperdício de alimentos no Brasil**. São Paulo, 2023. Disponível em: [Pacto Contra a Fome](https://www.pactocontrafome.org.br/relatorios). Acesso em: 17 fev. 2025._

**[1.3]** - _EDENRED. **Estudo sobre desperdício de alimentos em restaurantes**. São Paulo: Edenred, 2024. Disponível em: [Edenred](https://www.edenred.com.br/estudo-desperdicio). Acesso em: 17 fev. 2025._

**[1.4]** - _SOCIEDADE NACIONAL DE AGRICULTURA. **Campanha Prato Limpo**. Rio de Janeiro: SNA, 2023. Disponível em: [Sociedade Nacional de Agricultura](https://www.sna.agr.br/campanha-prato-limpo). Acesso em: 17 fev. 2025._

**[1.5]** - _BRASIL DE FATO MG. **Conheça 9 projetos em Belo Horizonte e na região metropolitana para ajudar neste Natal**. Disponível em: [Brasil de Fato MG](https://www.brasildefatomg.com.br/2022/12/16/conheca-9-projetos-em-belo-horizonte-e-na-regiao-metropolitana-para-ajudar-neste-natal). Acesso em: 17 fev. 2025._

**[1.6]** - _CONTÁBEIS. **Empresas do setor privado são fundamentais na sobrevivência de ONGs e projetos sociais**. Disponível em: [Contábeis](https://www.contabeis.com.br/noticias/61869/empresas-do-setor-privado-sao-fundamentais-na-sobrevivencia-de-ongs-e-projetos-sociais/). Acesso em: 17 fev. 2025._

**[1.7]** - _ECONOMATO. **Desafios na gestão de ONGs**. Disponível em: [Economato](https://economato.com.br/desafios-na-gestao-de-ongs/). Acesso em: 17 fev. 2025._

**[1.8]** - _IDIS. **Os resultados da pesquisa Doação Brasil 2022 sob a ótica da cultura de doação**. Disponível em: [IDIS](https://www.idis.org.br/os-resultados-da-pesquisa-doacao-brasil-2022-sob-a-otica-da-cultura-de-doacao/). Acesso em: 17 fev. 2025._

**[1.9]** - _INSTITUTO LIVRES. **Benefícios para empresas que fazem doações para projetos sociais**. Disponível em: [Instituto Livres](https://institutolivres.org.br/beneficios-para-empresas-que-fazem-doacoes-para-projetos-sociais/). Acesso em: 17 fev. 2025._
