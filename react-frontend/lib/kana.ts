export type KanaCell = { kana: string; romaji: string } | null;

export interface KanaChart {
  title: string;
  columns: string[];
  rows: { label: string; cells: KanaCell[] }[];
}

const cell = (kana: string, romaji: string): KanaCell => ({ kana, romaji });

const toKatakana = (hira: string) =>
  hira.replace(/[\u3041-\u3096]/g, (c) =>
    String.fromCharCode(c.charCodeAt(0) + 0x60),
  );

// Hiragana definitions; each row lists [kana, romaji] or null for a gap
type Def = [string, string] | null;
const row = (label: string, defs: Def[]) => ({ label, defs });

const vowels = ["a", "i", "u", "e", "o"];
const yoonCols = ["ya", "yu", "yo"];

const basic = [
  row("", [["あ", "a"], ["い", "i"], ["う", "u"], ["え", "e"], ["お", "o"]]),
  row("k", [["か", "ka"], ["き", "ki"], ["く", "ku"], ["け", "ke"], ["こ", "ko"]]),
  row("s", [["さ", "sa"], ["し", "shi"], ["す", "su"], ["せ", "se"], ["そ", "so"]]),
  row("t", [["た", "ta"], ["ち", "chi"], ["つ", "tsu"], ["て", "te"], ["と", "to"]]),
  row("n", [["な", "na"], ["に", "ni"], ["ぬ", "nu"], ["ね", "ne"], ["の", "no"]]),
  row("h", [["は", "ha"], ["ひ", "hi"], ["ふ", "fu"], ["へ", "he"], ["ほ", "ho"]]),
  row("m", [["ま", "ma"], ["み", "mi"], ["む", "mu"], ["め", "me"], ["も", "mo"]]),
  row("y", [["や", "ya"], null, ["ゆ", "yu"], null, ["よ", "yo"]]),
  row("r", [["ら", "ra"], ["り", "ri"], ["る", "ru"], ["れ", "re"], ["ろ", "ro"]]),
  row("w", [["わ", "wa"], null, null, null, ["を", "wo"]]),
  row("", [["ん", "n"], null, null, null, null]),
];

const voiced = [
  row("g", [["が", "ga"], ["ぎ", "gi"], ["ぐ", "gu"], ["げ", "ge"], ["ご", "go"]]),
  row("z", [["ざ", "za"], ["じ", "ji"], ["ず", "zu"], ["ぜ", "ze"], ["ぞ", "zo"]]),
  row("d", [["だ", "da"], ["ぢ", "ji"], ["づ", "zu"], ["で", "de"], ["ど", "do"]]),
  row("b", [["ば", "ba"], ["び", "bi"], ["ぶ", "bu"], ["べ", "be"], ["ぼ", "bo"]]),
  row("p", [["ぱ", "pa"], ["ぴ", "pi"], ["ぷ", "pu"], ["ぺ", "pe"], ["ぽ", "po"]]),
];

const yoon = [
  row("k", [["きゃ", "kya"], ["きゅ", "kyu"], ["きょ", "kyo"]]),
  row("s", [["しゃ", "sha"], ["しゅ", "shu"], ["しょ", "sho"]]),
  row("t", [["ちゃ", "cha"], ["ちゅ", "chu"], ["ちょ", "cho"]]),
  row("n", [["にゃ", "nya"], ["にゅ", "nyu"], ["にょ", "nyo"]]),
  row("h", [["ひゃ", "hya"], ["ひゅ", "hyu"], ["ひょ", "hyo"]]),
  row("m", [["みゃ", "mya"], ["みゅ", "myu"], ["みょ", "myo"]]),
  row("r", [["りゃ", "rya"], ["りゅ", "ryu"], ["りょ", "ryo"]]),
  row("g", [["ぎゃ", "gya"], ["ぎゅ", "gyu"], ["ぎょ", "gyo"]]),
  row("j", [["じゃ", "ja"], ["じゅ", "ju"], ["じょ", "jo"]]),
  row("b", [["びゃ", "bya"], ["びゅ", "byu"], ["びょ", "byo"]]),
  row("p", [["ぴゃ", "pya"], ["ぴゅ", "pyu"], ["ぴょ", "pyo"]]),
];

function build(
  title: string,
  columns: string[],
  rows: ReturnType<typeof row>[],
  katakana: boolean,
): KanaChart {
  return {
    title,
    columns,
    rows: rows.map(({ label, defs }) => ({
      label,
      cells: defs.map((d) =>
        d ? cell(katakana ? toKatakana(d[0]) : d[0], d[1]) : null,
      ),
    })),
  };
}

export function getCharts(script: "hiragana" | "katakana"): KanaChart[] {
  const k = script === "katakana";
  return [
    build("Basic", vowels, basic, k),
    build("Dakuten & Handakuten", vowels, voiced, k),
    build("Combination (Yōon)", yoonCols, yoon, k),
  ];
}
