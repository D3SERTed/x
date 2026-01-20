__d("PolarisBanzaiAdapter", ["PHPQuerySerializer", "PolarisBanzaiAdapterEventHelper", "PolarisBanzaiConfig", "PolarisBanzaiConstants", "PolarisBanzaiUtils", "PolarisInstajax", "PolarisPigeonLogger", "PolarisVisibility", "Promise", "dangerous_DO_NOT_USE_buildIGRequestUrl"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = [],
        c = {},
        d = "/ajax/bz?__d=dis",
        m = function(t) {
            return t.addEventListener("readystatechange", function() {
                if (t.readyState >= 4) {
                    var e = u.indexOf(t);
                    e >= 0 && u.splice(e, 1)
                }
            }), u.push(t)
        },
        p = {
            _classifyEvents: function(t) {
                var e = [],
                    n = [];
                for (var r of t) {
                    var o = [];
                    for (var a of r.posts) switch (a[0]) {
                        case "pigeon":
                            e.push(a[1]);
                            break;
                        default: {
                            o.push(a);
                            break
                        }
                    }
                    o.length > 0 && n.push(babelHelpers.extends({}, r, {
                        posts: o
                    }))
                }
                return {
                    bzPayload: n,
                    pigeonEvents: e
                }
            },
            cleanup: function() {
                for (var e of u) e.readyState < 4 && e.abort();
                u.splice(0, u.length)
            },
            inform: function(t) {
                (c[t] || []).forEach(function(e) {
                    return e()
                })
            },
            readyToSend: function() {
                return navigator.onLine
            },
            send: function(t, r, a, i) {
                i === void 0 && (i = !1);
                var e = [],
                    l = p._classifyEvents(t),
                    u = l.bzPayload,
                    c = l.pigeonEvents;
                c.length > 0 && e.push(o("PolarisPigeonLogger").send(c, {
                    referenceToXhr: m,
                    timeout: o("PolarisBanzaiConfig").SEND_TIMEOUT
                })), u.length > 0 && e.push(o("PolarisInstajax").post_UNTYPED(d, {
                    q: JSON.stringify(u),
                    ts: Date.now()
                }, {
                    dataType: "post",
                    omitLanguageParam: !0,
                    timeout: o("PolarisBanzaiConfig").SEND_TIMEOUT
                }, m)), (s || (s = n("Promise"))).all(e).then(function() {
                    r(), i || p.inform(o("PolarisBanzaiConstants").OK)
                }).catch(function(e) {
                    a(e.statusCode), i || p.inform(o("PolarisBanzaiConstants").ERROR)
                })
            },
            sendWithBeacon: function(n) {
                var t = !0,
                    a = p._classifyEvents(n),
                    i = a.bzPayload,
                    l = a.pigeonEvents;
                return l.length > 0 && (t = o("PolarisPigeonLogger").sendWithBeacon(l) && t), i.length > 0 && (t = window.navigator.sendBeacon(r("dangerous_DO_NOT_USE_buildIGRequestUrl")(d), new Blob([(e || (e = r("PHPQuerySerializer"))).serialize({
                    q: JSON.stringify(i),
                    ts: String(Date.now())
                })], {
                    type: "application/x-www-form-urlencoded"
                })) && t), t
            },
            setHooks: function(t, a) {
                r("PolarisVisibility").addListener("hidden", t), r("PolarisVisibility").addListener("visible", a), o("PolarisBanzaiAdapterEventHelper").add(window, "pagehide", t), o("PolarisBanzaiAdapterEventHelper").add(window, "pageshow", a), o("PolarisBanzaiUtils").isDocumentFullyLoaded() && (s || (s = n("Promise"))).resolve().then(a), o("PolarisBanzaiAdapterEventHelper").add(window, "blur", t), o("PolarisBanzaiAdapterEventHelper").add(window, "focus", a)
            },
            setUnloadHook: function(t) {
                o("PolarisBanzaiAdapterEventHelper").add(window, "unload", t)
            },
            subscribe: function(t, n) {
                c[t] || (c[t] = []), c[t].push(n)
            }
        };
    p.subscribe(o("PolarisBanzaiConstants").STORE, o("PolarisPigeonLogger").store);
    var _ = p;
    l.default = _
}), 98)