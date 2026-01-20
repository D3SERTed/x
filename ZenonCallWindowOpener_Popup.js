__d("ZenonCallWindowOpener_Popup", ["UserAgent", "ZenonUserActionLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 1280,
        s = {
            LargeForGroup: {
                height: 772,
                width: 1100
            },
            LargeForP2P: {
                height: 720,
                width: 1280
            },
            Small: {
                height: 540,
                width: 960
            }
        },
        u = ["menubar=no", "location=no", "scrollbars=no", "status=no", "personalbar=no"],
        c = (function() {
            function t() {}
            var n = t.prototype;
            return n.openWindow = function(t) {
                var e = this.$1(t.joinContext),
                    n = this.$2(e),
                    a = n.left,
                    i = n.top;
                o("ZenonUserActionLogger").logCheckpoint({
                    checkpoint: "Opening_Popup: left=" + a + ",top=" + i + ",width=" + e.width + ",height=" + e.height
                });
                var l = r("UserAgent").isBrowser("Safari") ? window.location.hostname : "";
                return window.open(l, "", [].concat(u, ["height=" + e.height, "width=" + e.width, "left=" + a, "top=" + i]).join(","))
            }, n.$1 = function(n) {
                return screen && screen.width > e ? n.type === "link" || n.thread.type === 2 ? {
                    height: s.LargeForGroup.height,
                    width: s.LargeForGroup.width
                } : {
                    height: s.LargeForP2P.height,
                    width: s.LargeForP2P.width
                } : {
                    height: s.Small.height,
                    width: s.Small.width
                }
            }, n.$2 = function(t) {
                var e, n, r = t.height,
                    o = t.width;
                return {
                    left: Math.floor(window.innerWidth / 2 - o / 2 + ((e = window.screenLeft) != null ? e : window.screenX)),
                    top: Math.floor(window.innerHeight / 2 - r / 2 + ((n = window.screenTop) != null ? n : window.screenY))
                }
            }, t
        })();
    l.default = c
}), 98)