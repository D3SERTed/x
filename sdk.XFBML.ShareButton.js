__d("sdk.XFBML.ShareButton", ["IframePlugin"], function(e, t, n, r, o, a, i) {
    "use strict";
    e = n("IframePlugin").extend({
        constructor: function(t, n, r, o) {
            this.parent(t, n, r, o)
        },
        getParams: function() {
            return {
                href: "url",
                layout: "string",
                mobile_iframe: "bool",
                type: "string",
                size: "string"
            }
        }
    }), t = e, i.default = t
}, 98)