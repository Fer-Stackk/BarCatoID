package com.bar.barbackend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.bar.barbackend.dto.ApiResponse;
import com.bar.barbackend.model.TransaccionPago;
import com.bar.barbackend.service.PagoMovilService;

@RestController
@RequestMapping("/api/pagos")
public class PagoMovilController {

    @Autowired
    private PagoMovilService pagoMovilService;

    @GetMapping
    public ApiResponse<List<TransaccionPago>> listarTransacciones() {
        return new ApiResponse<>(
                true,
                "Historial de transacciones",
                pagoMovilService.listarTransacciones());
    }

    @PostMapping("/movil")
    public ApiResponse<TransaccionPago> procesarPagoMovil(@RequestBody TransaccionPago transaccionPago) {

        TransaccionPago pagoProcesado = pagoMovilService.procesarPagoMovil(transaccionPago);

        if ("APROBADO".equals(pagoProcesado.getEstado())) {
            return new ApiResponse<>(true, "Pago móvil aprobado", pagoProcesado);
        }

        return new ApiResponse<>(false, "Pago móvil rechazado", pagoProcesado);
    }
}