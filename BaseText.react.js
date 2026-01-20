__d("BaseText.react", ["BaseLineClamp.react", "BaseTextContext", "FBLogger", "react", "stylex", "testID"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u, c = u || (u = o("react")),
        d = u.useMemo,
        m = {
            base: {
                maxWidth: "x193iq5w",
                minWidth: "xeuugli",
                whiteSpace: "x1fj9vlw",
                wordBreak: "x13faqbe",
                wordWrap: "x1vvkbs",
                $$css: !0
            },
            block: {
                "::after_content": "x1s928wv",
                "::after_display": "xhkezso",
                "::after_height": "x1gmr53x",
                "::before_content": "x1cpjm7i",
                "::before_display": "x1fgarty",
                "::before_height": "x1943h6x",
                $$css: !0
            },
            inline: {
                display: "xt0psk2",
                $$css: !0
            }
        },
        p = {
            1: {
                "::before_marginTop": "x1ckan80",
                $$css: !0
            },
            2: {
                "::before_marginTop": "x1s3etm8",
                $$css: !0
            },
            3: {
                "::before_marginTop": "x1tu3fi",
                $$css: !0
            },
            4: {
                "::before_marginTop": "x4zkp8e",
                $$css: !0
            },
            5: {
                "::before_marginTop": "xudqn12",
                $$css: !0
            },
            6: {
                "::before_marginTop": "xtoi2st",
                $$css: !0
            },
            7: {
                "::before_marginTop": "x14z4hjw",
                $$css: !0
            },
            8: {
                "::before_marginTop": "x1ill7wo",
                $$css: !0
            },
            9: {
                "::before_marginTop": "xhau9xz",
                $$css: !0
            },
            10: {
                "::before_marginTop": "x14qwyeo",
                $$css: !0
            },
            11: {
                "::before_marginTop": "xb4g69",
                $$css: !0
            },
            12: {
                "::before_marginTop": "x1rov3wm",
                $$css: !0
            }
        },
        _ = {
            1: {
                "::after_marginBottom": "xo8pqpo",
                $$css: !0
            },
            2: {
                "::after_marginBottom": "xlf94lp",
                $$css: !0
            },
            3: {
                "::after_marginBottom": "x676frb",
                $$css: !0
            },
            4: {
                "::after_marginBottom": "x3x7a5m",
                $$css: !0
            },
            5: {
                "::after_marginBottom": "x41vudc",
                $$css: !0
            },
            6: {
                "::after_marginBottom": "xw06pyt",
                $$css: !0
            },
            7: {
                "::after_marginBottom": "x1g2y4wz",
                $$css: !0
            },
            8: {
                "::after_marginBottom": "x1x48ksl",
                $$css: !0
            },
            9: {
                "::after_marginBottom": "x1guzi96",
                $$css: !0
            },
            10: {
                "::after_marginBottom": "x1y9wsrc",
                $$css: !0
            },
            11: {
                "::after_marginBottom": "xykhf1w",
                $$css: !0
            },
            12: {
                "::after_marginBottom": "xe797ca",
                $$css: !0
            }
        },
        f = {
            1: {
                paddingBottom: "x1j85h84",
                $$css: !0
            },
            2: {
                paddingBottom: "x1120s5i",
                $$css: !0
            },
            3: {
                paddingBottom: "xg8j3zb",
                $$css: !0
            }
        },
        g = {
            auto: {
                $$css: !0
            },
            center: {
                textAlign: "x2b8uid",
                $$css: !0
            },
            end: {
                textAlign: "xp4054r",
                $$css: !0
            },
            start: {
                textAlign: "x1yc453h",
                $$css: !0
            }
        };

    function h(e, t) {
        var n = [p[e[0]], _[e[1]]],
            r = null;
        return e.length === 3 && t > 0 && (n[1] = _[e[1] + e[2]], r = f[e[2]]), [n, r]
    }

    function y(t, n) {
        function a(a) {
            var i, l = a.ref,
                u = babelHelpers.objectWithoutPropertiesLoose(a, e),
                p = u.alignment,
                _ = p === void 0 ? "start" : p,
                f = u.children,
                y = u.colorName,
                C = u.dir,
                b = u.elementType,
                v = b === void 0 ? "span" : b,
                S = u.htmlFor,
                R = u.id,
                L = u.isDenseModeEnabled,
                E = L === void 0 ? !1 : L,
                k = u.lines,
                I = k === void 0 ? 0 : k,
                T = u.styleName,
                D = u.testid,
                x = u.translate,
                $ = u.truncationTooltip,
                P = u.wrap,
                N = u.xstyle,
                M = E && t.stylesForDenseMode && (i = t.stylesForDenseMode[T]) != null ? i : t.styles[T],
                w = M.lineHeight,
                A = M.style,
                F = t.defaultFontFamily,
                O = t.offsets(T),
                B = t.colors[y],
                W = g[_],
                q = h(O, I),
                U = q[0],
                V = q[1],
                H = c.jsx(o("BaseTextContext").BaseTextContextProvider, {
                    nested: !0,
                    children: f
                }),
                G = d(function() {
                    return $ != null && n != null ? {
                        tooltipImpl: n,
                        tooltipProps: $
                    } : void 0
                }, [$]),
                z = o("BaseTextContext").useBaseTextContext();
            return z && z.nested ? c.jsx(v, babelHelpers.extends({}, r("testID")(D), {
                className: (s || (s = r("stylex")))(m.base, m.inline, F, A, B, W, N),
                htmlFor: S,
                id: R,
                ref: l,
                style: {
                    lineHeight: typeof w == "number" ? w + "px" : w
                },
                translate: x,
                children: H
            })) : (n == null && $ != null && r("FBLogger")("comet_ui", "BaseText").blameToPreviousFile().mustfix("Using truncation tooltip without tooltip impl"), c.jsx(r("BaseLineClamp.react"), {
                baselineAdjustmentXStyle: V,
                dir: C,
                elementType: v,
                htmlFor: S,
                id: R,
                lineHeight: w,
                lines: I,
                ref: l,
                testid: void 0,
                translate: x,
                truncationTooltip: G,
                wrap: P,
                xstyle: [m.base, m.block, F, A, B, W, U, N],
                children: H
            }))
        }
        return a.displayName = a.name + " [from " + i.id + "]", a
    }
    l.createBaseTextComponent = y
}), 98)