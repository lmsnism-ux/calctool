# 계산기툴 (toolsites 2호)

연봉 실수령액·대출 이자·만 나이·BMI 등 자주 쓰는 계산기 모음. 정적 웹사이트.
모든 계산은 방문자 브라우저 안에서 이루어진다(입력값 서버 전송 없음 → 서버 비용 0원).

## 구조

```
index.html       메인 (계산기 허브)
salary.html      연봉 실수령액 — 2026년 4대보험·세율 반영
wage.html        시급·주휴수당 — 2026 최저시급 10,320원
loan.html        대출 이자 (원리금균등/원금균등/만기일시)
severance.html   퇴직금 (평균임금 기준)
age.html         만 나이
dday.html        D-day·날짜 계산
pyeong.html      평수 변환 (평 ↔ ㎡)
bmi.html         BMI (체질량지수)
about.html       사이트 소개 (문의: msnism@kakao.com)
privacy.html     개인정보처리방침 (애드센스 대비, AdSense 쿠키 고지 포함)
404.html         Cloudflare Pages가 자동 사용
css/style.css    공통 스타일 (1호 이미지툴 기반, 초록 테마)
js/calc.js       공통 헬퍼 (천단위 콤마, 통화 포맷)
sitemap.xml / robots.txt / favicon.svg
```

## 2026년 기준 요율 (salary/severance/wage에 반영)

- 국민연금 4.75% (기준소득월액 상한 637만, 하한 40만)
- 건강보험 3.595% · 장기요양 = 건강보험료 × 12.95% · 고용보험 0.9%
- 소득세: 근로소득공제 → 과세표준 → 누진세율(6~45%) → 근로소득세액공제 → 지방소득세 10%
- 최저시급 10,320원 (월 209시간 2,156,880원)

## 운영

- 프로덕션: https://calctool.pages.dev (Cloudflare Pages, 프로젝트명 calctool)
- 저장소: https://github.com/lmsnism-ux/calctool
- 배포: `wrangler pages deploy . --project-name calctool --branch main`
- 로컬: `python3 -m http.server 4174` (확장자 없는 주소는 Cloudflare Pages에서만 동작)

## 면책

모든 계산기는 참고용 예상치. 법적·세무적·의학적 효력 없음.
