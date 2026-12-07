export const sample = {
  input: '{"key":"release-note","response":{"candidates":[{"content":{"parts":[{"text":"Draft is ready."}]}}],"usageMetadata":{"promptTokenCount":14,"candidatesTokenCount":5}}}\n{"key":"missing-file","error":{"code":400,"message":"Missing input"}}\n',
};
export const extension = 'csv';
const cell = (value = '') => {
  const text = String(value ?? '');
  const safe = /^[\u0000-\u0020]*[+@=\-]/.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
};

export function run(input) {
  const rows = [ ['key', 'status', 'text', 'input_tokens', 'output_tokens', 'error'] ];
  for (const [index, line] of input.split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    let record;
    try { record = JSON.parse(line); } catch { throw new Error('Invalid JSON on line ' + (index + 1)); }
    if (typeof record?.key !== 'string' || !record.key || (!record.response && !record.error)) {
      throw new Error('Expected a key and response or error on line ' + (index + 1));
    }
    const text = record.response?.candidates?.[0]?.content?.parts
      ?.filter((part) => !part.thought && typeof part.text === 'string').map((part) => part.text).join('\n');
    const usage = record.response?.usageMetadata;
    rows.push([record.key, record.error ? 'error' : 'ok', text, usage?.promptTokenCount,
      usage?.candidatesTokenCount, record.error?.message ?? record.error?.code]);
  }
  if (rows.length === 1) throw new Error('Input contains no batch results.');
  return rows.map((row) => row.map((value) => cell(value)).join(',')).join('\r\n') + '\r\n';
}
