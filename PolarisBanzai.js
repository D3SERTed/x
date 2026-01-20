__d("PolarisBanzai", ["ExecutionEnvironment", "FBLogger", "InstagramWebPushInfo", "PolarisBanzaiAdapter", "PolarisBanzaiConfig", "PolarisBanzaiConstants", "PolarisBanzaiStreamPayloads", "PolarisConfig", "PolarisDeviceOrMachineId", "PolarisTimeSlice", "PolarisWebStorage", "WebStorageMutex", "isInIframe", "isStringNullOrEmpty", "pageID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {},
        u = r("isInIframe")(),
        c = "ig_bz:",
        d = "ods:banzai",
        m = "send_via_beacon_failure",
        p = "send_via_beacon_failure_catch",
        _ = 0,
        f = 1,
        g = 2,
        h, y, C = [],
        b = null;

    function v() {
        return c
    }

    function S(e) {
        return e[2] >= Date.now() - o("PolarisBanzaiConfig").EXPIRY
    }

    function R(e, t) {
        e.__meta.status = _, e[3] = (e[3] || 0) + 1, !e.__meta.retry && t >= 400 && t < 600 && C.push(e)
    }

    function L(e, t, n, a) {
        var i = [e, t, n, 0];
        return i.__meta = {
            pageID: r("pageID"),
            retry: a === !0,
            status: _,
            userID: o("PolarisConfig").getViewerId()
        }, i
    }

    function E(e) {
        var t = Date.now() + e;
        return y == null || t < y ? (y = t, window.clearTimeout(h), h = window.setTimeout(k, e), !0) : !1
    }
    var k = r("PolarisTimeSlice").guard(function() {
        I(null, null)
    }, "Banzai.send", {
        isContinuation: !1
    });

    function I(e, t) {
        if (y = null, E(o("PolarisBanzaiConfig").BASIC_WAIT), !r("PolarisBanzaiAdapter").readyToSend()) {
            t && t();
            return
        }
        r("PolarisBanzaiAdapter").inform(o("PolarisBanzaiConstants").SEND);
        var n = [],
            a = [];
        if (C = x(n, a, !0, C), n.length <= 0) {
            r("PolarisBanzaiAdapter").inform(o("PolarisBanzaiConstants").OK), e && e();
            return
        }
        n[0].trigger = b, b = null, n[0].send_method = "ajax", r("PolarisBanzaiAdapter").send(n, function() {
            a.forEach(function(e) {
                e.__meta.status = g, e.__meta.callback && e.__meta.callback()
            }), e && e()
        }, function(e) {
            a.forEach(function(t) {
                R(t, e)
            }), t && t()
        })
    }

    function T() {
        if (s.canUseNavigatorBeacon()) {
            var e = [],
                t = [];
            if (C = x(e, t, !1, C), !(e.length <= 0)) {
                var n = !1;
                try {
                    n = r("PolarisBanzaiAdapter").sendWithBeacon(e)
                } catch (e) {
                    throw D(L(d, {
                        key: p
                    }, Date.now())), e
                }
                n || (t.forEach(function(e) {
                    C.push(e)
                }), C.push(L(d, {
                    key: m
                }, Date.now())))
            }
        }
    }

    function D(e) {
        try {
            var t = [];
            x(t, [], !1, [e]), r("PolarisBanzaiAdapter").send(t)
        } catch (e) {}
    }

    function x(e, t, n, a) {
        var i = {};
        return a.filter(function(a) {
            var l, s = a.__meta;
            if (s.status >= g || !S(a)) return !1;
            if (s.status >= f) return !0;
            var u = s.pageID + ((l = s.userID) != null ? l : ""),
                c = i[u];
            return c || (c = {
                app_id: o("PolarisConfig").getIGAppID(),
                device_id: o("PolarisDeviceOrMachineId").getDeviceOrMachineId(),
                frontend_env: r("InstagramWebPushInfo").frontend_env,
                page_id: s.pageID,
                posts: [],
                user: s.userID
            }, i[u] = c, e.push(c)), s.status = f, c.posts.push(a), t.push(a), n && s.retry
        })
    }
    var $, P, N = !1;

    function M() {
        return N || (N = !0, P = r("PolarisWebStorage").getLocalStorage()), P
    }

    function w() {
        $ || (u ? $ = {
            restore: function() {},
            store: function() {}
        } : $ = {
            restore: function() {
                var e = M();
                e && new(r("WebStorageMutex"))("polaris_banzai").lock(function(t) {
                    for (var n = [], o = 0; o < e.length; o++) {
                        var a = e.key(o);
                        a.indexOf(v()) === 0 && a.indexOf("bz:__") !== 0 && n.push(a)
                    }
                    n.forEach(function(t) {
                        var n = e.getItem(t);
                        if (e.removeItem(t), !r("isStringNullOrEmpty")(n)) {
                            var o = JSON.parse(n, i.id);
                            o.forEach(function(e) {
                                if (e) {
                                    var t = e.__meta = e.pop(),
                                        n = S(e);
                                    n && (t.status = _, C.push(e))
                                }
                            })
                        }
                    }), t.unlock()
                })
            },
            store: function() {
                var e = M();
                if (!(!e || C.length <= 0)) {
                    var t = C.map(function(e) {
                        return [e[0], e[1], e[2], e[3] || 0, e.__meta]
                    });
                    C = [], e.setItem(v() + r("pageID") + "." + Date.now(), JSON.stringify(t))
                }
            }
        })
    }
    s.isEnabled = function(e) {
        return o("PolarisBanzaiConfig").gks && o("PolarisBanzaiConfig").gks[e]
    }, s.post = function(t, n, a) {
        if (t == null) {
            r("FBLogger")("ig_web").mustfix("Banzai.post called without specifying a route");
            return
        }
        var i = a == null ? void 0 : a.retry;
        if (!o("PolarisBanzaiConfig").disabled && (e || (e = r("ExecutionEnvironment"))).canUseDOM && !o("PolarisBanzaiConfig").blocklist.has(t)) {
            var l = L(t, n, Date.now(), i);
            a != null && a.callback && (l.__meta.callback = a == null ? void 0 : a.callback);
            var s = a == null ? void 0 : a.delay;
            if (s == null && (s = o("PolarisBanzaiConfig").BASIC_WAIT), (a == null ? void 0 : a.signal) === !0) {
                l.__meta.status = f;
                var u = [{
                    app_id: o("PolarisConfig").getIGAppID(),
                    device_id: o("PolarisDeviceOrMachineId").getDeviceOrMachineId(),
                    frontend_env: r("InstagramWebPushInfo").frontend_env,
                    page_id: r("pageID"),
                    posts: [l],
                    trigger: t,
                    user: o("PolarisConfig").getViewerId()
                }];
                if (r("PolarisBanzaiAdapter").send(u, function() {
                        l.__meta.status = g, l.__meta.callback && l.__meta.callback()
                    }, function(e) {
                        R(l, e)
                    }, !0), i !== !0) return
            }
            C.push(l), (E(s) || b == null) && (b = t)
        }
    }, s.flush = function(e, t) {
        window.clearTimeout(h), h = 0, I(e, t)
    }, s.subscribe = r("PolarisBanzaiAdapter").subscribe, s.canUseNavigatorBeacon = function() {
        return navigator && navigator.sendBeacon
    }, s._schedule = E;

    function A() {
        r("PolarisBanzaiAdapter").inform(o("PolarisBanzaiConstants").STORE), w(), $.store()
    }

    function F() {
        w(), $.restore(), r("PolarisBanzaiAdapter").inform(o("PolarisBanzaiConstants").RESTORE), E(o("PolarisBanzaiConfig").RESTORE_WAIT)
    }

    function O() {
        r("PolarisBanzaiStreamPayloads").unload(s.post), r("PolarisBanzaiAdapter").cleanup(), r("PolarisBanzaiAdapter").inform(o("PolarisBanzaiConstants").SHUTDOWN), C.length > 0 && T(), r("PolarisBanzaiAdapter").inform(o("PolarisBanzaiConstants").STORE), w(), $.store()
    }(s._initialize = function() {
        (e || (e = r("ExecutionEnvironment"))).canUseDOM && (r("PolarisBanzaiAdapter").setHooks(function() {
            T(), A()
        }, F), r("PolarisBanzaiAdapter").setUnloadHook(O))
    })(), s._clearBuffer = function() {
        C = []
    }, s._clearStorage = function() {
        $ = void 0, P = void 0, N = !1
    };
    var B = s;
    l.default = B
}), 98)