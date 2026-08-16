export interface KeyStatus {
  keyIndex: number;
  maskedKey: string;
  provider: 'groq' | 'cerebras' | 'mistral' | 'nvidia';
  successCount: number;
  errorCount: number;
  consecutiveErrors: number;
  requestsInLastMinute: number;
  maxRequestsPerMinute: number;
  lastUsed?: string;
  cooldownUntil?: number;
  disabled?: boolean;
}

export interface KeyPoolStats {
  groqKeysCount: number;
  cerebrasKeysCount: number;
  mistralKeysCount: number;
  nvidiaKeysCount: number;
  totalRequests: number;
  groqRequests: number;
  cerebrasRequests: number;
  mistralRequests: number;
  nvidiaRequests: number;
  activeGroqIndex: number;
  activeMistralIndex: number;
  groqKeys: KeyStatus[];
  cerebrasKeys: KeyStatus[];
  mistralKeys: KeyStatus[];
  nvidiaKeys: KeyStatus[];
}

// Dedicated High-Performance Groq API Keys
const GROQ_KEYS: string[] = [];

// High-Performance Cerebras API Key(s)
const CEREBRAS_KEYS: string[] = [];

// High-Performance Mistral/Gemini API Key Pool
const MISTRAL_KEYS: string[] = [];

// High-Performance NVIDIA API Key Pool (Llama-3.3-70B & Llama-3.2-3B Instruct Committee)
const NVIDIA_KEYS: string[] = [];

// Strict rate limit per key: 30 requests per 60 seconds
const MAX_REQ_PER_KEY_PER_MINUTE = 30;
const RATE_LIMIT_WINDOW_MS = 60000;

function parseCooldownMs(err: any): number {
  const msg = (err?.message || JSON.stringify(err || '')).toLowerCase();

  // Match quota exceeded or limit: 0 -> set 15 minutes cooldown
  if (msg.includes('quota') || msg.includes('limit: 0') || msg.includes('exceeded your current quota')) {
    return 15 * 60 * 1000; // 15 minutes
  }

  // Match "try again in XmYs" or "retry in XmYs" (e.g. 22m53.76s)
  const minSecMatch = msg.match(/(?:retry|try again) in (\d+)m([\d\.]+)s/);
  if (minSecMatch) {
    const mins = parseFloat(minSecMatch[1]);
    const secs = parseFloat(minSecMatch[2]);
    return Math.max(5000, Math.floor((mins * 60 + secs) * 1000) + 1500);
  }

  // Match "try again in Xms" (milliseconds, e.g. 411.732141ms or 88.75ms)
  const msMatch = msg.match(/(?:retry|try again) in ([\d\.]+)ms/);
  if (msMatch) {
    const ms = parseFloat(msMatch[1]);
    return Math.max(500, Math.floor(ms) + 500);
  }

  // Match "try again in Xs" or "retry in Xs" (e.g. 28.93s or 5.23s)
  const secMatch = msg.match(/(?:retry|try again) in ([\d\.]+)s(?!\w)/);
  if (secMatch) {
    const secs = parseFloat(secMatch[1]);
    return Math.max(1000, Math.floor(secs * 1000) + 1000);
  }

  // Match tokens per day / TPD limit (default 10 minutes)
  if (msg.includes('tokens per day') || msg.includes('tpd')) {
    return 10 * 60 * 1000;
  }

  // Default fallback 429 rate limit cooldown: 30 seconds
  return 30000;
}

function cleanApiError(status: number, errText: string, provider: string): string {
  let message = errText;
  try {
    const parsed = JSON.parse(errText);
    if (parsed.error?.message) {
      message = parsed.error.message;
    } else if (parsed.message) {
      message = parsed.message;
    }
  } catch (e) { }
  message = message.replace(/[\r\n]+/g, ' ').trim();
  return `${provider} API error HTTP ${status}: ${message}`;
}

interface KeyEntry {
  key: string;
  provider: 'groq' | 'cerebras' | 'mistral' | 'nvidia';
  successCount: number;
  errorCount: number;
  consecutiveErrors: number;
  cooldownUntil: number;
  lastUsed?: string;
  disabled?: boolean;
  timestamps: number[];
}

class KeyManager {
  private groqKeys: KeyEntry[] = [];
  private cerebrasKeys: KeyEntry[] = [];
  private mistralKeys: KeyEntry[] = [];
  private nvidiaKeys: KeyEntry[] = [];
  private currentGroqIndex = 0;
  private currentCerebrasIndex = 0;
  private currentMistralIndex = 0;
  private currentNvidiaIndex = 0;
  private totalRequests = 0;
  private groqRequests = 0;
  private cerebrasRequests = 0;
  private mistralRequests = 0;
  private nvidiaRequests = 0;

  constructor() {
    this.initializePools();
  }

  private maskKey(key: string): string {
    if (!key || key.length < 10) return '****';
    return `${key.substring(0, 7)}...${key.substring(key.length - 4)}`;
  }

  private initializePools() {
    this.groqKeys = GROQ_KEYS.map(key => ({
      key,
      provider: 'groq',
      successCount: 0,
      errorCount: 0,
      consecutiveErrors: 0,
      cooldownUntil: 0,
      disabled: false,
      timestamps: []
    }));

    this.cerebrasKeys = CEREBRAS_KEYS.map(key => ({
      key,
      provider: 'cerebras',
      successCount: 0,
      errorCount: 0,
      consecutiveErrors: 0,
      cooldownUntil: 0,
      disabled: false,
      timestamps: []
    }));

    this.mistralKeys = MISTRAL_KEYS.map(key => ({
      key,
      provider: 'mistral',
      successCount: 0,
      errorCount: 0,
      consecutiveErrors: 0,
      cooldownUntil: 0,
      disabled: false,
      timestamps: []
    }));

    const envGeminiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
    if (envGeminiKey) {
      this.mistralKeys.unshift({
        key: envGeminiKey,
        provider: 'mistral',
        successCount: 0,
        errorCount: 0,
        consecutiveErrors: 0,
        cooldownUntil: 0,
        disabled: false,
        timestamps: []
      });
    }

    const envGroqKey = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY;
    if (envGroqKey) {
      this.groqKeys.unshift({
        key: envGroqKey,
        provider: 'groq',
        successCount: 0,
        errorCount: 0,
        consecutiveErrors: 0,
        cooldownUntil: 0,
        disabled: false,
        timestamps: []
      });
    }

    this.nvidiaKeys = NVIDIA_KEYS.map(key => ({
      key,
      provider: 'nvidia',
      successCount: 0,
      errorCount: 0,
      consecutiveErrors: 0,
      cooldownUntil: 0,
      disabled: false,
      timestamps: []
    }));

    const envNvidiaKey = process.env.NVIDIA_API_KEY || process.env.VITE_NVIDIA_API_KEY;
    if (envNvidiaKey && !NVIDIA_KEYS.includes(envNvidiaKey)) {
      this.nvidiaKeys.unshift({
        key: envNvidiaKey,
        provider: 'nvidia',
        successCount: 0,
        errorCount: 0,
        consecutiveErrors: 0,
        cooldownUntil: 0,
        disabled: false,
        timestamps: []
      });
    }

    console.log(`[KeyManager] Initialized with ${this.groqKeys.length} Groq keys, ${this.cerebrasKeys.length} Cerebras key(s), ${this.mistralKeys.length} Mistral key(s), and ${this.nvidiaKeys.length} NVIDIA key(s).`);
  }

  public resetAll() {
    const resetPool = (pool: KeyEntry[]) => {
      pool.forEach(entry => {
        entry.disabled = false;
        entry.errorCount = 0;
        entry.consecutiveErrors = 0;
        entry.cooldownUntil = 0;
        entry.timestamps = [];
      });
    };

    resetPool(this.groqKeys);
    resetPool(this.cerebrasKeys);
    resetPool(this.mistralKeys);
    resetPool(this.nvidiaKeys);

    this.currentGroqIndex = 0;
    this.currentCerebrasIndex = 0;
    this.currentMistralIndex = 0;

    console.log('[KeyManager] Total Reset performed: all API key pools re-enabled & counters reset.');
  }

  private pruneTimestamps(entry: KeyEntry, now: number = Date.now()): number[] {
    const windowStart = now - RATE_LIMIT_WINDOW_MS;
    entry.timestamps = entry.timestamps.filter(t => t > windowStart);
    return entry.timestamps;
  }

  private async acquireGroqKey(allowWait: boolean = false): Promise<{ apiKey: string; keyIndex: number; entry: KeyEntry }> {
    const activeGroqKeys = this.groqKeys.filter(k => !k.disabled);
    if (activeGroqKeys.length === 0) {
      throw new Error('All Groq keys are disabled (refused to work after 2 tries).');
    }

    const total = this.groqKeys.length;

    while (true) {
      const now = Date.now();
      let bestWaitTimeMs = Infinity;

      for (let attempts = 0; attempts < total; attempts++) {
        const idx = (this.currentGroqIndex + attempts) % total;
        const entry = this.groqKeys[idx];

        if (entry.disabled) continue;

        const activeTimestamps = this.pruneTimestamps(entry, now);

        if (activeTimestamps.length >= MAX_REQ_PER_KEY_PER_MINUTE) {
          const oldest = activeTimestamps[0];
          const timeUntilExpire = RATE_LIMIT_WINDOW_MS - (now - oldest) + 150;
          if (timeUntilExpire < bestWaitTimeMs) {
            bestWaitTimeMs = timeUntilExpire;
          }
          continue;
        }

        if (entry.cooldownUntil > now) {
          const cdWait = entry.cooldownUntil - now + 150;
          if (cdWait < bestWaitTimeMs) {
            bestWaitTimeMs = cdWait;
          }
          continue;
        }

        this.currentGroqIndex = (idx + 1) % total;
        entry.timestamps.push(now);
        entry.lastUsed = new Date().toISOString();
        this.totalRequests++;
        this.groqRequests++;

        return {
          apiKey: entry.key,
          keyIndex: idx + 1,
          entry
        };
      }

      if (!allowWait && bestWaitTimeMs > 4000) {
        throw new Error(`All active Groq keys are currently rate-limited or cooling down (earliest in ${Math.round(bestWaitTimeMs)}ms).`);
      }

      const sleepTime = Math.min(Math.max(100, bestWaitTimeMs), 4000);
      console.log(`[KeyManager] All active Groq keys at limit or cooldown. Pausing ${sleepTime}ms...`);
      await new Promise(r => setTimeout(r, sleepTime));
    }
  }

  private async acquireMistralKey(allowWait: boolean = false): Promise<{ apiKey: string; keyIndex: number; entry: KeyEntry }> {
    const activeMistralKeys = this.mistralKeys.filter(k => !k.disabled);
    if (activeMistralKeys.length === 0) {
      throw new Error('All Mistral/Gemini keys are disabled (refused to work after 2 tries).');
    }

    const total = this.mistralKeys.length;

    while (true) {
      const now = Date.now();
      let bestWaitTimeMs = Infinity;

      for (let attempts = 0; attempts < total; attempts++) {
        const idx = (this.currentMistralIndex + attempts) % total;
        const entry = this.mistralKeys[idx];

        if (entry.disabled) continue;

        const activeTimestamps = this.pruneTimestamps(entry, now);

        if (activeTimestamps.length >= MAX_REQ_PER_KEY_PER_MINUTE) {
          const oldest = activeTimestamps[0];
          const timeUntilExpire = RATE_LIMIT_WINDOW_MS - (now - oldest) + 150;
          if (timeUntilExpire < bestWaitTimeMs) {
            bestWaitTimeMs = timeUntilExpire;
          }
          continue;
        }

        if (entry.cooldownUntil > now) {
          const cdWait = entry.cooldownUntil - now + 150;
          if (cdWait < bestWaitTimeMs) {
            bestWaitTimeMs = cdWait;
          }
          continue;
        }

        this.currentMistralIndex = (idx + 1) % total;
        entry.timestamps.push(now);
        entry.lastUsed = new Date().toISOString();
        this.totalRequests++;
        this.mistralRequests++;

        return {
          apiKey: entry.key,
          keyIndex: idx + 1,
          entry
        };
      }

      if (!allowWait && bestWaitTimeMs > 4000) {
        throw new Error(`All active Mistral/Gemini keys are currently rate-limited or cooling down (earliest in ${Math.round(bestWaitTimeMs)}ms).`);
      }

      const sleepTime = Math.min(Math.max(100, bestWaitTimeMs), 4000);
      console.log(`[KeyManager] All active Mistral keys at limit or cooldown. Pausing ${sleepTime}ms...`);
      await new Promise(r => setTimeout(r, sleepTime));
    }
  }

  public reportGroqResult(keyIndex: number, success: boolean, err?: any) {
    const idx = keyIndex - 1;
    if (idx >= 0 && idx < this.groqKeys.length) {
      const entry = this.groqKeys[idx];
      if (success) {
        entry.successCount++;
        entry.consecutiveErrors = 0;
      } else {
        entry.errorCount++;
        const errMsg = (err?.message || JSON.stringify(err || '')).toLowerCase();
        const isRateLimit = errMsg.includes('429') || errMsg.includes('rate_limit_exceeded') || errMsg.includes('quota') || errMsg.includes('tokens per day') || errMsg.includes('tokens per minute');
        const isAuthError = errMsg.includes('401') || errMsg.includes('403') || errMsg.includes('invalid_api_key') || errMsg.includes('unauthorized');

        if (isRateLimit) {
          const cdMs = parseCooldownMs(err);
          entry.cooldownUntil = Date.now() + cdMs;
          console.warn(`[KeyManager] Groq key #${keyIndex} (${this.maskKey(entry.key)}) hit rate limit. Setting ${Math.round(cdMs / 1000)}s cooldown.`);
        } else {
          entry.consecutiveErrors = (entry.consecutiveErrors || 0) + 1;
          if (entry.consecutiveErrors >= 2 || isAuthError) {
            entry.disabled = true;
            console.warn(`[KeyManager] Groq key #${keyIndex} (${this.maskKey(entry.key)}) disabled after ${entry.consecutiveErrors} failure(s): avoiding until total reset.`);
          } else {
            entry.cooldownUntil = Date.now() + 5000;
          }
        }
      }
    }
  }

  public reportMistralResult(keyIndex: number, success: boolean, err?: any) {
    const idx = keyIndex - 1;
    if (idx >= 0 && idx < this.mistralKeys.length) {
      const entry = this.mistralKeys[idx];
      if (success) {
        entry.successCount++;
        entry.consecutiveErrors = 0;
      } else {
        entry.errorCount++;
        const errMsg = (err?.message || JSON.stringify(err || '')).toLowerCase();
        const isRateLimit = errMsg.includes('429') || errMsg.includes('rate_limit_exceeded') || errMsg.includes('quota') || errMsg.includes('tokens per day') || errMsg.includes('tokens per minute');
        const isAuthError = errMsg.includes('401') || errMsg.includes('403') || errMsg.includes('invalid_api_key') || errMsg.includes('unauthorized');

        if (isRateLimit) {
          const cdMs = parseCooldownMs(err);
          entry.cooldownUntil = Date.now() + cdMs;
          console.warn(`[KeyManager] Mistral/Gemini key #${keyIndex} (${this.maskKey(entry.key)}) hit rate limit. Setting ${Math.round(cdMs / 1000)}s cooldown.`);
        } else {
          entry.consecutiveErrors = (entry.consecutiveErrors || 0) + 1;
          if (entry.consecutiveErrors >= 2 || isAuthError) {
            entry.disabled = true;
            console.warn(`[KeyManager] Mistral/Gemini key #${keyIndex} (${this.maskKey(entry.key)}) disabled after ${entry.consecutiveErrors} failure(s): avoiding until total reset.`);
          } else {
            entry.cooldownUntil = Date.now() + 5000;
          }
        }
      }
    }
  }

  /**
   * Call Cerebras API directly
   */
  public async callCerebrasLLM(prompt: string, isJson: boolean = true): Promise<string> {
    const entry = this.cerebrasKeys[0];
    if (!entry || entry.disabled) {
      throw new Error('Cerebras key unavailable or disabled.');
    }

    const now = Date.now();
    if (entry.cooldownUntil > now) {
      throw new Error(`Cerebras key in cooldown until ${new Date(entry.cooldownUntil).toISOString()}`);
    }

    const modelsToTry = ['llama-3.3-70b', 'llama3.1-8b', 'llama3.1-70b', 'llama3.3-70b'];
    const messages = [
      {
        role: 'system',
        content: isJson
          ? 'You are an expert creative story engine in a prestige human writers\' room. You must respond strictly with valid, well-formed JSON. Do not include markdown formatting codeblocks or conversational text.'
          : 'You are an expert creative prose writer in a prestige human writers\' room.'
      },
      { role: 'user', content: prompt }
    ];

    let lastErr: any = null;
    for (const model of modelsToTry) {
      console.log(`[KeyManager] Executing Cerebras API call using key (${this.maskKey(entry.key)}) with model ${model}...`);
      try {
        const response = await fetch('https://api.cerebras.ai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${entry.key}`
          },
          body: JSON.stringify({
            model,
            messages,
            temperature: 0.7,
            max_completion_tokens: isJson ? 4096 : 8192,
            response_format: isJson ? { type: 'json_object' } : undefined
          })
        });

        if (!response.ok) {
          const errText = await response.text();
          throw new Error(cleanApiError(response.status, errText, 'Cerebras'));
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content || '';

        entry.successCount++;
        entry.consecutiveErrors = 0;
        entry.lastUsed = new Date().toISOString();
        this.totalRequests++;
        this.cerebrasRequests++;
        return content;
      } catch (err: any) {
        lastErr = err;
        const errMsg = (err?.message || '').toLowerCase();
        if (errMsg.includes('404') || errMsg.includes('model_not_found') || errMsg.includes('does not exist')) {
          console.warn(`[KeyManager] Cerebras model ${model} not found or no access, trying fallback model...`);
          continue;
        }
        break;
      }
    }

    entry.errorCount++;
    const errMsg = (lastErr?.message || '').toLowerCase();
    const isRateLimit = errMsg.includes('429') || errMsg.includes('rate_limit_exceeded') || errMsg.includes('quota');
    const isAuthError = errMsg.includes('401') || errMsg.includes('403') || errMsg.includes('invalid_api_key');

    if (isRateLimit) {
      const cdMs = parseCooldownMs(lastErr);
      entry.cooldownUntil = Date.now() + Math.min(cdMs, 15000);
    } else if (isAuthError) {
      entry.disabled = true;
      console.warn(`[KeyManager] Cerebras key (${this.maskKey(entry.key)}) disabled after auth failure.`);
    } else {
      entry.consecutiveErrors = (entry.consecutiveErrors || 0) + 1;
      if (entry.consecutiveErrors >= 3) {
        entry.disabled = true;
        console.warn(`[KeyManager] Cerebras key (${this.maskKey(entry.key)}) disabled after repeated errors.`);
      } else {
        entry.cooldownUntil = Date.now() + 5000;
      }
    }
    throw lastErr;
  }

  /**
   * Call Mistral API directly using 16-key pool
   */
  public async callMistralLLM(prompt: string, isJson: boolean = true): Promise<string> {
    const { apiKey, keyIndex } = await this.acquireMistralKey();

    // If key starts with AQ.Ab or AIzaSy, it is a Google Gemini API key
    if (apiKey.startsWith('AQ.Ab') || apiKey.startsWith('AIzaSy')) {
      const geminiModels = ['gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-1.5-flash', 'gemini-1.5-pro'];
      const systemText = isJson
        ? 'You are an expert creative story engine in a prestige human writers\' room. You must respond strictly with valid, well-formed JSON. Do not include markdown formatting codeblocks or conversational text.'
        : 'You are an expert creative prose writer in a prestige human writers\' room.';

      let lastGeminiErr: any = null;
      for (const model of geminiModels) {
        console.log(`[KeyManager] Executing Gemini API call using key #${keyIndex} (${this.maskKey(apiKey)}) with model ${model}...`);

        try {
          const geminiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [{ text: `${systemText}\n\n${prompt}` }]
                }
              ],
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 8192,
                responseMimeType: isJson ? 'application/json' : 'text/plain'
              }
            })
          });

          if (!geminiRes.ok) {
            const errText = await geminiRes.text();
            throw new Error(cleanApiError(geminiRes.status, errText, 'Gemini'));
          }

          const data = await geminiRes.json();
          const content = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (!content) {
            throw new Error('Gemini API returned empty text response');
          }

          this.reportMistralResult(keyIndex, true);
          return content;
        } catch (err: any) {
          lastGeminiErr = err;
          const msg = (err?.message || '').toLowerCase();
          if (msg.includes('429') || msg.includes('quota') || msg.includes('rate_limit') || msg.includes('404')) {
            console.warn(`[KeyManager] Gemini model ${model} rate-limited/quota or missing, trying fallback Gemini model...`);
            continue;
          }
          break;
        }
      }

      this.reportMistralResult(keyIndex, false, lastGeminiErr);
      throw lastGeminiErr;
    }

    const model = 'mistral-small-latest';

    console.log(`[KeyManager] Executing Mistral API call using key #${keyIndex} (${this.maskKey(apiKey)}) with model ${model}...`);

    const messages = [
      {
        role: 'system',
        content: isJson
          ? 'You are an expert creative story engine in a prestige human writers\' room. You must respond strictly with valid, well-formed JSON. Do not include markdown formatting codeblocks or conversational text.'
          : 'You are an expert creative prose writer in a prestige human writers\' room.'
      },
      { role: 'user', content: prompt }
    ];

    try {
      const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.7,
          max_tokens: isJson ? 4096 : 8192,
          response_format: isJson ? { type: 'json_object' } : undefined
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(cleanApiError(response.status, errText, 'Mistral'));
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || '';

      this.reportMistralResult(keyIndex, true);
      return content;
    } catch (err: any) {
      this.reportMistralResult(keyIndex, false, err);
      throw err;
    }
  }

  private acquireNvidiaKey(): { apiKey: string; entry: KeyEntry } | null {
    const envKey = process.env.NVIDIA_API_KEY || process.env.VITE_NVIDIA_API_KEY;
    if (this.nvidiaKeys.length === 0 && envKey) {
      this.nvidiaKeys = [{
        key: envKey,
        provider: 'nvidia',
        successCount: 0,
        errorCount: 0,
        consecutiveErrors: 0,
        cooldownUntil: 0,
        disabled: false,
        timestamps: []
      }];
    }

    if (this.nvidiaKeys.length === 0) {
      return null;
    }

    const now = Date.now();
    const total = this.nvidiaKeys.length;

    for (let i = 0; i < total; i++) {
      const idx = (this.currentNvidiaIndex + i) % total;
      const entry = this.nvidiaKeys[idx];

      if (entry.disabled) continue;
      if (entry.cooldownUntil > now) continue;

      const activeTimestamps = this.pruneTimestamps(entry, now);
      if (activeTimestamps.length >= 30) {
        const oldest = activeTimestamps[0];
        const waitMs = RATE_LIMIT_WINDOW_MS - (now - oldest) + 150;
        entry.cooldownUntil = now + waitMs;
        console.warn(`[KeyManager] NVIDIA key #${idx + 1} reached strict rate limit (30 req/min). Cooldown set for ${Math.round(waitMs)}ms.`);
        continue;
      }

      this.currentNvidiaIndex = (idx + 1) % total;
      entry.timestamps.push(now);
      entry.lastUsed = new Date().toISOString();
      return { apiKey: entry.key, entry };
    }

    return null;
  }

  /**
   * Call NVIDIA API directly using OpenAI-compatible NIM endpoint (https://integrate.api.nvidia.com/v1)
   * Model: nvidia/nemotron-3-ultra-550b-a55b
   * Rate limited to strictly 30 requests per minute.
   */
  public async callNvidiaLLM(prompt: string, isJson: boolean = true, customModel?: string): Promise<string> {
    const total = this.nvidiaKeys.length;
    let lastNvidiaErr: any = null;

    if (total > 0) {
      for (let attempt = 0; attempt < total; attempt++) {
        const keyData = this.acquireNvidiaKey();
        if (!keyData) break;

        const { apiKey, entry } = keyData;
        const model = customModel || 'meta/llama-3.3-70b-instruct';
        console.log(`[KeyManager] Executing NVIDIA LLM call with model ${model}...`);

        const messages = [
          {
            role: 'system',
            content: isJson
              ? 'You are an expert system auditor, code overseer, and creative story diagnostic agent. Respond strictly with valid, well-formed JSON. Do not include markdown formatting codeblocks or conversational text.'
              : 'You are an expert system auditor, code overseer, and creative story diagnostic agent.'
          },
          { role: 'user', content: prompt }
        ];

        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 35000);

          const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
              model,
              messages,
              temperature: 0.2,
              top_p: 0.7,
              max_tokens: 4096,
              response_format: isJson ? { type: 'json_object' } : undefined
            }),
            signal: controller.signal
          }).finally(() => clearTimeout(timeoutId));

          if (!response.ok) {
            const errText = await response.text();
            throw new Error(cleanApiError(response.status, errText, 'NVIDIA'));
          }

          const data = await response.json();
          const choice = data.choices?.[0]?.message;
          const content = choice?.content || choice?.reasoning_content || '';

          if (!content) {
            throw new Error('NVIDIA API returned empty content.');
          }

          this.totalRequests++;
          this.nvidiaRequests++;
          entry.successCount++;
          entry.consecutiveErrors = 0;
          return content;
        } catch (err: any) {
          lastNvidiaErr = err;
          entry.errorCount++;
          entry.consecutiveErrors = (entry.consecutiveErrors || 0) + 1;

          const errMsg = (err?.message || '').toLowerCase();
          const isRateLimit = errMsg.includes('429') || errMsg.includes('rate limit') || errMsg.includes('quota') || errMsg.includes('too many requests');
          const isAuthError = errMsg.includes('401') || errMsg.includes('403') || errMsg.includes('invalid');
          const isAbort = err.name === 'AbortError' || errMsg.includes('aborted');

          if (isRateLimit) {
            const cdMs = parseCooldownMs(err);
            entry.cooldownUntil = Date.now() + Math.min(cdMs, 10000);
            console.warn(`[KeyManager] NVIDIA key rate-limited. Cooldown set for ${Math.round((entry.cooldownUntil - Date.now()) / 1000)}s. Trying next NVIDIA key...`);
          } else if (isAbort) {
            entry.cooldownUntil = Date.now() + 5000;
            console.warn(`[KeyManager] NVIDIA API call timed out after 35s. Trying next NVIDIA key...`);
          } else if (isAuthError) {
            entry.disabled = true;
            console.warn(`[KeyManager] NVIDIA key disabled due to auth error.`);
          } else if (entry.consecutiveErrors >= 3) {
            entry.cooldownUntil = Date.now() + 15000;
          }
        }
      }
    }

    console.warn(`[KeyManager] NVIDIA call attempt non-fatal fallback (${lastNvidiaErr?.message || 'No NVIDIA key ready'}). Routing to multi-provider key pool...`);
    // Fallback to primary LLM routing pool
    return this.callGroqLLM(prompt, isJson);
  }

  /**
   * Execute LLM request via NVIDIA (if key set) -> Cerebras (Primary) -> Mistral/Gemini (Secondary 16-key Pool) -> Groq (Tertiary 10-key Pool)
   */
  public async callGroqLLM(prompt: string, isJson: boolean = true, modelOverride?: string): Promise<string> {
    let lastError: any = null;

    // Up to 3 full passes across all pools to allow rate-limits to cool down gracefully
    for (let pass = 0; pass < 3; pass++) {
      // 0. Try NVIDIA pool first if any key is available and ready (not in cooldown)
      const now = Date.now();
      const readyNvidiaCount = this.nvidiaKeys.filter(k => !k.disabled && k.cooldownUntil <= now).length;
      if (readyNvidiaCount > 0) {
        for (let nv = 0; nv < readyNvidiaCount; nv++) {
          try {
            return await this.callNvidiaLLM(prompt, isJson);
          } catch (nvidiaErr: any) {
            lastError = nvidiaErr;
            console.warn(`[KeyManager] NVIDIA key call attempt failed: ${nvidiaErr.message}. Trying next NVIDIA key or falling back...`);
          }
        }
      }

      // 1. Try Cerebras first if active and not disabled
      if (this.cerebrasKeys.some(k => !k.disabled)) {
        try {
          if (this.cerebrasKeys.some(k => !k.disabled && k.cooldownUntil <= Date.now())) {
            return await this.callCerebrasLLM(prompt, isJson);
          }
        } catch (cerebrasErr: any) {
          lastError = cerebrasErr;
          console.warn(`[KeyManager] Cerebras call attempt failed: ${cerebrasErr.message}. Falling back to Mistral 16-key pool...`);
        }
      }

      // 2. Try Mistral / Gemini pool rotation
      if (this.mistralKeys.some(k => !k.disabled && k.cooldownUntil <= Date.now())) {
        const availableMistral = this.mistralKeys.filter(k => !k.disabled && k.cooldownUntil <= Date.now());
        for (let i = 0; i < availableMistral.length; i++) {
          try {
            return await this.callMistralLLM(prompt, isJson);
          } catch (mistralErr: any) {
            lastError = mistralErr;
            console.warn(`[KeyManager] Mistral/Gemini call attempt failed: ${mistralErr.message}. Trying next available provider/key...`);
          }
        }
      }

      // 3. Try Groq 10-key pool rotation
      if (this.groqKeys.some(k => !k.disabled)) {
        // Truncate prompt safely if exceeds 24,000 chars to avoid HTTP 413
        const safePrompt = prompt.length > 24000 ? prompt.slice(0, 24000) + '\n[Prompt truncated for context size limits]' : prompt;

        const messages = [
          {
            role: 'system',
            content: isJson
              ? 'You are an expert creative story engine in a prestige human writers\' room. You must respond strictly with valid, well-formed JSON. Do not include markdown formatting codeblocks or conversational text.'
              : 'You are an expert creative prose writer in a prestige human writers\' room.'
          },
          { role: 'user', content: safePrompt }
        ];

        const activeGroqKeys = this.groqKeys.filter(k => !k.disabled);
        const maxGroqAttempts = Math.min(5, activeGroqKeys.length);

        for (let attempt = 0; attempt < maxGroqAttempts; attempt++) {
          let keyInfo;
          try {
            keyInfo = await this.acquireGroqKey();
          } catch (e) {
            break;
          }
          const { apiKey, keyIndex } = keyInfo;
          const groqModels = modelOverride
            ? [modelOverride]
            : ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant', 'qwen-2.5-32b', 'deepseek-r1-distill-llama-70b', 'gemma2-9b-it'];

          let groqSuccess = false;
          let groqContent = '';
          let lastGroqKeyErr: any = null;

          for (const model of groqModels) {
            console.log(`[KeyManager] Executing Groq API call using key #${keyIndex} (${this.maskKey(apiKey)}) with model ${model}...`);

            try {
              const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${apiKey}`
                },
                body: JSON.stringify({
                  model,
                  messages,
                  temperature: 0.7,
                  max_tokens: isJson ? 4096 : 8192,
                  response_format: isJson ? { type: 'json_object' } : undefined
                })
              });

              if (!response.ok) {
                const errText = await response.text();
                throw new Error(cleanApiError(response.status, errText, 'Groq'));
              }

              const data = await response.json();
              groqContent = data.choices?.[0]?.message?.content || '';
              groqSuccess = true;
              break;
            } catch (err: any) {
              lastGroqKeyErr = err;
              const errMsg = (err?.message || '').toLowerCase();
              if (
                errMsg.includes('429') ||
                errMsg.includes('rate_limit') ||
                errMsg.includes('tokens per') ||
                errMsg.includes('tpd') ||
                errMsg.includes('tpm') ||
                errMsg.includes('decommissioned') ||
                errMsg.includes('model_not_found') ||
                errMsg.includes('400') ||
                errMsg.includes('404') ||
                errMsg.includes('413')
              ) {
                console.warn(`[KeyManager] Groq model ${model} failed on key #${keyIndex} (${errMsg.slice(0, 80)}...), trying fallback Groq model...`);
                continue;
              }
              break;
            }
          }

          if (groqSuccess) {
            this.reportGroqResult(keyIndex, true);
            return groqContent;
          } else {
            this.reportGroqResult(keyIndex, false, lastGroqKeyErr);
            lastError = lastGroqKeyErr;
            console.warn(`[KeyManager] Groq call failed on key #${keyIndex}: ${lastGroqKeyErr?.message}. Retrying with next Groq key...`);
          }
        }
      }

      // Check if ALL keys in ALL pools are disabled
      const allGroqDisabled = this.groqKeys.every(k => k.disabled);
      const allMistralDisabled = this.mistralKeys.every(k => k.disabled);
      const allCerebrasDisabled = this.cerebrasKeys.every(k => k.disabled);
      if (allGroqDisabled && allMistralDisabled && allCerebrasDisabled) {
        console.warn('[KeyManager] All API key pools disabled. Auto-resetting key pools...');
        this.resetAll();
      }

      // If we are about to loop to next pass, pause 3s for rate limits to subside
      if (pass < 2) {
        console.log(`[KeyManager] All active keys currently throttled/cooling down. Pausing 3000ms before retry pass ${pass + 2}...`);
        await new Promise(r => setTimeout(r, 3000));
      }
    }

    throw lastError || new Error('All LLM providers (Gemini, Cerebras, Groq) failed or are currently rate-limited.');
  }

  public getStats(): KeyPoolStats {
    const now = Date.now();
    return {
      groqKeysCount: this.groqKeys.length,
      cerebrasKeysCount: this.cerebrasKeys.length,
      mistralKeysCount: this.mistralKeys.length,
      nvidiaKeysCount: this.nvidiaKeys.length,
      totalRequests: this.totalRequests,
      groqRequests: this.groqRequests,
      cerebrasRequests: this.cerebrasRequests,
      mistralRequests: this.mistralRequests,
      nvidiaRequests: this.nvidiaRequests,
      activeGroqIndex: this.currentGroqIndex + 1,
      activeMistralIndex: this.currentMistralIndex + 1,
      groqKeys: this.groqKeys.map((k, i) => ({
        keyIndex: i + 1,
        maskedKey: this.maskKey(k.key),
        provider: 'groq',
        successCount: k.successCount,
        errorCount: k.errorCount,
        consecutiveErrors: k.consecutiveErrors || 0,
        requestsInLastMinute: this.pruneTimestamps(k, now).length,
        maxRequestsPerMinute: MAX_REQ_PER_KEY_PER_MINUTE,
        lastUsed: k.lastUsed,
        cooldownUntil: k.cooldownUntil,
        disabled: k.disabled
      })),
      cerebrasKeys: this.cerebrasKeys.map((k, i) => ({
        keyIndex: i + 1,
        maskedKey: this.maskKey(k.key),
        provider: 'cerebras',
        successCount: k.successCount,
        errorCount: k.errorCount,
        consecutiveErrors: k.consecutiveErrors || 0,
        requestsInLastMinute: this.pruneTimestamps(k, now).length,
        maxRequestsPerMinute: 60,
        lastUsed: k.lastUsed,
        cooldownUntil: k.cooldownUntil,
        disabled: k.disabled
      })),
      mistralKeys: this.mistralKeys.map((k, i) => ({
        keyIndex: i + 1,
        maskedKey: this.maskKey(k.key),
        provider: 'mistral',
        successCount: k.successCount,
        errorCount: k.errorCount,
        consecutiveErrors: k.consecutiveErrors || 0,
        requestsInLastMinute: this.pruneTimestamps(k, now).length,
        maxRequestsPerMinute: MAX_REQ_PER_KEY_PER_MINUTE,
        lastUsed: k.lastUsed,
        cooldownUntil: k.cooldownUntil,
        disabled: k.disabled
      })),
      nvidiaKeys: this.nvidiaKeys.map((k, i) => ({
        keyIndex: i + 1,
        maskedKey: this.maskKey(k.key),
        provider: 'nvidia',
        successCount: k.successCount,
        errorCount: k.errorCount,
        consecutiveErrors: k.consecutiveErrors || 0,
        requestsInLastMinute: this.pruneTimestamps(k, now).length,
        maxRequestsPerMinute: 30,
        lastUsed: k.lastUsed,
        cooldownUntil: k.cooldownUntil,
        disabled: k.disabled
      }))
    };
  }
}

export const keyManager = new KeyManager();

