package com.bar.barbackend.controller;

import com.bar.barbackend.dto.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @GetMapping("/privado")
    public ApiResponse<String> privado() {
        return new ApiResponse<>(true, "Acceso autorizado", "Ruta privada funcionando correctamente");
    }
}