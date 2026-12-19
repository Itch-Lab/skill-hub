# 섹션 카탈로그

유명 오픈소스·서비스 README와 README 가이드를 분석해 정리했다.

## 1. 고르는 방법과 배치

- 섹션마다 "넣는 조건"을 보고, 이 저장소에 근거가 있는 섹션만 고른다.
- 고른 섹션은 이 파일의 순서대로 배치한다. 프로젝트에 더 자연스러운 순서가 있으면 바꿔도 된다.
- 위에서 아래로: 정체(헤더) → 가치(Features) → 바로 실행(Quick Start) → 상세(설치·사용·설정) → 개발자용 → 기여·라이선스.
- 처음 화면 안에 "무엇인지, 누구를 위한 것인지, 어떻게 바로 써 보는지"가 다 보여야 한다.
- License는 항상 마지막이다.
- 목차(Table of Contents)는 README가 100줄을 넘을 때만 넣는다. 목차는 모든 `##` 제목을 링크한다.
- 같은 내용을 두 섹션에 반복하지 않는다. Quick Start와 Installation이 겹치면 Quick Start만 남긴다.

## 2. 헤더 영역

`#` 제목부터 첫 `##` 섹션 전까지다. 이 영역의 요소에는 `##` 제목을 붙이지 않는다. 순서는 `assets/template.md`를 따른다.

### Logo / Banner
- 넣는 조건: 저장소 안에 로고·배너 이미지가 있을 때만
- 적을 내용: 가운데 정렬 이미지. 라이트·다크 이미지가 둘 다 있으면 `<picture>`로 테마별 이미지를 지정한다.
- 하지 말 것: 외부 URL 이미지나 만들어 낸 이미지를 쓰지 않는다.
- 참고: Supabase, Excalidraw, Transformers

### Title
- 항상 넣는다. 저장소·패키지 이름과 같게 쓴다. 다르면 tagline이나 Overview에서 관계를 밝힌다.

### Language Switcher
- 항상 넣는다. `references/korean.md`를 따른다.

### Badges
- 넣는 조건: 항상. 언어·핵심 프레임워크·핵심 도구 3~6개. `LICENSE`, CI 설정, 배포된 패키지가 있으면 해당 배지를 더할 수 있다. stars 같은 장식용 배지는 넣지 않는다.
- 버전: 매니페스트에서 읽는다 (`package.json`, `pyproject.toml`, `requirements.txt`, Unity `ProjectSettings/ProjectVersion.txt`·`Packages/manifest.json` 등). 못 찾으면 버전 없이 이름만 단다.
- 형식: shields.io 정적 배지, 한 줄에 하나. URL 안에서 `-`→`--`, `_`→`__`, 공백→`%20`, `+`→`%2B`로 바꾼다.
  ```markdown
  ![Python](https://img.shields.io/badge/Python-3.10-3776AB?logo=python&logoColor=white)
  ```

### Tagline
- 항상 넣는다. 한 문장, 120자 이내. 무엇이고 누구를 위한 것인지 쓴다.
- 패키지 매니저의 description이나 GitHub 저장소 설명이 있으면 그것과 맞춘다.
- 좋음: `An extremely fast Python package and project manager, written in Rust.` (uv)
- 나쁨: `The best and most powerful tool ever.` (내용 없는 홍보)

### Links Bar
- 넣는 조건: 문서 사이트, 라이브 데모, 웹사이트 중 둘 이상이 있을 때
- 적을 내용: `[Docs](...) · [Demo](...) · [Website](...)` 한 줄
- 참고: Excalidraw, Zod

### Visual
- 넣는 조건: UI가 있는 앱·게임·CLI이고, 저장소 안에 스크린샷·GIF·영상이 있을 때
- 적을 내용: 대표 화면 하나. 동작이 중요하면 GIF. 이미지에는 무엇을 보여주는지 설명하는 alt 텍스트를 단다.
- 없으면: 자리표시를 남기지 않고 빼며, 전달 메시지에 "스크린샷이 있으면 좋음"을 적는다.
- 참고: Immich(대표 스크린샷), fzf(터미널 미리보기), uv(벤치마크 차트)

## 3. 본문 섹션

제목은 영어 표준 이름을 쓴다. 괄호 안은 같은 뜻으로 쓰이는 다른 이름이다.

### Overview (About)
- 넣는 조건: tagline 한 줄로 목적·배경이 충분히 설명되지 않을 때
- 적을 내용: 2~4문장. 어떤 문제를 풀고, 왜 만들었고, 기존 방식과 무엇이 다른지.
- 하지 말 것: Features와 같은 내용을 반복하지 않는다.

### Features (Highlights, Key Capabilities)
- 넣는 조건: 기능이 둘 이상일 때
- 적을 내용: 3~7개 bullet. 각 항목은 굵은 이름 + 한 줄 설명. 사용자가 얻는 결과로 쓴다.
- 근거: 코드·문서에서 실제로 확인된 기능만
- 좋음: `**Hot reload** — Changes to scenes apply without restarting the editor.`
- 나쁨: `Uses the Observer pattern in EventBus.cs` (내부 구현)
- 참고: n8n, uv, Zod

### Demo
- 넣는 조건: 접속 가능한 라이브 데모나 데모 영상 링크가 있을 때
- 적을 내용: 데모 URL과 무엇을 해 볼 수 있는지 한 줄
- 하지 말 것: 공개용으로 확인되지 않은 계정 정보는 쓰지 않는다.
- 참고: Immich

### Quick Start (Getting Started)
- 넣는 조건: 실행하거나 호출할 수 있는 프로젝트 전부
- 적을 내용: 처음 보는 사람이 가장 빨리 결과를 보는 경로. 명령 1~3개와 기대 결과(접속 URL, 출력 예시).
  - 앱: 한 줄 설치 스크립트나 `docker run` + 접속 주소
  - 라이브러리: 설치 명령 + 5~15줄 최소 예제 + 출력
  - ML: 설치 + 추론 예제
- 근거: 실행 스크립트, `docker-compose.yml`, 예제 코드
- 참고: n8n(Docker 한 줄 + 접속 URL), Excalidraw(설치 + React 예제), Transformers("Try a model")

### Requirements (Prerequisites)
- 넣는 조건: 설치 전에 사용자가 직접 준비해야 할 것이 있을 때
- 적을 내용: 런타임과 버전, OS, 하드웨어(GPU·메모리), 외부 서비스(DB, API 키)
- 근거: `engines`, `requires-python`, `.nvmrc`, `.python-version`, `ProjectVersion.txt`, Dockerfile
- 하지 말 것: 배지와 똑같은 내용만 반복할 거면 넣지 않는다. 배지에 없는 조건(OS, GPU, 외부 서비스)이 있을 때만 쓴다.

### Installation
- 넣는 조건: Quick Start 외의 설치 방법이 있거나, 설치가 여러 단계일 때
- 적을 내용: 순서대로 실행할 명령. OS나 패키지 매니저마다 다르면 하위 제목(`### macOS`, `### Windows`)으로 나눈다.
- 설치 방법이 많으면 대표 1~2개만 쓰고 나머지는 문서로 링크한다.
- 참고: GitHub CLI(OS별 하위 절), uv(Unix·Windows 한 줄씩)

### Getting Started (Unity·게임)
- 넣는 조건: Unity·게임 프로젝트
- 적을 내용: Unity Hub에서 여는 방법, 필요한 Unity 버전, 처음 열 씬 경로, Play 버튼 이후 기대 동작

### Usage
- 넣는 조건: 설치 후 사용 방법이 Quick Start보다 넓을 때
- 적을 내용: 대표 사용 사례 2~4개. 사례마다 짧은 설명 + 코드나 명령 + 결과.
  - CLI: 명령과 출력 예시
  - 라이브러리: import 예제. 결과는 주석(`# =>`)으로 보여준다.
- 참고: Pydantic(출력을 주석으로), uv(콘솔 기록)

### Controls (Unity·게임)
- 넣는 조건: 사용자가 직접 조작하는 게임·시뮬레이션
- 적을 내용: 키·버튼과 동작을 표로

### Examples
- 넣는 조건: `examples/` 폴더처럼 예제가 여러 개 있을 때
- 적을 내용: 예제 목록과 각 한 줄 설명, 링크

### Configuration
- 넣는 조건: 환경 변수, 설정 파일, 실행 옵션이 있을 때
- 적을 내용: 표 (이름 · 설명 · 기본값 · 필수 여부). 설정 파일이면 경로와 최소 예시.
- 근거: `.env.example`, 설정 로더 코드, CLI 도움말
- 하지 말 것: 실제 비밀 값을 쓰지 않는다. 예시는 자리표시로.

### API
- 넣는 조건: 라이브러리·SDK, 또는 외부에서 호출하는 HTTP API가 있을 때
- 적을 내용: 주요 공개 함수·엔드포인트 요약. 많으면 API 문서로 링크한다.
- 참고: Ollama(REST API curl 예시 + 언어별 클라이언트)

### Training (ML·Unity ML-Agents)
- 넣는 조건: 학습 코드가 있을 때
- 적을 내용: 학습 실행 명령, 설정 파일 위치, 결과물 저장 위치

### Results (Benchmarks, Models)
- 넣는 조건: 실제 측정 결과나 배포 모델이 있을 때
- 적을 내용: 표. 측정 환경(하드웨어, 데이터셋)을 함께 적는다.
- 근거: 실제 로그·결과 파일. 측정값이 없으면 넣지 않는다.
- 참고: Ultralytics(모델별 성능표 + 측정 하드웨어), ripgrep(벤치마크 표)

### Architecture (How It Works)
- 넣는 조건: 구성 요소가 여럿인 서비스, 데이터가 여러 단계를 거치는 시스템
- 적을 내용: 구성도 하나 + 구성 요소별 한 줄 설명. 그림은 SKILL.md의 그림 규칙을 따른다.
- 참고: Supabase(구성도 + 구성 요소별 bullet)

### Project Structure
- 넣는 조건: 모노레포, 연구·Unity 저장소처럼 파일 위치를 알아야 쓸 수 있을 때
- 적을 내용: 주요 폴더만 담은 트리와 한 줄 설명. 모든 파일을 나열하지 않는다.

### Development (Building from Source)
- 넣는 조건: 기여자나 팀원이 로컬에서 개발·빌드·테스트해야 할 때
- 적을 내용: 개발 환경 준비, 빌드 명령, 테스트 명령. 길면 `CONTRIBUTING.md`로 보낸다.
- 참고: ripgrep(Building, Running tests)

### Deployment
- 넣는 조건: 배포 스크립트나 배포 설정(Dockerfile, CI 배포 단계)이 있을 때
- 적을 내용: 배포 방법 요약과 상세 문서 링크

### Documentation
- 넣는 조건: 외부 문서 사이트나 `docs/` 폴더가 있을 때
- 적을 내용: 주요 문서 링크 목록
- 참고: Excalidraw, Ollama

### FAQ (Troubleshooting)
- 넣는 조건: 반복되는 질문·오류가 실제로 확인될 때 (이슈, 기존 문서, 사용자 제공)
- 하지 말 것: 예상 질문을 지어내지 않는다.

### Roadmap (Project Status)
- 넣는 조건: 사용자나 저장소 문서가 계획·상태를 알려줬을 때만

### Comparison
- 넣는 조건: 대안 도구와의 차이를 사용자가 제공하거나 문서에 근거가 있을 때
- 참고: ripgrep("Why shouldn't I use ripgrep?"는 질문형이라 쓰지 않고 `Comparison`으로), GitHub CLI(Comparison with hub)

### Citation
- 넣는 조건: 논문이 있거나 `CITATION.cff`가 있을 때
- 적을 내용: BibTeX 코드 블록
- 참고: Transformers

### Contributing
- 넣는 조건: 외부 기여를 받거나 `CONTRIBUTING.md`가 있을 때
- 적을 내용: 기여 방법 한두 줄과 `CONTRIBUTING.md` 링크. 팀 내부 저장소면 브랜치·PR 규칙 한두 줄.

### Support (Community, Contact)
- 넣는 조건: 질문 채널(이슈, 포럼, Discord, 메일)이 정해져 있을 때
- 적을 내용: 채널과 각 채널의 용도

### Security
- 넣는 조건: `SECURITY.md`가 있을 때
- 적을 내용: 취약점 신고 방법 링크

### Acknowledgements (Credits)
- 넣는 조건: 기반으로 삼은 프로젝트, 데이터셋, 도움받은 사람이 있을 때

### License
- 넣는 조건: `LICENSE` 파일이 있을 때. 항상 마지막.
- 적을 내용: 라이선스 이름과 `LICENSE` 링크 한 줄
- 없으면: 쓰지 않고 전달 메시지에 "LICENSE 파일 없음"을 알린다. 라이선스를 추측하지 않는다.
