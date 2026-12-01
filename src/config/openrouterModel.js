// Single source for the OpenRouter model. server.js applies this on every
// request (OPENROUTER_MODEL overrides the default). Confirmed present on
// https://openrouter.ai/api/v1/models: vision + file input, text output,
// response_format / structured JSON. $0.10 / $0.40 per million input/output tokens.
export const DEFAULT_OPENROUTER_MODEL = 'google/gemini-2.5-flash-lite'

export function resolveOpenRouterModel(env) {
  const source = env || (typeof process !== 'undefined' ? process.env : undefined)
  const configured = source && typeof source.OPENROUTER_MODEL === 'string'
    ? source.OPENROUTER_MODEL.trim()
    : ''
  return configured || DEFAULT_OPENROUTER_MODEL
}
