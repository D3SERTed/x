__d("sdk.XFBML.LWIAdsInsights", ["IframePlugin", "sdk.createIframe"], function(e, t, n, r, o, a, i) {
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
                fbe_state: "string"
            }
        },
        _setUpSubscriptions: function() {
            var e = this;
            this.subscribe("xd.lwiadsinsights.load", function(t) {
                e._createIframe(t)
            })
        },
        _createIframe: function(t) {
            n("sdk.createIframe")({
                url: t.iframeURL,
                name: "LWIAdsInsightsRootIframe",
                root: document.body,
                height: 800,
                width: 1050
            })
        }
    }), t = e, i.default = t
}, 98)