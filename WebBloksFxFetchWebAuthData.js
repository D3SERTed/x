__d("WebBloksFxFetchWebAuthData", ["FXLinklessAuth.react", "PromotedPostsActionFalcoEvent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "WEB_BLOKS_AUTH_FLOW";

    function s(t, n, a, i) {
        var l = !1,
            s = function() {
                window.removeEventListener("message", c), l || i(t, "")
            },
            u = function(t) {
                var e = {
                    action: "web_auth_popup_triggered",
                    configurations: {
                        was_web_auth_popup_blocked: t
                    },
                    entry_point: "pro_2_pro_web_auth_popup",
                    waterfall_id: ""
                };
                if (r("PromotedPostsActionFalcoEvent").log(function() {
                        return e
                    }), t) {
                    var n = new Event("AuthPopupBlockerTriggered", {});
                    window.dispatchEvent(n), s()
                }
            };
        o("FXLinklessAuth.react").launchFXAuth(n, e, {}, s, u);
        var c = function(n) {
            var e, r = (e = n.data) == null ? void 0 : e.url;
            r != null && r !== "" && (l = !0, window.removeEventListener("message", c), i(t, r))
        };
        window.addEventListener("message", c)
    }
    l.default = s
}), 98)