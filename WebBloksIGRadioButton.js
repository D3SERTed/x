__d("WebBloksIGRadioButton", ["IGDSRadioButton.react", "WebBloksBooleanUtils", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node,
            n = o("WebBloksBooleanUtils").isTrue(t.get("checked")),
            a = o("WebBloksBooleanUtils").isTrue(t.get("disabled"));
        return s.jsx("div", {
            "data-bloks-name": t.styleId,
            "data-disabled": a,
            children: s.jsx(r("IGDSRadioButton.react"), {
                isChecked: n,
                isDisabled: a,
                label: null,
                value: ""
            })
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)