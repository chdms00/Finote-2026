# Finote (fiNote)

**Finance + Note** – 금융과 기록의 조합.
체크카드와 신용카드 소비를 한곳에 모아 보고, 가장 많이 쓴 카테고리의 세부 항목(어느 쇼핑몰, 어떤 음식)까지 분석하는 소비 분석 대시보드입니다.

- 웹앱 시연: https://claude.ai/artifact/3Qpuqu1QXacSuFAqjoHyJh
- 기획서: https://claude.ai/artifact/VLCaRh6QpAJfPCShFVJQBU
- 문서: [기획서](docs/plan.md) · [요구사항 정의서](docs/requirements.md) · [To-Do](docs/todo.md)

## 화면

| 메뉴 | 화면 제목 | 내용 |
| --- | --- | --- |
| 전체 소비 현황 | Good morning, Welcome to Finote. | 레이어드 카드 스택, 이번 달 통계, 6개월 추이, 카테고리 도넛 |
| 이 달의 소비 현황 | 이 달의 소비 현황 | 예산 사용률, 일별 소비, 큰 결제 |
| 소비 내역 관리 | 소비 내역 관리 | 기간·카드·카테고리·가맹점 필터, 내역 직접 추가 |
| 소비 데이터 분석 | 소비 분석 | 카테고리별 세부 항목 분석 (쇼핑몰별, 음식 종류별) |
| 소비 습관 리포트 | 리포트 | 한 줄 요약, 요일·시간대 지도, 지난달 비교, 제안 |

## 디자인

- 아이보리 `#FAF5EE` + 더스티 레드 `#B4585C` + 와인 `#7C3040`
- 선택된 사이드바 메뉴는 블루 `#3D5F8A`
- 라이트/다크 테마 자동 대응, 모바일 반응형

## 실행

빌드 없이 `index.html`을 브라우저로 열면 됩니다.

```bash
python3 -m http.server 8000
```

## 데이터

시연용 예시 데이터를 코드 안에서 생성합니다(2026-07 ~ 2026-12-12, 시드 고정). 직접 추가한 내역은 브라우저 `localStorage`(`finote.extra`)에 저장됩니다.

## 기술 스택

HTML, CSS, JavaScript (프레임워크·라이브러리 없음), SVG 차트 직접 구현, Google Fonts(Noto Sans KR, Fraunces)
