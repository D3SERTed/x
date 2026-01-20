__d("ZenonCallInviteModelLoader", ["BaseEventEmitter", "Promise", "asyncToGeneratorRuntime", "emptyFunction", "requireDeferred"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = r("requireDeferred")("ZenonCallInviteModel").__setRef("ZenonCallInviteModelLoader"),
        u = r("requireDeferred")("delegateZenonCallInviteModel").__setRef("ZenonCallInviteModelLoader"),
        c = (function(t) {
            function o(e) {
                var n;
                return n = t.call(this) || this, n.$ZenonCallInviteModelLoader$p_1 = null, n.getCurrentInvite = function() {
                    return null
                }, n.startListening = function(e) {
                    this.$ZenonCallInviteModelLoader$p_1 = e
                }, n.stopListening = function() {
                    this.$ZenonCallInviteModelLoader$p_1 = null
                }, n.dismiss = r("emptyFunction"), n.accept = r("emptyFunction"), n.decline = r("emptyFunction"), n.$ZenonCallInviteModelLoader$p_2 = e, n
            }
            babelHelpers.inheritsLoose(o, t);
            var a = o.prototype;
            return a.init = (function() {
                var t = n("asyncToGeneratorRuntime").asyncToGenerator(function*() {
                    var t = yield(e || (e = n("Promise"))).all([s.load(), u.load()]), r = t[0], o = t[1], a = new r(this.$ZenonCallInviteModelLoader$p_2);
                    o(this, a), this.$ZenonCallInviteModelLoader$p_1 !== null && a.startListening(this.$ZenonCallInviteModelLoader$p_1)
                });

                function r() {
                    return t.apply(this, arguments)
                }
                return r
            })(), o
        })(r("BaseEventEmitter"));
    l.default = c
}), 98)