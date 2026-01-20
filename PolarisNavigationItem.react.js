__d("PolarisNavigationItem.react", ["IGDSBox.react", "IGDSTextVariants.react", "IGDSTooltip.react", "PolarisFastLink.react", "PolarisIGAnimated.react", "PolarisMenuQEHelpers", "PolarisNavLabelDisplayTypeContext", "PolarisNavigationActions", "PolarisNavigationHelpers", "PolarisReactRedux.react", "PolarisUA", "hasClipsDesktopTab", "polarisLogAction", "react", "react-compiler-runtime", "react-spring-wwwig", "shouldUseIGDSPrismNavPressStates", "stylex", "useMatchViewport", "useMergeRefs", "useSimplifiedDesktopNav"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useContext,
        p = c.useEffect,
        _ = c.useRef,
        f = c.useState,
        g = 850,
        h = {
            borderRadius: {
                borderStartStartRadius: "x1rl75mt",
                borderStartEndRadius: "x19t5iym",
                borderEndEndRadius: "xz7t8uv",
                borderEndStartRadius: "x13xmedi",
                $$css: !0
            },
            container: {
                boxSizing: "x9f619",
                display: "x3nfvp2",
                marginTop: "x1xmf6yo",
                marginBottom: "x1e56ztr",
                $$css: !0
            },
            containerResponsive: {
                "@media (max-width: 767px)_display": "x1dn74xm",
                "@media (max-width: 767px)_justifyContent": "xif99yt",
                "@media (max-width: 767px)_marginTop": "x172qv1o",
                "@media (max-width: 767px)_marginInlineEnd": "x4afuhf",
                "@media (max-width: 767px)_marginBottom": "x1lhsz42",
                "@media (max-width: 767px)_marginInlineStart": "x10v4vz6",
                "@media (min-width: 1264px)_alignItems": "xdoji71",
                "@media (min-width: 1264px)_flexDirection": "x1dejxi8",
                "@media (min-width: 1264px)_paddingTop": "x9k3k5o",
                "@media (min-width: 1264px)_paddingInlineEnd": "x8st7rj",
                "@media (min-width: 1264px)_paddingBottom": "x11hdxyr",
                "@media (min-width: 1264px)_paddingInlineStart": "x1eunh74",
                "@media (min-width: 1264px)_width": "x1wj20lx",
                $$css: !0
            },
            containerVisible: {
                alignItems: "x6s0dn4",
                flexDirection: "x1q0g3np",
                paddingTop: "xz9dl7a",
                paddingInlineEnd: "xpdmqnj",
                paddingBottom: "xsag5q8",
                paddingInlineStart: "x1g0dm76",
                width: "xh8yej3",
                $$css: !0
            },
            containerWithClipsTab: {
                marginTop: "xr9ek0c",
                marginBottom: "xjpr12u",
                "@media (min-height: 600px)_marginTop": "xo237n4",
                "@media (min-height: 600px)_marginBottom": "x6pnmvc",
                "@media (min-height: 900px)_marginTop": "x7nr27j",
                "@media (min-height: 900px)_marginBottom": "x12dmmrz",
                $$css: !0
            },
            containerWithPadding: {
                paddingTop: "xz9dl7a",
                paddingInlineEnd: "xpdmqnj",
                paddingBottom: "xsag5q8",
                paddingInlineStart: "x1g0dm76",
                $$css: !0
            },
            hover: {
                ":hover_backgroundColor": "x1l895ks",
                ":hover_transition": "x159b3zp",
                $$css: !0
            },
            label: {
                alignItems: "x6s0dn4",
                boxSizing: "x9f619",
                height: "xxk0z11",
                overflowX: "x6ikm8r",
                width: "xeq5yr9",
                $$css: !0
            },
            labelHidden: {
                display: "x1s85apg",
                $$css: !0
            },
            labelResponsive: {
                display: "x1s85apg",
                "@media (min-width:1264px)_display": "xzzcqpx",
                $$css: !0
            },
            labelVisible: {
                display: "x78zum5",
                $$css: !0
            },
            labelWithIcon: {
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            },
            navigationIconWithOpenSubpanel: {
                borderTopColor: "xl4qmuc",
                borderInlineEndColor: "xm4i03v",
                borderBottomColor: "xd18jyu",
                borderInlineStartColor: "xrgb9v1",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                paddingTop: "xzi3mdb",
                paddingInlineEnd: "x1kukv79",
                paddingBottom: "xxbrewl",
                paddingInlineStart: "x1iwz3mf",
                $$css: !0
            },
            navigationIconWithOpenSubpanelHighlight: {
                backgroundColor: "xnz67gz",
                paddingTop: "xzi3mdb",
                paddingInlineEnd: "x1kukv79",
                paddingBottom: "xxbrewl",
                paddingInlineStart: "x1iwz3mf",
                $$css: !0
            },
            navigationItemPressed: {
                transform: "x1har8x",
                $$css: !0
            },
            navigationPressed: {
                ":active_opacity": "x4gyw5p",
                $$css: !0
            },
            updatedBorderRadius: {
                borderStartStartRadius: "x1obq294",
                borderStartEndRadius: "x5a5i1n",
                borderEndEndRadius: "xde0f50",
                borderEndStartRadius: "x15x8krk",
                $$css: !0
            },
            updatedHover: {
                ":hover_backgroundColor": "x80pfx3",
                ":hover_transition": "x159b3zp",
                $$css: !0
            }
        },
        y = u.jsx("div", {
            style: {
                height: "24px",
                width: 0
            }
        });

    function C(t) {
        var n = o("react-compiler-runtime").c(126),
            a = t.actionName,
            i = t.addonEnd,
            l = t["aria-label"],
            s = t.badge,
            c = t.contextTooltipLabel,
            d = t["data-testid"],
            C = t.disableLabelTransition,
            v = t.hasOpenSubpanel,
            S = t.hasPadding,
            R = t.hoverEndAdornment,
            L = t.href,
            E = t.icon,
            k = t.isActive,
            I = t.label,
            T = t.menu,
            D = t.menuPosition,
            x = t.onClick,
            $ = t.onHoverEnd,
            P = t.onHoverStart,
            N = t.onMouseEnter,
            M = t.onMouseLeave,
            w = t.onPressStart,
            A = t.prefetchQueriesOnHover,
            F = t.preloadCodeOnMount,
            O = t.productAttribution,
            B = t.ref,
            W = t.section,
            q = t.target,
            U = t.tooltip,
            V = C === void 0 ? !1 : C,
            H = v === void 0 ? !1 : v,
            G = S === void 0 ? !0 : S,
            z = k === void 0 ? !1 : k,
            j = D === void 0 ? "above" : D,
            K;
        n[0] === Symbol.for("react.memo_cache_sentinel") ? (K = o("PolarisMenuQEHelpers").hasUpdatedNavHoverState(), n[0] = K) : K = n[0];
        var Q = K,
            X = o("PolarisReactRedux.react").useDispatch(),
            Y = r("useMatchViewport")("max", "width", o("PolarisNavigationHelpers").BOTTOM_STYLING_MAX_WIDTH),
            J = r("useMatchViewport")("min", "width", o("PolarisNavigationHelpers").SHOW_LABELS_MIN_WIDTH),
            Z = m(r("PolarisNavLabelDisplayTypeContext")),
            ee = c != null ? c : I,
            te;
        n[1] !== Z || n[2] !== J ? (te = (!J || Z === "hidden") && !o("PolarisUA").isMobile(), n[1] = Z, n[2] = J, n[3] = te) : te = n[3];
        var ne = te,
            re = ne && !Y && ee != null && ee !== "",
            oe;
        n[4] !== a ? (oe = function() {
            a != null && r("polarisLogAction")(a)
        }, n[4] = a, n[5] = oe) : oe = n[5];
        var ae = oe,
            ie;
        n[6] !== X ? (ie = function(t) {
            X(o("PolarisNavigationActions").setNavSelection(t))
        }, n[6] = X, n[7] = ie) : ie = n[7];
        var le = ie,
            se = f(!1),
            ue = se[0],
            ce = se[1],
            de = f(!1),
            me = de[0],
            pe = de[1],
            _e = f(!1),
            fe = _e[0],
            ge = _e[1],
            he = _(null),
            ye;
        n[8] === Symbol.for("react.memo_cache_sentinel") ? (ye = r("shouldUseIGDSPrismNavPressStates")(), n[8] = ye) : ye = n[8];
        var Ce = ye,
            be;
        n[9] === Symbol.for("react.memo_cache_sentinel") ? (be = function() {
            window.clearTimeout(he.current)
        }, n[9] = be) : be = n[9];
        var ve = be,
            Se, Re;
        n[10] === Symbol.for("react.memo_cache_sentinel") ? (Se = function() {
            return (function() {
                return ve()
            })
        }, Re = [ve], n[10] = Se, n[11] = Re) : (Se = n[10], Re = n[11]), p(Se, Re);
        var Le;
        n[12] !== ne || n[13] !== N ? (Le = function() {
            ve(), ce(!0), N == null || N(), ne && (he.current = window.setTimeout(function() {
                ge(!0)
            }, g))
        }, n[12] = ne, n[13] = N, n[14] = Le) : Le = n[14];
        var Ee = Le,
            ke;
        n[15] !== M ? (ke = function() {
            ve(), ce(!1), ge(!1), M == null || M()
        }, n[15] = M, n[16] = ke) : ke = n[16];
        var Ie = ke,
            Te = r("useSimplifiedDesktopNav")(),
            De;
        n[17] === Symbol.for("react.memo_cache_sentinel") ? (De = {
            duration: o("PolarisNavigationHelpers").NAV_LABEL_FADE_DURATION,
            easing: o("PolarisNavigationHelpers").easeInOutFn
        }, n[17] = De) : De = n[17];
        var xe = De,
            $e;
        n[18] !== Z ? ($e = {
            navLabelDisplayType: Z
        }, n[18] = Z, n[19] = $e) : $e = n[19];
        var Pe = $e,
            Ne;
        n[20] !== Pe ? (Ne = [Pe], n[20] = Pe, n[21] = Ne) : Ne = n[21];
        var Me;
        n[22] === Symbol.for("react.memo_cache_sentinel") ? (Me = {
            display: "none",
            opacity: 0,
            transform: "translateX(-16px)"
        }, n[22] = Me) : Me = n[22];
        var we = Z === "hidden" ? "none" : "flex",
            Ae = Z === "hidden" ? 0 : 1,
            Fe = Z === "hidden" ? "translateX(-16px)" : "translateX(0px)",
            Oe;
        n[23] !== we || n[24] !== Ae || n[25] !== Fe ? (Oe = {
            config: xe,
            from: Me,
            keys: b,
            update: {
                display: we,
                opacity: Ae,
                transform: Fe
            }
        }, n[23] = we, n[24] = Ae, n[25] = Fe, n[26] = Oe) : Oe = n[26];
        var Be = o("react-spring-wwwig").useTransition(Ne, Oe),
            We;
        n[27] === Symbol.for("react.memo_cache_sentinel") ? (We = {
            config: xe,
            enter: {
                opacity: 1
            },
            from: {
                opacity: 0
            },
            initial: {
                opacity: 1
            },
            leave: {
                opacity: 0
            }
        }, n[27] = We) : We = n[27];
        var qe = o("react-spring-wwwig").useTransition(Z, We),
            Ue = Te && !V ? Be : qe,
            Ve = _(null),
            He;
        if (n[28] !== H || n[29] !== z || n[30] !== I || n[31] !== Z || n[32] !== J || n[33] !== U) {
            var Ge = U != null && J && Z !== "hidden",
                ze;
            n[35] !== Ge ? (ze = {
                0: "",
                1: "x9f619 x78zum5 x11lfxj5 x1q7wof4"
            } [!!Ge << 0], n[35] = Ge, n[36] = ze) : ze = n[36];
            var je;
            n[37] === Symbol.for("react.memo_cache_sentinel") ? (je = {
                width: "100%"
            }, n[37] = je) : je = n[37];
            var Ke;
            n[38] !== H || n[39] !== z || n[40] !== I ? (Ke = z && !H ? u.jsx(o("IGDSTextVariants.react").IGDSTextLabelEmphasized, {
                maxLines: 1,
                children: I
            }) : u.jsx(o("IGDSTextVariants.react").IGDSTextLabel, {
                maxLines: 1,
                children: I
            }), n[38] = H, n[39] = z, n[40] = I, n[41] = Ke) : Ke = n[41];
            var Qe;
            n[42] !== ze || n[43] !== Ke ? (Qe = u.jsx("div", {
                className: ze,
                style: je,
                children: Ke
            }), n[42] = ze, n[43] = Ke, n[44] = Qe) : Qe = n[44];
            var Xe = Qe;
            U != null && Ge ? He = U(Xe) : He = Xe, n[28] = H, n[29] = z, n[30] = I, n[31] = Z, n[32] = J, n[33] = U, n[34] = He
        } else He = n[34];
        var Ye;
        n[45] !== E || n[46] !== He || n[47] !== Z || n[48] !== Te ? (Ye = function(n) {
            return !Te && Z === "hidden" ? null : u.jsx(r("PolarisIGAnimated.react").div, {
                className: (e || (e = r("stylex")))(h.label, E != null && h.labelWithIcon, Te ? h.labelVisible : [Z === "hidden" && h.labelHidden, Z === "responsive" && h.labelResponsive, Z === "visible" && h.labelVisible]),
                style: n,
                children: u.jsx("div", {
                    style: {
                        width: "100%"
                    },
                    children: He
                })
            })
        }, n[45] = E, n[46] = He, n[47] = Z, n[48] = Te, n[49] = Ye) : Ye = n[49];
        var Je;
        n[50] !== Ue || n[51] !== Ye ? (Je = Ue(Ye), n[50] = Ue, n[51] = Ye, n[52] = Je) : Je = n[52];
        var Ze;
        n[53] !== Je ? (Ze = u.jsx(u.Fragment, {
            children: Je
        }), n[53] = Je, n[54] = Ze) : Ze = n[54];
        var et = Ze,
            tt;
        n[55] !== ne || n[56] !== Z ? (tt = {
            0: {
                className: "x1n2onr6"
            },
            1: {
                className: "x1n2onr6 x6s0dn4 x78zum5"
            }
        } [!!(ne && Z !== "visible") << 0], n[55] = ne, n[56] = Z, n[57] = tt) : tt = n[57];
        var nt = r("useMergeRefs")(Ve, B),
            rt;
        n[58] !== ae || n[59] !== x || n[60] !== le || n[61] !== W ? (rt = function(t) {
            W != null && le(W), x != null && x(t), ae()
        }, n[58] = ae, n[59] = x, n[60] = le, n[61] = W, n[62] = rt) : rt = n[62];
        var ot;
        n[63] === Symbol.for("react.memo_cache_sentinel") ? (ot = function(t) {
            pe(t)
        }, n[63] = ot) : ot = n[63];
        var at;
        n[64] !== H || n[65] !== G || n[66] !== Y || n[67] !== Z || n[68] !== me ? (at = (e || (e = r("stylex"))).props(h.container, Q ? h.updatedBorderRadius : h.borderRadius, Ce && me && h.navigationItemPressed, o("hasClipsDesktopTab").hasClipsDesktopTab() && !Y && h.containerWithClipsTab, G && h.containerWithPadding, !Y && (Q ? h.updatedHover : h.hover), Z === "responsive" && h.containerResponsive, (Z === "responsive" || Z === "visible") && (Q ? h.updatedBorderRadius : h.borderRadius), Z === "visible" && h.containerVisible, Z === "hidden" && !Y && H && !Ce && h.navigationIconWithOpenSubpanel, Z === "hidden" && !Y && H && Ce && h.navigationIconWithOpenSubpanelHighlight), n[64] = H, n[65] = G, n[66] = Y, n[67] = Z, n[68] = me, n[69] = at) : at = n[69];
        var it;
        n[70] !== ue || n[71] !== me ? (it = {
            0: {
                className: "x9f619 xxk0z11 xii2z7h x11xpdln x19c4wfv xvy4d1p"
            },
            2: {
                className: "x9f619 xxk0z11 x11xpdln xvy4d1p x1o5bo1o x1eub6wo x19c4wfv"
            },
            1: {
                className: "x9f619 xxk0z11 xii2z7h x11xpdln x19c4wfv xvy4d1p x1ueewp2"
            },
            3: {
                className: "x9f619 xxk0z11 x11xpdln xvy4d1p x1eub6wo x19c4wfv x1ueewp2"
            }
        } [!!ue << 1 | !!(!Ce && me) << 0], n[70] = ue, n[71] = me, n[72] = it) : it = n[72];
        var lt = E != null ? E : y,
            st;
        n[73] !== z || n[74] !== it || n[75] !== lt ? (st = u.jsx("div", babelHelpers.extends({
            "aria-selected": z
        }, it, {
            children: lt
        })), n[73] = z, n[74] = it, n[75] = lt, n[76] = st) : st = n[76];
        var ut;
        n[77] !== s || n[78] !== st ? (ut = u.jsx("div", {
            children: u.jsxs(r("IGDSBox.react"), {
                display: "flex",
                position: "relative",
                children: [st, s]
            })
        }), n[77] = s, n[78] = st, n[79] = ut) : ut = n[79];
        var ct = !Y && et,
            dt;
        n[80] !== R || n[81] !== ue || n[82] !== Y ? (dt = !Y && R != null && u.jsx("div", babelHelpers.extends({}, {
            0: {
                className: "x6s0dn4 x78zum5 x5yr21d xtijo5x xg01cxk x1g0dm76 xpdmqnj x10l6tqk x13vifvy"
            },
            1: {
                className: "x6s0dn4 x78zum5 x5yr21d xtijo5x x1g0dm76 xpdmqnj x10l6tqk x13vifvy x1hc1fzr x1d8287x x19991ni"
            }
        } [!!ue << 0], {
            children: R
        })), n[80] = R, n[81] = ue, n[82] = Y, n[83] = dt) : dt = n[83];
        var mt;
        n[84] !== i || n[85] !== Y ? (mt = !Y && i != null && u.jsx("div", {
            className: "x6s0dn4 x78zum5 x5yr21d xtijo5x x1g0dm76 xpdmqnj x10l6tqk x13vifvy",
            children: i
        }), n[84] = i, n[85] = Y, n[86] = mt) : mt = n[86];
        var pt;
        n[87] !== at || n[88] !== ut || n[89] !== ct || n[90] !== dt || n[91] !== mt ? (pt = u.jsxs("div", babelHelpers.extends({}, at, {
            children: [ut, ct, dt, mt]
        })), n[87] = at, n[88] = ut, n[89] = ct, n[90] = dt, n[91] = mt, n[92] = pt) : pt = n[92];
        var _t;
        n[93] !== l || n[94] !== Ee || n[95] !== Ie || n[96] !== L || n[97] !== $ || n[98] !== P || n[99] !== w || n[100] !== A || n[101] !== F || n[102] !== O || n[103] !== rt || n[104] !== pt || n[105] !== q ? (_t = u.jsx(r("PolarisFastLink.react"), {
            "aria-label": l,
            href: L,
            onClick: rt,
            onHoverEnd: $,
            onHoverStart: P,
            onMouseEnter: Ee,
            onMouseLeave: Ie,
            onPressChange: ot,
            onPressStart: w,
            prefetchQueriesOnHover: A,
            preloadCodeOnMount: F,
            productAttribution: O,
            target: q,
            xstyle: Ce && h.navigationPressed,
            children: pt
        }), n[93] = l, n[94] = Ee, n[95] = Ie, n[96] = L, n[97] = $, n[98] = P, n[99] = w, n[100] = A, n[101] = F, n[102] = O, n[103] = rt, n[104] = pt, n[105] = q, n[106] = _t) : _t = n[106];
        var ft;
        n[107] !== Y || n[108] !== T || n[109] !== j || n[110] !== Z || n[111] !== J ? (ft = T != null && u.jsx("div", babelHelpers.extends({}, {
            0: {},
            8: {
                className: "x1n2onr6"
            },
            4: {
                className: "xy75b87 x10l6tqk"
            },
            12: {
                className: "xy75b87 x10l6tqk"
            },
            2: {
                className: "x1ey2m1c x10l6tqk"
            },
            10: {
                className: "x1ey2m1c x10l6tqk"
            },
            6: {
                className: "x1ey2m1c x10l6tqk"
            },
            14: {
                className: "x1ey2m1c x10l6tqk"
            },
            1: {
                className: "x1gnwnvp x10l6tqk x19p5mho"
            },
            9: {
                className: "x1gnwnvp x10l6tqk x19p5mho"
            },
            5: {
                className: "xy75b87 x1gnwnvp x10l6tqk x19p5mho"
            },
            13: {
                className: "xy75b87 x1gnwnvp x10l6tqk x19p5mho"
            },
            3: {
                className: "x1ey2m1c x1gnwnvp x10l6tqk x19p5mho"
            },
            11: {
                className: "x1ey2m1c x1gnwnvp x10l6tqk x19p5mho"
            },
            7: {
                className: "x1ey2m1c x1gnwnvp x10l6tqk x19p5mho"
            },
            15: {
                className: "x1ey2m1c x1gnwnvp x10l6tqk x19p5mho"
            }
        } [!!(J && j === "below") << 3 | (j === "above") << 2 | ((!J || Z === "hidden") && !Y && j === "below") << 1 | !!Y << 0], {
            children: T
        })), n[107] = Y, n[108] = T, n[109] = j, n[110] = Z, n[111] = J, n[112] = ft) : ft = n[112];
        var gt;
        n[113] !== tt || n[114] !== nt || n[115] !== _t || n[116] !== ft || n[117] !== d ? (gt = u.jsxs("div", babelHelpers.extends({}, tt, {
            "data-testid": void 0,
            ref: nt,
            children: [_t, ft]
        })), n[113] = tt, n[114] = nt, n[115] = _t, n[116] = ft, n[117] = d, n[118] = gt) : gt = n[118];
        var ht = gt,
            yt;
        if (U != null && (!J || Te && Z === "hidden")) {
            var Ct;
            n[119] !== ht || n[120] !== U ? (Ct = U(ht), n[119] = ht, n[120] = U, n[121] = Ct) : Ct = n[121], yt = Ct
        } else yt = ht;
        var bt = fe && re && ue,
            vt;
        return n[122] !== ee || n[123] !== bt || n[124] !== yt ? (vt = u.jsx(r("IGDSTooltip.react"), {
            isVisible: bt,
            tooltip: ee,
            useFadeTransition: !0,
            children: yt
        }), n[122] = ee, n[123] = bt, n[124] = yt, n[125] = vt) : vt = n[125], vt
    }

    function b() {
        return "label"
    }
    l.default = C
}), 98)