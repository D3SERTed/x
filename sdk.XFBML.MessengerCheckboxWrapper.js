__d("sdk.XFBML.MessengerCheckboxWrapper", ["CORSRequest", "UrlMap", "sdk.Observable", "sdk.XFBML.MessengerCheckbox"], function(e, t, n, r, o, a, i) {
    e = function(t, n, r, o) {
        return new l(t, n, r, o)
    };
    var l = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, n, r, o) {
            var a;
            return a = e.call(this) || this, a.$MessengerCheckboxWrapper2 = t, a.$MessengerCheckboxWrapper3 = n, a.$MessengerCheckboxWrapper4 = r, a.$MessengerCheckboxWrapper5 = o, a
        }
        var o = t.prototype;
        return o.process = function() {
            var e = this,
                t = r("UrlMap").resolve("social_plugin") + "/new_domain_gating/";
            n("CORSRequest").execute(t, "get", {
                page_id: this.$MessengerCheckboxWrapper5.page_id,
                endpoint: this.$MessengerCheckboxWrapper4
            }, function(t) {
                e.$MessengerCheckboxWrapper5.should_use_new_domain = t.should_use_new_domain, e.$MessengerCheckboxWrapper1 = new(n("sdk.XFBML.MessengerCheckbox"))(e.$MessengerCheckboxWrapper2, e.$MessengerCheckboxWrapper3, e.$MessengerCheckboxWrapper4, e.$MessengerCheckboxWrapper5), e.$MessengerCheckboxWrapper1.subscribe("render", function() {
                    e.inform("render")
                }), e.$MessengerCheckboxWrapper1.process()
            })
        }, t
    })(r("sdk.Observable").Observable);
    t = e, i.default = t
}, 98)