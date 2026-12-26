# skill-hub

[English](README.md) | 한국어

스킬을 모아두는 공간이다. 필요한 스킬만 골라 가져가서 쓴다.

## 스킬

| 분류 | 스킬 | 설명 |
|---|---|---|
| `writing` | [write-readme](writing/write-readme) | 저장소에 근거가 있는 섹션만 골라 영어 `README.md`와 한국어 `README_Ko.md`를 만든다. |
| `developement` | [setup-ralph](developement/setup-ralph) | 작업 에이전트가 task를 하나씩 만들고, 검토 에이전트가 task마다 목표에서 벗어났는지 검사하는 Ralph 루프를 세팅한다. |
| `ui` | [make-mockup](ui/make-mockup) | 정해진 부품 템플릿을 조립해 HTML 목업을 만든다. |

## 설치

필요한 스킬 폴더만 사용하는 도구의 스킬 폴더에 복사한다.

```bash
git clone https://github.com/Itch-Lab/skill-hub.git
cp -r skill-hub/writing/write-readme ~/.claude/skills/
```

| 도구 | 개인 | 프로젝트 |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.agents/skills/` | `.agents/skills/` |

## 사용법

스킬은 직접 호출할 때만 실행된다. 요청 내용이 맞아도 스스로 실행되지 않는다.

| 도구 | 호출 |
|---|---|
| Claude Code | `/write-readme` |
| Codex | `$write-readme` |

## 기여

스킬을 추가하는 방법:

1. 스킬 폴더를 분류 폴더(`writing/`, `developement/`, `ui/`) 안에 둔다.
2. `SKILL.md`에 `name`, `description`, `disable-model-invocation: true`를 적는다.
3. `agents/openai.yaml`을 만들고 `policy.allow_implicit_invocation: false`를 적는다.
4. description 첫 문장에 직접 호출했을 때만 사용한다고 적는다.
5. 두 README 파일의 표에 스킬을 추가한다.
