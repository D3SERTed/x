__d("PolarisInstagramToFacebookCookieSync.react", ["CometRelay", "CometRouteURL", "FBLogger", "IgFrCookieUpdaterFalcoEvent", "InstagramODS", "PolarisAPIGetFrCookie", "PolarisAdsGatingHelpers", "PolarisConfig", "PolarisDOMListener.react", "PolarisFacebookCookieSyncConstants", "PolarisWebStorage", "SecurePostMessage", "URI", "gkx", "react", "usePolarisViewer"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useEffect,
        m = c.useRef,
        p = Number(new Date().getTime());

    function _(e) {
        var t = new Date().getTime() - p;
        e.total_latency = t.toString(), e.country = o("PolarisConfig").getCountryCode(), r("IgFrCookieUpdaterFalcoEvent").log(function() {
            return e
        })
    }

    function f(t) {
        var n, a = t.frameRef,
            i = t.frData,
            l = t.onCleanUp,
            s = r("gkx")("25372"),
            c = r("gkx")("3478"),
            p = s && c,
            f = (n = r("usePolarisViewer")()) == null ? void 0 : n.id,
            g = o("CometRouteURL").useRouteURL(),
            h = new(e || (e = r("URI")))(g),
            y = h.getPath(),
            C = o("CometRelay").useRelayEnvironment(),
            b = o("PolarisAdsGatingHelpers").useEUFRCookieODSLogging(),
            v = m({
                browser_history_path: y,
                iframe_origin: o("PolarisFacebookCookieSyncConstants").IFRAME_ORIGIN,
                ig_user_id: f,
                is_blacklisted: !1,
                is_control_group: !1,
                is_local_storage_accessible: !1,
                local_storage_data: i,
                local_storage_same_as_api: !0,
                local_storage_updated: !1,
                show_iframe: !1
            }),
            S = v.current;
        d(function() {
            p || (S.is_blacklisted = !0, _(S), l())
        }, []);
        var R = function(t) {
                var e = t.data.eventName;
                if (S.iframe_message_origin = t.origin, t.origin !== o("PolarisFacebookCookieSyncConstants").IFRAME_ORIGIN) {
                    e in o("PolarisFacebookCookieSyncConstants").IFRAME_MESSAGES && (S.iframe_message_origin_mismatch = !0, _(S));
                    return
                }
                switch (e) {
                    case o("PolarisFacebookCookieSyncConstants").IFRAME_MESSAGES.ready:
                        r("InstagramODS").incr("web.frcookie.iframe.ready"), b && r("InstagramODS").incr("web.eu.frcookie.iframe.ready"), S.iframe_message_ready = !0, L();
                        break;
                    case o("PolarisFacebookCookieSyncConstants").IFRAME_MESSAGES.success:
                        r("InstagramODS").incr("web.frcookie.iframe.success"), b && r("InstagramODS").incr("web.eu.frcookie.iframe.success"), S.iframe_message_success = !0, _(S), l();
                        break;
                    case o("PolarisFacebookCookieSyncConstants").IFRAME_MESSAGES.error:
                        r("InstagramODS").incr("web.frcookie.iframe.error"), b && r("InstagramODS").incr("web.eu.frcookie.iframe.error"), E(), S.iframe_message_error = !0, _(S);
                        break
                }
            },
            L = function() {
                S.iframe_non_null = !1, S.iframe_content_window_non_null = !1;
                var e = a.current;
                e != null && (i == null && (r("InstagramODS").incr("web.frcookie.local_storage.empty"), b && r("InstagramODS").incr("web.eu.frcookie.local_storage.empty")), o("PolarisAPIGetFrCookie").getFrCookie(i, C).then(function(t) {
                    if (S.api_data = t.fr, t.fr === i) {
                        _(S), l();
                        return
                    }
                    S.local_storage_same_as_api = !1;
                    var n = r("PolarisWebStorage").getLocalStorage();
                    if (n == null) {
                        _(S), l();
                        return
                    }
                    if (S.is_local_storage_accessible = !0, t.fr === "") {
                        n.removeItem(o("PolarisFacebookCookieSyncConstants").FR_COOKIE_UPDATED_LOCAL_STORAGE_KEY), r("InstagramODS").incr("web.frcookie.local_storage.remove"), b && r("InstagramODS").incr("web.eu.frcookie.local_storage.remove"), _(S), l();
                        return
                    }
                    n.setItem(o("PolarisFacebookCookieSyncConstants").FR_COOKIE_UPDATED_LOCAL_STORAGE_KEY, t.fr), S.show_iframe = !0, S.local_storage_updated = !0, S.iframe_payload = t.fr, S.iframe_non_null = !0, e.contentWindow != null && (S.iframe_content_window_non_null = !0, o("SecurePostMessage").sendMessageToSpecificOrigin(e.contentWindow, {
                        data: t.fr,
                        eventName: o("PolarisFacebookCookieSyncConstants").IFRAME_MESSAGES.sync
                    }, o("PolarisFacebookCookieSyncConstants").IFRAME_ORIGIN)), r("InstagramODS").incr("web.frcookie.local_storage.update"), b && r("InstagramODS").incr("web.eu.frcookie.local_storage.update")
                }).catch(function(e) {
                    r("InstagramODS").incr("web.frcookie.get.error"), b && r("InstagramODS").incr("web.eu.frcookie.get.error"), S.exception = e.toString(), _(S), r("FBLogger")("ig_web").catching(e).mustfix("Exception thrown when getting frCookie"), E()
                }))
            },
            E = function() {
                var e = r("PolarisWebStorage").getLocalStorage();
                r("PolarisWebStorage").isLocalStorageSupported() && e != null && e.removeItem(o("PolarisFacebookCookieSyncConstants").FR_COOKIE_UPDATED_LOCAL_STORAGE_KEY), l()
            };
        return p && u.jsx(r("PolarisDOMListener.react"), {
            event: "message",
            handler: R,
            target: window
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)