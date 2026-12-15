# GH ARC — 기업 전용 마케팅 구독 랜딩페이지

지에이치아크의 B2B 영업을 위한 정적 반응형 웹사이트. 제조사·병의원에 우선 집중하며 월 100만원(VAT·광고비 별도)을 공개합니다. 내부 이용 한도와 상세 제작 단가는 공개하지 않고 상담에서 협의합니다.

## 로컬 미리보기
- 별도 빌드 필요 없음. index.html을 브라우저에서 열거나 `python3 -m http.server 8000` 실행 후 localhost:8000 접속.
- 로컬 미리보기와 GitHub Pages에서는 상담 제출이 차단됩니다. 실제 수신은 Netlify Forms 활성화 후 가능합니다.

## 무료 배포 및 상담 접수
1. https://app.netlify.com/ 에 로그인.
2. Add new project / Import an existing project → GitHub → winawon02/gharc 선택. 비공개 저장소 접근 권한 부여 필요.
3. Branch: main / Build command: 비워둠 / Publish directory: . (netlify.toml 설정).
4. Forms에서 Enable form detection을 활성화한 뒤 재배포. business-inquiry 양식이 검색되는지 확인.
5. Forms에서 새 제출 알림(실제 회사 담당 이메일)을 설정.
6. 공개 전에 개인정보 처리 관련 사항을 검토하고 실제 고지로 교체. 테스트 상담을 제출해 목록과 알림, thanks.html 이동 확인.
7. 도메인을 연결하거나 발급된 netlify.app 주소 사용.

Netlify의 현행 크레딧 기반 무료 요금제는 양식 접수 자체는 무료·무제한이나 배포/트래픽에는 별도 크레딧 한도가 있습니다. 레거시 요금제는 다를 수 있습니다. https://docs.netlify.com/manage/forms/usage-and-billing/

## 공개 전 확인 (필수)
- 현재 비공개 GitHub에 저장된 제작본이며, 실제 배포나 폼 접수 테스트는 아직 이루어지지 않았습니다.
- 개인정보 문구는 초안입니다. 담당 연락처, 위탁 처리 및 국외 이전 여부·대상·국가·목적·기간·방법·거부 방법 등 적용되는 고지/동의와 실제 보유 기간을 확정하세요. Netlify의 처리·보관 위치와 조건을 확인하고 운영 정책을 맞추세요.
- 사업자등록번호, 주소, 실제 회사 연락처 및 로고를 확인 후 푸터에 반영하세요. 현재 로고는 임시 타이포그래피 심볼입니다.
- 기존 공개 포트폴리오(https://github.com/winawon02/portfolio-2026)의 공개 이미지 4개를 참조합니다. 회사 공식 영업용 재사용 권한 및 고객사 동의를 확인하고 자체 호스팅으로 교체하는 것을 권장합니다.
- 고객 성과 수치나 재계약률, 보장 수치는 임의로 넣지 않았습니다.
- 상담 후 계약 범위, 제작 수량·수정 횟수·비용·의료광고 심의 책임 등 확정 필요. 내부 제공 한도는 웹페이지에 노출하지 않습니다.
- Google Forms 등으로 변경할 경우 index.html의 form 및 제출 흐름을 교체하세요.
