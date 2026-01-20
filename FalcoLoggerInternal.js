__d("FalcoLoggerInternal", ["AnalyticsCoreData", "FBLogger", "FalcoConsentChecker", "FalcoLoggerInternalState", "FalcoUtils", "Promise", "Random", "ServerTime", "WebSession", "justknobx", "performanceAbsoluteNow"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = o("FalcoUtils").getTaggedBitmap(0),
        d = o("FalcoUtils").getTaggedBitmap(37),
        m = 500 * 1024 * .6,
        p = {};

    function _() {
        try {
            var e;
            if (r("justknobx")._("1276") && window.self !== window.top && (e = window.top) != null && e.require) {
                var t = window.top.require("FalcoLoggerInternalState");
                if (t != null) return r("FBLogger")("falco", "iframe_handling").warn("Successfully delegated internal state to top frame"), t.getInstance()
            }
        } catch (e) {}
        return r("FalcoLoggerInternalState").getInstance()
    }
    var f = _();

    function g(e, t, n) {
        var a = r("Random").coinflip(t.r);
        if (!a) return o("FalcoUtils").bumpODSMetrics(n, "event.filters.sampling", 1), !1;
        var i = t.c;
        if (i != null && (s || (s = r("AnalyticsCoreData"))).consents != null) {
            var l = h(i, (s || (s = r("AnalyticsCoreData"))).consents, e);
            if (!l) return o("FalcoUtils").bumpODSMetrics(n, "event.filters.consent", 1), !1
        }
        return !0
    }

    function h(e, t, n) {
        var o = p[e];
        return o == null && (o = p[e] = JSON.parse(e)), r("FalcoConsentChecker")(t, n, o, o[0])
    }

    function y() {
        return (u || (u = r("performanceAbsoluteNow")))() - o("ServerTime").getOffsetMillis()
    }

    function C(e, t, n, o, a, i) {
        if ((s || (s = r("AnalyticsCoreData"))).enable_observer) {
            var l = babelHelpers.extends({
                name: e,
                time: t,
                sampled: n,
                getData: a,
                policy: o
            }, i && {
                getPrivacyContext: i
            });
            L.emit("event", l)
        }
    }

    function b(e, t, n, a, i, l) {
        var u = JSON.stringify(i);
        if (u.length > m) {
            o("FalcoUtils").bumpODSMetrics(e, "event.filters.exceeded_size", 1), r("FBLogger")("falco", "oversized_message:" + e).warn('Dropping event "%s" due to exceeding the max size %s at %s', e, m, u.length);
            return
        }
        var p = o("FalcoUtils").xorBitmap([0, 0], c);
        p = o("FalcoUtils").xorBitmap(p, d);
        var _ = {
            name: e,
            policy: t,
            time: n,
            extra: u,
            privacyContext: a,
            tags: p,
            sessionId: o("WebSession").getId(),
            deviceId: (s || (s = r("AnalyticsCoreData"))).device_id,
            appVersion: s.app_version
        };
        l.wrapAndEnqueueItem(_), o("FalcoUtils").bumpODSMetrics(e, "event.captured", 1)
    }

    function v(e, t, n, r, a) {
        try {
            var i = y();
            o("FalcoUtils").bumpODSMetrics(e, "event.logged", 1);
            var l = g(i, t, e);
            if (l) {
                var s = r(),
                    u = n && n();
                b(e, t, i, u, s, a)
            }
            C(e, i, l, t, r, n)
        } catch (e) {
            R(e)
        }
    }

    function S(t, r, a, i, l) {
        try {
            var s = y();
            o("FalcoUtils").bumpODSMetrics(t, "event.logged", 1);
            var u = g(s, r, t);
            if (u) {
                var c = i(),
                    d = (e || (e = n("Promise"))).resolve(a && a());
                return e.all([c, d]).then(function(e) {
                    var n = e[0],
                        o = e[1];
                    b(t, r, s, o, n, l), C(t, s, u, r, function() {
                        return n
                    }, o && function() {
                        return o
                    })
                })
            } else return C(t, s, u, r, i, a), (e || (e = n("Promise"))).resolve()
        } catch (t) {
            return (e || (e = n("Promise"))).reject(t)
        }
    }

    function R(e) {
        var t = r("FBLogger")("falco");
        e instanceof Error ? t.catching(e).warn("Error while attempting to log to Falco") : t.warn("Caught non-error while attempting to log to Falco: %s", JSON.stringify(e))
    }
    var L = f.observable;

    function E(e, t) {
        var n = f.logQueue,
            r = f.logImmediatelyQueue,
            o = f.logCriticalQueue;
        return {
            log: function(o, a) {
                v(e, t, a, o, n)
            },
            logAsync: function(o, a) {
                S(e, t, a, o, n).catch(R)
            },
            logImmediately: function(o, a) {
                v(e, t, a, o, r)
            },
            logCritical: function(r, a) {
                v(e, t, a, r, o)
            },
            logRealtimeEvent: function(r, a) {
                v(e, t, a, r, o)
            }
        }
    }
    l.observable = L, l.create = E
}), 98)