# TCS Interview Preparation

## Core Java

* **Abstract class (abstract + normal methods)**
  * An abstract class is declared with the `abstract` keyword. It cannot be instantiated.
  * It can have both **abstract methods** (without a body, must be implemented by subclasses) and **concrete methods** (with a body).
  * Useful for providing a base implementation while forcing subclasses to define specific behaviors.

* **JVM, JRE, JDK architecture**
  * **JVM (Java Virtual Machine):** Executes Java bytecode. It's platform-dependent.
  * **JRE (Java Runtime Environment):** JVM + Core Libraries. It provides the environment to *run* Java applications.
  * **JDK (Java Development Kit):** JRE + Development Tools (compiler `javac`, debugger). It's used to *develop* Java applications.

* **Java OOPs concepts**
  * **Encapsulation:** Wrapping data (variables) and code (methods) together as a single unit (e.g., using private fields and public getters/setters).
  * **Inheritance:** Acquiring properties and behaviors of another class (reusability).
  * **Polymorphism:** Ability to take many forms (Method Overloading & Overriding).
  * **Abstraction:** Hiding internal details and showing only functionality (using interfaces and abstract classes).

* **Multithreading and how Java supports it**
  * Multithreading is executing multiple threads simultaneously to maximize CPU utilization.
  * Supported in Java via:
    1. Extending the `Thread` class.
    2. Implementing the `Runnable` interface.
    3. Implementing the `Callable` interface (returns a result).
    4. Using the `ExecutorService` (Thread Pools) from `java.util.concurrent`.

* **Java memory model**
  * **Heap Memory:** Stores all objects and JRE classes. Divided into Young Generation (Eden, S0, S1) and Old Generation. Garbage collected.
  * **Stack Memory:** Stores local variables and method call frames. Each thread has its own stack. Fast and automatically cleared when a method finishes.
  * **Metaspace (formerly PermGen):** Stores class metadata and static variables.

* **Comparable vs Comparator**
  * **Comparable:** `java.lang` package. Defines the *natural ordering* of objects. Uses `compareTo(Object o)` method. You modify the original class.
  * **Comparator:** `java.util` package. Defines a *custom ordering*. Uses `compare(Object o1, Object o2)`. You create separate classes (or lambdas) without modifying the original class.

* **`==` operator vs `.equals()`**
  * **`==` Operator:** Compares object *references* (memory addresses). Checks if both point to the exact same object in memory.
  * **`.equals()` Method:** Compares the *content/values* of the objects. By default, it acts like `==`, but is usually overridden (like in the `String` class) to compare actual data.

* **Overloading vs Overriding**
  * **Overloading (Compile-time Polymorphism):** Same method name, different parameters (type or count) within the same class.
  * **Overriding (Run-time Polymorphism):** Same method name and parameters in a child class as the parent class. Requires `@Override` annotation.

* **Exception vs Errors**
  * **Exception:** Recoverable conditions that applications should catch (e.g., `NullPointerException`, `IOException`). Can be Checked (Compile-time) or Unchecked (Runtime).
  * **Error:** Severe, unrecoverable conditions thrown by the JVM (e.g., `OutOfMemoryError`, `StackOverflowError`). Applications should not try to catch them.

* **`final`, `finally`, `finalize()`**
  * **`final`:** Keyword used to restrict modifications. A final class cannot be extended, a final method cannot be overridden, a final variable cannot change its value (constant).
  * **`finally`:** Block used with try-catch to execute crucial code (like closing resources) whether an exception is thrown or not.
  * **`finalize()`:** Method called by the Garbage Collector before an object is destroyed. (Deprecated in Java 9+).

* **String creation types**
  * **String Literal:** `String s = "Hello";` (Stored in String Constant Pool). Memory efficient.
  * **`new` Keyword:** `String s = new String("Hello");` (Stored in Heap Memory). Creates a new object every time.

* **ArrayList vs LinkedList**
  * **ArrayList:** Uses a dynamic array. Fast for data retrieval `O(1)`. Slow for insertions/deletions `O(n)` because elements must be shifted.
  * **LinkedList:** Uses a doubly linked list. Fast for insertions/deletions `O(1)`. Slow for retrieval `O(n)` because it traverses from the beginning.

* **Only `try {}` -> compile time error**
  * A `try` block cannot exist on its own. It **must** be followed by either a `catch` block or a `finally` block (or both). If not, the compiler throws an error.

* **Java 8 features (Functional Interface, Lambda, Optional, Stream API)**
  * **Functional Interface:** An interface with exactly one abstract method (e.g., `Runnable`, `Callable`). Annotated with `@FunctionalInterface`.
  * **Lambda Expressions:** Anonymous methods that provide a clear and concise way to implement Functional Interfaces.
  * **Stream API:** Used to process collections of objects in a functional style (filter, map, reduce).
  * **Optional:** A container object used to handle null values gracefully and avoid `NullPointerException`.

* **Java 17 features**
  * **Sealed Classes:** Restricts which other classes may extend or implement them.
  * **Pattern Matching for `switch` & `instanceof`:** Simplifies type checking and casting.
  * **Records:** Immutable data carriers (reduces boilerplate code like getters, setters, constructors).
  * **Text Blocks:** Multi-line strings using `"""`.

* **Map vs FlatMap**
  * **`map`:** Transforms each element of a stream into another object (1-to-1 mapping). Example: `Stream<String>` to `Stream<Integer>`.
  * **`flatMap`:** Transforms each element into a *stream* of objects, and then flattens the resulting streams into a single stream (1-to-Many mapping).

* **CompletableFuture**
  * Introduced in Java 8 for asynchronous programming.
  * Allows writing non-blocking code by chaining callbacks (e.g., `thenApply`, `thenAccept`).
  * Can combine multiple asynchronous computations and handle exceptions effectively.

## Spring & Spring Boot

* **Spring vs Spring Boot**
  * **Spring:** A comprehensive framework for Java applications. Requires heavy XML or Java-based configuration.
  * **Spring Boot:** Built on top of Spring. It eliminates boilerplate configurations using Auto-Configuration and provides embedded servers (Tomcat) for rapid development.

* **What is Spring Boot and why it is used**
  * It's an extension of the Spring framework used to build stand-alone, production-grade Spring applications easily.
  * **Used for:** Rapid application development, Microservices, and REST APIs without needing external web servers.

* **Auto configuration in Spring Boot**
  * Spring Boot automatically configures classes based on the dependencies present in the classpath.
  * For example, if `spring-boot-starter-web` is added, it auto-configures Tomcat and Spring MVC. Enabled via `@EnableAutoConfiguration`.

* **Embedded server**
  * Spring Boot comes with Tomcat (default), Jetty, or Undertow embedded inside the JAR.
  * You don't need to install a server locally or deploy WAR files; you just run the application as a standalone Java program (`java -jar`).

* **Starter dependencies (`web`, `data-jpa`, `security`)**
  * Pre-configured dependency descriptors.
  * `spring-boot-starter-web`: Includes Spring MVC, REST, and embedded Tomcat.
  * `spring-boot-starter-data-jpa`: Includes Hibernate, Spring Data JPA, and JDBC.
  * `spring-boot-starter-security`: Includes Spring Security features.

* **Dependency Injection and types of it**
  * A design pattern where an object receives its dependencies from an external source (IoC Container) rather than creating them itself.
  * **Types:** Constructor Injection (recommended), Setter Injection, Field Injection (using `@Autowired`).

* **Spring Bean lifecycle & scopes**
  * **Lifecycle:** Instantiation -> Populate Properties -> Initialization (e.g., `@PostConstruct`) -> Ready for Use -> Destruction (e.g., `@PreDestroy`).
  * **Scopes:** `singleton` (default, one instance per context), `prototype` (new instance every time), `request`, `session`, `application`.

* **`@Autowire` and scope**
  * `@Autowired`: Injects a dependency automatically by Type. If multiple beans of the same type exist, `@Qualifier` must be used.
  * By default, injected beans are singletons.

* **`@Controller` vs `@RestController`**
  * `@Controller`: Used to return a View (HTML/JSP page) in a traditional web application.
  * `@RestController`: A combination of `@Controller` + `@ResponseBody`. Used in RESTful APIs to return data directly (JSON/XML) instead of a view.

* **`@SpringBootApplication` internally**
  * It is a combination of three annotations:
    1. `@Configuration`: Marks the class as a source of bean definitions.
    2. `@EnableAutoConfiguration`: Tells Spring Boot to start adding beans based on classpath settings.
    3. `@ComponentScan`: Scans for other components, configurations, and services in the same package and sub-packages.

* **`application.properties` vs `yaml`**
  * **`application.properties`:** Uses simple key-value pairs (`server.port=8080`).
  * **`yaml` (.yml):** Uses hierarchical, indentation-based formatting. Better for hierarchical data and less repetitive.

* **Database configuration**
  * Configured in `application.properties/yml`:
    ```properties
    spring.datasource.url=jdbc:mysql://localhost:3306/mydb
    spring.datasource.username=root
    spring.datasource.password=root
    spring.jpa.hibernate.ddl-auto=update
    ```

* **Spring profiles**
  * Allows mapping different environments (dev, test, prod) to different configuration files (e.g., `application-dev.properties`, `application-prod.properties`).
  * Activated via `spring.profiles.active=dev`.

* **REST API in Spring Boot**
  * Built using `@RestController`.
  * HTTP mappings: `@GetMapping` (Read), `@PostMapping` (Create), `@PutMapping` (Update), `@DeleteMapping` (Delete).
  * Data binding: `@PathVariable` (URL path variables), `@RequestParam` (Query parameters), `@RequestBody` (JSON payloads).

## Microservices & Web

* **Monolithic vs Microservices**
  * **Monolithic:** All components of an application are tightly coupled into a single deployable unit. Hard to scale specific parts and a single bug can crash the whole app.
  * **Microservices:** Application is divided into small, independent services that communicate via APIs. Easier to scale, update, and deploy independently.

* **Microservices failing, how to handle?**
  * Implement **Circuit Breaker** (Resilience4j) to prevent cascading failures.
  * Implement **Retries** and **Timeouts**.
  * Use **Fallback Methods** to return default responses.
  * Distributed tracing (Zipkin, Sleuth) for debugging.

* **API Gateway**
  * A single entry point for all client requests.
  * Handles routing, authentication, rate limiting, and load balancing before routing the request to the specific microservice. Example: Spring Cloud Gateway.

* **Service Registry**
  * A database of available microservice instances (e.g., Eureka). Microservices register themselves here, allowing other services to find them dynamically without hardcoded IPs.

* **Circuit Breaker**
  * A pattern that wraps API calls. If failures exceed a threshold, the circuit "opens" and blocks further calls, giving the failing service time to recover. Once recovered, the circuit "closes". (Tool: Resilience4j).

* **Put vs Patch**
  * **PUT:** Replaces the *entire* resource. If some fields are missing in the request, they are set to null.
  * **PATCH:** Applies a *partial* update to the resource. Only updates the fields provided in the request.

* **JWT token (Header, Payload, Signature)**
  * JSON Web Token used for stateless authentication.
  * **Header:** Token type and signing algorithm (e.g., HMAC SHA256).
  * **Payload:** Contains claims (user data like username, roles, expiration).
  * **Signature:** Used to verify that the token wasn't altered in transit. Created using a secret key.

* **HTTP Status codes**
  * **2xx Success:** 200 OK, 201 Created.
  * **4xx Client Errors:** 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found.
  * **5xx Server Errors:** 500 Internal Server Error, 503 Service Unavailable.

* **Authentication vs Authorization**
  * **Authentication:** Verifying *who* you are (Logging in).
  * **Authorization:** Verifying *what* you have access to (Roles/Permissions).

* **Types of Communication in Microservices**
  * **Synchronous:** Real-time request/response where the caller waits (e.g., REST API, gRPC).
  * **Asynchronous:** Caller doesn't wait. Uses message brokers (e.g., Kafka, RabbitMQ).

## Coding & Misc

* **String: How to remove 'e' in 'engineer'**
  ```java
  public class Test {
      public static void main(String[] args) {
          String str = "engineer";
          // Replace all occurrences of 'e' with an empty string
          str = str.replace("e", ""); 
          System.out.println(str); // Output: nginr
      }
  }
  ```

* **Array `[1, 10, 20]`: How to sort**
  ```java
  import java.util.Arrays;
  public class SortArray {
      public static void main(String[] args) {
          int[] arr = {20, 1, 10};
          Arrays.sort(arr); // Sorts in ascending order
          System.out.println(Arrays.toString(arr)); // Output: [1, 10, 20]
      }
  }
  ```

* **If Exception in client call, how to handle without showing error in UI?**
  * Use a global Exception Handler (`@ControllerAdvice` and `@ExceptionHandler` in Spring Boot).
  * Catch the exception, log the actual error for debugging, and return a clean, user-friendly JSON response (e.g., `{"status": "error", "message": "Something went wrong. Please try again later."}`) with a proper HTTP status code (e.g., 400 or 500).

* **What are Stored Procedures used for?**
  * A set of pre-compiled SQL statements stored in the database.
  * **Uses:** Faster execution (pre-compiled), reduces network traffic (complex logic runs on DB side), and enhances security (prevents SQL injection, restricts direct table access).

* **Two tables and get all records (SQL Joins)**
  * Use a `FULL OUTER JOIN` to get all records from both tables.
  ```sql
  SELECT * FROM TableA 
  FULL OUTER JOIN TableB 
  ON TableA.id = TableB.id;
  ```
  *(Note: MySQL does not support FULL OUTER JOIN directly, you simulate it with a UNION of LEFT and RIGHT JOINs).*

* **Delete vs Truncate**
  * **DELETE:** DML command. Deletes rows one by one. Can use `WHERE` clause. Slower. Can be rolled back.
  * **TRUNCATE:** DDL command. Deletes all rows by deallocating the pages. Cannot use `WHERE`. Faster. Resets identity/auto-increment columns. Cannot be rolled back.

* **Containerization vs Orchestration**
  * **Containerization:** Packaging application code and its dependencies into a single isolated unit (Container) so it runs consistently anywhere. (Tool: Docker).
  * **Orchestration:** Managing, scaling, and networking multiple containers across multiple hosts. Handles auto-scaling, load balancing, and self-healing. (Tool: Kubernetes).

* **Kubernetes uses**
  * Automated deployment and rollback.
  * Service discovery and load balancing.
  * Horizontal auto-scaling (scaling containers up/down based on traffic).
  * Self-healing (restarts failed containers).

* **Agile mode (velocity)**
  * **Agile:** Iterative software development methodology focusing on continuous feedback and small releases (sprints).
  * **Velocity:** A metric used to measure the amount of work a team can successfully complete during a single sprint (calculated by summing up the story points of completed tasks).
