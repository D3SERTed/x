__d("RTWebCallWindowOpener", ["RTWebDropInUtils", "ZenonCallWindowOpener_Popup", "ZenonCallWindowOpener_iFrame", "gkx"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = (function() {
        function e() {
            this.$1 = r("gkx")("15312") ? new(r("ZenonCallWindowOpener_iFrame")) : new(r("ZenonCallWindowOpener_Popup"))
        }
        var t = e.prototype;
        return t.openWindow = function(t) {
            if (t.context.intent === "accept invite" && t.context.controllerParams.appMessages != null) {
                var e = o("RTWebDropInUtils").isDropInFromAppMessages(t.context.controllerParams.appMessages);
                if (e) return babelHelpers.extends({}, window, {
                    close: function() {
                        return null
                    }
                })
            }
            return this.$1.openWindow(t)
        }, e
    })();
    l.default = e
}), 98)