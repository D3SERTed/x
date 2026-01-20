__d("sdk.init-public", ["FB", "QueryString", "sdk.AppEvents", "sdk.ErrorHandling", "sdk.Event", "sdk.Frictionless", "sdk.XD", "sdk.init"], function(e, t, n, r, o, a, i) {
    "use strict";

    function e() {
        t("sdk.XD"), t("sdk.AppEvents"), t("sdk.Frictionless"), window.setTimeout(function() {
            var e = /(connect\.facebook\.net|\.facebook\.com\/assets.php|\.facebook\.net\/assets.php).*?#(.*)/;
            c("Array", "from", !1, window.document.getElementsByTagName("script")).forEach(function(t) {
                if (t.src && (t = e.exec(t.src), t)) {
                    var r = {};
                    t = n("QueryString").decode(t[2]);
                    for (var o in t)
                        if (Object.prototype.hasOwnProperty.call(t, o)) {
                            var a = t[o];
                            a === "0" ? r[o] = 0 : r[o] = a
                        } n("sdk.init")(r)
                }
            }), window.fbAsyncInit && !window.fbAsyncInit.hasRun && (r("sdk.Event").fire("init:asyncstart"), window.fbAsyncInit.hasRun = !0, n("sdk.ErrorHandling").unguard(window.fbAsyncInit)())
        }, 0), n("FB").provide("", {
            init: n("sdk.init")
        }), r("sdk.Event").subscribe("init:post", function() {
            window.__buffer !== void 0 && window.__buffer.replay()
        }), window.setTimeout(function() {
            window.__buffer && window.__buffer.opts && n("sdk.init")(window.__buffer.opts)
        }, 0)
    }
    o = {
        initialize: e
    }, a = o, i.default = a
}, 98)