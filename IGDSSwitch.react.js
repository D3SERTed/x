__d("IGDSSwitch.react", ["BaseSwitch.react", "BaseView.react", "Locale", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = o("Locale").isRTL(),
        c = {
            slider: {
                height: "xd7y6wv",
                insetInlineStart: "x1ty65gk",
                left: null,
                right: null,
                top: "xxk6nc9",
                width: "x23j0i4",
                $$css: !0
            },
            sliderActiveLeft: {
                transform: "x8rrzuo",
                $$css: !0
            },
            sliderActiveRight: {
                transform: "xqyy0d1",
                $$css: !0
            },
            switch: {
                height: "x10w6t97",
                width: "x1ygkb0v",
                $$css: !0
            }
        },
        d = {
            slider: {
                height: "x1qx5ct2",
                insetInlineStart: "xaoy8p5",
                left: null,
                right: null,
                top: "xs7f9wi",
                width: "xw4jnvo",
                $$css: !0
            },
            sliderActiveLeft: {
                transform: "x1qjykg9",
                $$css: !0
            },
            sliderActiveRight: {
                transform: "x1psfjxj",
                $$css: !0
            },
            switch: {
                height: "xxk0z11",
                width: "x100vrsf",
                $$css: !0
            }
        },
        m = {
            slider: {
                height: "x1kpxq89",
                insetInlineStart: "xaoy8p5",
                left: null,
                right: null,
                top: "xs7f9wi",
                width: "xsmyaan",
                $$css: !0
            },
            sliderActiveLeft: {
                transform: "x11e568v",
                $$css: !0
            },
            sliderActiveRight: {
                transform: "xhco33r",
                $$css: !0
            },
            switch: {
                height: "xlup9mm",
                width: "x23j0i4",
                $$css: !0
            }
        },
        p = {
            background: {
                backgroundColor: "x15c3nr2",
                bottom: "x1ey2m1c",
                boxSizing: "x9f619",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                opacity: "xg01cxk",
                pointerEvents: "x47corl",
                position: "x10l6tqk",
                top: "x13vifvy",
                transitionDuration: "x1eub6wo",
                transitionProperty: "x19991ni",
                transitionTimingFunction: "x1d72o",
                $$css: !0
            },
            backgroundActive: {
                opacity: "x1hc1fzr",
                transitionDuration: "xii2z7h",
                transitionTimingFunction: "x1r7x56h",
                $$css: !0
            },
            disabled: {
                backgroundColor: "xs28akr",
                transitionDuration: "xii2z7h",
                transitionTimingFunction: "x1r7x56h",
                $$css: !0
            },
            disabledActive: {
                backgroundColor: "xg0fgvc",
                $$css: !0
            },
            slider: {
                backgroundColor: "xqptsep",
                borderStartStartRadius: "x12l2aii",
                borderStartEndRadius: "x1mbk4o",
                borderEndEndRadius: "x14vvt0a",
                borderEndStartRadius: "x1w3ol1v",
                pointerEvents: "x47corl",
                position: "x10l6tqk",
                transitionDuration: "x1eub6wo",
                transitionProperty: "x11xpdln",
                transitionTimingFunction: "x1d72o",
                $$css: !0
            },
            sliderActive: {
                transitionDuration: "xii2z7h",
                transitionTimingFunction: "x1r7x56h",
                $$css: !0
            },
            sliderDisabledOff: {
                backgroundColor: "x1jiakb7",
                $$css: !0
            },
            sliderDisabledOn: {
                backgroundColor: "xaq88iy",
                $$css: !0
            },
            switch: {
                backgroundColor: "x1bhb7k3",
                borderStartStartRadius: "xbjudin",
                borderStartEndRadius: "xnlwouz",
                borderEndEndRadius: "xpp8er5",
                borderEndStartRadius: "xs9wviy",
                borderTopWidth: "x972fbf",
                borderInlineEndWidth: "x10w94by",
                borderBottomWidth: "x1qhh985",
                borderInlineStartWidth: "x14e42zd",
                boxSizing: "x9f619",
                display: "x1rg5ohu",
                opacity: "x1hc1fzr",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                paddingTop: "xexx8yu",
                paddingInlineEnd: "xyri2b",
                paddingBottom: "x18d9i69",
                paddingInlineStart: "x1c1uobl",
                position: "x1n2onr6",
                transitionDuration: "x1eub6wo",
                transitionProperty: "x19991ni",
                transitionTimingFunction: "x1d72o",
                $$css: !0
            }
        };

    function _(e) {
        var t = o("react-compiler-runtime").c(28),
            n = e.ref,
            a = e["aria-describedby"],
            i = e["aria-hidden"],
            l = e["aria-label"],
            _ = e["aria-labelledby"],
            f = e.disabled,
            g = e.onClick,
            h = e.onValueChange,
            y = e.size,
            C = e.tabIndex,
            b = e.testid,
            v = e.value,
            S = e.xstyle,
            R = f === void 0 ? !1 : f,
            L = y === void 0 ? "medium" : y,
            E;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (E = {
            large: c,
            medium: d,
            small: m
        }, t[0] = E) : E = t[0];
        var k = E,
            I = k[L],
            T = u ? I.sliderActiveLeft : I.sliderActiveRight,
            D = b != null ? b : "BaseStyledSwitch",
            x = R && p.disabled,
            $;
        t[1] !== I.switch || t[2] !== x || t[3] !== S ? ($ = [p.switch, I.switch, x, S], t[1] = I.switch, t[2] = x, t[3] = S, t[4] = $) : $ = t[4];
        var P = v && p.backgroundActive,
            N = v && R && p.disabledActive,
            M;
        t[5] !== P || t[6] !== N ? (M = s.jsx(r("BaseView.react"), {
            xstyle: [p.background, P, N]
        }), t[5] = P, t[6] = N, t[7] = M) : M = t[7];
        var w = v && p.sliderActive,
            A = v && T,
            F = R && (v ? p.sliderDisabledOn : p.sliderDisabledOff),
            O;
        t[8] !== I.slider || t[9] !== w || t[10] !== A || t[11] !== F ? (O = s.jsx(r("BaseView.react"), {
            xstyle: [p.slider, I.slider, w, A, F]
        }), t[8] = I.slider, t[9] = w, t[10] = A, t[11] = F, t[12] = O) : O = t[12];
        var B;
        return t[13] !== a || t[14] !== i || t[15] !== l || t[16] !== _ || t[17] !== R || t[18] !== g || t[19] !== h || t[20] !== n || t[21] !== O || t[22] !== D || t[23] !== $ || t[24] !== M || t[25] !== C || t[26] !== v ? (B = s.jsxs(r("BaseSwitch.react"), {
            "aria-describedby": a,
            "aria-hidden": i,
            "aria-label": l,
            "aria-labelledby": _,
            checked: v,
            disabled: R,
            onClick: g,
            onValueChange: h,
            ref: n,
            tabIndex: C,
            testid: void 0,
            xstyle: $,
            children: [M, O]
        }), t[13] = a, t[14] = i, t[15] = l, t[16] = _, t[17] = R, t[18] = g, t[19] = h, t[20] = n, t[21] = O, t[22] = D, t[23] = $, t[24] = M, t[25] = C, t[26] = v, t[27] = B) : B = t[27], B
    }
    l.default = _
}), 98)