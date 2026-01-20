__d("LSCookie", ["$InternalEnum", "Cookie", "CookieCore", "CurrentEnvironment", "CurrentMessengerUser", "FBLogger", "I64", "LSE2EEMetadataSyncGroupUtils", "LSIntEnum", "MessengerLogHistory", "MqttWebDeviceID", "ReQL", "SortedAsyncIterable", "getErrorSafe", "isPromise", "isStringNullOrEmpty", "pageID", "promiseDone"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = n("$InternalEnum")({
            SYNCING: "1",
            NOT_SYNCING: "0"
        }),
        d = o("MessengerLogHistory").getInstance("client_init"),
        m = r("CurrentEnvironment").instagramdotcom ? "igd_ls" : "m_ls",
        p = {
            c: {},
            d: r("MqttWebDeviceID").clientID,
            s: c.NOT_SYNCING,
            u: r("pageID")
        };

    function _(e) {
        function t(e) {
            o("CookieCore").setWithDomain_FOR_MESSENGER_LS_ONLY(m, JSON.stringify(e), window.location.hostname)
        }
        var n = r("Cookie").get(m);
        if (n == null) {
            var a;
            t((a = {}, a[o("CurrentMessengerUser").getIDorEIMU()] = e, a));
            return
        }
        var i = JSON.parse(n);
        if (i.u == null) {
            var l;
            t(babelHelpers.extends({}, i, (l = {}, l[o("CurrentMessengerUser").getIDorEIMU()] = e, l)))
        } else {
            var s;
            t((s = {}, s[o("CurrentMessengerUser").getIDorEIMU()] = e, s))
        }
    }

    function f() {
        r("Cookie").clear(m)
    }

    function g(e) {
        if (typeof e != "object" || e == null) return null;
        var t = e.c,
            n = e.d,
            r = e.s,
            o = e.u,
            a = typeof r == "string" ? c.cast(r) : null,
            i = typeof t == "object" && t != null ? Object.entries(t).reduce(function(e, t) {
                var n = t[0],
                    r = t[1];
                return e == null || typeof r != "string" ? null : (e[n] = r, e)
            }, {}) : null;
        return typeof n != "string" || a == null || i == null || typeof o != "string" ? null : {
            c: i,
            d: n,
            s: a,
            u: o
        }
    }

    function h() {
        var e, t = r("Cookie").get(m);
        if (r("isStringNullOrEmpty")(t)) return p;
        var n = JSON.parse(t),
            a = o("CurrentMessengerUser").getIDorEIMU(),
            i = g(n),
            l = typeof n == "object" && n != null ? g(n[a]) : null;
        return (e = l != null ? l : i) != null ? e : p
    }

    function y(e) {
        var t = h();
        if (t.u === r("pageID")) {
            var n = {};
            e.forEach(function(e) {
                var t = e[0],
                    r = e[1],
                    a = r.currentCursor,
                    i = r.groupId;
                a != null && (n[(s || (s = o("I64"))).to_string(i)] = a)
            }), d.debug("Updated sync cookie to set syncing=false, saving latest cursors"), _(babelHelpers.extends({}, t, {
                c: n,
                s: c.NOT_SYNCING
            }))
        }
    }
    var C = [1, 2, o("LSE2EEMetadataSyncGroupUtils").shouldAlwaysResetE2EEMetadata() ? null : 95];

    function b(t) {
        var n = o("SortedAsyncIterable").toArray(o("ReQL").union.apply(void 0, C.map(function(e) {
            return e == null ? o("ReQL").empty() : o("ReQL").fromTableAscending(t.tables.sync_groups).getKeyRange((u || (u = o("LSIntEnum"))).ofNumber(e))
        })));
        if ((e || (e = r("isPromise")))(n)) {
            r("promiseDone")(n.then(function(e) {
                y(e)
            }));
            return
        }
        y(n)
    }

    function v() {
        try {
            var e = h();
            d.debug("Updated sync cookie to set syncing=true"), _(babelHelpers.extends({}, e, {
                s: c.SYNCING,
                u: r("pageID")
            }))
        } catch (e) {
            r("FBLogger")("messenger_web").catching(r("getErrorSafe")(e)).warn("[LS] Failed to sync cookie")
        }
    }
    l.Status = c, l.DEFAULT_COOKIE = p, l.clear = f, l.get = h, l.syncBeforeUnload = b, l.setSyncing = v
}), 98)