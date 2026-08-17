package com.resumebuilder;

import com.resumebuilder.model.AtsFeedback;
import com.resumebuilder.model.ResumeData;
import com.resumebuilder.service.AtsValidationService;
import com.resumebuilder.service.PdfGenerationService;
import com.resumebuilder.service.SampleDataService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ResumeBuilderApplicationTests {

    @Autowired
    private SampleDataService sampleDataService;

    @Autowired
    private AtsValidationService atsValidationService;

    @Autowired
    private PdfGenerationService pdfGenerationService;

    @Test
    void contextLoads() {
        assertNotNull(sampleDataService);
        assertNotNull(atsValidationService);
        assertNotNull(pdfGenerationService);
    }

    @Test
    void testSampleDataAndAtsScore() {
        ResumeData sample = sampleDataService.getSampleSoftwareEngineer();
        assertNotNull(sample);
        assertEquals("Alex Morgan", sample.getPersonalInfo().getFullName());

        AtsFeedback feedback = atsValidationService.validateResume(sample);
        assertNotNull(feedback);
        assertTrue(feedback.getScore() >= 80, "Sample score should be strong");
        assertEquals("Excellent", feedback.getStatus());
    }

    @Test
    void testPdfGeneration() throws Exception {
        ResumeData sample = sampleDataService.getSampleSoftwareEngineer();
        byte[] pdfBytes = pdfGenerationService.generatePdf(sample);
        assertNotNull(pdfBytes);
        assertTrue(pdfBytes.length > 1000, "PDF should contain valid bytes");
    }
}
