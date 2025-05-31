package site.foodbridge.food_bridge_backend.evaluation.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import site.foodbridge.food_bridge_backend.evaluation.dto.EvaluationRequestDTO;
import site.foodbridge.food_bridge_backend.evaluation.dto.EvaluationResponseDTO;
import site.foodbridge.food_bridge_backend.evaluation.service.EvaluationService;

@RestController
@RequestMapping("/avaliacoes")
@RequiredArgsConstructor
public class EvaluationController {

    private final EvaluationService evaluationService;

    @PostMapping
    public ResponseEntity<?> evaluate(@RequestBody @Validated EvaluationRequestDTO evaluationDTO) {
        try {
            evaluationService.evaluate(evaluationDTO);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body("Avaliação realizada com sucesso.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Falha ao realizar a avaliação. Erro: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<List<EvaluationResponseDTO>> getAllEvaluations() {
        return ResponseEntity.ok().body(evaluationService.getAllEvaluations());
    }
}
