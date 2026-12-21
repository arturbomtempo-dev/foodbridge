<a name="donation-evaluation"></a>

# 3.3.4. Processo 4: Avaliação de Doação

O processo de Avaliação de Doação é responsável por receber a avaliação da organização em relação ao doador após o aceite da doação. Nesse processo, a organização beneficiada atribui uma nota ao doador e registra um feedback sobre a experiência. Essas informações são utilizadas para atualizar automaticamente os dados estatísticos da empresa doadora na plataforma, incluindo o desempenho recente e a nota média do doador, que é exibida na página principal da plataforma. Esse processo contribui para a transparência e para o reconhecimento dos doadores mais engajados, além de fomentar o aprimoramento contínuo das interações na plataforma.

Segue abaixo o modelo BPMN desse processo:

![Modelo BPMN do processo de avaliação de doação](../diagrams/bpmn/04-donation-evaluation.png 'Modelo BPMN do processo de avaliação de doação')

## Detalhamento das atividades

**Consultar solicitações de doação**

![Tela de consulta das solicitações realizadas](../images/wireframes/03-donation-management/organization-donation-requests.png 'Tela de consulta das solicitações realizadas')

| **Campo**               | **Tipo**       | **Restrições** | **Valor default** |
| ----------------------- | -------------- | -------------- | ----------------- |
| Nome da doação          | Caixa de texto | Não editável   |                   |
| Status                  | Caixa de texto | Não editável   |                   |
| Nome da empresa doadora | Caixa de texto | Não editável   |                   |
| Quantidade              | Caixa de texto | Não editável   |                   |

| **Comandos** | **Destino**                                          | **Tipo** |
| ------------ | ---------------------------------------------------- | -------- |
| Avaliar      | Página de avaliação da doação                        | Botão    |
| Cancelar     | Pop-up de confirmação de cancelamento da solicitação | Botão    |
| Ver detalhes | Página do anúncio da doação                          | Botão    |

**Avaliar doação**

![Tela de avaliação de doação](../images/wireframes/04-donation-evaluation/evaluate-donation.png 'Tela de avaliação de doação')

| **Campo**                  | **Tipo**         | **Restrições** | **Valor default** |
| -------------------------- | ---------------- | -------------- | ----------------- |
| Nome da empresa            | Caixa de texto   | Não editável   |                   |
| Data da avaliação          | Caixa de texto   | Não editável   |                   |
| Classificação por estrelas | Seletor de opção | Obrigatório    |                   |
| Comentário                 | Caixa de texto   | Opcional       |                   |

| **Comandos** | **Destino**                                       | **Tipo** |
| ------------ | ------------------------------------------------- | -------- |
| Enviar       | Página de avaliar doação, com mensagem de sucesso | Botão    |
