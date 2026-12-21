<a name="organization-management"></a>

# 3.3.2. Processo 2: Gerenciamento de Organização

O processo de Gerenciamento de Organização refere-se ao gerenciamento das informações da organização dentro da plataforma. Isso inclui o cadastro da ONG, no qual ela fornece seus dados iniciais, o login para acessar a plataforma de forma segura, a edição das informações quando necessário e a exclusão dos dados caso a ONG decida deixar de participar da plataforma. Este processo garante que as informações das ONGs sejam atualizadas e acessíveis para os doadores, permitindo um controle adequado sobre as organizações que estão recebendo as contribuições.

Segue abaixo o modelo BPMN desse processo:

![Modelo BPMN do processo de gerenciamento de organização](../diagrams/bpmn/02-organization-management.png 'Modelo BPMN do processo de gerenciamento de organização')

## Detalhamento das atividades

**Realizar login**

![Tela de login](../images/wireframes/01-donor-management/login.png 'Tela de login')

| **Campo**               | **Tipo**         | **Restrições**    | **Valor default** |
| ----------------------- | ---------------- | ----------------- | ----------------- |
| Escolha o tipo de login | Seletor de opção | Obrigatório       |                   |
| E-mail                  | Caixa de texto   | Formato de e-mail |                   |
| Senha                   | Caixa de texto   | Obrigatório       |                   |

| **Comandos**        | **Destino**                    | **Tipo** |
| ------------------- | ------------------------------ | -------- |
| Entrar              | Página de consultar ONG        | Botão    |
| Esqueci minha senha | Página de redefinição de senha | Link     |

**Cadastrar ONG**

![Tela de cadastro de ONG](../images/wireframes/02-organization-management/organization-sign-up.png 'Tela de cadastro de ONG')

| **Campo**                                  | **Tipo**         | **Restrições**                                                                      | **Valor default** |
| ------------------------------------------ | ---------------- | ----------------------------------------------------------------------------------- | ----------------- |
| Nome da organização                        | Caixa de texto   | Mínimo de 3 caracteres                                                              |                   |
| Ano de fundação                            | Numérico         | Quatro dígitos, a partir de 1500                                                    |                   |
| CNPJ                                       | Caixa de texto   | Formato XX.XXX.XXX/XXXX-XX                                                          |                   |
| Nome do responsável                        | Caixa de texto   | Mínimo de 5 caracteres, apenas letras e espaços                                     |                   |
| Telefone                                   | Caixa de texto   | Formato (XX) XXXXX-XXXX                                                             |                   |
| E-mail                                     | Caixa de texto   | Formato de e-mail                                                                   |                   |
| Escolher logotipo da ONG                   | Upload de imagem | Obrigatório, formato de imagem                                                      |                   |
| CEP                                        | Caixa de texto   | Formato XXXXX-XXX                                                                   |                   |
| Logradouro                                 | Caixa de texto   | Obrigatório                                                                         |                   |
| Complemento                                | Caixa de texto   | Opcional                                                                            |                   |
| Bairro                                     | Caixa de texto   | Obrigatório                                                                         |                   |
| Cidade                                     | Caixa de texto   | Obrigatório                                                                         |                   |
| Senha                                      | Caixa de texto   | Mínimo de 8 caracteres, com pelo menos uma letra, um número e um caractere especial |                   |
| Confirmar senha                            | Caixa de texto   | Deve ser igual à senha                                                              |                   |
| Qual a causa principal da sua organização? | Seletor de opção | Obrigatório                                                                         |                   |

| **Comandos** | **Destino**                                 | **Tipo** |
| ------------ | ------------------------------------------- | -------- |
| Cadastrar    | Página de cadastro, com mensagem de sucesso | Botão    |
| Fazer login  | Página de login                             | Link     |

**Consultar ONG**

![Tela de consultar ONG](../images/wireframes/02-organization-management/organization-profile.png 'Tela de consultar ONG')

| **Campo**           | **Tipo**       | **Restrições** | **Valor default** |
| ------------------- | -------------- | -------------- | ----------------- |
| Logotipo da ONG     | Imagem         | Não editável   |                   |
| Nome da organização | Caixa de texto | Não editável   |                   |
| Nome do responsável | Caixa de texto | Não editável   |                   |
| Ano de fundação     | Numérico       | Não editável   |                   |
| Telefone            | Caixa de texto | Não editável   |                   |
| CNPJ                | Caixa de texto | Não editável   |                   |
| Causa principal     | Caixa de texto | Não editável   |                   |
| CEP                 | Caixa de texto | Não editável   |                   |
| Cidade              | Caixa de texto | Não editável   |                   |
| Bairro              | Caixa de texto | Não editável   |                   |
| Logradouro          | Caixa de texto | Não editável   |                   |
| Complemento         | Caixa de texto | Não editável   |                   |
| E-mail              | Caixa de texto | Não editável   |                   |

| **Comandos**  | **Destino**                       | **Tipo** |
| ------------- | --------------------------------- | -------- |
| Editar        | Página de edição de informações   | Botão    |
| Excluir conta | Pop-up de confirmação de exclusão | Botão    |

**Editar dados da ONG**

![Tela de editar dados da ONG](../images/wireframes/02-organization-management/organization-edit-profile.png 'Tela de editar dados da ONG')

| **Campo**                                  | **Tipo**         | **Restrições**                                                                                               | **Valor default** |
| ------------------------------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------ | ----------------- |
| Nome da organização                        | Caixa de texto   | Mínimo de 3 caracteres                                                                                       |                   |
| Ano de fundação                            | Numérico         | Quatro dígitos, a partir de 1500                                                                             |                   |
| CNPJ                                       | Caixa de texto   | Formato XX.XXX.XXX/XXXX-XX                                                                                   |                   |
| Nome do responsável                        | Caixa de texto   | Mínimo de 5 caracteres, apenas letras e espaços                                                              |                   |
| Telefone                                   | Caixa de texto   | Formato (XX) XXXXX-XXXX                                                                                      |                   |
| E-mail                                     | Caixa de texto   | Formato de e-mail                                                                                            |                   |
| Escolher logotipo da ONG                   | Upload de imagem | Opcional, formato de imagem                                                                                  |                   |
| CEP                                        | Caixa de texto   | Formato XXXXX-XXX                                                                                            |                   |
| Logradouro                                 | Caixa de texto   | Obrigatório                                                                                                  |                   |
| Complemento                                | Caixa de texto   | Opcional                                                                                                     |                   |
| Bairro                                     | Caixa de texto   | Obrigatório                                                                                                  |                   |
| Cidade                                     | Caixa de texto   | Obrigatório                                                                                                  |                   |
| Senha                                      | Caixa de texto   | Opcional. Se preenchida, mínimo de 8 caracteres, com pelo menos uma letra, um número e um caractere especial |                   |
| Confirmar senha                            | Caixa de texto   | Deve ser igual à senha                                                                                       |                   |
| Qual a causa principal da sua organização? | Seletor de opção | Obrigatório                                                                                                  |                   |

| **Comandos** | **Destino**                                              | **Tipo** |
| ------------ | -------------------------------------------------------- | -------- |
| Atualizar    | Página de edição de informações, com mensagem de sucesso | Botão    |

**Excluir ONG**

![Pop-up de exclusão da ONG](../images/wireframes/01-donor-management/delete-account-popup.png 'Pop-up de exclusão da ONG')

| **Comandos**       | **Destino**                       | **Tipo** |
| ------------------ | --------------------------------- | -------- |
| Sim, excluir conta | Página inicial do sistema         | Botão    |
| Cancelar           | Página de consulta da organização | Botão    |
