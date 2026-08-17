package com.resumebuilder.controller;

import com.resumebuilder.model.AtsFeedback;
import com.resumebuilder.model.ResumeData;
import com.resumebuilder.service.AtsValidationService;
import com.resumebuilder.service.PdfGenerationService;
import com.resumebuilder.service.SampleDataService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin(origins = "*")
public class ResumeController {

    private final SampleDataService sampleDataService;
    private final AtsValidationService atsValidationService;
    private final PdfGenerationService pdfGenerationService;

    public ResumeController(SampleDataService sampleDataService,
                            AtsValidationService atsValidationService,
                            PdfGenerationService pdfGenerationService) {
        this.sampleDataService = sampleDataService;
        this.atsValidationService = atsValidationService;
        this.pdfGenerationService = pdfGenerationService;
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> res = new HashMap<>();
        res.put("status", "UP");
        res.put("message", "Resume Builder Backend is operational");
        return ResponseEntity.ok(res);
    }

    @GetMapping("/templates")
    public ResponseEntity<List<Map<String, Object>>> getTemplates() {
        return ResponseEntity.ok(sampleDataService.getAvailableTemplates());
    }

    @GetMapping("/sample")
    public ResponseEntity<ResumeData> getSampleResume() {
        return ResponseEntity.ok(sampleDataService.getSampleSoftwareEngineer());
    }

    @PostMapping("/validate")
    public ResponseEntity<AtsFeedback> validateResume(@RequestBody ResumeData resume) {
        AtsFeedback feedback = atsValidationService.validateResume(resume);
        return ResponseEntity.ok(feedback);
    }

    @PostMapping("/pdf")
    public ResponseEntity<byte[]> downloadPdf(@RequestBody ResumeData resume) {
        try {
            byte[] pdfBytes = pdfGenerationService.generatePdf(resume);
            
            String filename = "Resume.pdf";
            if (resume.getPersonalInfo() != null && resume.getPersonalInfo().getFullName() != null) {
                String cleanName = resume.getPersonalInfo().getFullName().replaceAll("[^a-zA-Z0-9_-]", "_");
                if (!cleanName.isEmpty()) {
                    filename = cleanName + "_Resume.pdf";
                }
            }

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentDispositionFormData("attachment", filename);
            headers.setContentLength(pdfBytes.length);

            return ResponseEntity.ok()
                    .headers(headers)
                    .body(pdfBytes);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        }
    }
}
