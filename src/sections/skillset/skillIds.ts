// Ids that tie each skill tab (SkillListItem) to its panel (SkillDescription),
// derived from the skill's title, which is unique across the skillset.
const slug = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const skillTabId = (title: string) => `skill-tab-${slug(title)}`;

export const skillPanelId = (title: string) => `skill-panel-${slug(title)}`;
