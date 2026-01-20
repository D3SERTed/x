__d("XMDSListCellImpl.react", ["BaseDivider.react", "BaseListCell.react", "BaseRow.react", "CDSListCellRefContext", "CDSListContext", "CDSListTruncationLimitContext", "CDSMenuItemRoleContext", "CometCompositeStructureContext", "CometPressable.react", "CometPressableOverlay.react", "FBLogger", "XMDSListCellTextPairing.react", "XMDSText.react", "react", "stylex", "useCometPressableEventHandlers", "useMergeRefs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u, c = u || (u = o("react")),
        d = u,
        m = d.useContext,
        p = d.useEffect,
        _ = d.useMemo,
        f = d.useRef,
        g = d.useState,
        h = {
            16: {
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            }
        },
        y = {
            40: {
                alignItems: "x6s0dn4",
                height: "x1vqgdyp",
                justifyContent: "xl56j7k",
                width: "x100vrsf",
                $$css: !0
            }
        },
        C = {
            16: {
                width: "x1kky2od",
                $$css: !0
            },
            24: {
                width: "xvy4d1p",
                $$css: !0
            },
            32: {
                width: "x1td3qas",
                $$css: !0
            },
            40: {
                width: "x100vrsf",
                $$css: !0
            },
            48: {
                width: "x1useyqa",
                $$css: !0
            }
        },
        b = {
            deemphasized: {
                backgroundColor: "xljulmy",
                $$css: !0
            },
            primary: {
                $$css: !0
            }
        },
        v = {
            badgeMargin: {
                marginTop: "x1xmf6yo",
                $$css: !0
            },
            baseListCell: {
                flexBasis: "xdl72j9",
                flexGrow: "x1iyjqo2",
                flexShrink: "x2lah0s",
                minHeight: "x1mq37bv",
                paddingTop: "xdqstbe",
                paddingBottom: "x7oumki",
                $$css: !0
            },
            denseListCell: {
                minHeight: "x1gg8mnh",
                $$css: !0
            },
            listItemBorder: {
                ":first-child_borderStartEndRadius": "x1exlly7",
                ":first-child_borderStartStartRadius": "x1e7cf47",
                ":last-child_borderEndEndRadius": "x44cjkt",
                ":last-child_borderEndStartRadius": "x1dygckn",
                $$css: !0
            },
            listItemPressable: {
                display: "x1lliihq",
                position: "x1n2onr6",
                $$css: !0
            },
            menuItemMargin: {
                marginInlineStart: "x1ijvj0j",
                marginInlineEnd: "x19rhlwn",
                marginLeft: null,
                marginRight: null,
                $$css: !0
            },
            menuItemPressableOverlay: {
                borderStartStartRadius: "x1aw5mqg",
                borderStartEndRadius: "x1je6yt",
                borderEndEndRadius: "x18jemmn",
                borderEndStartRadius: "x1n8fppw",
                $$css: !0
            },
            metaStartAddOnSpacing: {
                marginInlineStart: "xdwrcjd",
                $$css: !0
            },
            metaText: {
                marginBottom: "xjpr12u",
                paddingTop: "x1nn3v0j",
                $$css: !0
            },
            metaTextOverride: {
                paddingTop: "x96k8nx",
                $$css: !0
            },
            pressable: {
                borderStartStartRadius: "x15mokao",
                borderStartEndRadius: "x1ga7v0g",
                borderEndEndRadius: "x16uus16",
                borderEndStartRadius: "xbiv7yw",
                display: "x78zum5",
                flexDirection: "xdt5ytf",
                minHeight: "x1mq37bv",
                ":first-child_borderStartEndRadius": "x1exlly7",
                ":first-child_borderStartStartRadius": "x1e7cf47",
                ":last-child_borderEndEndRadius": "x44cjkt",
                ":last-child_borderEndStartRadius": "x1dygckn",
                $$css: !0
            },
            selected: {
                backgroundColor: "x1av1boa",
                $$css: !0
            },
            selectedAccent: {
                backgroundColor: "x9intrv",
                $$css: !0
            },
            startIndentStyles: {
                display: "x1rg5ohu",
                $$css: !0
            },
            withAddon: {
                paddingTop: "x1gw22gp",
                paddingBottom: "x188425o",
                $$css: !0
            }
        };

    function S(t) {
        var n = t.ref,
            o = babelHelpers.objectWithoutPropertiesLoose(t, e),
            a = o.addOnBottom,
            i = o.addOnEnd,
            l = o.addOnEndVerticalAlign,
            u = o.addOnEndXStyle,
            d = o.addOnStart,
            S = o.addOnStartSize,
            R = o.addOnStartVerticalAlign,
            L = R === void 0 ? "top" : R,
            E = o["aria-checked"],
            k = o["aria-label"],
            I = o["aria-selected"],
            T = o.badge,
            D = o.colorVariant,
            x = D === void 0 ? "primary" : D,
            $ = o.contentId,
            P = o.contentVerticalAlign,
            N = P === void 0 ? "center" : P,
            M = o.contentXStyle,
            w = o.disabled,
            A = w === void 0 ? !1 : w,
            F = o.hasBottomDivider,
            O = F === void 0 ? !1 : F,
            B = o.linkProps,
            W = o.meta,
            q = o.metaAddOnStart,
            U = o.metaAddOnStartXStyle,
            V = o.metaColor,
            H = o.metaMaxLines,
            G = o.onPress,
            z = o.pressableId,
            j = o.role,
            K = o.selected,
            Q = K === void 0 ? !1 : K,
            X = o.startIndent,
            Y = o.subtitle,
            J = o.subtitleColor,
            Z = J === void 0 ? "secondaryText" : J,
            ee = o.subtitleMaxLines,
            te = o.testid,
            ne = o.title,
            re = o.titleColor,
            oe = re === void 0 ? "primaryText" : re,
            ae = o.titleMaxLines,
            ie = o.topText,
            le = o.topTextColor,
            se = le === void 0 ? "secondaryText" : le,
            ue = o.topTextMaxLines,
            ce = o.visuallyFocused,
            de = ce === void 0 ? !1 : ce,
            me = o.withLabelElement,
            pe = me === void 0 ? !1 : me,
            _e = m(r("CDSListContext")),
            fe = _e.density,
            ge = _e.selectedColorScheme,
            he = f(null),
            ye = f(null),
            Ce = m(r("CDSListTruncationLimitContext")),
            be = m(r("CDSListCellRefContext")),
            ve = m(r("CDSMenuItemRoleContext")),
            Se = G != null || B != null || pe,
            Re = m(r("CometCompositeStructureContext")),
            Le = Re.role,
            Ee = Le === "list",
            ke = r("useMergeRefs")(n, he, be != null && Ce && !Se ? be : null),
            Ie = r("useMergeRefs")(ye, be != null && Ce ? be : null),
            Te = g(null),
            De = Te[0],
            xe = Te[1],
            $e = B != null,
            Pe = d != null || i != null,
            Ne = G != null || $e,
            Me = f(!0);
        p(function() {
            var e = !Me.current;
            Me.current = !1;
            var t = he.current;
            !de || t == null || t.scrollIntoView == null || t.scrollIntoView({
                behavior: e ? "smooth" : "auto",
                block: "nearest"
            })
        }, [de]);
        var we = _(function() {
            if (k != null) return k;
            if ($e && De != null) return De
        }, [k, $e, De]);
        p(function() {
            if (!(!$e || k != null)) {
                var e = he.current;
                if (e == null) {
                    r("FBLogger")("comet_ui").mustfix("List cell ref not set");
                    return
                }
                xe(e.innerText)
            }
        }, [k, $e, Y, ne]);
        var Ae = r("useCometPressableEventHandlers")({
                disabled: A
            }),
            Fe = Ae[2],
            Oe = Fe.focused,
            Be = Fe.focusVisible,
            We = Fe.hovered,
            qe = Fe.pressed,
            Ue = Ae[3],
            Ve = X != null ? c.jsx("span", babelHelpers.extends({}, (s || (s = r("stylex"))).props([v.startIndentStyles, C[X]]))) : void 0,
            He = c.jsx(r("BaseListCell.react"), {
                addOnEnd: i,
                addOnEndVerticalAlign: l,
                addOnEndXStyle: u,
                addOnFooter: a,
                addOnStart: d != null ? d : Ve,
                addOnStartVerticalAlign: L,
                addOnStartXStyle: S && y[S],
                "aria-hidden": $e && we != null,
                "aria-label": Ne ? void 0 : k,
                content: c.jsxs("div", babelHelpers.extends({}, {
                    0: {},
                    2: {
                        className: "x1diwwjn"
                    },
                    1: {
                        className: "xbmvrgn"
                    },
                    3: {
                        className: "x1diwwjn xbmvrgn"
                    }
                } [(d != null || Ve != null) << 1 | (i != null) << 0], {
                    children: [c.jsx(r("XMDSListCellTextPairing.react"), {
                        density: fe,
                        selectedColorScheme: ge,
                        state: A ? "disabled" : Q ? "selected" : null,
                        subtitle: Y,
                        subtitleColor: Z,
                        subtitleMaxLines: ee,
                        title: ne,
                        titleColor: oe,
                        titleMaxLines: ae,
                        topText: ie,
                        topTextColor: se,
                        topTextMaxLines: ue
                    }), W != null ? c.jsxs(r("BaseRow.react"), {
                        align: "start",
                        verticalAlign: "center",
                        xstyle: [v.metaText, (ne != null || Y != null) && q == null && v.metaTextOverride, q != null && U],
                        children: [q != null ? q : null, c.jsx(r("XMDSText.react"), {
                            color: A ? "disabledText" : V != null ? V : "secondaryText",
                            maxLines: H,
                            textStyle: "meta",
                            xstyle: q != null && v.metaStartAddOnSpacing,
                            children: W
                        })]
                    }) : null, T && c.jsx(r("BaseRow.react"), {
                        align: "start",
                        verticalAlign: "center",
                        xstyle: ne != null || Y != null || W != null ? v.badgeMargin : void 0,
                        children: T
                    })]
                })),
                contentId: $,
                contentVerticalAlign: N,
                contentXStyle: M,
                ref: ke,
                role: Ee && (Ne || pe) ? "none" : void 0,
                tabIndex: Se ? void 0 : -1,
                testid: void 0,
                verticalAlign: "center",
                xstyle: [v.baseListCell, fe === "dense" && v.denseListCell, h[16], Pe && v.withAddon, v.listItemBorder, b[x], Q === !0 && (ge === "accent" ? v.selectedAccent : v.selected)]
            }),
            Ge = O && c.jsx(r("BaseDivider.react"), {
                ariaHidden: !0
            });
        if (pe) return c.jsxs(c.Fragment, {
            children: [c.jsxs("label", babelHelpers.extends({}, Ue, {
                className: (s || (s = r("stylex")))([v.listItemPressable, v.listItemBorder]),
                ref: Ie,
                tabIndex: -1,
                children: [He, c.jsx(r("CometPressableOverlay.react"), {
                    focusRingPosition: "inset",
                    focusVisible: Oe && Be || de,
                    hovered: We,
                    pressed: qe,
                    showFocusRing: !0,
                    xstyle: ve != null && v.menuItemPressableOverlay
                })]
            })), Ge]
        });
        if (!Ne) return c.jsxs(c.Fragment, {
            children: [He, Ge]
        });
        var ze = c.jsx(r("CometPressable.react"), {
            "aria-checked": E,
            "aria-label": we,
            "aria-selected": I != null ? I : Q || void 0,
            disabled: A,
            id: z,
            linkProps: B,
            onPress: G,
            overlayDisabled: !0,
            ref: Ie,
            role: j,
            suppressFocusRing: !0,
            xstyle: [v.pressable, fe === "dense" && v.denseListCell, b[x], ve != null && v.menuItemMargin],
            children: function(t) {
                return c.jsxs(c.Fragment, {
                    children: [He, c.jsx(r("CometPressableOverlay.react"), {
                        focusRingPosition: "inset",
                        focusVisible: t.focused && t.focusVisible || de,
                        hovered: t.hovered,
                        pressed: t.pressed,
                        showFocusRing: !0,
                        xstyle: ve != null && v.menuItemPressableOverlay
                    })]
                })
            }
        });
        return c.jsxs(c.Fragment, {
            children: [Ee ? c.jsx("div", {
                role: "listitem",
                className: "x1exlly7 x1e7cf47 x44cjkt x1dygckn",
                children: ze
            }) : ze, Ge]
        })
    }
    S.displayName = S.name + " [from " + i.id + "]", l.default = S
}), 98)