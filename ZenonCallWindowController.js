__d("ZenonCallWindowController", ["FBLogger", "Promise", "ZenonCallWindowErrors", "getErrorSafe"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (function() {
        function t(e, t) {
            var n = t.callWindowInitializerResource,
                r = t.callWindowOpener,
                o = t.uriBuilderResource;
            this.$2 = null, this.$3 = !1, this.$5 = null, this.$1 = e, this.$7 = o, this.$4 = n, this.$6 = r
        }
        var a = t.prototype;
        return a.initCall = function(a) {
            var t = this;
            if (this.$3) throw new(o("ZenonCallWindowErrors")).OpeningAnotherCallError;
            try {
                if (this.$2 && !this.$2.closed && a.joinContext.type === "thread") {
                    var i = a.joinContext.thread,
                        l = i.type === 15 ? i.secureOneToOneThreadPeerId : i.type === 16 ? i.e2eeThreadID : i.id;
                    if (this.$2.inCallWith === l) return this.$2.focus(), [this.$2, (e || (e = n("Promise"))).resolve({
                        alohaEscalatedMW: !1
                    })]
                }
            } catch (e) {
                r("FBLogger")("rtc_www").catching(r("getErrorSafe")(e)).warn("Failed to access inCallWith on call window")
            }
            var s = this.$6.openWindow(a);
            try {
                this.$2 && (this.$2.closed || this.$2.close(), this.$2 = null)
            } catch (e) {
                r("FBLogger")("rtc_www").catching(r("getErrorSafe")(e)).warn("Failed to access close on call window")
            }
            return this.$2 = s, this.$3 = !0, [s, (e || (e = n("Promise"))).all([this.$7.load(), this.$4.load()]).then(function(e) {
                var n = e[0],
                    r = e[1];
                return t.$5 === null && (t.$5 = new r(t.$1, new n(t.$1))), t.$5.initCall(t.$2, a)
            }).finally(function() {
                t.$3 = !1
            })]
        }, t
    })();
    l.default = s
}), 98)