__d("BaseLineClamp.react", ["CometPlaceholder.react", "FBLogger", "JSResourceForInteraction", "lazyLoadComponent", "promiseDone", "react", "stylex", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u, c = u || (u = o("react")),
        d = u,
        m = d.useEffect,
        p = d.useRef,
        _ = d.useState,
        f = r("JSResourceForInteraction")("BaseTooltip.react").__setRef("BaseLineClamp.react"),
        g = r("lazyLoadComponent")(f),
        h = "@supports (margin: 1cap)",
        y = {
            display: "x1lliihq",
            marginBottom: "xh5ptmr x1h2wjjm",
            marginTop: "x129342h x14iu460",
            $$css: !0
        },
        C = {
            multiLine: {
                display: "x1lliihq",
                maxWidth: "x193iq5w",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                $$css: !0
            },
            oneLine: {
                display: "x1lliihq",
                maxWidth: "x193iq5w",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                textOverflow: "xlyipyv",
                whiteSpace: "xuxw1ft",
                $$css: !0
            },
            root: {
                display: "x1lliihq",
                overflowX: "x1plvlek",
                overflowY: "xryxfnj",
                position: "x1n2onr6",
                $$css: !0
            },
            setLineHeight: function(t) {
                return [{
                    "--base-line-clamp-line-height": t != null ? "xyejjpt" : t,
                    lineHeight: t != null ? "x15dsfln" : t,
                    $$css: !0
                }, {
                    "--x---base-line-clamp-line-height": t != null ? t : void 0,
                    "--x-lineHeight": t != null ? t : void 0
                }]
            }
        },
        b = {
            balance: {
                textWrap: "x41virw",
                $$css: !0
            },
            nowrap: {
                textWrap: "x12jkypp",
                $$css: !0
            },
            pretty: {
                textWrap: "xi7mnp6",
                $$css: !0
            },
            wrap: {
                textWrap: "x199x1lr",
                $$css: !0
            }
        };

    function v(e, t, n, o) {
        if (e === 0) return [n, {
            lineHeight: t
        }];
        if (e === 1) {
            var a = c.jsx("span", babelHelpers.extends({}, (s || (s = r("stylex"))).props(C.oneLine, o), {
                children: n
            }));
            return [a, {
                lineHeight: t
            }]
        }
        var i = c.jsx("span", {
            className: (s || (s = r("stylex")))(C.multiLine, o),
            style: {
                WebkitBoxOrient: "vertical",
                WebkitLineClamp: e,
                display: "-webkit-box"
            },
            children: n
        });
        return [i, {
            lineHeight: t
        }]
    }

    function S(t) {
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = o.baselineAdjustmentXStyle,
            l = o.children,
            u = o.dir,
            d = o.elementType,
            h = d === void 0 ? "span" : d,
            y = o.htmlFor,
            S = o.id,
            R = o.lineHeight,
            L = o.lines,
            E = o.testid,
            k = o.translate,
            I = o.truncationTooltip,
            T = o.wrap,
            D = o.xstyle,
            x = p(null),
            $ = _(),
            P = $[0],
            N = $[1],
            M = _(!1),
            w = M[0],
            A = M[1],
            F = v(L, "var(--base-line-clamp-line-height)", l, a),
            O = F[0],
            B = F[1],
            W = R != null ? typeof R == "number" ? R + "px" : R : null,
            q = W != null && W.endsWith("px") ? W : "calc(" + (W != null ? W : "1") + " * 1em)",
            U = function() {
                var e, t = (e = x.current) == null ? void 0 : e.children[0];
                t == null || L < 1 || A(t.offsetWidth < t.scrollWidth || t.offsetHeight < t.scrollHeight)
            };
        m(function() {
            (I == null ? void 0 : I.tooltipImpl) != null && (f.preload(), r("promiseDone")(I.tooltipImpl.load(), function(e) {
                N(function(t) {
                    return e
                })
            }, function(e) {
                r("FBLogger")("comet_ui", "BaseLineClamp").blameToModule(I.tooltipImpl.getModuleIdAsRef()).catching(e).mustfix("Failed to load tooltip impl module")
            }))
        }, [I == null ? void 0 : I.tooltipImpl]);
        var V = r("useMergeRefs")(n, x),
            H = T && b[T],
            G = h,
            z = c.jsx(G, babelHelpers.extends({}, (s || (s = r("stylex"))).props([C.root, R != null && C.setLineHeight(q), H, D]), {
                "data-testid": void 0,
                dir: u,
                htmlFor: y,
                id: S,
                onMouseEnter: I != null && L > 0 ? U : void 0,
                ref: V,
                translate: k,
                children: O
            }));
        return w && I && P ? c.jsx(r("CometPlaceholder.react"), {
            fallback: z,
            name: i.id,
            children: c.jsx(g, babelHelpers.extends({
                tooltipImpl: P
            }, I.tooltipProps, {
                children: z
            }))
        }) : z
    }
    S.displayName = S.name + " [from " + i.id + "]", l.default = S
}), 98)