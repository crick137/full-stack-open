FROM maven:3.9-eclipse-temurin-8 AS build
WORKDIR /usr/src/app
COPY pom.xml mvnw ./
COPY .mvn .mvn
RUN mvn -q dependency:go-offline -DskipTests || true
COPY src src
RUN mvn -q -DskipTests package
FROM eclipse-temurin:8-jre
WORKDIR /usr/src/app
COPY --from=build /usr/src/app/target/*.jar app.jar
EXPOSE 8080
CMD ["java", "-jar", "app.jar"]
