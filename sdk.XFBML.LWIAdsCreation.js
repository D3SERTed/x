__d("sdk.XFBML.LWIAdsCreation", ["IframePlugin", "sdk.createIframe"], function(e, t, n, r, o, a, i) {
    "use strict";
    e = n("IframePlugin").extend({
        constructor: function(t, n, r, o) {
            this.parent(t, n, r, o), this._setUpSubscriptions()
        },
        getParams: function() {
            return {
                fbe_extras: "string",
                fbe_redirect_uri: "string",
                fbe_scopes: "string",
                fbe_state: "string",
                hide_manage_button: "bool",
                hide_explore_more_options: "bool",
                preferred_ad_options: "string"
            }
        },
        _setUpSubscriptions: function() {
            var e = this;
            this.subscribe("xd.lwiadscreation.load", function(t) {
                e._createIframe(t)
            })
        },
        _createIframe: function(t) {
            n("sdk.createIframe")({
                url: t.iframeURL,
                name: "LWIAdsCreationRootIframe",
                root: document.body,
                height: 300,
                width: 950
            })
        }
    }), t = e, i.default = t
}, 98)