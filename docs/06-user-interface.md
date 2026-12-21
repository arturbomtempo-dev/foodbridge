<a name="user-interface"></a>

# 6. Interface do sistema

Esta seção apresenta uma visão geral das principais interfaces da plataforma FoodBridge, destacando como se dá a interação dos usuários com o sistema. São exibidas telas de todas as funcionalidades, como login, cadastro, gerenciamento de doações, avaliações e painéis personalizados para doadores e organizações. Cada tela é acompanhada de uma breve descrição sobre sua finalidade e funcionamento.

## 6.1. Tela principal do sistema

A tela principal do sistema é o ponto de partida para os usuários, apresentando uma visão geral da plataforma FoodBridge. Ela é dividida em quatro seções principais, cada uma com um propósito específico, facilitando a navegação e o acesso às informações mais relevantes.

### Seção 1: Apresentação da Plataforma

Esta seção inicial apresenta de forma clara a missão da FoodBridge, destacando o propósito da plataforma em conectar doações de alimentos a quem mais precisa. O texto enfatiza o combate ao desperdício e a promoção da solidariedade, transmitindo a essência do projeto logo na entrada do sistema.

![Tela principal do sistema seção 1](images/screenshots/00-home/section-1.png 'Tela principal do sistema seção 1')

### Seção 2: Empresas Parceiras

Aqui é exibido um carrossel com os principais parceiros da plataforma. Cada card mostra o nome da empresa doadora, sua avaliação média (em estrelas) e um botão para acessar mais detalhes sobre o doador. Esta seção valoriza a colaboração das empresas e facilita o acesso às informações sobre os parceiros.

![Tela principal do sistema seção 2](images/screenshots/00-home/section-2.png 'Tela principal do sistema seção 2')

### Seção 3: Doações Disponíveis

Esta área apresenta cards com todas as doações de alimentos atualmente disponíveis na plataforma. Cada card exibe uma imagem do item, o nome da doação, o doador responsável e a quantidade ofertada, permitindo que as organizações visualizem rapidamente as opções de doação.

![Tela principal do sistema seção 3](images/screenshots/00-home/section-3.png 'Tela principal do sistema seção 3')

### Seção 4: Sobre a FoodBridge

A última seção traz um painel informativo com uma breve descrição institucional da FoodBridge. O texto reforça o compromisso da plataforma com a colaboração, a empatia e a construção de uma sociedade mais justa, convidando o usuário a fazer parte dessa rede solidária.

![Tela principal do sistema seção 4](images/screenshots/00-home/section-4.png 'Tela principal do sistema seção 4')

## 6.2. Telas do processo 1: Gerenciamento de Doador

### 6.2.1. Login

Esta tela permite que doadores existentes se autentiquem e acessem suas contas dentro do sistema FoodBridge. O usuário pode selecionar seu tipo de login (Doador ou ONG), inserir seu e-mail e senha, e então prosseguir para o login clicando no botão "Entrar". Há também uma opção para recuperar uma senha esquecida. Esta tela é o ponto de entrada inicial para doadores registrados interagirem com o sistema.

![Tela de login](images/screenshots/01-donor-management/login.png 'Tela de login')

### 6.2.2. Cadastro de Doador

A tela "Cadastrar Doador" permite que novos doadores criem uma conta na plataforma FoodBridge para terem acesso caso já não tenham uma conta existente, o que é requisito para acessar as outras telas. Os usuários precisam preencher diversos detalhes, como nome da empresa, nome do responsável, CNPJ, telefone, endereço, e-mail e definir uma senha. Esta tela suporta diretamente a atividade "Cadastrar doador" no fluxo do processo, integrando novos doadores ao sistema.

![Tela de cadastrar doador](images/screenshots/01-donor-management/donor-sign-up.jpg 'Tela de cadastrar doador')

### 6.2.3. Consultar dados do Doador

A tela "Consultar Doador" é onde um doador pode visualizar seus detalhes registrados. Ela exibe vários campos como nome, endereço, informações de contato e e-mail. Há um botão "Editar", indicando que o usuário pode prosseguir para modificar suas informações. Esta tela é o resultado direto da atividade "Consultar doador" no processo, fornecendo uma visão geral do perfil do doador. Um botão "Excluir Conta" também está presente, que iniciaria o processo de exclusão da conta.

![Tela de consultar doador](images/screenshots/01-donor-management/donor-profile.jpg 'Tela de consultar doador')

### 6.2.4. Editar Dados do Doador

A tela "Editar Dados" facilita a modificação das informações cadastradas de um doador. Ela preenche automaticamente os campos com os dados atuais, permitindo que o usuário atualize detalhes como nome da empresa, CNPJ, informações de contato, endereço e senha. Após fazer as alterações, o usuário pode clicar em "Atualizar" para salvar as modificações. Esta tela corresponde diretamente à atividade "Editar dados do doador", permitindo que os doadores mantenham seus perfis atualizados.

![Tela de editar doador](images/screenshots/01-donor-management/donor-edit-profile.jpg 'Tela de editar doador')

### 6.2.5. Estatísticas do Doador

A tela "Estatísticas do Doador" apresenta um resumo do desempenho do doador na plataforma, incluindo a taxa de satisfação das organizações, a quantidade de organizações beneficiadas, a porcentagem de doações por causa social e os comentários recebidos nas avaliações. Esta tela fornece uma visão geral do impacto do doador na plataforma. É uma parte importante da atividade "Consultar estatísticas do doador", pois ajuda a manter os doadores informados sobre seu envolvimento.

![Tela de estatísticas doador](images/screenshots/01-donor-management/donor-statistics.png 'Tela de estatísticas doador')

### 6.2.6. Exclusão de Doador

A tela "Excluir Doador" faz parte do processo de exclusão de conta. Quando um doador opta por excluir sua conta, um pop-up de confirmação aparece, intitulado "Confirmação de exclusão". Este pop-up declara explicitamente que "você está prestes a excluir sua conta, esta ação é irreversível. Deseja continuar?". O usuário tem duas opções: "Sim, excluir conta" para prosseguir com a exclusão, ou "Cancelar" para abortar a ação. Este passo crucial garante a intenção do usuário antes da remoção permanente dos dados, correspondendo à atividade "Excluir doador".

![Tela de excluir doador](images/screenshots/01-donor-management/delete-donor.jpg 'Tela de excluir doador')

## 6.3. Telas do processo 2: Gerenciamento da Organização

### 6.3.1. Login

Esta tela permite que usuários existentes (doadores ou ONGs) se autentiquem e acessem suas contas dentro do sistema FoodBridge. O usuário pode selecionar seu tipo de login (Doador ou ONG), inserir seu e-mail e senha, e então prosseguir para o login clicando no botão "Entrar". Há também uma opção para recuperar uma senha esquecida. Esta tela é o ponto de entrada inicial para organizações registradas interagirem com o sistema.

![Tela de login](images/screenshots/01-donor-management/login.png 'Tela de login')

### 6.3.2. Cadastro de Organização

A tela "Cadastrar ONG" permite que novas organizações criem uma conta na plataforma FoodBridge. Os usuários são obrigados a preencher diversos detalhes, como razão social, CNPJ, endereço, e-mail e definir uma senha. Além disso, a tela solicita o foco principal da organização, permitindo seleções como "Saúde e Bem Estar", "Combate à Desigualdade", "Direitos Humanos" ou "Outra". Esta tela suporta diretamente a atividade "Cadastrar organização" no fluxo do processo, integrando novas ONGs ao sistema.

![Tela de cadastro](images/screenshots/02-organization-management/organization-sign-up.png 'Tela de cadastro')

### 6.3.3. Consultar Dados da Organização

Esta tela "Consultar Organização", com a organização "OrganizacaoFofa" , um nome fictício usado para demonstrações, é onde uma organização pode visualizar seus detalhes registrados. Ela exibe vários campos como nome, endereço, informações de contato e e-mail. Há um botão "Editar", indicando que o usuário pode prosseguir para modificar suas informações. Esta tela é o resultado direto da atividade "Consultar organização" no processo, fornecendo uma visão geral do perfil da organização. Um botão "Excluir Conta" também está presente, que iniciaria o processo de exclusão da conta.

![Tela de consultar organização](images/screenshots/02-organization-management/organization-profile.png 'Tela de consultar organização')

### 6.3.4. Editar Dados da Organização

A tela "Editar Dados" facilita a modificação das informações cadastradas de uma organização. Ela preenche automaticamente os campos com os dados atuais, permitindo que o usuário atualize detalhes como o nome da organização, CNPJ, informações de contato, endereço e senha. Assim como na tela de cadastro, ela também inclui opções para selecionar o foco principal da organização. Após fazer as alterações, o usuário pode clicar em "Atualizar" para salvar as modificações. Esta tela corresponde diretamente à atividade "Editar dados da organização", permitindo que as organizações mantenham seus perfis atualizados.

![Tela de editar organização](images/screenshots/02-organization-management/organization-edit-profile.png 'Tela de editar organização')

### 6.3.5. Exclusão de Organização

Esta tela faz parte do processo de exclusão de conta. Quando uma organização opta por excluir sua conta, um pop-up de confirmação aparece, intitulado "Confirmação de exclusão". Este pop-up declara explicitamente que "você está prestes a excluir sua conta, esta ação é irreversível. Deseja continuar?". O usuário tem duas opções: "Sim, excluir conta" para prosseguir com a exclusão, ou "Cancelar" para abortar a ação. Este passo crucial garante a intenção do usuário antes da remoção permanente dos dados, correspondendo à atividade "Excluir organização".

![Tela de excluir organização](images/screenshots/02-organization-management/delete-organization.png 'Tela de excluir organização')

## 6.4. Telas do processo 3: Gerenciamento de Doação

### 6.4.1. Login

Esta tela permite que usuários existentes (doadores ou ONGs) se autentiquem e acessem suas contas dentro do sistema FoodBridge. O usuário pode selecionar seu tipo de login (Doador ou ONG), inserir seu e-mail e senha, e então prosseguir para o login clicando no botão "Entrar". Há também uma opção para recuperar uma senha esquecida. Esta tela é o ponto de entrada inicial para organizações registradas interagirem com o sistema.

![Tela de login](images/screenshots/01-donor-management/login.png 'Tela de login')

### 6.4.2. Cadastro de Doação

Esta tela permite ao doador cadastrar uma nova doação, preenchendo informações como título do anúncio, data de fabricação, data de validade, quantidade de itens e imagem do produto.

![Cadastro de Doação](images/screenshots/03-donation-management/create-donation.png 'Cadastro de Doação')

### 6.4.3. Gerenciar Doações Cadastradas

Nesta tela, o doador visualiza todas as doações cadastradas por ele, podendo gerenciar cada anúncio. São disponibilizadas opções para visualizar detalhes, editar informações ou excluir a doação.

![Minhas Doações](images/screenshots/03-donation-management/manage-donations.png 'Minhas Doações')

### 6.4.4. Anúncio de Doação

A tela exibe todos os detalhes de uma doação específica, incluindo imagem, quantidade, datas e informações do doador. Tanto doadores quanto organizações podem acessar esta página. Para organizações, é possível solicitar a doação diretamente por meio do botão de solicitar.

![Detalhes da Doação](images/screenshots/03-donation-management/donation-details.png 'Detalhes da Doação')

### 6.4.5. Editar Anúncio de Doação

Esta tela permite ao doador editar os dados de uma doação já cadastrada, como título, quantidade, datas e imagem. O formulário pré-preenchido agiliza a atualização das informações do anúncio.

![Editar Anúncio de Doação](images/screenshots/03-donation-management/edit-donation.png 'Editar Anúncio de Doação')

### 6.4.6. Exclusão de Doação

Ao optar por excluir uma doação, o doador é direcionado para esta tela de confirmação. A interface destaca que a ação é irreversível, solicitando confirmação antes de remover definitivamente o anúncio do sistema.

![Excluir Doação](images/screenshots/03-donation-management/delete-donation.png 'Excluir Doação')

### 6.4.7. Solicitações de Doação Recebidas

Esta tela apresenta ao doador as solicitações recebidas por suas doações, listando as organizações interessadas, seus contatos, status da solicitação e data. O doador pode aceitar ou negar cada solicitação diretamente pela interface.

![Solicitação de Doação](images/screenshots/03-donation-management/donor-donation-requests.png 'Solicitação de Doação')

### 6.4.8. Doações Disponíveis

A organização visualiza nesta tela todas as doações disponíveis para solicitação, com informações resumidas sobre cada item, como nome, doador e quantidade. A interface facilita a busca e seleção de doações de interesse.

![Doações Disponíveis](images/screenshots/03-donation-management/available-donations.png 'Doações Disponíveis')

### 6.4.9. Solicitações de Doação Enviadas

Esta tela exibe à organização todas as solicitações de doação realizadas, mostrando detalhes como nome do doador, status da solicitação e quantidade. A organização pode visualizar detalhes, cancelar solicitações ou avaliar doações aceitas.

![Minhas Solicitações](images/screenshots/03-donation-management/organization-donation-requests.png 'Minhas Solicitações')

### 6.4.10. Confirmação de Cancelamento de Solicitação

Ao tentar cancelar uma solicitação de doação, a organização é apresentada a esta tela de confirmação, que reforça a necessidade de confirmação antes de efetivar o cancelamento, prevenindo ações acidentais.

![Confirmação de Cancelamento de Solicitação](images/screenshots/03-donation-management/cancel-request-confirmation.png 'Confirmação de Cancelamento de Solicitação')

## 6.5. Telas do processo 4: Avaliação de Doação

### 6.5.1. Solicitações de Doação Enviadas

Esta tela exibe à organização uma lista de doações vinculadas à sua conta, com informações relevantes sobre cada item, como nome do produto, estabelecimento doador, status da solicitação (por exemplo, Aceita ou Em análise) e quantidade disponibilizada. A interface permite a visualização e o gerenciamento das solicitações realizadas, por meio de botões como “Ver Detalhes”, “Cancelar” ou “Avaliar”, este último habilitado apenas para doações aceitas.

![Tela de consultar solicitações de doação](images/screenshots/04-donation-evaluation/organization-donation-requests.png 'Tela de consultar solicitações de doação')

### 6.5.2. Avaliação de Doação

Esta tela permite que a organização avalie uma doação recebida, atribuindo uma nota de 1 a 5 estrelas e redigindo um comentário textual sobre a experiência. A interface é objetiva e direta, incentivando o feedback qualitativo por meio de um campo de texto, além de coletar a data da avaliação e o nome do doador.

![Tela de avaliar doação](images/screenshots/04-donation-evaluation/evaluate-donation.png 'Tela de avaliar doação')
