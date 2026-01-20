__d("sdk.cp.Actions", ["DOMEventListener", "MPNExplicitUserInteractions", "MPNLocalState", "MPNSingletonProvider", "sdk.DOM", "sdk.DocumentTitle", "sdk.URI", "sdk.WebStorage", "sdk.cp.Constants"], function(e, t, n, r, o, a, i) {
    "use strict";
    var l = (function() {
        function e() {}
        var t = e.prototype;
        return t.reloadIframe = function(e, t) {
            var o;
            if (e != null) {
                var a = new(n("sdk.URI"))(e.src),
                    i = a.getQueryData();
                i.local_state = (o = r("sdk.WebStorage").getLocalStorage()) == null ? void 0 : o.getItem(n("sdk.cp.Constants").localStateKey), i.request_time = Date.now(), (t === "true" || this.getExplicitUserInteractionFlag()) && (i.has_explicit_interaction = "1"), i.is_implicit_reload = "1", a.setQueryData(i), e.src = a.valueOf()
            }
        }, t.getExplicitUserInteractionFlag = function() {
            var e = r("sdk.WebStorage").getLocalStorage(),
                t = null;
            if (e != null) try {
                t = e.getItem(r("MPNLocalState").LOCAL_STATE_KEY)
            } catch (e) {
                return !1
            }
            if (t != null) try {
                return e = c("JSON", "parse", !1, t), r("MPNExplicitUserInteractions").hasUserInteraction(e == null ? void 0 : e.euit)
            } catch (e) {
                return !1
            }
            return !1
        }, t.setDialogAppearance = function(e, t) {
            if (e != null) {
                var n = t.height,
                    o = t.boxShadow,
                    a = t.margin,
                    i = t.width;
                t = t.bottom, o != null && r("sdk.DOM").setStyle(e, "boxShadow", o), a != null && r("sdk.DOM").setStyle(e, "margin", a), n != null && r("sdk.DOM").setStyle(e, "height", n), i != null && r("sdk.DOM").setStyle(e, "width", i), t != null && r("sdk.DOM").setStyle(e, "bottom", t)
            }
        }, t.blinkPageTitle = function(e) {
            var t = this;
            e != null ? (this.$2(), this.$1 = r("sdk.DocumentTitle").blink(e), n("DOMEventListener").add(window, "focus", function(e) {
                t.$2()
            })) : this.$1 && e == null && this.$2()
        }, t.$2 = function() {
            this.$1 != null && (this.$1.stop(), this.$1 = null)
        }, e
    })();
    e = new(n("MPNSingletonProvider"))(function() {
        return new l
    }), t = e.get(), i.default = t
}, 98)