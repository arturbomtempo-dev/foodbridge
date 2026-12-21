<a name="performance-indicators"></a>

# 5. Indicadores de desempenho

Esta seção apresenta os principais indicadores de desempenho definidos para o sistema de doações, com o objetivo de avaliar a eficiência, o alcance e a satisfação dos usuários no processo de doação. Os dados utilizados para gerar os indicadores estão contemplados no modelo relacional do banco de dados, garantindo a viabilidade da análise.

| **Indicador**                           | **Objetivos**                                                                 | **Descrição**                                                             | **Fonte de dados**           | **Fórmula de cálculo**                                                                                   |
| --------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------- |
| Taxa de Satisfação das Organizações     | Avaliar a percepção das organizações sobre a atuação dos doadores             | Percentual médio das avaliações feitas pelas organizações                 | Tabela Avaliação             | Somatório de todas das notas das avaliações / Somatório do número total de avaliações feitas             |
| Quantidade de Organizações Beneficiadas | Medir quantitativamente quantas organizações foram impactadas por cada doador | Total de organizações diferentes que receberam doações de um mesmo doador | Tabela Solicitação de Doação | Somatório do número de organizações distintas impactadas por determinado doador                          |
| Porcentagem por causa beneficiada       | Avaliar a porcentagem de destino das doações para cada causa social           | Mede a porcentagem de doações feitas para cada tipo de causa              | Tabela Solicitação de Doação | (Somatório do número de doações para cada causa / Somatório do número total de doações realizada) \* 100 |
