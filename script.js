// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// CV Download functionality
document.getElementById('downloadCV').addEventListener('click', function() {
    // Create CV content
    const cvContent = `
ASHUTOSH RAJBHAR
Junior DevOps Engineer

Email: ashutosh.rajbhar@email.com
LinkedIn: linkedin.com/in/ashutosh-rajbhar
GitHub: github.com/ashutosh-rajbhar

PROFESSIONAL SUMMARY
Passionate Junior DevOps Engineer with expertise in cloud platforms, automation, and infrastructure management. 
Experienced in building scalable systems and optimizing deployment processes.

TECHNICAL SKILLS

Cloud Platforms:
• AWS (Amazon Web Services)
• Microsoft Azure
• Google Cloud Platform

Containerization & Orchestration:
• Docker
• Kubernetes
• OpenShift

CI/CD & Version Control:
• Jenkins
• GitLab CI
• GitHub Actions
• Git

Infrastructure as Code:
• Terraform
• Ansible
• CloudFormation
• Pulumi

Monitoring & Logging:
• Prometheus
• Grafana
• ELK Stack (Elasticsearch, Logstash, Kibana)
• Nagios

Programming & Scripting:
• Python
• Bash
• JavaScript
• PowerShell

Databases:
• MySQL
• PostgreSQL
• MongoDB
• Redis

KEY PROJECTS

Automated CI/CD Pipeline
• Built complete CI/CD pipeline using Jenkins, Docker, and Kubernetes
• Automated microservices deployment process
• Technologies: Jenkins, Docker, Kubernetes, AWS

Infrastructure Automation
• Automated AWS infrastructure provisioning using Terraform and Ansible
• Implemented scalable web application infrastructure
• Technologies: Terraform, Ansible, AWS, EC2

Monitoring Dashboard
• Implemented comprehensive monitoring solution
• Created custom dashboards for application metrics
• Technologies: Prometheus, Grafana, Docker, Linux

EDUCATION
Bachelor's Degree in Computer Science/Information Technology

CERTIFICATIONS
• AWS Certified Cloud Practitioner (In Progress)
• Docker Certified Associate (In Progress)

INTERESTS
• Cloud Computing
• Automation
• Open Source Technologies
• Continuous Learning
`;

    // Create and download the CV file
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ashutosh_Rajbhar_DevOps_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    // Show success message
    const button = document.getElementById('downloadCV');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
    button.style.background = '#27ae60';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '#e74c3c';
    }, 2000);
});

// Add scroll effect to header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(44, 62, 80, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#2c3e50';
        header.style.backdropFilter = 'none';
    }
});

// Animate skill items on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe skill items
document.addEventListener('DOMContentLoaded', function() {
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
    
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});