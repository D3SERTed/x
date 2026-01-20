__d("sdk.XFBML.MessengerCheckbox", ["FB", "IframePluginClass", "Log", "PluginAttrTypes", "sdk.XD"], function(e, t, n, r, o, a, i) {
    "use strict";

    function l(e) {
        var t = e.app_id,
            n = e.page_id;
        return e = e.user_ref, n = '[page_id="' + n + '"][messenger_app_id="' + t + '"][user_ref="' + e + '"] iframe', t = document.querySelector(n), (t == null ? void 0 : t.getAttribute("name")) || null
    }
    n("FB").provide("CheckboxPlugin", {
        confirm: function(t) {
            var e = t.app_id,
                n = t.page_id,
                o = t.user_ref,
                a = l(t);
            if (e == null) {
                r("Log").warn("app_id is a required parameter.");
                return
            }
            if (n == null) {
                r("Log").warn("page_id is a required parameter.");
                return
            }
            if (o == null) {
                r("Log").warn("user_ref is a required parameter.");
                return
            }
            if (a == null) {
                r("Log").warn("No matching checkbox for the app_id, page_id, and user_ref given.");
                return
            }
            r("sdk.XD").sendToFacebook(a, {
                method: "confirmCheckboxSubmission",
                params: t
            })
        }
    }), e = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, n, r, o) {
            return e.call(this, t, n, r, o, {
                fluid: !0,
                full_width: !0,
                mobile_fullsize: !1
            }) || this
        }
        var n = t.prototype;
        return n.getParams = function() {
            return {
                messenger_app_id: r("PluginAttrTypes").string,
                page_id: r("PluginAttrTypes").string,
                pixel_id: r("PluginAttrTypes").string,
                prechecked: r("PluginAttrTypes").bool,
                allow_login: r("PluginAttrTypes").bool,
                size: r("PluginAttrTypes").string,
                origin: r("PluginAttrTypes").string,
                user_ref: r("PluginAttrTypes").string,
                identity_match: r("PluginAttrTypes").string,
                center_align: r("PluginAttrTypes").bool,
                opt_in_type: r("PluginAttrTypes").string,
                promotional_frequency: r("PluginAttrTypes").string,
                promotional_topic: r("PluginAttrTypes").string
            }
        }, t
    })(n("IframePluginClass")), i.default = e
}, 98)