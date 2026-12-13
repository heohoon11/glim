// 글림 PROGRAM 메뉴: 다른 프로그램 링크를 지금 접속한 주소(localhost·같은 와이파이의 IP)에 맞춰 바꾼다.
// 인스턴트 한글 = 5173, 세벌식 메이커 = 5174 (.claude/launch.json 과 같은 포트).
for (const a of document.querySelectorAll('a[data-glim-port]')) {
  a.href = `${location.protocol}//${location.hostname}:${a.dataset.glimPort}/`;
}
