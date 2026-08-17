package com.resumebuilder.service;

import com.resumebuilder.model.*;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class SampleDataService {

    public ResumeData getSampleSoftwareEngineer() {
        ResumeData resume = new ResumeData();
        
        ResumeConfig config = new ResumeConfig();
        config.setTemplateId("modern");
        config.setThemeColor("#1e40af");
        config.setFontFamily("Inter");
        config.setSpacing("normal");
        config.setSectionOrder(Arrays.asList("summary", "experience", "skills", "projects", "education", "certifications", "languages"));
        Map<String, Boolean> visible = new HashMap<>();
        visible.put("summary", true);
        visible.put("experience", true);
        visible.put("skills", true);
        visible.put("projects", true);
        visible.put("education", true);
        visible.put("certifications", true);
        visible.put("languages", true);
        config.setVisibleSections(visible);
        resume.setConfig(config);

        PersonalInfo personalInfo = new PersonalInfo();
        personalInfo.setFullName("Alex Morgan");
        personalInfo.setJobTitle("Senior Full Stack Software Engineer");
        personalInfo.setEmail("alex.morgan@example.com");
        personalInfo.setPhone("+1 (555) 234-5678");
        personalInfo.setLocation("San Francisco, CA");
        personalInfo.setWebsite("alexmorgan.dev");
        personalInfo.setLinkedin("linkedin.com/in/alexmorgan");
        personalInfo.setGithub("github.com/alexmorgan");
        personalInfo.setSummary("High-impact Software Engineer with 6+ years of experience designing and scaling resilient cloud applications, distributed microservices, and modern web architectures. Proven track record in boosting system throughput by 40% and mentoring 10+ junior engineers.");
        resume.setPersonalInfo(personalInfo);

        // Experience
        List<Experience> experiences = new ArrayList<>();
        
        Experience exp1 = new Experience();
        exp1.setId("exp-1");
        exp1.setPosition("Senior Full Stack Engineer");
        exp1.setCompany("CloudScale Solutions");
        exp1.setLocation("San Francisco, CA");
        exp1.setStartDate("2022-03");
        exp1.setEndDate("");
        exp1.setCurrent(true);
        exp1.setHighlights(Arrays.asList(
            "Architected and deployed high-throughput microservices handling over 15M daily requests with 99.99% uptime using Java, Spring Boot, and AWS ECS.",
            "Spearheaded redesign of customer analytics dashboard using React, TypeScript, and TailwindCSS, cutting initial page load times by 45%.",
            "Implemented event-driven messaging pipelines with Apache Kafka, reducing real-time data sync latency from 8 seconds to 120ms.",
            "Mentored a team of 6 engineers, established automated CI/CD pipelines, and improved unit test coverage from 62% to 91%."
        ));
        experiences.add(exp1);

        Experience exp2 = new Experience();
        exp2.setId("exp-2");
        exp2.setPosition("Software Engineer");
        exp2.setCompany("Nexus Technologies");
        exp2.setLocation("Austin, TX");
        exp2.setStartDate("2019-06");
        exp2.setEndDate("2022-02");
        exp2.setCurrent(false);
        exp2.setHighlights(Arrays.asList(
            "Engineered secure RESTful APIs and integrated third-party payment gateways (Stripe, PayPal) processing over $8M in monthly transactions.",
            "Refactored PostgreSQL database schemas and indexing strategies, reducing heavy query execution times by 55%.",
            "Collaborated closely with product managers and UI/UX designers to deliver 14 high-priority client features ahead of schedule."
        ));
        experiences.add(exp2);
        resume.setExperiences(experiences);

        // Education
        List<Education> educations = new ArrayList<>();
        Education edu1 = new Education();
        edu1.setId("edu-1");
        edu1.setInstitution("University of California, Berkeley");
        edu1.setDegree("Bachelor of Science");
        edu1.setFieldOfStudy("Computer Science");
        edu1.setLocation("Berkeley, CA");
        edu1.setStartDate("2015-08");
        edu1.setEndDate("2019-05");
        edu1.setGpa("3.85 / 4.0");
        edu1.setDescription("Dean's Honors List. Coursework: Data Structures & Algorithms, Distributed Systems, Database Management, Operating Systems.");
        educations.add(edu1);
        resume.setEducations(educations);

        // Skills
        List<Skill> skills = new ArrayList<>();
        skills.add(new Skill("sk-1", "Languages", Arrays.asList("Java", "JavaScript", "TypeScript", "Python", "SQL", "HTML5/CSS3")));
        skills.add(new Skill("sk-2", "Frameworks & Libraries", Arrays.asList("Spring Boot", "React", "Next.js", "Node.js", "Express", "TailwindCSS")));
        skills.add(new Skill("sk-3", "Cloud & DevOps", Arrays.asList("AWS (ECS, S3, RDS)", "Docker", "Kubernetes", "Git", "CI/CD (GitHub Actions)", "Kafka")));
        skills.add(new Skill("sk-4", "Databases & Tools", Arrays.asList("PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "Maven", "Jest", "JUnit")));
        resume.setSkills(skills);

        // Projects
        List<Project> projects = new ArrayList<>();
        Project prj1 = new Project();
        prj1.setId("prj-1");
        prj1.setTitle("Enterprise Cloud Sync");
        prj1.setSubtitle("Real-time File Synchronization Platform");
        prj1.setTechnologies("Java 21, Spring WebFlux, React, Redis, AWS S3");
        prj1.setLiveLink("https://cloudsync-demo.dev");
        prj1.setGithubLink("https://github.com/alexmorgan/cloud-sync");
        prj1.setHighlights(Arrays.asList(
            "Built distributed file chunking and synchronization protocol supporting files up to 10GB with resume capabilities.",
            "Integrated WebSocket bi-directional channels for instant collaborator change detection across multiple desktop clients."
        ));
        projects.add(prj1);

        Project prj2 = new Project();
        prj2.setId("prj-2");
        prj2.setTitle("DevMetrics Dashboard");
        prj2.setSubtitle("GitHub Analytics and Developer Productivity Tracker");
        prj2.setTechnologies("React, Chart.js, Node.js, GraphQL, PostgreSQL");
        prj2.setLiveLink("https://devmetrics.io");
        prj2.setGithubLink("https://github.com/alexmorgan/devmetrics");
        prj2.setHighlights(Arrays.asList(
            "Designed customizable analytics widgets tracking PR cycle times, code review velocity, and deployment frequencies.",
            "Adopted by 40+ engineering teams with positive feedback on actionable velocity insights."
        ));
        projects.add(prj2);
        resume.setProjects(projects);

        // Certifications
        List<Certification> certs = new ArrayList<>();
        Certification cert1 = new Certification();
        cert1.setId("cert-1");
        cert1.setName("AWS Certified Solutions Architect – Associate");
        cert1.setIssuer("Amazon Web Services");
        cert1.setIssueDate("2023-04");
        cert1.setCredentialUrl("https://aws.amazon.com/verification");
        certs.add(cert1);

        Certification cert2 = new Certification();
        cert2.setId("cert-2");
        cert2.setName("Certified Kubernetes Application Developer (CKAD)");
        cert2.setIssuer("The Linux Foundation");
        cert2.setIssueDate("2022-11");
        certs.add(cert2);
        resume.setCertifications(certs);

        // Languages
        List<Language> langs = new ArrayList<>();
        langs.add(new Language("lang-1", "English", "Native / Bilingual"));
        langs.add(new Language("lang-2", "Spanish", "Professional Working"));
        langs.add(new Language("lang-3", "German", "Elementary"));
        resume.setLanguages(langs);

        return resume;
    }

    public List<Map<String, Object>> getAvailableTemplates() {
        List<Map<String, Object>> templates = new ArrayList<>();

        Map<String, Object> t1 = new HashMap<>();
        t1.put("id", "modern");
        t1.put("name", "Modern Professional");
        t1.put("description", "Clean header, accent colored divider bars, structured timeline, skill tags. Great for tech and corporate roles.");
        t1.put("badge", "Popular");
        t1.put("accentColor", "#1e40af");
        templates.add(t1);

        Map<String, Object> t2 = new HashMap<>();
        t2.put("id", "classic");
        t2.put("name", "Executive Classic");
        t2.put("description", "Sophisticated serif typography, centered header with elegant borders. Perfect for management, law, and finance.");
        t2.put("badge", "Traditional");
        t2.put("accentColor", "#374151");
        templates.add(t2);

        Map<String, Object> t3 = new HashMap<>();
        t3.put("id", "creative");
        t3.put("name", "Creative Split");
        t3.put("description", "Dual-column layout with a stylish sidebar for skills and contacts, maximizing visual balance and readability.");
        t3.put("badge", "Modern");
        t3.put("accentColor", "#0f766e");
        templates.add(t3);

        Map<String, Object> t4 = new HashMap<>();
        t4.put("id", "minimalist");
        t4.put("name", "Minimalist Swiss");
        t4.put("description", "High whitespace, strong typographic hierarchy, clean left-aligned grid with high ATS readability.");
        t4.put("badge", "ATS Optimized");
        t4.put("accentColor", "#18181b");
        templates.add(t4);

        Map<String, Object> t5 = new HashMap<>();
        t5.put("id", "tech");
        t5.put("name", "Modern Developer");
        t5.put("description", "Tech-inspired layout with badge chips, repository and project links, clean mono accents and GitHub highlights.");
        t5.put("badge", "Developer");
        t5.put("accentColor", "#4f46e5");
        templates.add(t5);

        return templates;
    }
}
