__d("BaseSwitch.react", ["BaseFocusRing.react", "BaseInput.react", "BaseView.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "onFocusVisibleChange", "ref", "xstyle", "suppressFocusRing", "testid"],
        s, u = s || (s = o("react")),
        c = {
            switch: {
                cursor: "x1ypdohk",
                height: "x5yr21d",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                marginTop: "xdj266r",
                marginInlineEnd: "x14z9mp",
                marginBottom: "xat24cr",
                marginInlineStart: "x1lziwak",
                opacity: "x1w3u9th",
                outline: "x1a2a7pz",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                position: "x10l6tqk",
                top: "x13vifvy",
                width: "xh8yej3",
                $$css: !0
            },
            wrapper: {
                position: "x1n2onr6",
                $$css: !0
            }
        };

    function d(t) {
        var n = t.children,
            o = t.onFocusVisibleChange,
            a = t.ref,
            i = t.xstyle,
            l = t.suppressFocusRing,
            s = t.testid,
            d = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsx(r("BaseFocusRing.react"), {
            onFocusVisibleChange: o,
            suppressFocusRing: l,
            children: function(t) {
                var e;
                return u.jsxs(r("BaseView.react"), {
                    testid: void 0,
                    xstyle: [c.wrapper, t, i],
                    children: [n, u.jsx(r("BaseInput.react"), babelHelpers.extends({}, d, {
                        "aria-checked": (e = d.checked) != null ? e : !1,
                        ref: a,
                        role: "switch",
                        type: "checkbox",
                        xstyle: c.switch
                    }))]
                })
            }
        })
    }
    d.displayName = d.name + " [from " + i.id + "]";
    var m = u.memo(d);
    l.default = m
}), 98)