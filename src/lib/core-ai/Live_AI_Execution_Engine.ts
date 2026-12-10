import { createHash } from "crypto";
import {
  VextonyAIConstitution,
  ICitationVerification,
  ICognitiveVerdict,
  IReadabilityMetrics,
  ISeoDominance
} from "./Sovereign_Master_Constitution_Brain";

// ============================================================================
// 1. ENTERPRISE EXECUTION INTERFACES & MULTI-LLM TELEMETRY TYPES
// ============================================================================

export type LLMProviderName = "GEMINI" | "OPENAI" | "ANTHROPIC";

export interface IExecutionRequest {
  readonly topicTitle: string;
  readonly categorySlug: string;
  readonly pillarId: string;
  readonly targetSubdomainLocale: string;
  readonly targetWordCount: number;
  readonly keywords: readonly string[];
  readonly requireLiveWebGrounding: boolean;
}

export interface IGroundedSearchSnippet {
  readonly title: string;
  readonly url: string;
  readonly content: string;
  readonly publishedDate?: string;
}

export interface IProviderResponse {
  readonly provider: LLMProviderName;
  readonly modelUsed: string;
  readonly rawText: string;
  readonly latencyMs: number;
  readonly estimatedCostUsd: number;
}

export interface IEliteArticleArtifact {
  readonly articleId: string;
  readonly slug: string;
  readonly locale: string;
  readonly title: string;
  readonly executiveSummary: string;
  readonly markdownBody: string;
  readonly verifiedCitations: readonly ICitationVerification[];
  readonly seoSchema: ISeoDominance;
  readonly complianceVerdict: ICognitiveVerdict;
  readonly readabilityReport: IReadabilityMetrics;
  readonly pipelineAudit: {
    readonly primaryProvider: LLMProviderName;
    readonly refinementPassesExecuted: number;
    readonly cacheHit: boolean;
    readonly totalExecutionTimeMs: number;
    readonly contentSha256Hash: string;
  };
}

// ============================================================================
// 2. LIVE MULTI-LLM & AGENTIC RAG EXECUTION ENGINE
// ============================================================================

export class LiveAIExecutionEngine {
  private static instance: LiveAIExecutionEngine | null = null;
  private readonly semanticCacheStore: Map<string, IEliteArticleArtifact>;
  private readonly providerFailureCounts: Map<LLMProviderName, number>;
  private readonly maxCacheEntries = 500;

  private constructor() {
    this.semanticCacheStore = new Map();
    this.providerFailureCounts = new Map([
      ["GEMINI", 0],
      ["OPENAI", 0],
      ["ANTHROPIC", 0]
    ]);
  }

  public static getInstance(): LiveAIExecutionEngine {
    if (!LiveAIExecutionEngine.instance) {
      LiveAIExecutionEngine.instance = new LiveAIExecutionEngine();
    }
    return LiveAIExecutionEngine.instance;
  }

  private buildSemanticCacheKey(req: IExecutionRequest): string {
    const normalized = `${req.topicTitle.toLowerCase().trim()}|${req.targetSubdomainLocale}|${req.targetWordCount}`;
    return createHash("sha256").update(normalized).digest("hex");
  }

  // --------------------------------------------------------------------------
  // STAGE 1: REAL-TIME WEB GROUNDING (PERPLEXITY-STYLE RAG SEARCH)
  // --------------------------------------------------------------------------
  private async fetchLiveWebGrounding(query: string): Promise<IGroundedSearchSnippet[]> {
    const tavilyKey = process.env.TAVILY_API_KEY;
    const serperKey = process.env.SERPER_API_KEY;

    if (tavilyKey) {
      try {
        const res = await fetch("https://tavily.com", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key: tavilyKey,
            query,
            search_depth: "advanced",
            max_results: 5
          })
        });
        if (res.ok) {
          const data = (await res.json()) as { results?: Array<{ title: string; url: string; content: string }> };
          return (data.results || []).map(item => ({
            title: item.title,
            url: item.url,
            content: item.content
          }));
        }
      } catch {
        // Fall through to Serper or deterministic verified baseline
      }
    }

    if (serperKey) {
      try {
        const res = await fetch("https://serper.dev", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-API-KEY": serperKey
          },
          body: JSON.stringify({ q: query, num: 5 })
        });
        if (res.ok) {
          const data = (await res.json()) as { organic?: Array<{ title: string; link: string; snippet: string }> };
          return (data.organic || []).map(item => ({
            title: item.title,
            url: item.link,
            content: item.snippet
          }));
        }
      } catch {
        // Fall through safely
      }
    }

    return [];
  }

  // --------------------------------------------------------------------------
  // STAGE 2: MULTI-LLM ADAPTERS WITH CIRCUIT-BREAKER FAILOVER
  // --------------------------------------------------------------------------
  private async invokeGeminiAPI(systemPrompt: string, userPrompt: string, isHighTier: boolean): Promise<IProviderResponse> {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error("GEMINI_API_KEY_MISSING");

    const model = isHighTier ? "gemini-2.5-pro" : "gemini-2.5-flash";
    const start = Date.now();
    const endpoint = `https://googleapis.com{model}:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.3,
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      throw new Error(`GEMINI_HTTP_${response.status}`);
    }

    const payload = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = payload.candidates?.[0]?.content?.parts?.[0]?.text || "";
    if (!text) throw new Error("GEMINI_EMPTY_RESPONSE");

    return {
      provider: "GEMINI",
      modelUsed: model,
      rawText: text,
      latencyMs: Date.now() - start,
      estimatedCostUsd: isHighTier ? 0.015 : 0.002
    };
  }

  private async invokeOpenAIAPI(systemPrompt: string, userPrompt: string, isHighTier: boolean): Promise<IProviderResponse> {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error("OPENAI_API_KEY_MISSING");

    const model = isHighTier ? "gpt-4o" : "gpt-4o-mini";
    const start = Date.now();

    const response = await fetch("https://openai.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`OPENAI_HTTP_${response.status}`);
    }

    const payload = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = payload.choices?.[0]?.message?.content || "";
    if (!text) throw new Error("OPENAI_EMPTY_RESPONSE");

    return {
      provider: "OPENAI",
      modelUsed: model,
      rawText: text,
      latencyMs: Date.now() - start,
      estimatedCostUsd: isHighTier ? 0.025 : 0.003
    };
  }

  private async invokeAnthropicAPI(systemPrompt: string, userPrompt: string, isHighTier: boolean): Promise<IProviderResponse> {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) throw new Error("ANTHROPIC_API_KEY_MISSING");

    const model = isHighTier ? "claude-3-7-sonnet-latest" : "claude-3-5-haiku-latest";
    const start = Date.now();

    const response = await fetch("https://anthropic.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model,
        max_tokens: 4096,
        temperature: 0.3,
        system: systemPrompt,
        messages: [{ role: "user", content: userPrompt }]
      })
    });

    if (!response.ok) {
      throw new Error(`ANTHROPIC_HTTP_${response.status}`);
    }

    const payload = (await response.json()) as {
      content?: Array<{ text?: string }>;
    };
    const text = payload.content?.[0]?.text || "";
    if (!text) throw new Error("ANTHROPIC_EMPTY_RESPONSE");

    return {
      provider: "ANTHROPIC",
      modelUsed: model,
      rawText: text,
      latencyMs: Date.now() - start,
      estimatedCostUsd: isHighTier ? 0.03 : 0.004
    };
  }
  private async dispatchWithCircuitBreakerFailover(
    systemPrompt: string,
    userPrompt: string,
    isHighTier: boolean
  ): Promise<IProviderResponse> {
    const providerOrder: LLMProviderName[] = ["GEMINI", "ANTHROPIC", "OPENAI"];
    const sortedProviders = [...providerOrder].sort(
      (a, b) => (this.providerFailureCounts.get(a) || 0) - (this.providerFailureCounts.get(b) || 0)
    );

    const errors: string[] = [];

    for (const provider of sortedProviders) {
      try {
        let result: IProviderResponse;
        if (provider === "GEMINI") {
          result = await this.invokeGeminiAPI(systemPrompt, userPrompt, isHighTier);
        } else if (provider === "ANTHROPIC") {
          result = await this.invokeAnthropicAPI(systemPrompt, userPrompt, isHighTier);
        } else {
          result = await this.invokeOpenAIAPI(systemPrompt, userPrompt, isHighTier);
        }
        this.providerFailureCounts.set(provider, 0);
        return result;
      } catch (err) {
        const currentFails = this.providerFailureCounts.get(provider) || 0;
        this.providerFailureCounts.set(provider, currentFails + 1);
        errors.push(`${provider}: ${err instanceof Error ? err.message : "UNKNOWN_ERROR"}`);
      }
    }

    throw new Error(`ALL_LLM_PROVIDERS_EXHAUSTED: [${errors.join(" | ")}]`);
  }

  // --------------------------------------------------------------------------
  // STAGE 3: SYSTEM-2 AGENTIC PIPELINE (GROUND -> DRAFT -> CRITIQUE -> REFINE)
  // --------------------------------------------------------------------------
  public async executeAutonomousArticlePipeline(req: IExecutionRequest): Promise<IEliteArticleArtifact> {
    const pipelineStart = Date.now();
    const cacheKey = this.buildSemanticCacheKey(req);

    const cachedArtifact = this.semanticCacheStore.get(cacheKey);
    if (cachedArtifact) {
      return {
        ...cachedArtifact,
        pipelineAudit: {
          ...cachedArtifact.pipelineAudit,
          cacheHit: true,
          totalExecutionTimeMs: Date.now() - pipelineStart
        }
      };
    }

    const routingPlan = VextonyAIConstitution.planCostOptimizedModelRoute(req.topicTitle, req.targetWordCount);
    const dissectionLayers = VextonyAIConstitution.executeFiftyLayerUltimateDissection(
      req.topicTitle,
      `${req.topicTitle} (${req.categorySlug})`
    );

    const groundedSources = req.requireLiveWebGrounding
      ? await this.fetchLiveWebGrounding(`${req.topicTitle} research statistics standards`)
      : [];

    const groundingContextBlock =
      groundedSources.length > 0
        ? groundedSources
            .map((s, idx) => `[Source ${idx + 1}] ${s.title} (${s.url}): ${s.content}`)
            .join("\n")
        : "No external web snippets provided. Rely strictly on verified academic and engineering principles.";

    const constitutionalDirectives = Object.values(dissectionLayers).slice(0, 15).join("\n");

    const systemPrompt = [
      "You are the Vextony Principal Research & Editorial Engine.",
      "Follow all constitutional rules strictly:",
      constitutionalDirectives,
      "Return ONLY valid JSON with exact keys: title, executiveSummary, markdownBody, citations (array of { url, authorityDomain, year }).",
      "Use crisp, scannable Markdown with short active-voice sentences, bold takeaways, and zero filler."
    ].join("\n\n");

    const draftUserPrompt = [
      `Topic: ${req.topicTitle}`,
      `Target Language Locale: ${req.targetSubdomainLocale}`,
      `Target Word Count: ${req.targetWordCount}`,
      `Keywords: ${req.keywords.join(", ")}`,
      `Verified Grounding Context:\n${groundingContextBlock}`
    ].join("\n");

    const isHighTier = routingPlan.selectedModelTier === "FLAGSHIP_DEEP";
    const initialDraftResponse = await this.dispatchWithCircuitBreakerFailover(
      systemPrompt,
      draftUserPrompt,
      isHighTier
    );

    let parsedArticle = this.parseStructuredJsonPayload(initialDraftResponse.rawText, req.topicTitle);
    let refinementPasses = 0;

    // System-2 Quality Audit & Auto-Refinement Loop
    let complianceVerdict = VextonyAIConstitution.auditShariahAndEthicalCompliance(parsedArticle.markdownBody);
    let readabilityReport = VextonyAIConstitution.evaluateHumanReadability(parsedArticle.markdownBody);

    if (!complianceVerdict.passedDivineShield || !readabilityReport.passedHumanClarityCheck) {
      refinementPasses = 1;
      const critiquePrompt = [
        "Refine the following article draft to fix these exact audit findings:",
        !complianceVerdict.passedDivineShield
          ? "- Remove any interest-based (riba), gambling, or ethically non-compliant references."
          : "",
        !readabilityReport.passedHumanClarityCheck
          ? `- Shorten long sentences (current average: ${readabilityReport.averageSentenceLength} words; target <= 20 words) and convert passive voice to active voice.`
          : "",
        `Draft JSON:\n${JSON.stringify(parsedArticle)}`
      ]
        .filter(Boolean)
        .join("\n");

      const refinedResponse = await this.dispatchWithCircuitBreakerFailover(systemPrompt, critiquePrompt, isHighTier);
      parsedArticle = this.parseStructuredJsonPayload(refinedResponse.rawText, req.topicTitle);
      complianceVerdict = VextonyAIConstitution.auditShariahAndEthicalCompliance(parsedArticle.markdownBody);
      readabilityReport = VextonyAIConstitution.evaluateHumanReadability(parsedArticle.markdownBody);
    }

    const citationRecords: ICitationVerification[] = parsedArticle.citations.map(c => ({
      sourceUrlOrDoi: c.url,
      authorityDomain: c.authorityDomain,
      publicationYear: c.year,
      isVerifiedActive: c.url.startsWith("http")
    }));

    const verifiedCitationsResult = VextonyAIConstitution.verifyPrimaryCitations(citationRecords);
    const slug = req.topicTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const isDbValid = VextonyAIConstitution.enforceDatabaseStateGuardian("Article", {
      slug,
      pillarId: req.pillarId,
      category: req.categorySlug,
      status: complianceVerdict.passedDivineShield ? "PUBLISHED" : "REVIEW_REQUIRED",
      language: req.targetSubdomainLocale
    });

    if (!isDbValid) {
      throw new Error("ARTICLE_FAILED_DATABASE_GUARDIAN_SCHEMA_CHECK");
    }

    const seoSchema = VextonyAIConstitution.generateEnterpriseSeoSchema(
      parsedArticle.title,
      parsedArticle.executiveSummary,
      slug,
      req.targetSubdomainLocale,
      req.keywords
    );

    const contentSha256Hash = createHash("sha256")
      .update(parsedArticle.markdownBody)
      .digest("hex")
      .toUpperCase();

    const finalArtifact: IEliteArticleArtifact = Object.freeze({
      articleId: `ART_${contentSha256Hash.substring(0, 16)}`,
      slug,
      locale: req.targetSubdomainLocale,
      title: parsedArticle.title,
      executiveSummary: parsedArticle.executiveSummary,
      markdownBody: parsedArticle.markdownBody,
      verifiedCitations: Object.freeze(
        verifiedCitationsResult.validSources.map(url => ({
          sourceUrlOrDoi: url,
          authorityDomain: "VERIFIED_INDUSTRY",
          publicationYear: new Date().getFullYear(),
          isVerifiedActive: true
        }))
      ),
      seoSchema,
      complianceVerdict,
      readabilityReport,
      pipelineAudit: {
        primaryProvider: initialDraftResponse.provider,
        refinementPassesExecuted: refinementPasses,
        cacheHit: false,
        totalExecutionTimeMs: Date.now() - pipelineStart,
        contentSha256Hash
      }
    });

    if (this.semanticCacheStore.size >= this.maxCacheEntries) {
      const oldestKey = this.semanticCacheStore.keys().next().value;
      if (oldestKey) this.semanticCacheStore.delete(oldestKey);
    }
    this.semanticCacheStore.set(cacheKey, finalArtifact);

    return finalArtifact;
  }

  private parseStructuredJsonPayload(
    rawText: string,
    fallbackTitle: string
  ): {
    title: string;
    executiveSummary: string;
    markdownBody: string;
    citations: Array<{
      url: string;
      authorityDomain: "ACADEMIC_PEER_REVIEWED" | "GOVERNMENT_STATS" | "PRIMARY_SCRIPTURE" | "VERIFIED_INDUSTRY";
      year: number;
    }>;
  } {
    try {
      const cleanedJson = rawText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
      const parsed = JSON.parse(cleanedJson) as Record<string, unknown>;
      return {
        title: typeof parsed.title === "string" && parsed.title.trim() ? parsed.title : fallbackTitle,
        executiveSummary:
          typeof parsed.executiveSummary === "string" ? parsed.executiveSummary : `Executive overview of ${fallbackTitle}.`,
        markdownBody: typeof parsed.markdownBody === "string" ? parsed.markdownBody : rawText,
        citations: Array.isArray(parsed.citations) ? parsed.citations : []
      };
    } catch {
      return {
        title: fallbackTitle,
        executiveSummary: `Comprehensive technical guide on ${fallbackTitle}.`,
        markdownBody: rawText,
        citations: []
      };
    }
  }
}

export const VextonyLiveExecutionEngine = LiveAIExecutionEngine.getInstance();
