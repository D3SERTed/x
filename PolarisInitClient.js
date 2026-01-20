__d("PolarisInitClient", ["InstagramODS", "PolarisInitClientShared", "PolarisIsLoggedIn", "PolarisRoutes", "PolarisScrollPositionHistory", "PolarisUA", "XIGSharedDataHelper", "ZenonDeviceId", "cr:1588", "gkx", "polarisInitServiceWorker", "polarisShouldShowAddToHomeScreen", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = (s = r("requireDeferred"))("PolarisInitWindowsPWAKeyCommand").__setRef("PolarisInitClient"),
        c = s("PolarisLogPushNotification").__setRef("PolarisInitClient"),
        d = s("PolarisPerformanceLogger").__setRef("PolarisInitClient"),
        m = s("polarisDebugLogODS").__setRef("PolarisInitClient"),
        p = [(e = o("PolarisRoutes")).UFAC_PATH, e.CHALLENGE_BASE_PATH, e.DATA_DOWNLOAD_REQUEST_PATH_CONFIRM, e.TERMS_UNBLOCK_PATH];

    function _(e, t) {
        var n = o("PolarisIsLoggedIn").isLoggedIn() && !p.some(function(e) {
            return t.startsWith(e)
        });
        if (o("polarisInitServiceWorker").captureInstallPrompt(), n) {
            r("InstagramODS").incr("web.notifications.sw_reg_attempt");
            var a = {
                serviceWorkerUri: e,
                uriParams: {
                    enableAddToHomeScreen: r("polarisShouldShowAddToHomeScreen")(),
                    zenon_device_id: o("ZenonDeviceId").getZenonLocalStorageDeviceIdWithFallback()
                }
            };
            o("polarisInitServiceWorker").register(a)
        } else o("polarisInitServiceWorker").unregister()
    }

    function f(e, t) {
        var n = o("PolarisUA").isPWA() && !p.some(function(e) {
            return t.startsWith(e)
        }) && r("gkx")("25293");
        if (n) {
            r("InstagramODS").incr("web.notifications.sw_pwa_share_reg_attempt");
            var a = {
                scope: "/share/create_new/",
                serviceWorkerUri: e,
                uriParams: {
                    enableAddToHomeScreen: r("polarisShouldShowAddToHomeScreen")(),
                    zenon_device_id: o("ZenonDeviceId").getZenonLocalStorageDeviceIdWithFallback()
                }
            };
            o("polarisInitServiceWorker").register(a)
        }
    }

    function g() {
        d.onReady(function(e) {
            e.initPerformanceLogger()
        }), c.onReady(function(e) {
            e()
        }), m.onReady(function(e) {
            r("InstagramODS").addListener(function(t) {
                var n = t.count,
                    r = t.key;
                e(r, n)
            })
        })
    }

    function h() {
        o("ZenonDeviceId").setZenonLocalStorageDeviceId(o("ZenonDeviceId").getZenonDeviceId())
    }

    function y(e, t, a, i) {
        o("PolarisInitClientShared").initClientShared(e), window._sharedData = r("XIGSharedDataHelper"), o("PolarisScrollPositionHistory").disableNativeScrollRestoration(), n("cr:1588") == null || n("cr:1588").init({}), u.onReady(function(e) {
            e()
        }), g(), h(), _(a, t.url), f(i, t.url)
    }
    l.initClient = y
}), 98)