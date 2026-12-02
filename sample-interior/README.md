# 샘플: 온결 스튜디오 (가상 인테리어 업체)

`site-skeleton/` 뼈대에 **가상 업체의 문구**와 **CSS로 만든 사진 자리**를 채운 완성 샘플입니다.
브랜드, 사람, 주소, 전화번호, 이메일은 모두 가상입니다(`.example` 주소, 02-1234-5678).

## 열어 보기
`index.html` 을 브라우저로 엽니다. 메뉴로 `work.html`, `about.html`, `process.html` 이동,
작업 카드를 누르면 `project.html`(프로젝트 상세 샘플 1개)로 이동합니다.

## 내 것으로 바꾸기
| 바꿀 것 | 방법 |
|---|---|
| 문구 | 각 `.html` 파일의 글을 직접 수정 |
| 색·글자 크기·여백 | `style.css`, `subpage.css` 맨 위 `:root` 변수 |
| 사진 | `<span class="ph"></span>` 또는 `<span class="ph2"></span>` 를 `<img src="..." alt="..." style="width:100%;height:100%;object-fit:cover;display:block">` 로 교체. 모두 바꾸면 `sample.css` 의 '사진 자리' 부분은 삭제해도 됩니다 |
| 로고 | `.logo-slot` 안의 글자 `온결` 을 로고 이미지로 교체 |
| 히어로 프로젝트 이름·링크 | `script.js` 맨 위 `S` 배열 |

레이아웃 수치의 근거는 `../site-skeleton/ANALYSIS.md` 를 보세요.
