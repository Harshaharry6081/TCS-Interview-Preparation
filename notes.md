# TCS Interview Preparation

## Core Java
* Abstract class (abstract + normal methods)
* JVM, JRE, JDK architecture
* Java OOPs concepts
* Multithreading and how Java supports it
* Java memory model
* Comparable vs Comparator
* `==` operator vs `.equals()`
* Overloading vs Overriding
* Exception vs Errors
* `final`, `finally`, `finalize()`
* String creation types
* ArrayList vs LinkedList
* Only `try {}` -> compile time error
* Java 8 features (Functional Interface, Lambda, Optional, Stream API)
* Java 17 features
* Map vs FlatMap
* CompletableFuture

## Spring & Spring Boot
* Spring vs Spring Boot
* What is Spring Boot and why it is used
* Auto configuration in Spring Boot
* Embedded server
* Starter dependencies (`web`, `data-jpa`, `security`)
* Dependency Injection and types of it
* Spring Bean lifecycle & scopes
* `@Autowire` and scope
* `@Controller` vs `@RestController`
* `@SpringBootApplication` internally
* `application.properties` vs `yaml`
* Database configuration
* Spring profiles
* REST API in Spring Boot

## Microservices & Web
* Monolithic vs Microservices
* Microservices failing, how to handle?
* API Gateway
* Service Registry
* Circuit Breaker
* Put vs Patch
* JWT token (Header, Payload, Signature)
* HTTP Status codes
* Authentication vs Authorization
* Types of Communication in Microservices

## Coding & Misc
* String: How to remove 'e' in 'engineer'
  ```java
  public class Test {
      public static void main(String[] args) {
          String str = "engineer";
          str = str.replace("e", "");
          System.out.println(str);
      }
  }
  ```
* Array `[1, 10, 20]`: How to sort (`Arrays.sort()`)
* If Exception in client call, how to handle without showing error in UI?
* What are Stored Procedures used for?
* Two tables and get all records (SQL Joins)
* Delete vs Truncate
* Containerization vs Orchestration
* Kubernetes uses
* Agile mode (velocity)
