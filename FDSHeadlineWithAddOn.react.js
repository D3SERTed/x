__d("FDSHeadlineWithAddOn.react", ["BaseRow.react", "BaseRowItem.react", "FDSText.react", "Locale", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["headlineRef", "ref"],
        s, u = s || (s = o("react")),
        c = {
            addOn: {
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                justifyContent: "xl56j7k",
                marginInlineStart: "x13fj5qh",
                $$css: !0
            },
            nonBreakingSpace: {
                visibility: "xlshs6z",
                width: "xnalus7",
                $$css: !0
            }
        },
        d = {
            ltr: {
                direction: "xzt5al7",
                $$css: !0
            },
            rtl: {
                direction: "xzyj77d",
                $$css: !0
            }
        };

    function m(t) {
        var n = t.headlineRef,
            a = t.ref,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = i.addOn,
            s = i.children,
            m = i.color,
            p = i.id,
            _ = i.isPrimaryHeading,
            f = i.isSemanticHeading,
            g = i.numberOfLines,
            h = i.truncationTooltip,
            y = i.type;
        return u.jsx(r("FDSText.react"), {
            isSemanticHeading: !1,
            ref: a,
            type: y,
            children: u.jsxs(r("BaseRow.react"), {
                verticalAlign: "center",
                xstyle: d[o("Locale").isRTL() ? "rtl" : "ltr"],
                children: [u.jsx(r("BaseRowItem.react"), {
                    expanding: !0,
                    children: u.jsx(r("FDSText.react"), {
                        color: m,
                        id: p,
                        isPrimaryHeading: _,
                        isSemanticHeading: f,
                        numberOfLines: g,
                        ref: n,
                        truncationTooltip: h,
                        type: y,
                        children: s
                    })
                }), u.jsx(r("BaseRowItem.react"), {
                    verticalAlign: "top",
                    xstyle: c.addOn,
                    children: u.jsxs(r("BaseRow.react"), {
                        verticalAlign: "center",
                        children: [u.jsx(r("BaseRowItem.react"), {
                            xstyle: c.nonBreakingSpace,
                            children: "\xA0"
                        }), u.jsx(r("BaseRowItem.react"), {
                            children: u.jsx(r("BaseRow.react"), {
                                children: l
                            })
                        })]
                    })
                })]
            })
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.default = m
}), 98)