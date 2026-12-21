<a name="performance-indicators"></a>

# 5. Indicadores de desempenho

Este capítulo apresenta os principais indicadores de desempenho definidos para o sistema de doações, com o objetivo de avaliar a eficiência, o alcance e a satisfação dos usuários no processo de doação. Os dados utilizados para gerar os indicadores estão contemplados no modelo relacional do banco de dados, garantindo a viabilidade da análise.

| **Indicador**                           | **Objetivos**                                                                 | **Descrição**                                                             | **Fonte de dados**           | **Fórmula de cálculo**                                                               |
| --------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------ |
| Taxa de Satisfação das Organizações     | Avaliar a percepção das organizações sobre a atuação dos doadores             | Média das notas, de 1 a 5, atribuídas pelas organizações a um doador      | Tabela Avaliação             | Somatório das notas das avaliações / Número total de avaliações                      |
| Quantidade de Organizações Beneficiadas | Medir quantitativamente quantas organizações foram impactadas por cada doador | Total de organizações diferentes que receberam doações de um mesmo doador | Tabela Solicitação de Doação | Número de organizações distintas com solicitações aceitas pelo doador                |
| Porcentagem por causa beneficiada       | Avaliar a porcentagem de destino das doações para cada causa social           | Mede a porcentagem de doações feitas para cada tipo de causa              | Tabela Solicitação de Doação | (Número de doações aceitas para cada causa / Número total de doações aceitas) \* 100 |
