/** Fields of the portal API responses that the site uses (OpenAPI: `/api/docs`). */

type Choice = { label: string };
type Reference = { uuid: string; name: string };

/** `status.code` of the activities that can be proposed to the public. */
export const OPERATIONAL = 4;

export type ActivitySummary = {
  id: string;
  name: string;
  status: { code: number; label: string };
  is_variant: boolean;
  /** Only in the sheet of the portal for now; the site completes the list when it is missing. */
  variant_of?: Reference | null;
  short_description: string;
  type: { name: string; label: string };
  levels: Choice[];
};

export type ActivityPage = { activities: ActivitySummary[]; total_count: number };

/** Practical information; the fields depend on the type of activity. */
export type ActivityInfo = {
  /** ISO 8601 durations, such as `PT1H30M`. */
  duration?: string;
  deployment_duration?: string;
  group_size_max?: number;
  minimal_free_space?: number;
  dependencies?: string[];
  speaker?: string;
  url?: string;
  no_screen?: boolean;
  /** Markdown, without headings. */
  comments?: string | null;
};

export type ActivityDetail = ActivitySummary & {
  /** Markdown: paragraphs, headings `#` to `###`, lists, emphasis, code, quotations. */
  long_description: string;
  provider: { name: string } | null;
  related_subjects: string[] | null;
  variant_of: Reference | null;
  addit_info: ActivityInfo | null;
  illustrations: { legend: string; url: string }[];
  attachments: { title: string; url: string; restricted: boolean }[];
  see_also_links: { title: string; url: string }[];
};
