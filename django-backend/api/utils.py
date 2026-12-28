from typing import List
import random

hiragana_hashmap = {
    "あ": "a", "い": "i", "う": "u", "え": "e", "お": "o",
    "か": "ka", "き": "ki", "く": "ku", "け": "ke", "こ": "ko",
    "さ": "sa", "し": "shi", "す": "su", "せ": "se", "そ": "so",
    "た": "ta", "ち": "chi", "つ": "tsu", "て": "te", "と": "to",
    "な": "na", "に": "ni", "ぬ": "nu", "ね": "ne", "の": "no",
    "は": "ha", "ひ": "hi", "ふ": "fu", "へ": "he", "ほ": "ho",
    "ま": "ma", "み": "mi", "む": "mu", "め": "me", "も": "mo",
    "や": "ya", "ゆ": "yu", "よ": "yo",
    "ら": "ra", "り": "ri", "る": "ru", "れ": "re", "ろ": "ro",
    "わ": "wa", "を": "wo", "ん": "n",
    "が": "ga", "ぎ": "gi", "ぐ": "gu", "げ": "ge", "ご": "go",
    "ざ": "za", "じ": "ji", "ず": "zu", "ぜ": "ze", "ぞ": "zo",
    "だ": "da", "ぢ": "ji", "づ": "zu", "で": "de", "ど": "do",
    "ば": "ba", "び": "bi", "ぶ": "bu", "べ": "be", "ぼ": "bo",
    "ぱ": "pa", "ぴ": "pi", "ぷ": "pu", "ぺ": "pe", "ぽ": "po",
    "きゃ": "kya", "きゅ": "kyu", "きょ": "kyo",
    "しゃ": "sha", "しゅ": "shu", "しょ": "sho",
    "ちゃ": "cha", "ちゅ": "chu", "ちょ": "cho",
    "にゃ": "nya", "にゅ": "nyu", "にょ": "nyo",
    "ひゃ": "hya", "ひゅ": "hyu", "ひょ": "hyo",
    "みゃ": "mya", "みゅ": "myu", "みょ": "myo",
    "りゃ": "rya", "りゅ": "ryu", "りょ": "ryo",
    "ぎゃ": "gya", "ぎゅ": "gyu", "ぎょ": "gyo",
    "じゃ": "ja", "じゅ": "ju", "じょ": "jo",
    "びゃ": "bya", "びゅ": "byu", "びょ": "byo",
    "ぴゃ": "pya", "ぴゅ": "pyu", "ぴょ": "pyo"
}

katakana_hashmap = {
    "ア": "a", "イ": "i", "ウ": "u", "エ": "e", "オ": "o",
    "カ": "ka", "キ": "ki", "ク": "ku", "ケ": "ke", "コ": "ko",
    "サ": "sa", "シ": "shi", "ス": "su", "セ": "se", "ソ": "so",
    "タ": "ta", "チ": "chi", "ツ": "tsu", "テ": "te", "ト": "to",
    "ナ": "na", "ニ": "ni", "ヌ": "nu", "ネ": "ne", "ノ": "no",
    "ハ": "ha", "ヒ": "hi", "フ": "fu", "ヘ": "he", "ホ": "ho",
    "マ": "ma", "ミ": "mi", "ム": "mu", "メ": "me", "モ": "mo",
    "ヤ": "ya", "ユ": "yu", "ヨ": "yo",
    "ラ": "ra", "リ": "ri", "ル": "ru", "レ": "re", "ロ": "ro",
    "ワ": "wa", "ヲ": "wo", "ン": "n",
    "ガ": "ga", "ギ": "gi", "グ": "gu", "ゲ": "ge", "ゴ": "go",
    "ザ": "za", "ジ": "ji", "ズ": "zu", "ゼ": "ze", "ゾ": "zo",
    "ダ": "da", "ヂ": "ji", "ヅ": "zu", "デ": "de", "ド": "do",
    "バ": "ba", "ビ": "bi", "ブ": "bu", "ベ": "be", "ボ": "bo",
    "パ": "pa", "ピ": "pi", "プ": "pu", "ペ": "pe", "ポ": "po",
    "キャ": "kya", "キュ": "kyu", "キョ": "kyo",
    "シャ": "sha", "シュ": "shu", "ショ": "sho",
    "チャ": "cha", "チュ": "chu", "チョ": "cho",
    "ニャ": "nya", "ニュ": "nyu", "ニョ": "nyo",
    "ヒャ": "hya", "ヒュ": "hyu", "ヒョ": "hyo",
    "ミャ": "mya", "ミュ": "myu", "ミョ": "myo",
    "リャ": "rya", "リュ": "ryu", "リョ": "ryo",
    "ギャ": "gya", "ギュ": "gyu", "ギョ": "gyo",
    "ジャ": "ja", "ジュ": "ju", "ジョ": "jo",
    "ビャ": "bya", "ビュ": "byu", "ビョ": "byo",
    "ピャ": "pya", "ピュ": "pyu", "ピョ": "pyo"
}


## Every distinct romaji reading used by hiragana and katakana
romanji_list = [
    "a", "i", "u", "e", "o", "ka", "ki", "ku", "ke", "ko", "sa", "shi", "su", "se", "so", "ta",
    "chi", "tsu", "te", "to", "na", "ni", "nu", "ne", "no", "ha", "hi", "fu", "he", "ho", "ma",
    "mi", "mu", "me", "mo", "ya", "yu", "yo", "ra", "ri", "ru", "re", "ro", "wa", "wo", "n", "ga",
    "gi", "gu", "ge", "go", "za", "ji", "zu", "ze", "zo", "da", "de", "do", "ba", "bi", "bu", "be",
    "bo", "pa", "pi", "pu", "pe", "po", "kya", "kyu", "kyo", "sha", "shu", "sho", "cha", "chu",
    "cho", "nya", "nyu", "nyo", "hya", "hyu", "hyo", "mya", "myu", "myo", "rya", "ryu", "ryo",
    "gya", "gyu", "gyo", "ja", "ju", "jo", "bya", "byu", "byo", "pya", "pyu", "pyo"
]

## Return all the character from the list of script_type

def generate_chart(script_type: str):
    if script_type == 'hiragana':
        return list(hiragana_hashmap.keys())
    else:
        return list(katakana_hashmap.keys())

## Return the romaji reading of every character of generate_chart, in the same order
def generate_chart_romanji(script_type: str):
    if script_type == 'hiragana':
        return list(hiragana_hashmap.values())
    else:
        return list(katakana_hashmap.values())

## Generates a character list based on the amount and script type (hiragana or katakana)
def initialize_character_list(amount: int, script_type: str):

    if amount <= 0:
        return []
    elif amount > 104:
        amount = 104  # Limit the amount to the total number of characters available

    if script_type == 'hiragana':
        return random.sample(list(hiragana_hashmap.keys()), amount)
    else:
        return random.sample(list(katakana_hashmap.keys()), amount)

## Generates the two columns of a matching game: random characters and their romaji readings in an independent random order
def initialize_match_lists(amount: int, script_type: str):
    characters = initialize_character_list(amount, script_type)
    hashmap = hiragana_hashmap if script_type == 'hiragana' else katakana_hashmap
    readings = [hashmap[character] for character in characters]
    random.shuffle(readings)
    return characters, readings
## Checks the hiragana characters against the answer characters and returns the number of correct answers, total number of characters, and a list of incorrect characters
def hiragana_romanji_check(input_char: List[str], answer_char: List[str]):
    correct_answer = 0
    incorrect_list = []

    try:
        for index in range(len(input_char)):
            if hiragana_hashmap[answer_char[index]] == input_char[index]:
                correct_answer += 1
            else:
                incorrect_list.append(answer_char[index])
    except KeyError:
        raise KeyError("Invalid character in answer_char")

    return [correct_answer, len(input_char), incorrect_list]

## Checks the katakana characters against the answer characters and returns the number of correct answers, total number of characters, and a list of incorrect characters
def katakana_romanji_check(input_char: List[str], answer_char: List[str]):
    correct_answer = 0
    incorrect_list = []

    try:
        for index in range(len(input_char)):
            if katakana_hashmap[answer_char[index]] == input_char[index]:
                correct_answer += 1
            else:
                incorrect_list.append(answer_char[index])
    except KeyError:
        raise KeyError("Invalid character in answer_char")

    return [correct_answer, len(input_char), incorrect_list]

    return [correct_answer, len(input_char), incorrect_list]

if __name__ == "__main__":
    test_char = ["あ", "い", "う", "え", "お"]
    test_answer1 = ["a", "i", "u", "e", "o"]
    test_answer2 = ["a", "i", "e", "o", "a"]
    result1 = hiragana_romanji_check(test_char, test_answer1)
    result2 = hiragana_romanji_check(test_char, test_answer2)

    print(f"Test 1: {result1[0]} correct out of {result1[1]}. The Incorrect characters are: {result1[2]}")
    print(f"Test 2: {result2[0]} correct out of {result2[1]}. The Incorrect characters are: {result2[2]}") 