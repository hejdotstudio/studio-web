/** Replaces "#" in a template with a value: fill("Visit #", "Standup") → "Visit Standup". */
export function fill(template: string, value: string | number) {
  return template.replace("#", String(value));
}
