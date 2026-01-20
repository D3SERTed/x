__d("WebBloksBKSTextInputFormatterHandlerUtils", ["WebBloksComponentContext", "WebBloksUtils"], (function(t, n, r, o, a, i, l) {
    function e(e) {
        var t = o("WebBloksComponentContext").useWebBloksContext(),
            n = t.executeCatch,
            r = o("WebBloksUtils").findExtension(e.extensions, "bk.components.BKSTextInputFormatter");
        return function(e) {
            var t = r == null ? void 0 : r.getExpression("format_text");
            if (r != null && t != null) {
                var o = n(r, t, [e]);
                if (typeof o == "string") return o
            }
            return e
        }
    }
    l.useBKSTextInputFormatter = e
}), 98)