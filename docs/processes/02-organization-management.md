<a name="organization-management"></a>

# 3.3.2. Processo 2: Gerenciamento da Organização

O Processo Gerenciamento de ONG refere-se ao gerenciamento das informações da organização dentro da plataforma. Isso inclui o cadastro da ONG, onde ela fornecerá seus dados iniciais, o login para acessar a plataforma de forma segura, a edição de informações caso haja atualizações necessárias e a exclusão dos dados caso a ONG decida deixar de participar da plataforma. Este processo garante que as informações das ONGs sejam atualizadas e acessíveis para os doadores, permitindo um controle adequado sobre as organizações que estão recebendo as contribuições.

Segue abaixo o modelo BPMN desse processo:

![Modelo BPMN do processo de gerenciamento de organização](../diagrams/bpmn/02-organization-management.png 'Modelo BPMN do processo de gerenciamento de organização.')

## Detalhamento das atividades

**Realizar login**

![Tela de login](../images/wireframes/01-donor-management/login.png 'Tela de login')

| **Campo**               | **Tipo**         | **Restrições**         | **Valor default** |
| ----------------------- | ---------------- | ---------------------- | ----------------- |
| Escolha o tipo de login | Seletor de opção | Obrigatório            |                   |
| E-mail                  | Caixa de Texto   | Formato de e-mail      |                   |
| Senha                   | Caixa de Texto   | Mínimo de 8 caracteres |                   |

| **Comandos**        | **Destino**                    | **Tipo** |
| ------------------- | ------------------------------ | -------- |
| Entrar              | Página de consultar ONG        | Botão    |
| Esqueci minha senha | Página de redefinição de senha | Link     |

**Cadastrar ONG**

![Tela de cadastro de ONG](../images/wireframes/02-organization-management/organization-sign-up.png 'Tela de cadastro de ONG')

| **Campo**                                  | **Tipo**         | **Restrições**                                                                              | **Valor default** |
| ------------------------------------------ | ---------------- | ------------------------------------------------------------------------------------------- | ----------------- |
| Nome da organização                        | Caixa de texto   | Mínimo de 2 caracteres                                                                      |                   |
| Ano de fundação                            | Numérico         | Formato XXXX                                                                                |                   |
| CNPJ                                       | Caixa de texto   | Formato XX.XXX.XXX/XXXX-XX                                                                  |                   |
| Nome do responsável                        | Caixa de texto   | Obrigatório                                                                                 |                   |
| Telefone                                   | Caixa de Texto   | Formato (XX) XXXXX-XXXX                                                                     |                   |
| E-mail                                     | Caixa de Texto   | Formato de e-mail                                                                           |                   |
| Escolher logotipo da ONG                   | Upload de imagem | Formato de imagem                                                                           |                   |
| CEP                                        | Caixa de Texto   | Formato XXXXX-XXX                                                                           |                   |
| Logradouro                                 | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Complemento                                | Caixa de Texto   | Opcional                                                                                    |                   |
| Bairro                                     | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Cidade                                     | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Senha                                      | Caixa de Texto   | Mínimo de 8 caracteres, deve conter pelo menos uma letra, um número e um caractere especial |                   |
| Confirmar senha                            | Caixa de Texto   | Deve ser igual à senha                                                                      |                   |
| Qual a causa principal da sua organização? | Seletor de opção | Obrigatório                                                                                 |                   |

| **Comandos** | **Destino**                                 | **Tipo** |
| ------------ | ------------------------------------------- | -------- |
| Cadastrar    | Página de cadastro, com mensagem de sucesso | Botão    |
| Fazer login  | Página de login                             | Link     |

**Consultar ONG**

![Tela de consultar da ONG](../images/wireframes/02-organization-management/organization-profile.png 'Tela de consultar doador')

| **Campo**           | **Tipo**       | **Restrições** | **Valor default** |
| ------------------- | -------------- | -------------- | ----------------- |
| Logotipo da ONG     | Imagem         | Não editável   |                   |
| Nome da organização | Caixa de texto | Não editável   |                   |
| Nome do responsável | Caixa de texto | Não editável   |                   |
| Ano de fundação     | Numérico       | Não editável   |                   |
| Telefone            | Caixa de Texto | Não editável   |                   |
| CNPJ                | Caixa de texto | Não editável   |                   |
| Categoria           | Caixa de texto | Não editável   |                   |
| CEP                 | Caixa de Texto | Não editável   |                   |
| Cidade              | Caixa de Texto | Não editável   |                   |
| Bairro              | Caixa de Texto | Não editável   |                   |
| Logradouro          | Caixa de Texto | Não editável   |                   |
| Complemento         | Caixa de Texto | Não editável   |                   |
| E-mail              | Caixa de Texto | Não editável   |                   |

| **Comandos**  | **Destino**                       | **Tipo** |
| ------------- | --------------------------------- | -------- |
| Editar        | Página de edição de informações   | Botão    |
| Excluir conta | Pop-up de confirmação de exclusão | Botão    |

**Editar dados da ONG**

![Tela de editar dados da ONG](../images/wireframes/02-organization-management/organization-edit-profile.png 'Tela de editar dados da ONG')

| **Campo**                                  | **Tipo**         | **Restrições**                                                                              | **Valor default** |
| ------------------------------------------ | ---------------- | ------------------------------------------------------------------------------------------- | ----------------- |
| Nome da organização                        | Caixa de texto   | Mínimo de 2 caracteres                                                                      |                   |
| Ano de fundação                            | Numérico         | Formato XXXX                                                                                |                   |
| CNPJ                                       | Caixa de texto   | Formato XX.XXX.XXX/XXXX-XX                                                                  |                   |
| Nome do responsável                        | Caixa de texto   | Obrigatório                                                                                 |                   |
| Telefone                                   | Caixa de Texto   | Formato (XX) XXXXX-XXXX                                                                     |                   |
| E-mail                                     | Caixa de Texto   | Formato de e-mail                                                                           |                   |
| Escolher logotipo da ONG                   | Upload de imagem | Formato de imagem                                                                           |                   |
| CEP                                        | Caixa de Texto   | Formato XXXXX-XXX                                                                           |                   |
| Logradouro                                 | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Complemento                                | Caixa de Texto   | Opcional                                                                                    |                   |
| Bairro                                     | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Cidade                                     | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Senha                                      | Caixa de Texto   | Mínimo de 8 caracteres, deve conter pelo menos uma letra, um número e um caractere especial |                   |
| Confirmar senha                            | Caixa de Texto   | Deve ser igual à senha                                                                      |                   |
| Qual a causa principal da sua organização? | Seletor de opção | Obrigatório                                                                                 |                   |

| **Comandos** | **Destino**                                              | **Tipo** |
| ------------ | -------------------------------------------------------- | -------- |
| Atualizar    | Página de edição de informações, com mensagem de sucesso | Botão    |

**Excluir ONG**

![Pop-up de exclusão da ONG](../images/wireframes/01-donor-management/delete-account-popup.png 'Pop-up de exclusão da ONG')

| **Comandos**       | **Destino**                    | **Tipo** |
| ------------------ | ------------------------------ | -------- |
| Sim, excluir conta | Página inicial do sistema      | Botão    |
| Cancelar           | Página consulta da organização | Botão    |
