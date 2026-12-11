package com.finnance.common.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    private final String[] allowedOrigins;

    public CorsConfig(@Value("${app.web.cors.allowed-origins}") String[] allowedOrigins){
        this.allowedOrigins = allowedOrigins;
    }

    @Override
    public void addCorsMappings(CorsRegistry registry){
        registry.addMapping("/**")
            .allowedOrigins(allowedOrigins) // nosso front
            .allowedMethods("GET", "PUT", "POST", "DELETE", "OPTIONS") // metodos
            .allowedHeaders("*") // todos os headears em requisições
            .maxAge(3600); // o front só pergunta se pode a cada 1 hora apos a primeira requisicao
    }

}
