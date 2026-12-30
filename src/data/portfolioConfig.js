/**
 * Centralized Portfolio Configuration
 * Strictly excludes education, email address, and mobile number.
 */

export const PORTFOLIO_CONFIG = {
  name: 'Shankar Deshpande',
  role: 'DevOps & Cloud Engineer',
  location: 'Pune, MH',
  years: '4+ years',
  availability: 'Open to DevOps / SRE roles',
  company: 'TCS | Pune',
  period: 'Aug 2022 – Nov 2026',
  socials: {
    github: 'https://github.com/shankardeshpande',
    linkedin: 'https://linkedin.com/in/shankardeshpande',
  },
  overview:
    'DevOps Engineer with 4+ years of experience designing, automating, and maintaining scalable CI/CD pipelines, cloud infrastructure, and containerized workloads. Hands-on with Infrastructure as Code (Terraform), container orchestration (Docker, Kubernetes), cloud platforms (AWS/Azure), and observability stacks (Prometheus, Grafana, ELK). Strong track record of reducing deployment lead times, improving system reliability, and collaborating with development and QA teams in Agile/Scrum environments.',

  skills: [
    {
      category: 'Cloud Platforms',
      items: [
        'AWS (EC2, S3, VPC, IAM, RDS, EKS, Lambda, CloudWatch)',
        'Microsoft Azure (VMs, Blob Storage, VNet, Entra ID/IAM, AKS, Azure Functions, Azure Monitor, Azure DevOps)',
      ],
    },
    {
      category: 'Containerization & Orchestration',
      items: ['Docker', 'Kubernetes', 'Helm'],
    },
    {
      category: 'CI/CD & Automation',
      items: ['Jenkins', 'GitHub Actions', 'GitLab CI', 'ArgoCD'],
    },
    {
      category: 'Infrastructure as Code (IaC) & Config Management',
      items: ['Terraform', 'Ansible'],
    },
    {
      category: 'Version Control & Scripting',
      items: ['Git', 'GitHub', 'Bash', 'Python', 'YAML'],
    },
    {
      category: 'Monitoring & Logging',
      items: ['Prometheus', 'Grafana', 'ELK Stack (Elasticsearch, Logstash, Kibana)', 'CloudWatch'],
    },
    {
      category: 'Networking & Security',
      items: ['VPC', 'Load Balancers', 'DNS', 'SSL/TLS', 'IAM', 'Secrets Management', 'Vulnerability Scanning'],
    },
    {
      category: 'Methodologies & Tools',
      items: ['Agile/Scrum', 'Jira', 'Linux Administration', 'Incident Management', 'Site Reliability Engineering (SRE)'],
    },
  ],

  projects: [
    {
      id: 'cicd',
      slug: 'cicd-pipeline-automation',
      number: '01',
      eyebrow: '01 / Delivery automation',
      name: 'CI/CD Pipeline Automation',
      flow: 'SOURCE → BUILD & TEST → QUALITY GATE → DEPLOY',
      description:
        'A pipeline showcase covering source control, automated build and test stages, quality checks, artifact handling and deployment workflows.',
      tags: ['Jenkins', 'Git', 'GitHub Actions', 'SonarQube'],
      highlights: [
        'Automated build, unit testing, and artifact promotion stages from Git commits.',
        'Embedded SonarQube quality gates and policy checks before deployment steps.',
        'Standardized Jenkins and GitHub Actions templates for repeatable multi-team delivery.',
      ],
    },
    {
      id: 'k8s',
      slug: 'containerization-kubernetes',
      number: '02',
      eyebrow: '02 / Container orchestration',
      name: 'Containerization & Kubernetes',
      flow: '◈ IMAGE → ⎈ CLUSTER → ▣ SERVICE',
      description:
        'A container delivery pattern using Docker images and Kubernetes workloads, with deployment configuration, service discovery and release management.',
      tags: ['Docker', 'Kubernetes / EKS', 'Helm', 'Argo CD'],
      highlights: [
        'Packaged workloads into lean Docker images promoted across dev, staging, and production.',
        'Managed Kubernetes/EKS deployments, service discovery, and templated Helm releases.',
        'Enabled declarative, auditable GitOps synchronization using Argo CD.',
      ],
    },
    {
      id: 'cloud',
      slug: 'aws-azure-cloud-infra',
      number: '03',
      eyebrow: '03 / Cloud engineering',
      name: 'AWS & Azure Cloud Infrastructure',
      flow: '☁ COMPUTE · ◇ NETWORK · ▤ STORAGE',
      description:
        'A cloud infrastructure showcase covering compute, networking, access management, storage, load balancing and managed services across cloud platforms.',
      tags: ['AWS EC2 / EKS', 'VPC / IAM', 'S3 / RDS', 'Azure'],
      highlights: [
        'Provisioned VPC/VNet networking, load balancers, IAM/Entra ID controls, and storage services.',
        'Standardized AWS & Azure environments using reusable Terraform modules and governance.',
        'Applied workload rightsizing and resource cleanup for continuous cost efficiency.',
      ],
    },
    {
      id: 'obs',
      slug: 'monitoring-log-visibility',
      number: '04',
      eyebrow: '04 / Observability',
      name: 'Monitoring & Log Visibility',
      flow: '● METRICS · LOGS · ALERTS — HEALTHY',
      description:
        'An observability pattern for collecting infrastructure metrics and application logs, visualizing service health and helping teams investigate operational issues.',
      tags: ['Prometheus', 'Grafana', 'ELK / OpenSearch', 'CloudWatch'],
      highlights: [
        'Collected cluster and application metrics with Prometheus and CloudWatch dashboards.',
        'Visualized service health, latency, and capacity trends via Grafana.',
        'Centralized logs in ELK/OpenSearch to accelerate troubleshooting and incident RCA.',
      ],
    },
  ],

  experience: [
    { tag: 'cicd', label: 'CI/CD', text: 'Designed and maintained CI/CD pipelines using Jenkins, GitHub Actions, and GitLab CI for multiple engineering teams, improving deployment consistency and reducing manual intervention.' },
    { tag: 'k8s', label: 'K8s', text: 'Managed Kubernetes-based application deployments across development, staging, and production environments while supporting release management activities.' },
    { tag: 'k8s', label: 'IaC', text: 'Developed reusable Terraform modules and deployment templates that standardized infrastructure provisioning, accelerated application onboarding, and maintained compliance across projects and environments.' },
    { tag: 'cicd', label: 'GitOps', text: 'Led the implementation of GitOps-based deployment workflows using Kubernetes and Argo CD, improving deployment consistency and auditability across environments.' },
    { tag: 'obs', label: 'Monitor', text: 'Implemented monitoring and alerting solutions using Prometheus and Grafana, and built end-to-end observability integrating metrics, logs, and traces (ELK/OpenSearch) to improve visibility and troubleshooting.' },
    { tag: 'obs', label: 'SRE/RCA', text: 'Participated in production support and root cause analysis (RCA) for critical customer-facing applications, partnering with application teams and architects on scalability, reliability, and operational readiness.' },
    { tag: 'sec', label: 'FinOps', text: 'Led AWS cost-optimization initiatives by identifying underutilized resources, rightsizing workloads, automating cleanup, and applying infrastructure governance with Terraform and AWS controls.' },
    { tag: 'cicd', label: 'Platform', text: 'Developed self-service infrastructure workflows enabling engineering teams to provision resources independently, alongside deployment validation gates and automated quality checks in CI/CD pipelines.' },
    { tag: 'sec', label: 'SecOps', text: 'Integrated vulnerability scanning and security validation (SonarQube, Trivy, IAM, Secrets Manager) into CI/CD workflows in collaboration with security teams.' },
    { tag: 'k8s', label: 'Automate', text: 'Supported modernization initiatives involving application containerization and Kubernetes adoption, and automated operational tasks with Python and shell/Bash scripting to reduce manual effort.' },
    { tag: 'obs', label: 'Mentor', text: 'Created and maintained technical documentation, deployment guides, and operational runbooks while mentoring junior engineers on Kubernetes operations, IaC, observability, and production troubleshooting.' },
  ],
};

export const PROJECTS_YAML = `apiVersion: devops.portfolio/v1
kind: ProjectCatalog
metadata:
  name: shankar-devops-projects
  owner: Shankar Deshpande
  totalProjects: 4

spec:
  projects:
    - id: cicd-pipeline-automation
      number: "01"
      eyebrow: "01 / Delivery automation"
      category: delivery
      name: CI/CD Pipeline Automation
      flow: "SOURCE → BUILD & TEST → QUALITY GATE → DEPLOY"
      description: >
        A pipeline showcase covering source control, automated build and test
        stages, quality checks, artifact handling and deployment workflows.
      tags:
        - Jenkins
        - Git
        - GitHub Actions
        - SonarQube

    - id: containerization-kubernetes
      number: "02"
      eyebrow: "02 / Container orchestration"
      category: containers
      name: Containerization & Kubernetes
      flow: "◈ IMAGE → ⎈ CLUSTER → ▣ SERVICE"
      description: >
        A container delivery pattern using Docker images and Kubernetes
        workloads, with deployment configuration, service discovery and release
        management.
      tags:
        - Docker
        - Kubernetes / EKS
        - Helm
        - Argo CD

    - id: aws-azure-cloud-infra
      number: "03"
      eyebrow: "03 / Cloud engineering"
      category: cloud
      name: AWS & Azure Cloud Infrastructure
      flow: "☁ COMPUTE · ◇ NETWORK · ▤ STORAGE"
      description: >
        A cloud infrastructure showcase covering compute, networking, access
        management, storage, load balancing and managed services across cloud
        platforms.
      tags:
        - AWS EC2 / EKS
        - VPC / IAM
        - S3 / RDS
        - Azure

    - id: monitoring-log-visibility
      number: "04"
      eyebrow: "04 / Observability"
      category: observability
      name: Monitoring & Log Visibility
      flow: "● METRICS · LOGS · ALERTS — HEALTHY"
      description: >
        An observability pattern for collecting infrastructure metrics and
        application logs, visualizing service health and helping teams
        investigate operational issues.
      tags:
        - Prometheus
        - Grafana
        - ELK / OpenSearch
        - CloudWatch`;

export const RESUME_MD = `# ${PORTFOLIO_CONFIG.name.toUpperCase()}
${PORTFOLIO_CONFIG.role} | ${PORTFOLIO_CONFIG.location}

## OVERVIEW
${PORTFOLIO_CONFIG.overview}

## SKILLS
${PORTFOLIO_CONFIG.skills.map((s) => `- ${s.category}: ${s.items.join(', ')}`).join('\n')}

## EXPERIENCE
### System Engineer — DevOps Engineer | ${PORTFOLIO_CONFIG.company} (${PORTFOLIO_CONFIG.period})
${PORTFOLIO_CONFIG.experience.map((e) => `- ${e.text}`).join('\n')}

## PROJECTS
${PORTFOLIO_CONFIG.projects.map((p) => `- ${p.number} ${p.name} (${p.tags.join(', ')}): ${p.description}`).join('\n')}
`;

export const EXPLORER_TREE = [
  {
    group: 'PROFILE',
    items: [
      { id: 'about', file: 'about.md', cmd: 'about', icon: '◈', badge: 'home' },
      { id: 'neofetch', file: 'neofetch.sys', cmd: 'neofetch', icon: '⌘', badge: 'sys' },
    ],
  },
  {
    group: 'ENGINEERING',
    items: [
      { id: 'skills', file: 'skills.json', cmd: 'skills', icon: '▤', badge: '8' },
      { id: 'projects', file: 'projects/', cmd: 'projects', icon: '⎈', badge: '4' },
      { id: 'yaml', file: 'projects.yaml', cmd: 'cat projects.yaml', icon: '≡', badge: 'k8s' },
      { id: 'experience', file: 'experience.log', cmd: 'experience', icon: '▸', badge: '4+y' },
    ],
  },
  {
    group: 'OPERATIONS',
    items: [
      { id: 'kubectl', file: 'cluster.k8s', cmd: 'kubectl get pods', icon: '●', badge: '4/4' },
      { id: 'contact', file: 'contact.sh', cmd: 'contact', icon: '✉', badge: 'run' },
      { id: 'hire', file: 'hire-me.sh', cmd: 'sudo hire-me', icon: '⚡', badge: 'sudo' },
    ],
  },
];

export const VALID_THEMES = ['dracula', 'catppuccin', 'amber', 'matrix', 'light'];

export const COMMAND_CATALOG = [
  'help', 'about', 'whoami', 'neofetch', 'skills', 'projects',
  'projects --open cicd', 'projects --open k8s', 'projects --open cloud', 'projects --open obs',
  'cat projects.yaml', 'projects.yaml', 'experience', 'resume', 'contact',
  'kubectl get pods', 'theme dracula', 'theme catppuccin', 'theme amber', 'theme matrix', 'theme light',
  'sudo hire-me', 'gui', 'stream', 'workspace', 'ls', 'clear',
];

export const SUGGEST_WORDS = [
  'help', 'about', 'whoami', 'neofetch', 'skills', 'projects', 'experience',
  'resume', 'contact', 'theme', 'kubectl', 'sudo', 'gui', 'stream', 'workspace', 'ls', 'clear', 'cat', 'yaml',
];
