__d("sdk.XFBML.MessengerMessageUsWrapper", ["sdk.Observable", "sdk.XFBML.MessengerMessageUs"], function(e, t, n, r, o, a, i) {
    e = function(t, n, r, o) {
        return new l(t, n, r, o)
    };
    var l = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, n, r, o) {
            var a;
            return a = e.call(this) || this, a.$MessengerMessageUsWrapper2 = t, a.$MessengerMessageUsWrapper3 = n, a.$MessengerMessageUsWrapper4 = r, a.$MessengerMessageUsWrapper5 = o, a
        }
        var r = t.prototype;
        return r.process = function() {
            var e = this;
            this.$MessengerMessageUsWrapper5.should_use_new_domain = !0, this.$MessengerMessageUsWrapper1 = new(n("sdk.XFBML.MessengerMessageUs"))(this.$MessengerMessageUsWrapper2, this.$MessengerMessageUsWrapper3, this.$MessengerMessageUsWrapper4, this.$MessengerMessageUsWrapper5), this.$MessengerMessageUsWrapper1.subscribe("render", function() {
                e.inform("render")
            }), this.$MessengerMessageUsWrapper1.process()
        }, t
    })(r("sdk.Observable").Observable);
    t = e, i.default = t
}, 98)