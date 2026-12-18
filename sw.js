// 휴대폰 시험 주소(GitHub Pages)용 서비스 워커: 잔해 신호 알림을 보여 주고, 알림을 누르면 게임 화면으로 돌아가요
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ('focus' in cs[i]) return cs[i].focus();
    return self.clients.openWindow ? self.clients.openWindow('./') : null;
  }));
});
