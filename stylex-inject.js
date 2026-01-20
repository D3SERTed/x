__d("stylex-inject", ["CometSSRStyleXInjectionCollection", "CometStyleXSheet", "ServerJsRuntimeEnvironment", "gkx"], (function(t, n, r, o, a, i, l) {
    var e = !1;

    function s(t) {
        var n = t.ltr,
            a = t.rtl,
            i = a === void 0 ? null : a,
            l = t.priority;
        !e && r("gkx")("20935") && n.indexOf("@keyframes") === -1 && (e = !0), o("ServerJsRuntimeEnvironment").getExecutionContext() === "SSR" && o("CometSSRStyleXInjectionCollection").addStyleInjection(n, l, i), o("CometStyleXSheet").rootStyleSheet.insert(n, l, i)
    }
    l.default = s
}), 98)