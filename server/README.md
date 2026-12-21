# FoodBridge API

API REST do FoodBridge, construída com Spring Boot 3 e Java 21.

## Executando localmente

1. Suba o PostgreSQL com `docker compose up -d` (porta 5433).
2. Inicie a aplicação com `./mvnw spring-boot:run`. A API fica disponível em `http://localhost:8080`.
3. Rode os testes com `./mvnw test`. Eles usam um banco H2 em memória e não dependem do Docker.

## Variáveis de ambiente

| Variável               | Padrão                                              | Descrição                               |
| ---------------------- | --------------------------------------------------- | --------------------------------------- |
| `DB_URL`               | `jdbc:postgresql://localhost:5433/pg_food_bridge`   | URL JDBC do PostgreSQL                  |
| `DB_USERNAME`          | `admin`                                             | Usuário do banco                        |
| `DB_PASSWORD`          | `admin`                                             | Senha do banco                          |
| `MAIL_USERNAME`        | vazio                                               | Conta SMTP usada para enviar e-mails    |
| `MAIL_PASSWORD`        | vazio                                               | Senha de aplicativo da conta SMTP       |
| `JWT_SECRET`           | chave de desenvolvimento                            | Chave de assinatura do token (32+ bytes)|
| `UPLOAD_DIR`           | `uploads`                                           | Pasta onde logos e imagens são salvos   |
| `CORS_ALLOWED_ORIGINS` | `http://127.0.0.1:5500,http://localhost:5500`       | Origens liberadas para o front          |

Sem as credenciais de e-mail a aplicação funciona normalmente, apenas registra no log que o envio falhou.
