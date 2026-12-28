// The two kana scripts and how they are named on the switches of the chart, quiz and match pages
export type Script = "hiragana" | "katakana";

export const SCRIPTS: Script[] = ["hiragana", "katakana"];

export const SCRIPT_INFO: Record<Script, { label: string; jp: string }> = {
  hiragana: { label: "Hiragana", jp: "ひらがな" },
  katakana: { label: "Katakana", jp: "カタカナ" },
};

// Options for SegmentedSwitch: the Japanese name with the English name under it
export const SCRIPT_OPTIONS = SCRIPTS.map((name) => ({
  value: name,
  title: SCRIPT_INFO[name].jp,
  subtitle: SCRIPT_INFO[name].label,
  lang: "ja",
}));
