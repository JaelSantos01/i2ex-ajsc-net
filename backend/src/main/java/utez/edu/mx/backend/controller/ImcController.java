package utez.edu.mx.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import utez.edu.mx.backend.dto.ImcDto;
import utez.edu.mx.backend.utils.APIResponse;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/imc")
public class ImcController {
    private final ImcService service;

    public ImcController(ImcService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<?> calcular (@RequestBody ImcDto dto){
        double result = service.ImcCalculator(dto.getPeso(), dto.getAltura());
        APIResponse response = new APIResponse(result, HttpStatus.OK, "Calculdo IMC");
        return ResponseEntity.ok(response);
    }
}
