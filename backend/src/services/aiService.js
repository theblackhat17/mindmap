import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

export async function suggestLinks(nodes) {
  try {
    const nodesList = nodes.map(n => ({
      id: n.id,
      title: n.title,
      description: n.description,
      category: n.category,
      tags: n.tags
    }));

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      messages: [{
        role: 'user',
        content: `Tu es un expert en cybersécurité et IT. Analyse ces concepts et suggère des relations logiques entre eux.

Concepts:
${JSON.stringify(nodesList, null, 2)}

Réponds UNIQUEMENT avec un JSON array de suggestions au format:
[
  {
    "source_id": <id>,
    "target_id": <id>,
    "label": "description courte de la relation",
    "strength": <1-5>,
    "reason": "explication de pourquoi ces concepts sont liés"
  }
]

Critères de relations:
- Outils utilisés ensemble (ex: Nmap + Metasploit)
- Étapes d'une méthodologie (ex: Reconnaissance → Exploitation)
- Concepts parent-enfant (ex: MITRE ATT&CK → Lateral Movement)
- Prérequis technique (ex: Python → Scripts d'automatisation)
- Défense vs Attaque (ex: Firewall vs Port Scanning)

Force de relation (strength):
1 = faible lien
3 = lien modéré
5 = lien fort/essentiel

Maximum 10 suggestions, priorise les plus pertinentes.`
      }]
    });

    const content = message.content[0].text;
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    
    if (!jsonMatch) {
      throw new Error('No JSON found in AI response');
    }

    const suggestions = JSON.parse(jsonMatch[0]);
    return suggestions;
    
  } catch (error) {
    console.error('AI Service Error:', error);
    throw error;
  }
}

export async function analyzeNode(nodeTitle, nodeDescription) {
  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{
        role: 'user',
        content: `Analyse ce concept IT/cybersécurité et suggère:
1. Catégorie (Red Team, Blue Team, DevOps, Network, Programming, etc.)
2. 5-8 tags pertinents
3. Description améliorée (si vide ou courte)

Concept: ${nodeTitle}
Description actuelle: ${nodeDescription || 'Aucune'}

Réponds au format JSON:
{
  "category": "...",
  "tags": ["tag1", "tag2", ...],
  "enhanced_description": "..."
}`
      }]
    });

    const content = message.content[0].text;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    
    if (!jsonMatch) {
      throw new Error('No JSON found in AI response');
    }

    return JSON.parse(jsonMatch[0]);
    
  } catch (error) {
    console.error('AI Analysis Error:', error);
    throw error;
  }
}
