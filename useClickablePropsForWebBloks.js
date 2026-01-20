__d("useClickablePropsForWebBloks", ["WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksConstants"], (function(t, n, r, o, a, i, l) {
    function e(e, t, n, r) {
        var a = o("WebBloksComponentContext").useWebBloksContext(),
            i = a.executeCatch,
            l = a.bloksContext,
            s = r === !0 ? function(e) {
                e.preventDefault()
            } : void 0;
        if (t == null) return {
            onClickCapture: s
        };

        function u(a) {
            r === !0 && a.preventDefault(), !o("WebBloksBooleanUtils").isFalse(n) && t != null && (a.preventDefault(), a.stopPropagation(), i(e, t, [e, l]))
        }
        var c = u,
            d = function(t) {
                t.keyCode === o("WebBloksConstants").KEY_RETURN ? u(t) : t.keyCode === o("WebBloksConstants").KEY_SPACE && t.preventDefault()
            },
            m = function(t) {
                t.keyCode === o("WebBloksConstants").KEY_SPACE && u(t)
            };
        return {
            onClick: c,
            onClickCapture: s,
            onKeyDown: d,
            onKeyUp: m
        }
    }
    l.default = e
}), 98)