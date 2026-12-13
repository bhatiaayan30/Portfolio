import assert from 'node:assert/strict';
import handler from '../api/ask.mjs';
import { FACTS, factsFor, localAnswer } from '../src/knowledge.mjs';

const ids = (question) => new Set(factsFor(question, 8).map((fact) => fact.id));

for (const id of ['resume-analyzer-github', 'resume-project-detail', 'github-public-work', 'srgan-github', 'resume-profile', 'resume-languages']) {
  assert.ok(FACTS.some((fact) => fact.id === id), `Missing fact card: ${id}`);
}

assert.ok(ids('Would Ayan fit a backend-heavy SaaS role?').has('internship'));
assert.ok(ids('How does the Resume Analyzer Chrome Extension work?').has('resume-project-detail'));
assert.ok(ids('What does his resume list for Excel?').has('resume-profile'));
assert.ok(ids('Which languages does Ayan speak?').has('resume-languages'));
assert.ok(ids('Which framework does the SR_GAN GitHub README use?').has('srgan-github'));

const unknownSkill = localAnswer('Does Ayan know Rust?');
assert.match(unknownSkill.answer, /don't have Rust listed/i);
assert.match(unknownSkill.answer, /Contact section/i);
assert.doesNotMatch(unknownSkill.answer, /Bhatiaayan30@gmail\.com|\+91 8685091209/);
assert.doesNotMatch(unknownSkill.answer, /Yes\./);
assert.match(localAnswer('Does Ayan know React Native?').answer, /don't have React Native listed/i);
assert.doesNotMatch(localAnswer('Does Ayan know React Native?').answer, /Yes\./);
assert.match(localAnswer('Does Ayan know React.js?').answer, /React\.js powers this portfolio/i);
assert.match(localAnswer('Does Ayan know Google Cloud Run?').answer, /README.*Google Cloud Run/i);
assert.doesNotMatch(localAnswer('How does Ayan’s email address validator work?').answer, /Bhatiaayan30@gmail\.com|\+91 8685091209/);
assert.match(localAnswer('Has Ayan worked with tight deadlines?').answer, /no documented example/i);
assert.match(localAnswer('What are Ayan’s contact details?').answer, /Bhatiaayan30@gmail\.com.*\+91 8685091209/);
assert.match(localAnswer('Does Ayan know Excel?').answer, /Pivot Tables, VLOOKUP, and XLOOKUP/);
assert.equal(localAnswer('Does Ayan know Excel?').links[0].href, '/Ayan-Bhatia-Resume.pdf');
assert.match(localAnswer('Which languages does Ayan speak?').answer, /English \(professional\).*Spanish \(intermediate\)/);
assert.equal(localAnswer('Which languages does Ayan speak?').links[0].href, '/Ayan-Bhatia-Resume.pdf');

const savedKey = process.env.GROQ_API_KEY;
const savedModel = process.env.GROQ_ASK_MODEL;
const savedFetch = globalThis.fetch;
const calls = [];

try {
  process.env.GROQ_API_KEY = 'ask-test-only-key';
  process.env.GROQ_ASK_MODEL = 'openai/gpt-oss-120b';
  globalThis.fetch = async (url, request) => {
    const body = JSON.parse(request.body);
    calls.push({ url, body, authorization: request.headers.authorization });
    if (calls.length === 1) return new Response(JSON.stringify({ error: 'schema rejected' }), { status: 400 });
    const visitorQuestion = body.messages[body.messages.length - 1].content;

    const answer = [
      '**README:** The Resume Analyzer GitHub README lists Supabase PostgreSQL and Django 5.1.',
      '**Case study:** The portfolio case study lists Google Cloud and does not name a database.',
      '**Unsupported:** The project is production-grade and scalable.',
      '**Contact data:** Bhatiaayan30@gmail.com · +91 8685091209.',
    ].join('\n');
    const content = JSON.stringify({
      answer,
      sources: /email jobs|email address validator/i.test(visitorQuestion)
        ? ['contact', 'injected-id']
        : ['resume-analyzer-github', 'resume-analyzer', 'injected-id'],
    });
    return new Response(JSON.stringify({
      choices: [{ finish_reason: 'stop', message: { content } }],
    }), { status: 200, headers: { 'content-type': 'application/json' } });
  };

  const response = {
    setHeader() {},
    status(status) { this.statusCode = status; return this; },
    json(body) { this.body = body; return this; },
  };
  const tooLong = {
    setHeader() {},
    status(status) { this.statusCode = status; return this; },
    json(body) { this.body = body; return this; },
  };
  await handler({
    method: 'POST',
    headers: { host: 'localhost', 'x-forwarded-for': 'ask-too-long-test' },
    body: { q: 'x'.repeat(401) },
  }, tooLong);
  assert.equal(tooLong.statusCode, 413);
  assert.equal(tooLong.body.error, 'question_too_long');
  assert.equal(calls.length, 0);

  const question = 'What database does the Resume Analyzer README list, and how does that compare with the portfolio case study?';
  await handler({
    method: 'POST',
    headers: { host: 'localhost', 'x-forwarded-for': 'ask-regression-test' },
    body: { q: question },
  }, response);

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.provider, 'groq');
  assert.deepEqual(response.body.sources, ['resume-analyzer-github', 'resume-analyzer']);
  assert.match(response.body.answer, /Supabase PostgreSQL/);
  assert.doesNotMatch(response.body.answer, /production-grade|scalable/);
  assert.doesNotMatch(response.body.answer, /Bhatiaayan30@gmail\.com|\+91 8685091209/);
  assert.deepEqual(calls.map((call) => call.body.response_format.type), ['json_schema', 'json_object']);
  assert.equal(calls[0].body.response_format.json_schema.strict, true);
  assert.ok(calls[0].body.response_format.json_schema.schema.properties.sources.items.enum.includes('resume-profile'));
  assert.match(calls[0].body.messages[0].content, /\[resume-project-detail\]/);
  assert.equal(calls[0].authorization, 'Bearer ask-test-only-key');
  assert.ok(calls.every((call) => !JSON.stringify(call.body.messages).includes('ask-test-only-key')));

  const pipelineResponse = {
    setHeader() {},
    status(status) { this.statusCode = status; return this; },
    json(body) { this.body = body; return this; },
  };
  await handler({
    method: 'POST',
    headers: { host: 'localhost', 'x-forwarded-for': 'ask-email-pipeline-test' },
    body: { q: 'How were email jobs processed at Prodinit?' },
  }, pipelineResponse);
  assert.equal(pipelineResponse.statusCode, 200);
  assert.ok(!pipelineResponse.body.sources.includes('contact'));
  assert.doesNotMatch(pipelineResponse.body.answer, /Bhatiaayan30@gmail\.com|\+91 8685091209/);
  const pipelinePrompt = JSON.stringify(calls[2].body.messages);
  assert.doesNotMatch(pipelinePrompt, /Bhatiaayan30@gmail\.com|\+91 8685091209/);

  const contactResponse = {
    setHeader() {},
    status(status) { this.statusCode = status; return this; },
    json(body) { this.body = body; return this; },
  };
  await handler({
    method: 'POST',
    headers: { host: 'localhost', 'x-forwarded-for': 'ask-explicit-contact-test' },
    body: { q: 'What is Ayan’s phone number?' },
  }, contactResponse);
  assert.equal(contactResponse.statusCode, 200);
  const phonePrompt = JSON.stringify(calls[3].body.messages);
  assert.match(phonePrompt, /\+91 8685091209/);
  assert.doesNotMatch(phonePrompt, /Bhatiaayan30@gmail\.com/);
  assert.match(contactResponse.body.answer, /\+91 8685091209/);
  assert.doesNotMatch(contactResponse.body.answer, /Bhatiaayan30@gmail\.com/);

  const technicalResponse = {
    setHeader() {},
    status(status) { this.statusCode = status; return this; },
    json(body) { this.body = body; return this; },
  };
  await handler({
    method: 'POST',
    headers: { host: 'localhost', 'x-forwarded-for': 'ask-technical-email-test' },
    body: { q: 'How does Ayan’s email address validator work?' },
  }, technicalResponse);
  assert.equal(technicalResponse.statusCode, 200);
  const technicalPrompt = JSON.stringify(calls[4].body.messages);
  assert.doesNotMatch(technicalPrompt, /Bhatiaayan30@gmail\.com|\+91 8685091209/);

  const emailResponse = {
    setHeader() {},
    status(status) { this.statusCode = status; return this; },
    json(body) { this.body = body; return this; },
  };
  await handler({
    method: 'POST',
    headers: { host: 'localhost', 'x-forwarded-for': 'ask-explicit-email-test' },
    body: { q: 'What is Ayan’s email address?' },
  }, emailResponse);
  assert.equal(emailResponse.statusCode, 200);
  const emailPrompt = JSON.stringify(calls[5].body.messages);
  assert.match(emailPrompt, /Bhatiaayan30@gmail\.com/);
  assert.doesNotMatch(emailPrompt, /\+91 8685091209/);
  assert.match(emailResponse.body.answer, /Bhatiaayan30@gmail\.com/);
  assert.doesNotMatch(emailResponse.body.answer, /\+91 8685091209/);
} finally {
  globalThis.fetch = savedFetch;
  if (savedKey === undefined) delete process.env.GROQ_API_KEY;
  else process.env.GROQ_API_KEY = savedKey;
  if (savedModel === undefined) delete process.env.GROQ_ASK_MODEL;
  else process.env.GROQ_ASK_MODEL = savedModel;
}

console.log(`Ask Ayan regression checks passed (${FACTS.length} fact cards).`);
