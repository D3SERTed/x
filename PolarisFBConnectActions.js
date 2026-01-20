__d("PolarisFBConnectActions", ["invariant", "FBLogger", "IGDSThemeConstantsHelpers", "PolarisAPIConnectAccountToFB", "PolarisFBConnectHelpers", "Promise", "browserHistory_DO_NOT_USE", "isStringNullOrEmpty", "polarisLogAction"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e;

    function u(e, t) {
        return {
            authResponse: t,
            status: e,
            type: "FB_CONNECT_STATUS_RECEIVED"
        }
    }

    function c(e) {
        var t = e.igProfile,
            n = e.igProfiles,
            r = e.igSSODisabled;
        return {
            igProfile: t,
            igProfiles: n,
            igSSODisabled: r,
            type: "FB_LINK_INFO_RECEIVED"
        }
    }

    function d(e) {
        return {
            ssoFbName: e,
            type: "SHOW_SSO_DISABLED_MODAL"
        }
    }

    function m() {
        return {
            type: "SSO_DISABLED_MODAL_DISMISSED"
        }
    }

    function p(t, r) {
        return function(t, r) {
            return !r().fb.initialized || s(0, 51367), t({
                eligible: !1,
                type: "FB_CONNECT_INITIALIZED"
            }), (e || (e = n("Promise"))).resolve()
        }
    }

    function _(t, a) {
        return function(i, l) {
            var s = r("isStringNullOrEmpty")(a) ? "/" : a;
            if (r("polarisLogAction")("connectToFacebookAttempt"), s.match(/^(http|\/\/)/) || s.match(/[^a-zA-Z0-9._/?=]/)) return r("polarisLogAction")("connectToFacebookFailure"), o("browserHistory_DO_NOT_USE").browserHistory.push("/"), r("FBLogger")("ig_web").mustfix("[FBConnect] Redirect not on IG (%s)", s), (e || (e = n("Promise"))).resolve();
            if (t == null || t === "") return r("FBLogger")("ig_web").mustfix("[FBConnect] accessToken missing"), (e || (e = n("Promise"))).reject(new Error("FB connect access token missing"));
            var u = o("IGDSThemeConstantsHelpers").getNumericValue("fb-signup-page-profile-pic-size");
            return o("PolarisAPIConnectAccountToFB").connectAccountToFB(t, u).then(function(e) {
                r("polarisLogAction")("connectToFacebookSuccess"), o("PolarisFBConnectHelpers").storeProfilePictureURL(e.picture), o("browserHistory_DO_NOT_USE").browserHistory.push(s)
            }).catch(function(e) {
                r("polarisLogAction")("connectToFacebookFailure"), o("browserHistory_DO_NOT_USE").browserHistory.push(s), e instanceof Error && (e.name = "[FBConnect] " + e.name, r("FBLogger")("ig_web").catching(e))
            })
        }
    }
    l.receiveFBStatus = u, l.receiveFBLinkInfo = c, l.setShowSSODisabledModal = d, l.setDismissSSODisabledModal = m, l.initializeFBConnect = p, l.linkAccountToFB = _
}), 98)