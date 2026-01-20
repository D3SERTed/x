__d("FB", ["DOMWrapper", "GlobalCallback", "JSSDKCssConfig", "Log", "dotAccess", "sdk.Content", "sdk.DOM", "sdk.ErrorHandling", "sdk.domReady"], function(u, t, n, r, o, a, i) {
    window.FB && window.FB.__buffer && (window.__buffer = d.extends({}, window.FB.__buffer));
    var e = window.FB = {};
    t = {}, r("Log").setLevel(0), r("GlobalCallback").setPrefix("FB.__globalCallbacks");
    var l = document.createElement("div");
    r("DOMWrapper").setRoot(l), n("sdk.domReady")(function() {
        r("Log").info("domReady"), r("sdk.Content").appendHidden(l), n("JSSDKCssConfig").rules && r("sdk.DOM").addCssRules(n("JSSDKCssConfig").rules, n("JSSDKCssConfig").components)
    });

    function s(e, t, r, o) {
        return n("sdk.ErrorHandling").guard(function() {
            function r(e) {
                return Array.isArray(e) ? e.map(r) : e && typeof e == "object" && e.__wrapped ? e.__wrapped : typeof e == "function" && /^function/.test(e.toString()) ? n("sdk.ErrorHandling").unguard(e) : e
            }
            var a = Array.prototype.slice.call(arguments).map(r),
                i = e.apply(o, a),
                l, u = !0;
            if (i && typeof i == "object") {
                l = Object.create(i), l.__wrapped = i;
                for (var c in i) {
                    var d = i[c];
                    typeof d != "function" || c === "constructor" || (u = !1, l[c] = s(d, t + ":" + c, c, i))
                }
            }
            return u && u ? i : l
        }, t)
    }

    function u(t, r) {
        var o = t ? n("dotAccess")(e, t, !0) : e;
        Object.keys(r).forEach(function(e) {
            var n = r[e];
            if (typeof n == "function") {
                var a = (t ? t + "." : "") + e;
                a = s(n, a, e, r), a && (o[e] = a)
            } else(typeof n == "object" || typeof n == "number") && (o[e] = n)
        })
    }
    c("Object", "assign", !1, t, {
        provide: u
    }), o = t, i.default = o
}, 98)