__d("polarisFBReady", ["ExecutionEnvironment", "FBLogger", "FbSdkConsts", "PolarisConfigConstants", "PolarisFBSDKBootloader", "Promise"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = [],
        c, d = !1;

    function m(e, t, n) {
        !n || n.error ? t(n && n.error) : e(n)
    }

    function p(e) {
        return e.join(",")
    }
    var _ = {
            PERMISSIONS: o("FbSdkConsts").PERMISSIONS,
            getLoginStatus: function(t) {
                return _.loadSDK(), new(s || (s = n("Promise")))(function(e, n) {
                    if (!c) {
                        n(new Error("FB SDK was not ready"));
                        return
                    }
                    var r = m.bind(null, e, n);
                    c.getLoginStatus(r, !!t)
                })
            },
            getScope: p,
            loadSDK: function() {
                (e || (e = r("ExecutionEnvironment"))).canUseDOM && (d || (d = !0, window.fbAsyncInit = function() {
                    var e = c = window.FB;
                    e.init({
                        appId: o("PolarisConfigConstants").instagramFBAppId,
                        cookie: !0,
                        status: !0,
                        version: "v2.2",
                        xfbml: !0
                    }), u.forEach(function(t) {
                        return t(e)
                    }), u = []
                }, r("PolarisFBSDKBootloader")()))
            },
            login: function(t) {
                return r("FBLogger")("ig_web", "fb_sdk").mustfix('"FB.login()" call'), _.loadSDK(), new(s || (s = n("Promise")))(function(e, n) {
                    if (!c) {
                        n(new Error("FB SDK was not ready"));
                        return
                    }
                    var r = m.bind(null, e, n);
                    c.login(r, babelHelpers.extends({
                        scope: p([o("FbSdkConsts").PERMISSIONS.PUBLIC_PROFILE, o("FbSdkConsts").PERMISSIONS.EMAIL, o("FbSdkConsts").PERMISSIONS.ADS_MANAGEMENT])
                    }, t || {}))
                })
            },
            reloadSDK: function() {
                if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
                    d = !1;
                    var t = document.getElementById(o("FbSdkConsts").FB_SDK_ID);
                    t && t.parentNode && t.parentNode.removeChild(t), _.loadSDK()
                }
            },
            sdkReady: function(t) {
                return _.loadSDK(), c ? (s || (s = n("Promise"))).resolve(t(c)) : new(s || (s = n("Promise")))(function(e, n) {
                    u.push(function(n) {
                        return e(t(n))
                    })
                })
            }
        },
        f = _;
    l.default = f
}), 98)