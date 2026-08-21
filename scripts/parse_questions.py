import json
import re
import unicodedata

def load_blocks(path):
    text = open(path, encoding='utf-8').read()
    text = text.replace('\f', '\n')
    ids = list(re.finditer(r'Question ID:\s*([0-9a-fA-F]{4,})', text))
    blocks = []
    for i, m in enumerate(ids):
        start = m.start()
        end = ids[i + 1].start() if i + 1 < len(ids) else len(text)
        blocks.append((m.group(1), text[start:end]))
    return blocks


def clean(s: str) -> str:
    s = unicodedata.normalize('NFKC', s)
    # collapse excessive blank lines
    s = re.sub(r'[ \t]+\n', '\n', s)
    s = re.sub(r'\n{3,}', '\n\n', s)
    s = re.sub(r'[ \t]{2,}', ' ', s)
    return s.strip()


def classify_topic(meta_blob: str) -> str:
    b = meta_blob
    if re.search(r'Data Analysis|Problem.?Solving', b, re.I):
        return 'data-analysis'
    if re.search(r'Advanced Math', b, re.I):
        return 'advanced-math'
    if re.search(r'Geometry|Trigonometry', b, re.I):
        return 'geometry-trig'
    if re.search(r'Algebra', b, re.I):
        return 'algebra'
    return 'algebra'


def classify_difficulty(meta_blob: str) -> str:
    if re.search(r'\bHard\b', meta_blob):
        return 'hard'
    if re.search(r'\bMedium\b', meta_blob):
        return 'medium'
    if re.search(r'\bEasy\b', meta_blob):
        return 'easy'
    return 'hard'


def extract_standard_ids(meta_blob: str):
    return sorted(set(re.findall(r'\b[A-Z]{1,2}-[A-Z]{2,4}\.\d+\b', meta_blob)))


def split_choices(choices_blob: str):
    # OCR sometimes misreads "D." as "b." (glyph confusion), which would collide
    # with the real B choice if we keyed by the detected letter. Since choices
    # always appear in A, B, C, D order, split positionally instead of trusting
    # the OCR'd letter identity.
    parts = re.split(r'\n\s*[A-Da-d]\.?\s?', '\n' + choices_blob)
    segments = [clean(re.sub(r'^[A-Da-d]\s+', '', p)) for p in parts[1:]]
    segments = [s for s in segments if s]
    choice_map = {}
    if len(segments) == 4:
        for letter, text in zip('ABCD', segments):
            choice_map[letter] = text
    return choice_map


def parse_block(qid: str, block: str, source: str):
    q_marker = re.search(r'\n\s*Question\s*\n', block)
    if not q_marker:
        return None, 'no-question-marker'
    meta_blob = block[:q_marker.start()]
    rest = block[q_marker.end():]

    topic = classify_topic(meta_blob)
    difficulty = classify_difficulty(meta_blob)
    standard_ids = extract_standard_ids(meta_blob)

    rationale_marker = re.search(r'\n\s*Rationale\s*\n', rest)
    if not rationale_marker:
        return None, 'no-rationale-marker'
    head = rest[:rationale_marker.start()]
    rationale = clean(rest[rationale_marker.end():])
    if not rationale:
        return None, 'empty-rationale'

    answer_marker = re.search(r'\n\s*Answer\s*\n', head)
    correct_marker = re.search(r'Correct Answer:', head)

    if answer_marker and (not correct_marker or answer_marker.start() < correct_marker.start()):
        body = head[:answer_marker.start()]
        after_answer = head[answer_marker.end():]
        correct_marker2 = re.search(r'Correct Answer:', after_answer)
        choices_blob = after_answer[:correct_marker2.start()] if correct_marker2 else after_answer
        choice_map = split_choices(choices_blob)

        correct_letter = None
        if correct_marker2:
            correct_line = after_answer[correct_marker2.end():].strip()
            m = re.search(r'\b([A-D])\b', correct_line)
            if m:
                correct_letter = m.group(1)
        if not correct_letter:
            m = re.search(r'Choice\s+([A-D])\s+is correct', rationale, re.I)
            if m:
                correct_letter = m.group(1)

        if len(choice_map) < 4 or not all(k in choice_map for k in 'ABCD') or not correct_letter:
            return None, f'bad-choices:{sorted(choice_map.keys())},letter={correct_letter}'

        return {
            'id': qid,
            'source': source,
            'type': 'mcq',
            'topic': topic,
            'difficulty': difficulty,
            'standardIds': standard_ids,
            'prompt': clean(body),
            'choices': [choice_map['A'], choice_map['B'], choice_map['C'], choice_map['D']],
            'answerIndex': 'ABCD'.index(correct_letter),
            'rationale': rationale,
        }, None
    else:
        # grid-in (student-produced response)
        if correct_marker:
            body = head[:correct_marker.start()]
            correct_value = head[correct_marker.end():].strip()
            correct_value = re.sub(r'\s+', ' ', correct_value).strip(' .')
        else:
            body = head
            correct_value = ''

        if not correct_value:
            m = re.search(r'correct answer is\s+([^\n,]+?)(?:\.(?!\d)|,|\n|$)', rationale, re.I)
            if m:
                correct_value = m.group(1).strip().strip(' .')

        if not correct_value:
            return None, 'empty-correct-value'
        correct_value = re.sub(r'\beither\b', '', correct_value, flags=re.I)
        alt_values = [v.strip() for v in re.split(r',|\bor\b', correct_value) if v.strip()]
        num_pat = re.compile(r'-?\d+(\.\d+)?|-?\.\d+|-?\d+/\d+')
        if not alt_values or not all(num_pat.fullmatch(v.replace(' ', '')) for v in alt_values):
            return None, f'non-numeric-answer:{correct_value!r}'
        correct_value = ','.join(alt_values)

        return {
            'id': qid,
            'source': source,
            'type': 'gridin',
            'topic': topic,
            'difficulty': difficulty,
            'standardIds': standard_ids,
            'prompt': clean(body),
            'correctAnswer': correct_value,
            'rationale': rationale,
        }, None


def main():
    all_results = []
    failures = []
    for source, path in [('part1', '/tmp/ocr/part1_full.txt'), ('part2', '/tmp/ocr/part2_full.txt')]:
        blocks = load_blocks(path)
        for qid, block in blocks:
            parsed, err = parse_block(qid, block, source)
            if parsed:
                all_results.append(parsed)
            else:
                failures.append((source, qid, err))

    print(f'Parsed: {len(all_results)}')
    print(f'Failed: {len(failures)}')
    for f in failures[:40]:
        print(' FAIL', f)

    by_topic = {}
    by_type = {}
    for q in all_results:
        by_topic[q['topic']] = by_topic.get(q['topic'], 0) + 1
        by_type[q['type']] = by_type.get(q['type'], 0) + 1
    print('By topic:', by_topic)
    print('By type:', by_type)

    with open('/tmp/ocr/questions.json', 'w', encoding='utf-8') as f:
        json.dump(all_results, f, ensure_ascii=False, indent=2)

    with open('/tmp/ocr/failures.json', 'w', encoding='utf-8') as f:
        json.dump(failures, f, ensure_ascii=False, indent=2)


if __name__ == '__main__':
    main()
