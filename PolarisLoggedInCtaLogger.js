__d("PolarisLoggedInCtaLogger", ["FBLogger", "PolarisIsLoggedIn", "PolarisLoggedInCtaFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        var t = e.containermodule,
            n = e.ctaType,
            a = e.ctaVersion,
            i = e.eventName;
        if (o("PolarisIsLoggedIn").isLoggedIn()) {
            var l, s = (l = window) == null || (l = l.navigator) == null ? void 0 : l.deviceMemory;
            if (typeof navigator.getInstalledRelatedApps == "function" && window.top === window) return navigator.getInstalledRelatedApps().then(function(e) {
                var o = !1,
                    l = !1,
                    u = null;
                for (var c of e) c.id === "com.instagram.lite" ? o = !0 : c.id === "com.instagram.android" ? l = !0 : c.id === "com.facebook.appmanager" && (u = c.version);
                r("PolarisLoggedInCtaFalcoEvent").log(function() {
                    return {
                        containermodule: t,
                        cta_event_name: i,
                        cta_type: n,
                        cta_version: a,
                        device_memory: s,
                        installed_appmanager_vn: u,
                        is_ig4a_installed: l,
                        is_iglite_installed: o
                    }
                })
            }).catch(function(e) {
                r("FBLogger")("ig_web").catching(e), r("PolarisLoggedInCtaFalcoEvent").log(function() {
                    return {
                        containermodule: t,
                        cta_event_name: i,
                        cta_type: n,
                        cta_version: a,
                        device_memory: s,
                        installed_appmanager_vn: null,
                        is_ig4a_installed: !1,
                        is_iglite_installed: !1
                    }
                })
            });
            r("PolarisLoggedInCtaFalcoEvent").log(function() {
                return {
                    containermodule: t,
                    cta_event_name: i,
                    cta_type: n,
                    cta_version: a,
                    device_memory: s,
                    installed_appmanager_vn: null,
                    is_ig4a_installed: !1,
                    is_iglite_installed: !1
                }
            })
        }
    }
    l.logLoggedInCtaEvent = e
}), 98)