<a name="donation-management"></a>

# 3.3.3. Processo 3: Gerenciamento de Doação

O processo de Gerenciamento de Doação refere-se ao controle e acompanhamento das doações dentro da plataforma. Os doadores cadastram anúncios detalhando os itens que desejam doar, além de editá-los ou excluí-los conforme necessário. Paralelamente, as ONGs acessam os anúncios disponíveis e demonstram interesse enviando solicitações diretamente ao doador. O doador, por sua vez, pode aceitar ou recusar as solicitações recebidas. Esse processo garante que as doações sejam organizadas de forma eficiente, facilitando a conexão entre doadores e ONGs e promovendo uma distribuição transparente e acessível dos recursos.

Segue abaixo o modelo BPMN desse processo:

![Modelo BPMN do processo de gerenciamento de doação](../diagrams/bpmn/03-donation-management.png 'Modelo BPMN do processo de gerenciamento de doação')

## Detalhamento das atividades

**Realizar login**

![Tela de login](../images/wireframes/01-donor-management/login.png 'Tela de login')

| **Campo**               | **Tipo**         | **Restrições**    | **Valor default** |
| ----------------------- | ---------------- | ----------------- | ----------------- |
| Escolha o tipo de login | Seletor de opção | Obrigatório       |                   |
| E-mail                  | Caixa de texto   | Formato de e-mail |                   |
| Senha                   | Caixa de texto   | Obrigatório       |                   |

| **Comandos**        | **Destino**                       | **Tipo** |
| ------------------- | --------------------------------- | -------- |
| Entrar              | Página de consultar doador ou ONG | Botão    |
| Esqueci minha senha | Página de redefinição de senha    | Link     |

**Visualizar doações disponíveis**

![Tela de doações disponíveis](../images/wireframes/03-donation-management/available-donations.png 'Tela de doações disponíveis')

| **Campo**               | **Tipo**       | **Restrições** | **Valor default** |
| ----------------------- | -------------- | -------------- | ----------------- |
| Nome da doação          | Caixa de texto | Não editável   |                   |
| Nome da empresa doadora | Caixa de texto | Não editável   |                   |
| Quantidade              | Caixa de texto | Não editável   |                   |
| Imagem da doação        | Imagem         | Não editável   |                   |

| **Comandos**   | **Destino**                 | **Tipo** |
| -------------- | --------------------------- | -------- |
| Clique no card | Página do anúncio da doação | Link     |

**Ver anúncio da doação**

![Tela de anúncio](../images/wireframes/03-donation-management/donation-details.png 'Tela de anúncio de doação')

| **Campo**               | **Tipo**       | **Restrições** | **Valor default** |
| ----------------------- | -------------- | -------------- | ----------------- |
| Nome da doação          | Caixa de texto | Não editável   |                   |
| Quantidade              | Caixa de texto | Não editável   |                   |
| Data de fabricação      | Caixa de texto | Não editável   |                   |
| Data de validade        | Caixa de texto | Não editável   |                   |
| Nome da empresa doadora | Caixa de texto | Não editável   |                   |
| Nome do responsável     | Caixa de texto | Não editável   |                   |
| Telefone                | Caixa de texto | Não editável   |                   |
| E-mail                  | Caixa de texto | Não editável   |                   |
| Endereço                | Caixa de texto | Não editável   |                   |
| Imagem da doação        | Imagem         | Não editável   |                   |

| **Comandos**     | **Destino**                                                         | **Tipo** |
| ---------------- | ------------------------------------------------------------------- | -------- |
| Solicitar Doação | Página do anúncio da doação, com mensagem de sucesso da solicitação | Botão    |

**Consultar minhas solicitações**

![Tela de consulta das solicitações realizadas](../images/wireframes/03-donation-management/organization-donation-requests.png 'Tela de consulta das solicitações realizadas')

| **Campo**               | **Tipo**       | **Restrições** | **Valor default** |
| ----------------------- | -------------- | -------------- | ----------------- |
| Nome da doação          | Caixa de texto | Não editável   |                   |
| Status                  | Caixa de texto | Não editável   |                   |
| Nome da empresa doadora | Caixa de texto | Não editável   |                   |
| Quantidade              | Caixa de texto | Não editável   |                   |
| Imagem da doação        | Imagem         | Não editável   |                   |

| **Comandos** | **Destino**                                          | **Tipo** |
| ------------ | ---------------------------------------------------- | -------- |
| Avaliar      | Página de avaliação da doação                        | Botão    |
| Cancelar     | Pop-up de confirmação de cancelamento da solicitação | Botão    |
| Ver detalhes | Página do anúncio da doação                          | Botão    |

**Cancelar solicitação**

![Tela de confirmação de cancelamento](../images/wireframes/03-donation-management/cancel-request-popup.png 'Tela de confirmação de cancelamento')

| **Comandos**              | **Destino**                                    | **Tipo** |
| ------------------------- | ---------------------------------------------- | -------- |
| Sim, cancelar solicitação | Página de consulta das solicitações realizadas | Botão    |
| Não                       | Página de consulta das solicitações realizadas | Botão    |

**Gerenciar solicitações recebidas**

![Tela de gerenciamento de solicitações recebidas](../images/wireframes/03-donation-management/donor-donation-requests.png 'Tela de gerenciamento de solicitações recebidas')

| **Campo**           | **Tipo**       | **Restrições** | **Valor default** |
| ------------------- | -------------- | -------------- | ----------------- |
| Nome da organização | Caixa de texto | Não editável   |                   |
| Telefone            | Caixa de texto | Não editável   |                   |
| Endereço            | Caixa de texto | Não editável   |                   |
| Status              | Caixa de texto | Não editável   |                   |
| Data da solicitação | Caixa de texto | Não editável   |                   |
| Imagem da doação    | Imagem         | Não editável   |                   |

| **Comandos** | **Destino**                                                                                       | **Tipo** |
| ------------ | ------------------------------------------------------------------------------------------------- | -------- |
| Aceitar      | Tela de gerenciamento de solicitações recebidas, com mensagem de sucesso de aceite de solicitação | Botão    |
| Negar        | Tela de gerenciamento de solicitações recebidas                                                   | Botão    |

**Cadastrar doação**

![Tela de cadastrar doação](../images/wireframes/03-donation-management/create-donation.png 'Tela de cadastrar doação')

| **Campo**           | **Tipo**         | **Restrições**                             | **Valor default** |
| ------------------- | ---------------- | ------------------------------------------ | ----------------- |
| Título do anúncio   | Caixa de texto   | Mínimo de 3 caracteres                     |                   |
| Data de fabricação  | Caixa de texto   | Formato DD/MM/AAAA, ano a partir de 2010   |                   |
| Data de validade    | Caixa de texto   | Formato DD/MM/AAAA, posterior à fabricação |                   |
| Quantidade de itens | Numérico         | Valor numérico maior ou igual a 1          |                   |
| Imagem da doação    | Upload de imagem | Obrigatório, formato de imagem             |                   |

| **Comandos** | **Destino**                                           | **Tipo** |
| ------------ | ----------------------------------------------------- | -------- |
| Cadastrar    | Página de cadastro de doação, com mensagem de sucesso | Botão    |

**Gerenciamento de doações cadastradas**

![Tela Gerenciamento de doações cadastradas](../images/wireframes/03-donation-management/manage-donations.png 'Tela Gerenciamento de doações cadastradas')

| **Campo**        | **Tipo**       | **Restrições** | **Valor default** |
| ---------------- | -------------- | -------------- | ----------------- |
| Imagem da doação | Imagem         | Não editável   |                   |
| Nome da doação   | Caixa de texto | Não editável   |                   |
| Quantidade       | Numérico       | Não editável   |                   |

| **Comandos** | **Destino**                       | **Tipo** |
| ------------ | --------------------------------- | -------- |
| Ver detalhes | Página de anúncio da doação       | Botão    |
| Editar       | Página de edição do anúncio       | Botão    |
| Excluir      | Pop-up de confirmação de exclusão | Botão    |

**Excluir anúncio da doação**

![Tela de excluir anúncio da doação](../images/wireframes/03-donation-management/delete-donation-popup.png 'Tela de excluir anúncio da doação')

| **Comandos** | **Destino**                                                                         | **Tipo** |
| ------------ | ----------------------------------------------------------------------------------- | -------- |
| Sim, excluir | Página de gerenciamento de doações cadastradas, com mensagem de sucesso da exclusão | Botão    |
| Cancelar     | Página de gerenciamento de doações cadastradas                                      | Botão    |

**Editar anúncio da doação**

![Tela de editar anúncio da doação](../images/wireframes/03-donation-management/edit-donation.png 'Tela de editar anúncio da doação')

| **Campo**               | **Tipo**         | **Restrições**                             | **Valor default** |
| ----------------------- | ---------------- | ------------------------------------------ | ----------------- |
| Título do anúncio       | Caixa de texto   | Mínimo de 3 caracteres                     |                   |
| Quantidade              | Caixa de texto   | Valor numérico maior ou igual a 1          |                   |
| Data de fabricação      | Caixa de texto   | Formato DD/MM/AAAA, ano a partir de 2010   |                   |
| Data de validade        | Caixa de texto   | Formato DD/MM/AAAA, posterior à fabricação |                   |
| Nome da empresa doadora | Caixa de texto   | Não editável                               |                   |
| Nome do responsável     | Caixa de texto   | Não editável                               |                   |
| Telefone                | Caixa de texto   | Não editável                               |                   |
| E-mail                  | Caixa de texto   | Não editável                               |                   |
| Endereço                | Caixa de texto   | Não editável                               |                   |
| Imagem da doação        | Upload de imagem | Opcional, formato de imagem                |                   |

| **Comandos** | **Destino**                                               | **Tipo** |
| ------------ | --------------------------------------------------------- | -------- |
| Atualizar    | Tela de editar anúncio da doação, com mensagem de sucesso | Botão    |
| Cancelar     | Página de gerenciamento de doações cadastradas            | Botão    |
