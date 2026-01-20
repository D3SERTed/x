__d("IGDSListCell.react", ["BaseDivider.react", "BaseListCell.react", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["hasBottomDivider", "horizontalSpacing", "verticalSpacing"],
        s, u = s || (s = o("react")),
        c = {
            0: {
                paddingInlineStart: "x1c1uobl",
                paddingInlineEnd: "xyri2b",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            12: {
                paddingInlineStart: "x1g0dm76",
                paddingInlineEnd: "xpdmqnj",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            16: {
                paddingInlineStart: "xf7dkkf",
                paddingInlineEnd: "xv54qhq",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            20: {
                paddingInlineStart: "x106a9eq",
                paddingInlineEnd: "x1xnnf8n",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            },
            24: {
                paddingInlineStart: "x13jy36j",
                paddingInlineEnd: "x64bnmy",
                paddingLeft: null,
                paddingRight: null,
                $$css: !0
            }
        },
        d = {
            6: {
                paddingTop: "x1yrsyyn",
                paddingBottom: "x10b6aqq",
                $$css: !0
            },
            8: {
                paddingTop: "x1y1aw1k",
                paddingBottom: "xwib8y2",
                $$css: !0
            },
            12: {
                paddingTop: "xz9dl7a",
                paddingBottom: "xsag5q8",
                $$css: !0
            },
            14: {
                paddingTop: "xyinxu5",
                paddingBottom: "x1g2khh7",
                $$css: !0
            }
        },
        m = {
            0: {
                marginInlineStart: "x1lziwak",
                marginInlineEnd: "x14z9mp",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            12: {
                marginInlineStart: "x1diwwjn",
                marginInlineEnd: "xbmvrgn",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            16: {
                marginInlineStart: "xyqm7xq",
                marginInlineEnd: "x1ys307a",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            20: {
                marginInlineStart: "xqsn43r",
                marginInlineEnd: "x3aesyq",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            24: {
                marginInlineStart: "xefazk8",
                marginInlineEnd: "xpwdb9g",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            }
        };

    function p(t) {
        var n = t.hasBottomDivider,
            o = n === void 0 ? !1 : n,
            a = t.horizontalSpacing,
            i = a === void 0 ? 16 : a,
            l = t.verticalSpacing,
            s = l === void 0 ? 6 : l,
            p = babelHelpers.objectWithoutPropertiesLoose(t, e);
        return u.jsxs(u.Fragment, {
            children: [u.jsx(r("BaseListCell.react"), babelHelpers.extends({
                xstyle: [c[i], d[s]]
            }, p)), o && u.jsx(r("BaseDivider.react"), {
                xstyle: m[i]
            })]
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)