// ============================================================================
// VEXTONY UNIVERSAL EDITORIAL HUMANIZATION & ANTI-ROBOTIC ENGINE 
// Path: src/lib/core-ai/Editorial_Humanization_Engine.ts
// Standard: Universal 264-Locale NLP Cadence, TTR Lexical Diversity & Burstiness
// ============================================================================

export type EditorialRegister =
  | "INVESTIGATIVE_JOURNALISM"
  | "EXECUTIVE_INTELLIGENCE"
  | "FIELD_RESEARCH_BRIEF";

export interface IEditorialStyleProfile {
  readonly localeCode: string; // Any ISO-639 locale across 264 subdomains
  readonly register: EditorialRegister;
  readonly targetAudienceLevel: "GENERAL_READER" | "DOMAIN_SPECIALIST";
}

export interface IHumanizationAuditMetrics {
  readonly sanitizedText: string;
  readonly sentenceBurstinessScore: number; // 0-100 natural sentence length variance
  readonly lexicalDiversityRatio: number; // Type-Token Ratio (unique words vs total)
  readonly roboticArtifactsRemoved: number;
  readonly passesTopEditorialStandard: boolean;
}

// ----------------------------------------------------------------------------
// 1. UNIVERSAL AI STRUCTURAL & LEXICAL ARTIFACT PATTERNS (LANGUAGE-AGNOSTIC)
// ----------------------------------------------------------------------------

const UNIVERSAL_ROBOTIC_PATTERNS: readonly RegExp[] = Object.freeze([
  /\b(delve|delving|delved)\s+(into|deeper)\b/gi,
  /\b(rich\s+tapestry|tapestry\s+of)\b/gi,
  /\b(a\s+testament\s+to)\b/gi,
  /\b(in\s+the\s+realm\s+of)\b/gi,
  /\b(pivotal\s+role|crucial\s+role|vital\s+role)\b/gi,
  /\b(ever-evolving\s+landscape|dynamic\s+landscape|vibrant\s+landscape)\b/gi,
  /\b(game-changer|game\s+changer)\b/gi,
  /\b(in\s+today's\s+fast-paced\s+world)\b/gi,
  /\b(it\s+is\s+worth\s+noting\s+that|it\s+is\s+important\s+to\s+note\s+that)\b/gi,
  /\b(in\s+conclusion|to\s+summarize|in\s+summary),?\s*/gi,
  /^(furthermore|moreover|additionally|consequently),?\s+/gim,
  /\b(as\s+an\s+ai|ai-generated|language\s+model|autonomous\s+matrix)\b/gi
]);

const EDITORIAL_REPLACEMENTS: readonly [RegExp, string][] = Object.freeze([
  [/\bdelve\s+into\b/gi, "examine"],
  [/\bdelving\s+into\b/gi, "examining"],
  [/\bpivotal\s+role\b/gi, "central role"],
  [/\bcrucial\s+role\b/gi, "direct role"],
  [/\bgame-changer\b/gi, "structural shift"],
  [/\bgame\s+changer\b/gi, "structural shift"],
  [/\bin\s+the\s+realm\s+of\b/gi, "within"],
  [/\ba\s+testament\s+to\b/gi, "evidence of"]
]);

// ============================================================================
// VEXTONY UNIVERSAL EDITORIAL HUMANIZATION & ANTI-ROBOTIC ENGINE 
// ============================================================================

export class UniversalEditorialHumanizationEngine {
  private static instance: UniversalEditorialHumanizationEngine | null = null;

  private constructor() {}

  public static getInstance(): UniversalEditorialHumanizationEngine {
    if (!UniversalEditorialHumanizationEngine.instance) {
      UniversalEditorialHumanizationEngine.instance = new UniversalEditorialHumanizationEngine();
    }
    return UniversalEditorialHumanizationEngine.instance;
  }

  // --------------------------------------------------------------------------
  // 1. RESOLVE NATIVE LANGUAGE NAME DYNAMICALLY ACROSS ALL 264 LOCALES
  // --------------------------------------------------------------------------
  private resolveNativeLocaleDisplayName(localeCode: string): string {
    const cleanCode = (localeCode || "en").trim();
    try {
      const displayNames = new Intl.DisplayNames(["en"], { type: "language" });
      return displayNames.of(cleanCode) || cleanCode.toUpperCase();
    } catch {
      return cleanCode.toUpperCase();
    }
  }

  // --------------------------------------------------------------------------
  // 2. TOP 0.1% INVESTIGATIVE & EDITORIAL PROMPT DIRECTIVE (ZERO-TRANSLATIONESE)
  // --------------------------------------------------------------------------
  public buildEditorialPromptDirective(profile: IEditorialStyleProfile): string {
    const nativeLanguage = this.resolveNativeLocaleDisplayName(profile.localeCode);

    const registerGuidance =
      profile.register === "INVESTIGATIVE_JOURNALISM"
        ? "Adopt the crisp, evidence-led investigative tone of The Economist and Financial Times."
        : profile.register === "EXECUTIVE_INTELLIGENCE"
        ? "Adopt the concise, high-signal briefing tone of Harvard Business Review and institutional research desks."
        : "Adopt the rigorous, primary-source clarity of peer-reviewed field reports.";

    const depthGuidance =
      profile.targetAudienceLevel === "DOMAIN_SPECIALIST"
        ? "Write for seasoned practitioners: skip introductory definitions and focus immediately on mechanisms, trade-offs, and empirical constraints."
        : "Write for intelligent general readers: explain complex mechanisms through concrete real-world examples without patronizing filler.";

    return [
      `MANDATORY EDITORIAL & HUMANIZATION STANDARD (TARGET LANGUAGE: ${nativeLanguage}):`,
      `1. NATIVE CULTURAL FLUENCY: Compose directly in authentic, idiomatic ${nativeLanguage}. Never translate word-for-word from English syntax.`,
      `2. EDITORIAL REGISTER: ${registerGuidance}`,
      `3. AUDIENCE CALIBRATION: ${depthGuidance}`,
      "4. LEAD WITH CONCRETE PROOF: Open the first sentence with a verified date, quantitative metric, institution, or empirical observation.",
      "5. NATURAL SENTENCE CADENCE (BURSTINESS): Alternate intentionally between short, sharp 5-to-8-word statements and deeper 18-to-25-word analytical sentences.",
      "6. ZERO ROBOTIC CLICHÉS: Strictly eliminate formulaic AI transitions, inflated adjectives, and repetitive paragraph openers.",
      "7. COMPLETE HUMAN AUTHORSHIP VOICE: Never reference artificial intelligence, automated pipelines, algorithms, or language models anywhere in the text."
    ].join("\n");
  }

  // --------------------------------------------------------------------------
  // 3. UNICODE-SAFE SENTENCE BURSTINESS ANALYZER (WORKS ACROSS 264 SCRIPTS)
  // --------------------------------------------------------------------------
  public measureSentenceBurstiness(text: string): number {
    const sentences = text
      .split(/[.!?।؟。！？]+/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    if (sentences.length < 3) return 0;

    const lengths = sentences.map(s => {
      const words = s.split(/\s+/).filter(Boolean);
      // Support CJK/unspaced scripts gracefully via character segmentation fallback
      return words.length > 1 ? words.length : Math.max(1, Math.round(s.length / 4));
    });

    const mean = lengths.reduce((sum, val) => sum + val, 0) / lengths.length;
    const variance =
      lengths.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / lengths.length;
    const stdDev = Math.sqrt(variance);

    return Math.min(100, Math.round((stdDev / Math.max(1, mean)) * 100));
  }

  // --------------------------------------------------------------------------
  // 4. LEXICAL DIVERSITY (TYPE-TOKEN RATIO) DETECTOR
  // --------------------------------------------------------------------------
  public measureLexicalDiversity(text: string): number {
    const tokens = text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter(t => t.length > 1);

    if (tokens.length === 0) return 0;
    const uniqueTokens = new Set(tokens);
    return Number((uniqueTokens.size / tokens.length).toFixed(3));
  }

// ============================================================================
// VEXTONY UNIVERSAL EDITORIAL HUMANIZATION & ANTI-ROBOTIC ENGINE 
// ============================================================================

  // --------------------------------------------------------------------------
  // 5. DETERMINISTIC POST-GENERATION SANITIZER & AUDIT EVALUATOR
  // --------------------------------------------------------------------------
  public auditAndHumanizeDraft(rawDraft: string): IHumanizationAuditMetrics {
    let text = rawDraft || "";
    let removedCount = 0;

    // 1. Replace formulaic AI phrases with natural editorial phrasing
    for (const [pattern, replacement] of EDITORIAL_REPLACEMENTS) {
      const matches = text.match(pattern);
      if (matches) {
        removedCount += matches.length;
        text = text.replace(pattern, replacement);
      }
    }

    // 2. Strip remaining blacklisted robotic patterns
    for (const pattern of UNIVERSAL_ROBOTIC_PATTERNS) {
      const matches = text.match(pattern);
      if (matches) {
        removedCount += matches.length;
        text = text.replace(pattern, "");
      }
    }

    // 3. Replace excessive AI-style em-dashes with natural punctuation
    text = text.replace(/\s*—\s*/g, ", ");

    // 4. Clean orphaned punctuation and extra whitespace
    text = text
      .replace(/\s{2,}/g, " ")
      .replace(/\n\s+,/g, "\n")
      .replace(/^\s*,\s*/gm, "")
      .trim();

    // 5. Re-capitalize sentence starts after stripping transitions
    text = text.replace(
      /(^|[.!?]\s+)([a-z])/g,
      (_match, prefix: string, letter: string) => prefix + letter.toUpperCase()
    );

    const sentenceBurstinessScore = this.measureSentenceBurstiness(text);
    const lexicalDiversityRatio = this.measureLexicalDiversity(text);

    const passesTopEditorialStandard =
      text.length >= 120 &&
      sentenceBurstinessScore >= 20 &&
      lexicalDiversityRatio >= 0.42;

    return Object.freeze({
      sanitizedText: text,
      sentenceBurstinessScore,
      lexicalDiversityRatio,
      roboticArtifactsRemoved: removedCount,
      passesTopEditorialStandard
    });
  }
}

export const VextonyEditorialHumanizer = UniversalEditorialHumanizationEngine.getInstance();
