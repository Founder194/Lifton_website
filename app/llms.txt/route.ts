import { SITE } from "@/lib/config";
import { getPosts } from "@/lib/blog";

// llms.txt: a plain-text map of the site for AI assistants (https://llmstxt.org).
export function GET() {
  const posts = getPosts();
  const body = `# ${SITE.name}

> ${SITE.name} is an iPhone gym workout planner: a gym coach in your pocket. It builds every workout for your goal, experience, days per week and session length, tells you what to lift on each set so you keep progressing, tracks your progress and includes calorie and macro tracking with a meal scanner. Free to download on the App Store.

- App Store: ${SITE.appStore}
- Website: ${SITE.url}
- Support: ${SITE.url}/support

## Articles

${posts.map((p) => `- [${p.title}](${SITE.url}/blog/${p.slug}): ${p.summary ?? p.description}`).join("\n")}

## Pages

- [Home](${SITE.url}/): what LiftON does and how it works
- [Blog](${SITE.url}/blog): training guides for lifters who stopped seeing results
- [Support](${SITE.url}/support): FAQ and contact
- [Privacy Policy](${SITE.url}/privacy)
- [Terms of Use](${SITE.url}/terms)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
