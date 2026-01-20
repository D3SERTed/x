__d("sdk.XFBML.SendToMessengerWrapper", ["sdk.Observable", "sdk.XFBML.SendToMessenger"], function(e, t, n, r, o, a, i) {
    e = function(t, n, r, o) {
        return new l(t, n, r, o)
    };
    var l = (function(e) {
        d.inheritsLoose(t, e);

        function t(t, n, r, o) {
            var a;
            return a = e.call(this) || this, a.$SendToMessengerWrapper2 = t, a.$SendToMessengerWrapper3 = n, a.$SendToMessengerWrapper4 = r, a.$SendToMessengerWrapper5 = o, a
        }
        var r = t.prototype;
        return r.process = function() {
            var e = this;
            this.$SendToMessengerWrapper5.should_use_new_domain = !0, this.$SendToMessengerWrapper1 = new(n("sdk.XFBML.SendToMessenger"))(this.$SendToMessengerWrapper2, this.$SendToMessengerWrapper3, this.$SendToMessengerWrapper4, this.$SendToMessengerWrapper5), this.$SendToMessengerWrapper1.subscribe("render", function() {
                e.inform("render")
            }), this.$SendToMessengerWrapper1.process()
        }, t
    })(r("sdk.Observable").Observable);
    t = e, i.default = t
}, 98)