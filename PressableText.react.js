__d("PressableText.react", ["ExecutionEnvironment", "Pressability", "PressableGroupContext", "RecoverableViolationWithComponentStack.react", "emptyHook", "joinClasses", "react", "stylex", "useCometErrorProject", "useMergeRefs", "useWebPressableTouchStartHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["accessibilityLabel", "accessibilityRelationship", "accessibilityRole", "accessibilityState", "children", "className_DEPRECATED", "direction", "disabled", "draggable", "focusable", "forwardedRef", "link", "nativeID", "onBlur", "onContextMenu", "onFocus", "onFocusChange", "onFocusVisibleChange", "onHoverChange", "onHoverEnd", "onHoverMove", "onHoverStart", "onPress", "onPressChange", "onPressEnd", "onPressMove", "onPressStart", "preventContextMenu", "preventDefault", "selectable", "style", "suppressFocusRing", "testID", "testOnly_state", "xstyle"],
        s, u, c, d = c || (c = o("react")),
        m = c,
        p = m.useCallback,
        _ = m.useContext,
        f = m.useRef,
        g = m.useState,
        h = ["menuitem", "tab", "none"],
        y = {
            article: "article",
            banner: "header",
            complementary: "aside",
            contentinfo: "footer",
            figure: "figure",
            form: "form",
            heading: "h1",
            label: "label",
            link: "a",
            list: "ul",
            listitem: "li",
            main: "main",
            navigation: "nav",
            none: "div",
            region: "section"
        };

    function C(e, t) {
        var n = "div";
        if ((t == null ? void 0 : t.url) != null && (t == null ? void 0 : t.url) !== "#" || h.includes(e) && (t == null ? void 0 : t.url) != null) n = "a";
        else if (e != null && e in y) {
            var r = y[e];
            n = r
        }
        return n
    }

    function b(e) {
        var t, n = e.accessibilityRole,
            o = e.link,
            a = (t = r("useCometErrorProject")()) != null ? t : "comet_infra";
        if (n === "link" && o == null) return d.jsx(r("RecoverableViolationWithComponentStack.react"), {
            errorMessage: "The 'link' prop is required with an 'accessibilityRole' of 'link'.",
            fallback: null,
            projectName: a
        });
        if (o != null) {
            if (n === "link" || h.includes(n)) {
                if (typeof o.url != "string") return d.jsx(r("RecoverableViolationWithComponentStack.react"), {
                    errorMessage: "The value of 'link.url' must be a valid string.",
                    fallback: null,
                    projectName: a
                });
                if (o.url === "") return d.jsx(r("RecoverableViolationWithComponentStack.react"), {
                    errorMessage: "An empty string is not valid for 'link.url'. Did you mean '#'?",
                    fallback: null,
                    projectName: a
                })
            } else if (o.url != null && o.url !== "" && o.url !== "#") return d.jsx(r("RecoverableViolationWithComponentStack.react"), {
                errorMessage: "The 'link' prop can only be used with an 'accessibilityRole' of 'link', " + h.toString(),
                fallback: null,
                projectName: a
            })
        }
        return null
    }
    b.displayName = b.name + " [from " + i.id + "]";
    var v = function(t) {
        var e = t.target,
            n = e.tagName,
            r = e.isContentEditable || n === "A" && e.href != null || n === "BUTTON" || n === "INPUT" || n === "SELECT" || n === "TEXTAREA";
        if (e.tabIndex === 0 && !r) {
            var o = t.key;
            if (o === "Enter") return !0;
            var a = e.getAttribute("role");
            if ((o === " " || o === "Spacebar") && (a === "button" || a === "combobox" || a === "menuitem" || a === "menuitemradio" || a === "option" || a === "tab")) return !0
        }
        return !1
    };

    function S(e) {
        return typeof document != "undefined" && typeof document.contains == "function" ? document.contains(e) : !1
    }

    function R(e) {
        for (var t = e; t != null;) {
            if (t instanceof HTMLAnchorElement && t.href != null) return !0;
            t = t.parentNode
        }
        return !1
    }
    var L = (s || (s = r("ExecutionEnvironment"))).canUseDOM ? o("Pressability").usePressability : r("emptyHook").thatReturnsNull;

    function E(e, t) {
        var n = e.altKey,
            r = e.ctrlKey,
            o = e.currentTarget,
            a = e.metaKey,
            i = e.shiftKey,
            l = e.target,
            s = l;
        s = S(l) ? l : o;
        var u = R(s),
            c = n || r || a || i;
        return t !== !1 && u && !c
    }

    function k(t) {
        var n = f(null),
            o = g(!1),
            a = o[0],
            i = o[1],
            l = g(!1),
            s = l[0],
            c = l[1],
            m = g(!1),
            h = m[0],
            y = m[1],
            b = g(!1),
            S = b[0],
            R = b[1],
            k = _(r("PressableGroupContext")),
            D = t.accessibilityLabel,
            x = t.accessibilityRelationship,
            $ = t.accessibilityRole,
            P = t.accessibilityState,
            N = t.children,
            M = t.className_DEPRECATED,
            w = t.direction,
            A = t.disabled,
            F = t.draggable,
            O = t.focusable,
            B = t.forwardedRef,
            W = t.link,
            q = t.nativeID,
            U = t.onBlur,
            V = t.onContextMenu,
            H = t.onFocus,
            G = t.onFocusChange,
            z = t.onFocusVisibleChange,
            j = t.onHoverChange,
            K = t.onHoverEnd,
            Q = t.onHoverMove,
            X = t.onHoverStart,
            Y = t.onPress,
            J = t.onPressChange,
            Z = t.onPressEnd,
            ee = t.onPressMove,
            te = t.onPressStart,
            ne = t.preventContextMenu,
            re = t.preventDefault,
            oe = t.selectable,
            ae = t.style,
            ie = t.suppressFocusRing,
            le = t.testID,
            se = t.testOnly_state,
            ue = t.xstyle,
            ce = babelHelpers.objectWithoutPropertiesLoose(t, e),
            de = C($, W),
            me = A === !0 || (P == null ? void 0 : P.disabled) === !0,
            pe = P == null ? void 0 : P.hidden,
            _e = de === "a" && me !== !0,
            fe = {
                disabled: me === !0 || (se == null ? void 0 : se.disabled) === !0 || !1,
                focused: a || (se == null ? void 0 : se.focused) === !0,
                focusVisible: s && ie !== !0 || (se == null ? void 0 : se.focusVisible) === !0,
                hovered: h || (se == null ? void 0 : se.hovered) === !0,
                pressed: S || (se == null ? void 0 : se.pressed) === !0
            },
            ge = typeof N == "function" ? N(fe) : N,
            he = typeof M == "function" ? M(fe) : M,
            ye = typeof ae == "function" ? ae(fe) : ae,
            Ce = typeof ue == "function" ? ue(fe) : ue;
        L(n, {
            disabled: me,
            onBlur: U,
            onContextMenu: V,
            onFocus: H,
            onFocusChange: I(i, G),
            onFocusVisibleChange: I(c, z),
            onHoverChange: I(y, j),
            onHoverEnd: K,
            onHoverMove: Q,
            onHoverStart: X,
            onPressChange: I(R, J),
            onPressEnd: Z,
            onPressMove: ee,
            onPressStart: te,
            preventContextMenu: ne,
            preventDefault: re == null ? !0 : re
        });
        var be = p(function(e) {
                Y && Y(e), (Y || W != null) && e.stopPropagation(), E(e, re) && e.nativeEvent.preventDefault()
            }, [W, Y, re]),
            ve = p(function(e) {
                if (v(e)) {
                    var t = e.key;
                    (t === " " || t === "Spacebar") && e.preventDefault(), Y && (Y(e), e.stopPropagation())
                }
            }, [Y]),
            Se;
        switch (w) {
            case "none":
                break;
            default: {
                w != null && (Se = w);
                break
            }
        }
        var Re = r("useMergeRefs")(n, B);
        r("useWebPressableTouchStartHandler")(n, k, be);
        var Le, Ee = de === "a" || $ === "button";
        Ee ? pe === !0 || O === !1 || me === !0 ? Le = -1 : Le = 0 : me !== !0 && pe !== !0 && O !== !1 && $ !== "none" && (Le = 0);
        var ke = W == null ? void 0 : W.download,
            Ie = (ke === !0 || typeof ke == "string") && _e,
            Te = $ === "none" ? "presentation" : $,
            De = d.jsx(de, babelHelpers.extends({}, ce, {
                "aria-activedescendant": x == null ? void 0 : x.activedescendant,
                "aria-busy": P == null ? void 0 : P.busy,
                "aria-checked": P == null ? void 0 : P.checked,
                "aria-controls": x == null ? void 0 : x.controls,
                "aria-current": x == null ? void 0 : x.current,
                "aria-describedby": x == null ? void 0 : x.describedby,
                "aria-details": x == null ? void 0 : x.details,
                "aria-disabled": me === !0 && Te !== "presentation" ? me : void 0,
                "aria-expanded": P == null ? void 0 : P.expanded,
                "aria-haspopup": x == null ? void 0 : x.haspopup,
                "aria-hidden": pe,
                "aria-invalid": P == null ? void 0 : P.invalid,
                "aria-label": D,
                "aria-labelledby": x == null ? void 0 : x.labelledby,
                "aria-owns": x == null ? void 0 : x.owns,
                "aria-pressed": P == null ? void 0 : P.pressed,
                "aria-readonly": P == null ? void 0 : P.readonly,
                "aria-required": P == null ? void 0 : P.required,
                "aria-selected": P == null ? void 0 : P.selected,
                attributionsrc: _e ? W == null ? void 0 : W.attributionsrc : void 0,
                children: ge,
                className: r("joinClasses")((u || (u = r("stylex")))(T.root, oe === !1 && T.notSelectable, fe.disabled && T.disabled, !fe.focusVisible && T.focusNotVisible, fe.focusVisible && Ee && T.linkFocusRing, Ce, k && T.rootInGroup), he),
                "data-testid": void 0,
                dir: Se,
                download: Ie ? ke : void 0,
                draggable: F,
                href: _e ? W == null ? void 0 : W.url : void 0,
                id: q,
                onClick: me ? void 0 : be,
                onKeyDown: me ? void 0 : ve,
                ref: Re,
                rel: _e ? W == null ? void 0 : W.rel : void 0,
                role: Te,
                style: ye,
                tabIndex: Le,
                target: _e ? W == null ? void 0 : W.target : void 0
            }));
        return De
    }
    k.displayName = k.name + " [from " + i.id + "]";

    function I(e, t) {
        return p(function(n) {
            e(n), t && t(n)
        }, [t, e])
    }
    var T = {
        disabled: {
            cursor: "x1h6gzvc",
            $$css: !0
        },
        focusNotVisible: {
            outline: "x1a2a7pz",
            $$css: !0
        },
        linkFocusRing: {
            outline: "x1gje4rg",
            $$css: !0
        },
        notSelectable: {
            userSelect: "x87ps6o",
            $$css: !0
        },
        root: {
            WebkitTapHighlightColor: "x1i10hfl",
            backgroundColor: "xjbqb8w",
            borderTopStyle: "x1ejq31n",
            borderInlineEndStyle: "x18oe1m7",
            borderBottomStyle: "x1sy0etr",
            borderInlineStartStyle: "xstzfhl",
            borderTopWidth: "x972fbf",
            borderInlineEndWidth: "x10w94by",
            borderBottomWidth: "x1qhh985",
            borderInlineStartWidth: "x14e42zd",
            boxSizing: "x9f619",
            cursor: "x1ypdohk",
            display: "xt0psk2",
            listStyleType: "x3ct3a4",
            listStylePosition: null,
            listStyleImage: null,
            marginTop: "xdj266r",
            marginInlineEnd: "x14z9mp",
            marginBottom: "xat24cr",
            marginInlineStart: "x1lziwak",
            paddingTop: "xexx8yu",
            paddingInlineEnd: "xyri2b",
            paddingBottom: "x18d9i69",
            paddingInlineStart: "x1c1uobl",
            textAlign: "x16tdsg8",
            textDecoration: "x1hl2dhg",
            touchAction: "xggy1nq",
            $$css: !0
        },
        rootInGroup: {
            touchAction: "x5ve5x3",
            $$css: !0
        }
    };
    l.default = k
}), 98)