__d("WebBloksAccessibilityExtensionHandler", ["WebBloksAccessibilityUtils", "WebBloksBooleanUtils"], (function(t, n, r, o, a, i, l) {
    var e = {
            Button: "button",
            Header: "heading",
            "Image Button": "button",
            Image: "img",
            "Selected Button": "button",
            Text: "",
            Link: "link"
        },
        s = {
            getProps: function(n) {
                var t = n.getValues(),
                    r = t.enabled,
                    a = t.disabled,
                    i = t.role,
                    l = t.label,
                    s = {};
                return o("WebBloksBooleanUtils").isFalse(r) || (i && (s.role = e[i]), l != null && (s["aria-label"] = l)), s = babelHelpers.extends({}, o("WebBloksAccessibilityUtils").getFocusPropsForRole(s.role), s), o("WebBloksBooleanUtils").isTrue(a) && (s.disabled = !0, s["aria-disabled"] = !0), s
            }
        },
        u = s;
    l.default = u
}), 98)