__d("sdk.XFBML.SendToMessenger", ["IframePluginClass", "PluginAttrTypes"], function(e, t, n, r, o, a, i) {
    "use strict";
    e = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, n, r, o) {
            return e.call(this, t, n, r, o, {
                fluid: !1,
                full_width: !1,
                mobile_fullsize: !0
            }) || this
        }
        var n = t.prototype;
        return n.getParams = function() {
            return {
                messenger_app_id: r("PluginAttrTypes").string,
                page_id: r("PluginAttrTypes").string,
                color: r("PluginAttrTypes").string,
                size: r("PluginAttrTypes").string,
                enforce_login: r("PluginAttrTypes").bool,
                identity_match: r("PluginAttrTypes").string,
                origin: r("PluginAttrTypes").string,
                cta_text: r("PluginAttrTypes").string,
                allow_login: r("PluginAttrTypes").bool
            }
        }, t
    })(n("IframePluginClass")), i.default = e
}, 98)