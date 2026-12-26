package com.church.church_backend;

import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        // CORS is configured centrally in SecurityConfig for credentialed API requests.
        // Intentionally no global wildcard mapping is registered here.
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        Path uploadDirPath = Paths.get(uploadDir).toAbsolutePath();
        String resourcePath = uploadDirPath.toUri().toString();
        
        // This maps any URL starting with /uploads/ to your physical uploads folder
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations(resourcePath);
    }
}