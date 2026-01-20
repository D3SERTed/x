__d("ZenonCallWindowOpener_iFrame", ["ZenonUserActionLogger"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e() {}
        var t = e.prototype;
        return t.openWindow = function(t) {
            o("ZenonUserActionLogger").logCheckpoint({
                checkpoint: "Opening_iFrame"
            });
            var e = document.createElement("iframe");
            e.setAttribute("data-testid", "zenon-call-window"), e.frameBorder = "0", e.style.width = "100%", e.style.height = "100vh", e.style.position = "fixed", e.style.top = "0", e.style.left = "0", e.style.zIndex = "9999", document.body.appendChild(e);
            var n = e.contentWindow;
            return n
        }, e
    })();
    l.default = e
}), 98)