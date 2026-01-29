export const TEMPLATES = {
  'mitre-attack': {
    name: 'MITRE ATT&CK Framework',
    description: 'Principales tactiques et techniques MITRE ATT&CK',
    category: 'Red Team',
    nodes: [
      { title: 'Reconnaissance', description: 'Collecte d\'informations sur la cible', category: 'Red Team', tags: ['MITRE', 'Initial Access'], color: '#EF4444', position_x: 100, position_y: 100 },
      { title: 'Resource Development', description: 'Établir des ressources pour l\'attaque', category: 'Red Team', tags: ['MITRE', 'Preparation'], color: '#EF4444', position_x: 300, position_y: 100 },
      { title: 'Initial Access', description: 'Obtenir un accès initial au système', category: 'Red Team', tags: ['MITRE', 'Exploitation'], color: '#F59E0B', position_x: 500, position_y: 100 },
      { title: 'Execution', description: 'Exécuter du code malveillant', category: 'Red Team', tags: ['MITRE', 'Exploitation'], color: '#F59E0B', position_x: 700, position_y: 100 },
      { title: 'Persistence', description: 'Maintenir l\'accès au système', category: 'Red Team', tags: ['MITRE', 'Post-Exploitation'], color: '#10B981', position_x: 900, position_y: 100 },
      { title: 'Privilege Escalation', description: 'Obtenir des privilèges élevés', category: 'Red Team', tags: ['MITRE', 'Post-Exploitation'], color: '#10B981', position_x: 100, position_y: 300 },
      { title: 'Defense Evasion', description: 'Éviter la détection', category: 'Red Team', tags: ['MITRE', 'Stealth'], color: '#8B5CF6', position_x: 300, position_y: 300 },
      { title: 'Credential Access', description: 'Voler les credentials', category: 'Red Team', tags: ['MITRE', 'Credentials'], color: '#EC4899', position_x: 500, position_y: 300 },
      { title: 'Discovery', description: 'Découvrir l\'environnement', category: 'Red Team', tags: ['MITRE', 'Enumeration'], color: '#06B6D4', position_x: 700, position_y: 300 },
      { title: 'Lateral Movement', description: 'Se déplacer dans le réseau', category: 'Red Team', tags: ['MITRE', 'Network'], color: '#3B82F6', position_x: 900, position_y: 300 },
      { title: 'Collection', description: 'Collecter les données cibles', category: 'Red Team', tags: ['MITRE', 'Data'], color: '#14B8A6', position_x: 100, position_y: 500 },
      { title: 'Command and Control', description: 'Communiquer avec le système compromis', category: 'Red Team', tags: ['MITRE', 'C2'], color: '#F97316', position_x: 300, position_y: 500 },
      { title: 'Exfiltration', description: 'Exfiltrer les données', category: 'Red Team', tags: ['MITRE', 'Data'], color: '#84CC16', position_x: 500, position_y: 500 },
      { title: 'Impact', description: 'Manipuler, interrompre ou détruire', category: 'Red Team', tags: ['MITRE', 'Destruction'], color: '#DC2626', position_x: 700, position_y: 500 }
    ],
    links: [
      { source_title: 'Reconnaissance', target_title: 'Resource Development', label: 'leads to' },
      { source_title: 'Resource Development', target_title: 'Initial Access', label: 'enables' },
      { source_title: 'Initial Access', target_title: 'Execution', label: 'triggers' },
      { source_title: 'Execution', target_title: 'Persistence', label: 'establishes' },
      { source_title: 'Persistence', target_title: 'Privilege Escalation', label: 'requires' },
      { source_title: 'Privilege Escalation', target_title: 'Defense Evasion', label: 'uses' },
      { source_title: 'Defense Evasion', target_title: 'Credential Access', label: 'enables' },
      { source_title: 'Credential Access', target_title: 'Discovery', label: 'allows' },
      { source_title: 'Discovery', target_title: 'Lateral Movement', label: 'facilitates' },
      { source_title: 'Lateral Movement', target_title: 'Collection', label: 'enables' },
      { source_title: 'Collection', target_title: 'Command and Control', label: 'uses' },
      { source_title: 'Command and Control', target_title: 'Exfiltration', label: 'enables' },
      { source_title: 'Exfiltration', target_title: 'Impact', label: 'can lead to' }
    ]
  },

  'cyber-kill-chain': {
    name: 'Cyber Kill Chain',
    description: 'Les 7 étapes de la Cyber Kill Chain de Lockheed Martin',
    category: 'Red Team',
    nodes: [
      { title: 'Reconnaissance', description: 'Recherche et identification de la cible', category: 'Red Team', tags: ['Kill Chain', 'OSINT'], color: '#3B82F6', position_x: 200, position_y: 200 },
      { title: 'Weaponization', description: 'Création du payload malveillant', category: 'Red Team', tags: ['Kill Chain', 'Malware'], color: '#8B5CF6', position_x: 400, position_y: 200 },
      { title: 'Delivery', description: 'Transmission de l\'arme à la cible', category: 'Red Team', tags: ['Kill Chain', 'Phishing'], color: '#EC4899', position_x: 600, position_y: 200 },
      { title: 'Exploitation', description: 'Exploitation de la vulnérabilité', category: 'Red Team', tags: ['Kill Chain', 'Exploitation'], color: '#F59E0B', position_x: 800, position_y: 200 },
      { title: 'Installation', description: 'Installation de backdoor/malware', category: 'Red Team', tags: ['Kill Chain', 'Persistence'], color: '#10B981', position_x: 200, position_y: 400 },
      { title: 'Command & Control', description: 'Communication avec le serveur C2', category: 'Red Team', tags: ['Kill Chain', 'C2'], color: '#EF4444', position_x: 400, position_y: 400 },
      { title: 'Actions on Objectives', description: 'Atteinte des objectifs de l\'attaque', category: 'Red Team', tags: ['Kill Chain', 'Exfiltration'], color: '#DC2626', position_x: 600, position_y: 400 }
    ],
    links: [
      { source_title: 'Reconnaissance', target_title: 'Weaponization', label: 'step 1→2' },
      { source_title: 'Weaponization', target_title: 'Delivery', label: 'step 2→3' },
      { source_title: 'Delivery', target_title: 'Exploitation', label: 'step 3→4' },
      { source_title: 'Exploitation', target_title: 'Installation', label: 'step 4→5' },
      { source_title: 'Installation', target_title: 'Command & Control', label: 'step 5→6' },
      { source_title: 'Command & Control', target_title: 'Actions on Objectives', label: 'step 6→7' }
    ]
  },

  'owasp-top-10': {
    name: 'OWASP Top 10',
    description: 'Les 10 vulnérabilités web les plus critiques (2021)',
    category: 'Web Security',
    nodes: [
      { title: 'Broken Access Control', description: 'Contrôle d\'accès défaillant', category: 'Web Security', tags: ['OWASP', 'Authorization'], color: '#DC2626', position_x: 100, position_y: 100 },
      { title: 'Cryptographic Failures', description: 'Échecs cryptographiques', category: 'Web Security', tags: ['OWASP', 'Crypto'], color: '#EA580C', position_x: 300, position_y: 100 },
      { title: 'Injection', description: 'Injections SQL, NoSQL, OS', category: 'Web Security', tags: ['OWASP', 'SQLi'], color: '#D97706', position_x: 500, position_y: 100 },
      { title: 'Insecure Design', description: 'Conception non sécurisée', category: 'Web Security', tags: ['OWASP', 'Architecture'], color: '#65A30D', position_x: 700, position_y: 100 },
      { title: 'Security Misconfiguration', description: 'Mauvaise configuration de sécurité', category: 'Web Security', tags: ['OWASP', 'Config'], color: '#0891B2', position_x: 900, position_y: 100 },
      { title: 'Vulnerable Components', description: 'Composants vulnérables et obsolètes', category: 'Web Security', tags: ['OWASP', 'Dependencies'], color: '#2563EB', position_x: 100, position_y: 300 },
      { title: 'Authentication Failures', description: 'Échecs d\'authentification', category: 'Web Security', tags: ['OWASP', 'Authentication'], color: '#7C3AED', position_x: 300, position_y: 300 },
      { title: 'Data Integrity Failures', description: 'Échecs d\'intégrité des données', category: 'Web Security', tags: ['OWASP', 'Integrity'], color: '#C026D3', position_x: 500, position_y: 300 },
      { title: 'Logging Failures', description: 'Journalisation et monitoring insuffisants', category: 'Web Security', tags: ['OWASP', 'Monitoring'], color: '#DB2777', position_x: 700, position_y: 300 },
      { title: 'SSRF', description: 'Server-Side Request Forgery', category: 'Web Security', tags: ['OWASP', 'SSRF'], color: '#E11D48', position_x: 900, position_y: 300 }
    ],
    links: []
  },

  'pentest-methodology': {
    name: 'Méthodologie Pentest',
    description: 'Méthodologie complète de test d\'intrusion',
    category: 'Red Team',
    nodes: [
      { title: 'Scoping', description: 'Définition du périmètre', category: 'Red Team', tags: ['Pentest', 'Planning'], color: '#3B82F6', position_x: 300, position_y: 100 },
      { title: 'OSINT', description: 'Open Source Intelligence', category: 'Red Team', tags: ['Pentest', 'Recon'], color: '#06B6D4', position_x: 600, position_y: 100 },
      { title: 'Port Scanning', description: 'Nmap, Masscan', category: 'Red Team', tags: ['Pentest', 'Scanning'], color: '#8B5CF6', position_x: 900, position_y: 100 },
      { title: 'Service Enumeration', description: 'Énumération des services', category: 'Red Team', tags: ['Pentest', 'Enumeration'], color: '#EC4899', position_x: 100, position_y: 300 },
      { title: 'Vulnerability Assessment', description: 'Recherche de vulnérabilités', category: 'Red Team', tags: ['Pentest', 'Vuln Assessment'], color: '#F59E0B', position_x: 400, position_y: 300 },
      { title: 'Exploitation', description: 'Exploitation des vulns', category: 'Red Team', tags: ['Pentest', 'Exploitation'], color: '#EF4444', position_x: 700, position_y: 300 },
      { title: 'Privilege Escalation', description: 'Escalade de privilèges', category: 'Red Team', tags: ['Pentest', 'PrivEsc'], color: '#DC2626', position_x: 1000, position_y: 300 },
      { title: 'Lateral Movement', description: 'Mouvement latéral', category: 'Red Team', tags: ['Pentest', 'Network'], color: '#10B981', position_x: 200, position_y: 500 },
      { title: 'Data Exfiltration', description: 'Exfiltration de données', category: 'Red Team', tags: ['Pentest', 'Data'], color: '#14B8A6', position_x: 500, position_y: 500 },
      { title: 'Reporting', description: 'Rédaction du rapport', category: 'Red Team', tags: ['Pentest', 'Documentation'], color: '#6366F1', position_x: 800, position_y: 500 }
    ],
    links: [
      { source_title: 'Scoping', target_title: 'OSINT', label: 'starts with' },
      { source_title: 'OSINT', target_title: 'Port Scanning', label: 'leads to' },
      { source_title: 'Port Scanning', target_title: 'Service Enumeration', label: 'discovers' },
      { source_title: 'Service Enumeration', target_title: 'Vulnerability Assessment', label: 'enables' },
      { source_title: 'Vulnerability Assessment', target_title: 'Exploitation', label: 'identifies' },
      { source_title: 'Exploitation', target_title: 'Privilege Escalation', label: 'allows' },
      { source_title: 'Privilege Escalation', target_title: 'Lateral Movement', label: 'enables' },
      { source_title: 'Lateral Movement', target_title: 'Data Exfiltration', label: 'facilitates' },
      { source_title: 'Data Exfiltration', target_title: 'Reporting', label: 'documented in' }
    ]
  }
};

export async function loadTemplate(templateId) {
  const template = TEMPLATES[templateId];
  if (!template) {
    throw new Error('Template not found');
  }
  return template;
}

export function listTemplates() {
  return Object.keys(TEMPLATES).map(key => ({
    id: key,
    name: TEMPLATES[key].name,
    description: TEMPLATES[key].description,
    category: TEMPLATES[key].category
  }));
}
