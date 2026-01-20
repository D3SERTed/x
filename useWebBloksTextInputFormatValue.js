__d("useWebBloksTextInputFormatValue", ["WebBloksTextInputHelpers", "WebBloksTextInputMaskExtensionHandlerUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t) {
        var n = e.get("max_number_of_lines"),
            r = e.get("digits_key_listener"),
            a = o("WebBloksTextInputMaskExtensionHandlerUtils").getTextInputMaskExtensionProps(e.getValues(), t),
            i = a == null ? void 0 : a.onBeforeChange,
            l = n != null && n > 0 ? n : null;
        return function(e, t) {
            var n = t;
            if (i && (n = i(e, t)), l != null && (n = o("WebBloksTextInputHelpers").removeLineBreaks(n, l - 1)), r != null) {
                var a = new RegExp("[^" + r + "]", "gmi");
                n = n.replace(a, "")
            }
            return n
        }
    }
    l.default = e
}), 98)