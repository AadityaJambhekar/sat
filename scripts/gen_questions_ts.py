import json

data = json.load(open('/tmp/ocr/questions_final.json', encoding='utf-8'))
images = json.load(open('/tmp/ocr/question_images.json', encoding='utf-8'))


def esc(s):
    return (s.replace('\\', '\\\\')
             .replace('`', '\\`')
             .replace('${', '\\${'))


lines = []
lines.append("import type { Question } from '../types'")
lines.append('')
lines.append('// Sourced from the official College Board Question Bank export (Hard difficulty, SAT Math).')
lines.append('// `images` are cropped page images from the original PDF, showing the question exactly as')
lines.append('// typeset (through the answer choices, cropped before the correct answer / rationale).')
lines.append('export const questions: Question[] = [')

missing_images = 0
for q in data:
    lines.append('  {')
    lines.append(f"    id: '{q['id']}',")
    lines.append(f"    type: '{q['type']}',")
    lines.append(f"    topic: '{q['topic']}',")
    lines.append(f"    difficulty: '{q['difficulty']}',")
    if q.get('standardIds'):
        ids_str = ', '.join(f"'{s}'" for s in q['standardIds'])
        lines.append(f'    standardIds: [{ids_str}],')
    img_list = images.get(q['id'], [])
    if not img_list:
        missing_images += 1
    if img_list:
        urls = ', '.join(f"'{u}'" for u in img_list)
        lines.append(f'    images: [{urls}],')
    lines.append(f"    prompt: `{esc(q['prompt'])}`,")
    if q['type'] == 'mcq':
        lines.append('    choices: [')
        for c in q['choices']:
            lines.append(f'      `{esc(c)}`,')
        lines.append('    ],')
        lines.append(f"    answerIndex: {q['answerIndex']},")
    else:
        lines.append(f"    correctAnswer: `{esc(q['correctAnswer'])}`,")
    lines.append(f"    rationale: `{esc(q['rationale'])}`,")
    lines.append('  },')

lines.append(']')

out = '\n'.join(lines)
with open('/home/user/sat/src/data/questions.ts', 'w', encoding='utf-8') as f:
    f.write(out)
print('wrote', len(data), 'questions,', missing_images, 'missing images,', len(out), 'bytes')
