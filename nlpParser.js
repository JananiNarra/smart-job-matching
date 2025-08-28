import OpenAI from "openai";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * Try to parse a natural language query into structured filters (skill, location, experience, salary, remote, education)
 * If OPENAI_API_KEY available, use LLM for robust parsing. Otherwise fallback to regex-based simple parser.
 */
export async function parseQueryToFilters(query) {
  const fallback = simpleParse(query);
  if (!process.env.OPENAI_API_KEY) return fallback;

  try {
    const prompt = `
You are a JSON parser. Convert the following job search query into a JSON object with keys:
- skills: array of skill strings
- location: single string or empty
- experience: number (years) or null
- salary: number (annual LPA) or null
- remote: boolean
- education: array of education keywords (e.g., "IIT", "B.Tech") or empty

Return only valid JSON.

Query: "${query}"
`;
    const resp = await client.chat.completions.create({
      model: "gpt-4o-mini", // change if unavailable; the OpenAI SDK in your environment may differ
      messages: [{ role: "user", content: prompt }],
      max_tokens: 300,
      temperature: 0
    });
    const text = resp.choices[0].message.content;
    // try parse JSON
    const jsonStart = text.indexOf("{");
    const json = jsonStart >= 0 ? text.slice(jsonStart) : text;
    const parsed = JSON.parse(json);
    return {
      skills: parsed.skills || [],
      location: parsed.location || "",
      experience: parsed.experience ?? null,
      salary: parsed.salary ?? null,
      remote: parsed.remote ?? false,
      education: parsed.education || []
    };
  } catch (err) {
    return fallback;
  }
}

function simpleParse(query) {
  const q = query.toLowerCase();
  const skills = [];
  const skillCandidates = ["java","javascript","python","react","node","spring","django","aws","docker","kubernetes","sql","mongodb","typescript","next","react.js","flutter"];
  for (const s of skillCandidates) if (q.includes(s)) skills.push(s);

  const locationMatch = query.match(/in\s+([A-Za-z\s]+)/i);
  const location = locationMatch ? locationMatch[1].trim().split(" ")[0] : "";

  let experience = null;
  const expMatch = q.match(/(\d+)\s*\+?\s*(years|yrs|y)/);
  if (expMatch) experience = parseInt(expMatch[1]);

  let salary = null;
  const salMatch = q.match(/([\d\.]+)\s*(lpa|lakhs|lakhs per annum|lakh)/i);
  if (salMatch) {
    salary = parseFloat(salMatch[1]);
  }

  const remote = q.includes("remote") || q.includes("work from home");

  const education = [];
  if (q.includes("iit")) education.push("IIT");
  if (q.includes("b.tech") || q.includes("btech") || q.includes("b.e")) education.push("B.Tech/B.E");

  return { skills, location, experience, salary, remote, education };
}
