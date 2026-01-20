__d("PolarisVisibility", ["PolarisTimeSlice", "mixInEventEmitter"], (function(t, n, r, o, a, i) {
    "use strict";
    var e, l;
    document.hidden !== void 0 ? (e = "hidden", l = "visibilitychange") : document.mozHidden !== void 0 ? (e = "mozHidden", l = "mozvisibilitychange") : document.msHidden !== void 0 ? (e = "msHidden", l = "msvisibilitychange") : document.webkitHidden !== void 0 && (e = "webkitHidden", l = "webkitvisibilitychange");

    function s() {
        return e ? document[e] : !1
    }

    function u() {
        return document.addEventListener && l !== void 0
    }
    var c = {
        HIDDEN: "hidden",
        VISIBLE: "visible",
        isHidden: s,
        isSupported: u
    };
    n("mixInEventEmitter")(c, {
        hidden: !0,
        visible: !0
    }), u() && document.addEventListener(l, n("PolarisTimeSlice").guard(function() {
        c.emit(s() ? c.HIDDEN : c.VISIBLE)
    }, "visibility change")), a.exports = c
}), null)