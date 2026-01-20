__d("PolarisFacebookCookieSyncImpl.react", ["CometRouteURL", "IgFrCookieUpdaterFalcoEvent", "JSScheduler", "PolarisDOMListener.react", "PolarisFacebookCookieSyncConstants", "PolarisFacebookToInstagramCookieSync.react", "PolarisInstagramToFacebookCookieSync.react", "PolarisReactRedux.react", "PolarisUA", "PolarisWebStorage", "RunComet", "URI", "react", "react-compiler-runtime", "usePolarisViewer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = u || (u = o("react")),
        d = u,
        m = d.useEffect,
        p = d.useRef,
        _ = d.useState,
        f = o("PolarisFacebookCookieSyncConstants").IFRAME_ORIGIN + "/instagram/login_sync/",
        g = ["terms", "challenge"],
        h = 3,
        y = Number(new Date().getTime());

    function C(e) {
        var t = new Date().getTime() - y;
        e.total_latency = t.toString(), r("IgFrCookieUpdaterFalcoEvent").log(function() {
            return e
        })
    }
    var b = function() {
        if (!o("PolarisUA").isIGWebview() && r("PolarisWebStorage").isLocalStorageSupported()) {
            var e = r("PolarisWebStorage").getLocalStorage();
            if (e != null) return e.getItem(o("PolarisFacebookCookieSyncConstants").FR_COOKIE_UPDATED_LOCAL_STORAGE_KEY)
        }
        return null
    };

    function v(t) {
        var n, a = t.frData,
            i = p(null),
            l = o("CometRouteURL").useRouteURL(),
            u = new(e || (e = r("URI")))(l).getPath(),
            d = (n = r("usePolarisViewer")()) == null ? void 0 : n.id,
            g = p({
                browser_history_path: u,
                iframe_origin: o("PolarisFacebookCookieSyncConstants").IFRAME_ORIGIN,
                ig_user_id: d,
                is_blacklisted: !1,
                is_control_group: !1,
                is_local_storage_accessible: !1,
                local_storage_data: a,
                local_storage_same_as_api: !0,
                local_storage_updated: !1,
                show_iframe: !1
            }),
            y = g.current,
            b = function() {
                y.iframe_unload = !0
            },
            v = _(!1),
            S = v[0],
            R = v[1];
        m(function() {
            var e = null,
                t = null,
                n = o("RunComet").onAfterLoad(function() {
                    e = (s || (s = r("JSScheduler"))).scheduleLoggingPriCallback(function() {
                        t = window.setTimeout(function() {
                            R(!0)
                        }, h * 1e3)
                    })
                });
            return function() {
                t && window.clearTimeout(t), e && (s || (s = r("JSScheduler"))).cancelCallback(e), n && n.remove()
            }
        }, []);
        var L = _(!1),
            E = L[0],
            k = L[1],
            I = _(!1),
            T = I[0],
            D = I[1],
            x = E && T;
        return S ? c.jsxs(c.Fragment, {
            children: [c.jsx("div", {
                hidden: !0,
                children: c.jsx("iframe", {
                    onError: function() {
                        y.iframe_on_error = !0, C(y)
                    },
                    onLoad: function() {
                        y.iframe_on_load = !0
                    },
                    ref: i,
                    src: f,
                    style: {
                        border: "none",
                        display: "none",
                        height: 0,
                        width: 0
                    },
                    title: "fr"
                })
            }), x ? null : c.jsxs(c.Fragment, {
                children: [c.jsx(r("PolarisInstagramToFacebookCookieSync.react"), {
                    frameRef: i,
                    frData: a,
                    onCleanUp: function() {
                        return k(!0)
                    }
                }), c.jsx(r("PolarisFacebookToInstagramCookieSync.react"), {
                    frameRef: i,
                    onCleanUp: function() {
                        return D(!0)
                    }
                }), c.jsx(r("PolarisDOMListener.react"), {
                    event: "beforeunload",
                    handler: b,
                    target: window
                })]
            })]
        }) : null
    }
    v.displayName = v.name + " [from " + i.id + "]";

    function S() {
        var t, n = o("react-compiler-runtime").c(1),
            a = o("PolarisReactRedux.react").useSelector(R),
            i = o("CometRouteURL").useRouteURL(),
            l = new(e || (e = r("URI")))(i).getPath(),
            s = (t = r("usePolarisViewer")()) == null ? void 0 : t.id;
        if (a) return null;
        if (g.some(function(e) {
                return l.includes(e)
            })) return C({
            browser_history_path: l,
            iframe_origin: o("PolarisFacebookCookieSyncConstants").IFRAME_ORIGIN,
            ig_user_id: s,
            is_blacklisted: !0,
            is_control_group: !1,
            is_local_storage_accessible: !1,
            local_storage_same_as_api: !0,
            local_storage_updated: !1,
            show_iframe: !1
        }), null;
        var u;
        return n[0] === Symbol.for("react.memo_cache_sentinel") ? (u = c.jsx(v, {
            frData: b()
        }), n[0] = u) : u = n[0], u
    }

    function R(e) {
        var t;
        return !!(e != null && (t = e.cookieModal) != null && t.visible)
    }
    l.default = S
}), 98)