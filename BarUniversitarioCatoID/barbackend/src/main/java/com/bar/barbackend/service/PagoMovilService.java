package com.bar.barbackend.service;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.bar.barbackend.model.TransaccionPago;
import com.bar.barbackend.repository.TransaccionPagoRepository;

@Service
public class PagoMovilService {

    @Autowired
    private TransaccionPagoRepository transaccionPagoRepository;

    public List<TransaccionPago> listarTransacciones() {
        return transaccionPagoRepository.findAll();
    }

    public TransaccionPago procesarPagoMovil(TransaccionPago transaccionPago) {

        transaccionPago.setCodigoTransaccion(
                "TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());

        if (transaccionPago.getMonto() == null || transaccionPago.getMonto() <= 0) {
            transaccionPago.setEstado("RECHAZADO");
        } else if ("RECHAZADO".equalsIgnoreCase(transaccionPago.getEstado())) {
            transaccionPago.setEstado("RECHAZADO");
        } else {
            transaccionPago.setEstado("APROBADO");
        }

        return transaccionPagoRepository.save(transaccionPago);
    }
}