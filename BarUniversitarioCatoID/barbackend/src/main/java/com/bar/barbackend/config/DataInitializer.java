package com.bar.barbackend.config;

import com.bar.barbackend.model.Administrador;
import com.bar.barbackend.repository.AdministradorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final AdministradorRepository administradorRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(AdministradorRepository administradorRepository, PasswordEncoder passwordEncoder) {
        this.administradorRepository = administradorRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (!administradorRepository.existsByUsername("admin")) {
            Administrador admin = new Administrador();
            admin.setNombre("Administrador");
            admin.setApellido("Bar");
            admin.setEmail("admin@bar.com");
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("Admin123*"));
            admin.setEstado(true);
            admin.setFechaCreacion(LocalDateTime.now());

            administradorRepository.save(admin);
        }
    }
}