__d("StarterPackUtils", ["polarisGetAppPlatform"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        if (o("polarisGetAppPlatform").isIOS()) {
            var n;
            try {
                n = new URL(e)
            } catch (e) {
                return
            }
            n.searchParams.set("igspid", t), document.addEventListener("copy", function(e) {
                e.preventDefault();
                try {
                    e.clipboardData.setData("text/html", '<a href="' + n.toString() + '">www.instagram.com/starterpack</a>'), e.clipboardData.setData("text/plain", n.toString());
                    var t = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAACklEQVR42mMAAQAABQABoIJXOQAAAABJRU5ErkJggg==";
                    e.clipboardData.setData("image/png", t)
                } catch (e) {
                    return
                }
            }, {
                once: !0
            }), document.execCommand("copy")
        }
    }
    l.saveStarterPackToClipboard = e
}), 98)