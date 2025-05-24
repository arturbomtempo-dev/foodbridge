# Use an official OpenJDK 21 runtime as the base image
FROM eclipse-temurin:21-jdk-jammy

# Set the working directory inside the container
WORKDIR /app

# Copy the packaged JAR file into the container
COPY target/FoodBridge.jar app.jar

# Expose the application port (adjust if necessary)
EXPOSE 8080

# Define the entrypoint to run the application
ENTRYPOINT ["java", "-jar", "app.jar"]