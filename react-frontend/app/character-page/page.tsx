import {
  useFetchChar,
  useFetchRomanjiCheck,
  useHandleInputChange,
} from "@/lib/ProjectGetter";

export default function CharacterPage() {
  const HiraganaChars = useFetchChar(44, "hiragana");
  const KatakanaChars = useFetchChar(44, "katakana");
  return (
    <div>
      <h1>Character Page</h1>
      <h2>Hiragana</h2>
      <ul>
        {HiraganaChars.charList.map((char, index) => (
          <li key={index}>{char}</li>
        ))}
      </ul>
      <h2>Katakana</h2>
      <ul>
        {KatakanaChars.charList.map((char, index) => (
          <li key={index}>{char}</li>
        ))}
      </ul>
    </div>
  );
}
