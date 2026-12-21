package site.foodbridge.backend.evaluation.controller;

import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.foodbridge.backend.evaluation.dto.EvaluationCreateDTO;
import site.foodbridge.backend.evaluation.dto.EvaluationResponseDTO;
import site.foodbridge.backend.evaluation.service.EvaluationService;

@RestController
@RequestMapping("/evaluations")
@RequiredArgsConstructor
public class EvaluationController {

    private final EvaluationService evaluationService;

    @PostMapping
    public ResponseEntity<EvaluationResponseDTO> create(@RequestBody @Valid EvaluationCreateDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(evaluationService.create(dto));
    }

    @GetMapping
    public List<EvaluationResponseDTO> findAll() {
        return evaluationService.findAll();
    }

    @GetMapping("/donor/{donorId}")
    public List<EvaluationResponseDTO> findByDonor(@PathVariable UUID donorId) {
        return evaluationService.findByDonor(donorId);
    }
}
