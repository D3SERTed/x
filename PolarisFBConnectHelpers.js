__d("PolarisFBConnectHelpers", ["FbSdkConsts", "InstagramQueryParamsHelper", "PolarisConfig", "PolarisConfigConstants", "PolarisIGWebStorage", "PolarisOneTapLoginStorage", "PolarisRoutes", "PolarisWebStorage", "Promise", "Random", "asyncToGeneratorRuntime", "browserHistory_DO_NOT_USE", "cometAsyncFetch", "emptyFunction", "isStringNullOrEmpty", "nullthrows", "polarisFBReady", "polarisLogAction"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = [0, 0, 0, 0, 0, 0, 0, 0],
        u = "https://www.facebook.com/oidc/",
        c = "NewUserInterstitial.profile_picture_url",
        d = "fbAccessToken",
        m = "fbLoginKey",
        p = "fbLoginReturnURL",
        _ = "fbPlainToken";

    function f(e) {
        var t = r("PolarisWebStorage").getSessionStorage(),
            a = s.reduce(function(e) {
                return e + o("Random").uint32().toString(36)
            }, "");
        t != null && t.setItem(m, a);
        var i = "https://www.instagram.com" + o("PolarisRoutes").FACEBOOK_V2_SIGNUP_PATH,
            l = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    var t = yield r("cometAsyncFetch")("/oidc/state/", {
                        data: {
                            redirect_url: e
                        },
                        method: "POST"
                    });
                    return t
                });
                return function() {
                    return t.apply(this, arguments)
                }
            })();
        l().then(function(e) {
            var t = e.state,
                n = {
                    app_id: o("PolarisConfigConstants").instagramFBAppId,
                    redirect_uri: i,
                    response_type: "code",
                    scope: "openid email profile linking",
                    state: t
                },
                r = o("InstagramQueryParamsHelper").appendQueryParams(u, n);
            o("browserHistory_DO_NOT_USE").redirect(r)
        }).catch(function(e) {
            return r("emptyFunction")()
        })
    }

    function g() {
        var e = r("PolarisWebStorage").getSessionStorage(),
            t = null;
        return e != null && (t = e.getItem(m), e.removeItem(m)), r("isStringNullOrEmpty")(t) ? null : t
    }

    function h(e) {
        var t = g();
        return t == null || t === "" ? !1 : e === t
    }

    function y() {
        var e;
        return (e = o("PolarisIGWebStorage").getStorageForUser(o("PolarisConfig").getViewerId())) == null ? void 0 : e.getItem(d)
    }

    function C(e) {
        return b.apply(this, arguments)
    }

    function b() {
        return b = n("asyncToGeneratorRuntime").asyncToGenerator(function*(t) {
            var a = yield new(e || (e = n("Promise")))(function(e, t) {
                r("polarisFBReady").sdkReady(function() {
                    r("polarisFBReady").getLoginStatus(!0).then(function(n) {
                        n.status === o("FbSdkConsts").STATUS.CONNECTED ? e(n) : t()
                    }).catch(function(e) {
                        t(e)
                    })
                })
            });
            if (t) {
                var i, l = (i = a.authResponse) == null ? void 0 : i.accessToken;
                S(l)
            }
            return a
        }), b.apply(this, arguments)
    }

    function v() {
        return new(e || (e = n("Promise")))(function(e, t) {
            r("polarisFBReady").sdkReady(function() {
                r("polarisFBReady").login().then(function(n) {
                    n.status === o("FbSdkConsts").STATUS.CONNECTED ? e(n) : t()
                }).catch(function(e) {
                    t(e)
                })
            })
        })
    }

    function S(e) {
        if (!r("isStringNullOrEmpty")(e)) {
            var t;
            (t = o("PolarisIGWebStorage").getStorageForUser(o("PolarisConfig").getViewerId())) == null || t.setItem(d, e)
        }
    }

    function R(t, o) {
        return r("polarisLogAction")("connectToFacebookClick", {
            source: o
        }), new(e || (e = n("Promise")))(function(e, n) {
            f(t)
        })
    }

    function L(e) {
        var t = r("PolarisWebStorage").getSessionStorage();
        !r("PolarisWebStorage").isSessionStorageSupported() || t == null || (!e.data.is_silhouette && e.data.url != null && e.data.url !== "" ? t.setItem(c, r("nullthrows")(e.data.url)) : t.removeItem(c))
    }

    function E(e) {
        var t;
        return ((t = e.auth) == null ? void 0 : t.isFBLoggedIn) || !1
    }

    function k(e) {
        var t = o("PolarisOneTapLoginStorage").getLoginNonces(),
            n = Object.keys(t);
        return n.some(function(n) {
            var r = t[n];
            return r.username === e
        }) === !1
    }
    l.FB_ACCESS_TOKEN = d, l.FB_LOGIN_KEY = m, l.FB_LOGIN_RETURN_URL = p, l.FB_PLAIN_TOKEN = _, l.doesFBLoginKeyMatch = h, l.getFBAccessTokenFromWebStorage = y, l.connectToFacebook = C, l.loginToFacebook = v, l.saveAccessToken = S, l.redirectToFBOAuth = R, l.storeProfilePictureURL = L, l.isFBConnected = E, l.isFBCUnique = k
}), 98)