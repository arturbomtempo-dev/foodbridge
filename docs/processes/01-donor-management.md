<a name="donor-management"></a>

# 3.3.1. Processo 1: Gerenciamento de Doador

O Processo Gerenciamento de Doador refere-se ao gerenciamento das informações do doador dentro da plataforma. Isso inclui o cadastro do doador, onde ele fornecerá seus dados iniciais, o login para acessar a plataforma de forma segura, a edição de informações caso haja atualizações necessárias, visualizar suas estatísticas atualizadas na plataforma e a exclusão dos dados caso o doador decida deixar de participar da plataforma. Este processo garante que as informações dos doadores sejam atualizadas e acessíveis para as organizações, permitindo um controle adequado de quem está contribuindo para as doações.

Segue abaixo o modelo BPMN desse processo:

![Modelo BPMN do processo de gerenciamento de doador](../diagrams/bpmn/01-donor-management.png 'Modelo BPMN do Processo Gerenciamento de Doador')

## Detalhamento das atividades

**Realizar login**

![Tela de login](../images/wireframes/01-donor-management/login.png 'Tela de login')

| **Campo**               | **Tipo**         | **Restrições**    | **Valor default** |
| ----------------------- | ---------------- | ----------------- | ----------------- |
| Escolha o tipo de login | Seletor de opção | Obrigatório       |                   |
| E-mail                  | Caixa de Texto   | Formato de e-mail |                   |
| Senha                   | Caixa de Texto   | Obrigatório       |                   |

| **Comandos**        | **Destino**                    | **Tipo** |
| ------------------- | ------------------------------ | -------- |
| Entrar              | Página de consultar doador     | Botão    |
| Esqueci minha senha | Página de redefinição de senha | Link     |

**Cadastrar doador**

![Tela de cadastro de doador](../images/wireframes/01-donor-management/donor-sign-up.png 'Tela de cadastro de doador')

| **Campo**                    | **Tipo**         | **Restrições**                                                                              | **Valor default** |
| ---------------------------- | ---------------- | ------------------------------------------------------------------------------------------- | ----------------- |
| Nome da Empresa              | Caixa de texto   | Mínimo de 2 caracteres                                                                      |                   |
| CNPJ                         | Caixa de texto   | Formato XX.XXX.XXX/XXXX-XX                                                                  |                   |
| Telefone                     | Caixa de Texto   | Formato (XX) XXXXX-XXXX                                                                     |                   |
| Nome do Responsável          | Caixa de Texto   | Mínimo de 5 caracteres, conter apenas letras e espaços                                      |                   |
| E-mail                       | Caixa de Texto   | Formato de e-mail                                                                           |                   |
| Escolher logotipo da empresa | Upload de imagem | Formato de imagem                                                                           |                   |
| CEP                          | Caixa de Texto   | Formato XXXXX-XXX                                                                           |                   |
| Logradouro                   | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Complemento                  | Caixa de Texto   | Opcional                                                                                    |                   |
| Bairro                       | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Cidade                       | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Senha                        | Caixa de Texto   | Mínimo de 8 caracteres, deve conter pelo menos uma letra, um número e um caractere especial |
| Confirmar Senha              | Caixa de Texto   | Deve ser igual à senha                                                                      |                   |

| **Comandos** | **Destino**                                 | **Tipo** |
| ------------ | ------------------------------------------- | -------- |
| Cadastrar    | Página de cadastro, com mensagem de sucesso | Botão    |
| Fazer login  | Página de login                             | Link     |

**Consultar doador**

![Tela de consultar doador](../images/wireframes/01-donor-management/donor-profile.png 'Tela de consultar doador')

| **Campo**           | **Tipo**       | **Restrições** | **Valor default** |
| ------------------- | -------------- | -------------- | ----------------- |
| Imagem da logo      | Imagem         | Não editável   |                   |
| Nome da Empresa     | Caixa de texto | Não editável   |
| Nome do Responsável | Caixa de Texto | Não editável   |                   |
| CNPJ                | Caixa de texto | Não editável   |
| Telefone            | Caixa de Texto | Não editável   |                   |
| CEP                 | Caixa de Texto | Não editável   |                   |
| Cidade              | Caixa de Texto | Não editável   |
| Bairro              | Caixa de Texto | Não editável   |
| Logradouro          | Caixa de Texto | Não editável   |
| Complemento         | Caixa de Texto | Não editável   |                   |
| E-mail              | Caixa de Texto | Não editável   |                   |

| **Comandos**  | **Destino**                       | **Tipo** |
| ------------- | --------------------------------- | -------- |
| Editar        | Página de edição de informações   | Botão    |
| Excluir conta | Pop-up de confirmação de exclusão | Botão    |

**Editar dados do doador**

![Tela de editar dados do doador](../images/wireframes/01-donor-management/donor-edit-profile.png 'Tela de editar dados do doador')

| **Campo**                    | **Tipo**         | **Restrições**                                                                              | **Valor default** |
| ---------------------------- | ---------------- | ------------------------------------------------------------------------------------------- | ----------------- |
| Nome da Empresa              | Caixa de texto   | Mínimo de 2 caracteres                                                                      |                   |
| CNPJ                         | Caixa de texto   | Formato XX.XXX.XXX/XXXX-XX                                                                  |                   |
| Telefone                     | Caixa de Texto   | Formato (XX) XXXXX-XXXX                                                                     |                   |
| Nome do Responsável          | Caixa de Texto   | Mínimo de 5 caracteres, conter apenas letras e espaços                                      |                   |
| E-mail                       | Caixa de Texto   | Formato de e-mail                                                                           |
| Escolher logotipo da empresa | Upload de imagem | Formato de imagem                                                                           |                   |
| CEP                          | Caixa de Texto   | Formato XXXXX-XXX                                                                           |                   |
| Logradouro                   | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Complemento                  | Caixa de Texto   | Opcional                                                                                    |                   |
| Bairro                       | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Cidade                       | Caixa de Texto   | Obrigatório                                                                                 |                   |
| Senha                        | Caixa de Texto   | Mínimo de 8 caracteres, deve conter pelo menos uma letra, um número e um caractere especial |                   |
| Confirmar Senha              | Caixa de Texto   | Deve ser igual à senha                                                                      |                   |

| **Comandos** | **Destino**                                              | **Tipo** |
| ------------ | -------------------------------------------------------- | -------- |
| Atualizar    | Página de edição de informações, com mensagem de sucesso | Botão    |

**Exibir estatísticas atualizadas**

![Tela de estatísticas do doador](../images/wireframes/01-donor-management/donor-statistics.png 'Tela de estatísticas do doador')

| **Campo**                         | **Tipo**          | **Restrições** | **Valor default** |
| --------------------------------- | ----------------- | -------------- | ----------------- |
| Organizações beneficiadas         | Campo de exibição | Não editável   |
| Média de Satisfação               | Campo de exibição | Não editável   |
| Porcentagem por causa beneficiada | Gráfico de barras | Não editável   |                   |
| Comentários das ONGs              | Campo de exibição | Não editável   |                   |

**Excluir doador**

![Pop-up de exclusão do doador](../images/wireframes/01-donor-management/delete-account-popup.png 'Pop-up de exclusão do doador')

| **Comandos**       | **Destino**               | **Tipo** |
| ------------------ | ------------------------- | -------- |
| Sim, excluir conta | Página inicial do sistema | Botão    |
| Cancelar           | Página consulta do doador | Botão    |
