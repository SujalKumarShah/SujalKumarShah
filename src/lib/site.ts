import profile from "../../public/profile.json";

export const SITE_URL = profile.url;
export const SITE_NAME = profile.name;
export const SITE_EMAIL = profile.email;
export const SITE_ROLE = profile.role;
export const SITE_TOPICS = profile.topics;
export const SITE_TITLE =
  `${profile.name} — Software Developer | ${profile.githubUsername}`;
export const SITE_DESCRIPTION =
  `${profile.name} (${profile.githubUsername}) — Software Developer & Systems Engineer building web apps with React, Next.js, TypeScript, DSA & Linux. Projects & GitHub.`;
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PROFILE_LINKS = Object.values(profile.profiles);

export function serializeJSONLD(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
