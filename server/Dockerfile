# Stage 1: Build
FROM maven:3.9.4-eclipse-temurin-17 AS builder

WORKDIR /app

# Atualiza pacotes para reduzir vulnerabilidades
RUN apt-get update && apt-get upgrade -y

# Copia pom e código fonte
COPY pom.xml .
COPY src ./src

# Compila o projeto pulando testes para acelerar
RUN mvn clean package -DskipTests

# Stage 2: Runtime
FROM eclipse-temurin:17-jdk-jammy

WORKDIR /app

# Copia o JAR gerado no build
COPY --from=builder /app/target/FoodBridge.jar app.jar

# Expor a porta padrão da aplicação
EXPOSE 8080

# Comando padrão para executar a aplicação
ENTRYPOINT ["java", "-jar", "app.jar"]