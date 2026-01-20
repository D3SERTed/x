__d("FXLinklessAuth.react", ["FXLinklessAuthInitQuery.graphql", "ODS", "Popup", "RelayHooks", "URI", "XInstagramOIDCExchangeCodeForIDTokenControllerRouteBuilder"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = 700,
        d = 800,
        m = e !== void 0 ? e : e = n("FXLinklessAuthInitQuery.graphql");

    function p(e, t, n) {
        var r, a, i = JSON.stringify(n),
            l = o("RelayHooks").useLazyLoadQuery(m, {
                flow: e,
                target_account_type: t,
                extra_params: i
            });
        return (r = l == null || (a = l.fx_linkless_auth_web_init) == null ? void 0 : a.start_url) != null ? r : ""
    }

    function _(e, t, n, a, i) {
        e === void 0 && (e = null), a === void 0 && (a = function() {});
        var l = new(u || (u = r("URI")))(e);
        switch (t) {
            case "CASD_BUSINESS_LINKING_WEB_SDK": {
                var m = "" + window.location.origin + r("XInstagramOIDCExchangeCodeForIDTokenControllerRouteBuilder").buildURL({});
                l.addQueryData("redirect_uri", m), l.addQueryData("app_id", 0x3fc675d5600fb2), l.addQueryData("scope", "openid,linking"), l.addQueryData("response_type", "code"), n.redirect_uri = m, l.addQueryData("state", JSON.stringify(n));
                break
            }
            case "AUTH_WEB_FLOW_TESTING_ONLY":
            default:
                break
        }
        var p = o("Popup").open(l, c, d);
        i && i(p == null), (s || (s = o("ODS"))).bumpEntityKey(3572, "fx_linkless_auth_react.launch_fx_auth", p == null ? "window_open_error" : "window_open_success");
        var _ = window.setInterval(function() {
            p && p.closed && (window.clearInterval(_), a())
        }, 1e3)
    }
    l.usePreloadFXAuthUrl = p, l.launchFXAuth = _
}), 98)