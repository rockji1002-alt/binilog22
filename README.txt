비니로그 웹앱 (폰 크롬 + PC 자동 동기화)

[1] GitHub Pages로 주소 만들기 (설치 필요 없음)
 1. github.com 로그인 > + > New repository > 이름 binilog > Public 으로 만들기
 2. uploading an existing file 로 이 폴더 안의 파일 전부(index.html, manifest.json, sw.js, 아이콘 2개)를 올리고 Commit
 3. 저장소의 Settings > Pages > Source: "Deploy from a branch", Branch: main / (root) > Save
 4. 1~3분 뒤 https://내아이디.github.io/binilog/ 주소가 생겨요 (Pages 화면 위쪽에 표시)

[2] Firebase에 이 주소 허용하기 (꼭 해야 로그인돼요)
 Firebase 콘솔 > Authentication > 설정 > 승인된 도메인 > 도메인 추가 > 내아이디.github.io

[3] 기록 보호하기 (저장소가 Public이라 꼭 해주세요)
 Firebase 콘솔 > Firestore Database > 규칙 탭에 firestore.rules 파일 내용을 붙여넣고 게시.
 (내 계정으로 로그인한 사람만 내 기록을 볼 수 있게 하는 규칙이에요)

[4] 폰에 앱처럼 설치
 폰 크롬에서 위 주소를 열고 메뉴(⋮) > "홈 화면에 추가" (또는 "앱 설치") > 열어서 구글 로그인
 PC도 같은 주소에서 같은 구글 계정으로 로그인하면 자동 동기화돼요.

* 다른 호스팅(Firebase Hosting)을 쓰고 싶으면 firebase.json 이 들어 있어요. 이 경우 Node와 firebase-tools 설치가 필요해요.
* 화면을 수정해서 다시 올리면, 앱을 한두 번 닫았다 열면 새 버전이 적용돼요.
