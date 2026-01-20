__d("IGWebBloksAppLoader", ["PolarisInstajax", "URI", "WebBloksHasteAppLoader", "WebBloksVersioningID", "XPolarisBloksAsyncRawController", "polarisConfigureUrlForIgsrvAPI"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
            "com.instagram.account_security.password_reset_submit_action_handler": !0,
            "com.instagram.account_security.universal_hacked_lock_web.web_uhl_select_account": !0,
            "com.instagram.account_security.universal_hacked_lock_web.web_uhl_select_account_handler": !0,
            "com.instagram.challenge.navigation.replay_challenge": !0,
            "com.instagram.challenge.navigation.reset_challenge": !0,
            "com.instagram.challenge.navigation.rewind_challenge": !0,
            "com.instagram.challenge.navigation.take_challenge": !0,
            "com.instagram.portable_settings.privacy.story_controls": !0,
            "com.instagram.privacy.activity_center.dyi.ufac.open_bottomsheet": !0,
            "com.instagram.privacy.activity_center.dyi.ufacdownload.action": !0,
            "com.instagram.privacy.activity_center.dyi.ufacrequest.action": !0
        },
        u = (function(t) {
            function n(e) {
                var n;
                return n = t.call(this, r("XPolarisBloksAsyncRawController")) || this, n.appId = e, n
            }
            babelHelpers.inheritsLoose(n, t);
            var a = n.prototype;
            return a.makePostRequest = function(a, i) {
                var n = new(e || (e = r("URI")))(a);
                if (n.getPath().startsWith("/api/v1/bloks/apps/")) {
                    var l = {
                        appId: this.appId,
                        headers: {
                            "X-BLOKS-VERSION-ID": o("WebBloksVersioningID").versioningID
                        }
                    };
                    return o("PolarisInstajax").post_UNTYPED(n.toString(), babelHelpers.extends({}, i, {
                        nest_data_manifest: !0
                    }), l)
                } else return t.prototype.makePostRequest.call(this, n.toString(), i)
            }, a.getAsyncFetchData = function(o, a, i) {
                if (s[o]) {
                    var n = {};
                    for (var l in a) {
                        var u = a[l];
                        u != null && typeof u == "object" ? n[l] = JSON.stringify(u) : n[l] = String(u)
                    }
                    return n
                }
                return babelHelpers.extends({}, t.prototype.getAsyncFetchData.call(this, o, a, i), {
                    __d: "www",
                    hl: (e || (e = r("URI"))).getRequestURI().getQueryData().hl
                })
            }, a.getAsyncFetchURI = function(n, o, a) {
                return s[n] ? r("polarisConfigureUrlForIgsrvAPI")("/api/v1/bloks/apps/" + n + "/") : t.prototype.getAsyncFetchURI.call(this, n, o, a)
            }, n
        })(o("WebBloksHasteAppLoader").WebBloksHasteAppLoader);
    l.IGWebBloksAppLoader = u
}), 98)