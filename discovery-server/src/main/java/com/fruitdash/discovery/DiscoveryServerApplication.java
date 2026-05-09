package com.fruitdash.discovery;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

/**
 * Discovery Server (Eureka)
 *
 * This is the service registry. All other microservices register here
 * so they can find each other without hardcoded URLs.
 *
 * Access the Eureka dashboard at: http://localhost:8761
 */
@SpringBootApplication
@EnableEurekaServer  // This annotation turns this app into a Eureka server
public class DiscoveryServerApplication {

    public static void main(String[] args) {
        SpringApplication.run(DiscoveryServerApplication.class, args);
    }
}
