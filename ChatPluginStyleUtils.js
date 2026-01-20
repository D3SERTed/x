__d("ChatPluginStyleUtils", ["LiveChatPluginConstants"], function(E, k, T, r, D, x, i) {
    var e = 44,
        t = 36,
        n = 17,
        o = 15,
        a = 22,
        l = 20,
        s = 6,
        u = 4,
        m = 16,
        p = 14,
        _ = 60,
        f = 44,
        g = 70,
        h = 86,
        y = 63,
        C = 76,
        b = 99,
        v = 114,
        S = 85,
        R = 98,
        L = 12;

    function E() {
        var e = screen.width;
        return e = "width: " + e + "px;", "padding: 0; position: fixed; z-index: 2147483646;box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.15);border-radius: 16px;bottom: 24px; top: auto; right:0;" + e
    }

    function k(e) {
        e instanceof HTMLElement && (e.style.marginTop = window.innerHeight - e.clientHeight + "px")
    }

    function I(e, t, n, r, o, a, i) {
        return t = G(t, r, o), r = z(a, i), o = j(e, n), a = d.extends({}, t, r, o), Object.fromEntries(c("Object", "entries", !1, a).sort())
    }

    function T(e, t, n, r, o, a, i) {
        return e = I(e, t, n, r, o, a, i), c("JSON", "stringify", !1, e)
    }

    function D(n, r, o, a, i) {
        switch (o = o + (n == "right" ? -2 : 43), r + _ - 16, r = r - 16, a === "none" ? i === "compact" ? r += f : r += _ : i === "compact" ? r += t : r += e, a = {
                bottom: r.toString() + "px",
                position: "fixed",
                width: "20px",
                height: "24px",
                zIndex: 2147483645,
                borderRadius: "4pt",
                background: "none"
            }, i = {}, n) {
            case "right":
                i = d.extends({}, a, {
                    right: o + "px"
                });
                break;
            case "left":
                i = d.extends({}, a, {
                    left: o + "px"
                });
                break
        }
        return r = Object.fromEntries(c("Object", "entries", !1, i).sort()), c("JSON", "stringify", !1, r)
    }

    function x(e, t, n, r, o, a, i, l) {
        var s = n;
        switch (t = t - 2.5, e === "left" && (s = n - 15, r === "none" ? a === "compact" ? s += f : s += _ : o === "none" ? r === "ask_us" ? a === "compact" ? s += C : s += h : a === "compact" ? s += y : s += g : r === "ask_us" ? a === "compact" ? s += R : s += v : a === "compact" ? s += S : s += b), n = {
                bottom: t.toString() + "px",
                position: "fixed",
                zIndex: 2147483646,
                height: "15px",
                width: "15px",
                borderRadius: "50%"
            }, o = {}, e) {
            case "right":
                o = d.extends({}, n, {
                    right: s + "px"
                });
                break;
            case "left":
                o = d.extends({}, n, {
                    left: s + "px"
                });
                break
        }
        return i === !1 && (o = d.extends({}, o, {
            animation: l === !0 ? "slideInFromBottomDelay 3.5s ease-out" : null,
            backgroundColor: "#31CC46",
            border: "2.5px solid white",
            height: "10px",
            width: "10px"
        })), Object.fromEntries(c("Object", "entries", !1, o).sort())
    }

    function $(e) {
        var t = "padding: 0; position: fixed; z-index: 2147483646;box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.15);border-radius: 16px;bottom: 24px; top: auto; right:0; margin: 0 12px; width: calc(100% - 24px);";
        return e = e === !0 ? " height: 60px;" : " height: 0px;", t += e, t
    }

    function P(n, r, o, a, i, l, s) {
        o = o - L, i === "none" ? l === "compact" ? i = f : i = _ : l === "compact" ? i = t : i = e, l = i + r, i = " bottom: " + l.toString() + "px;", r = "padding: 0; position: fixed; z-index: 2147483646; border-radius: 16px; top: auto; background: none; minHeight: 300px;";
        var u = " width: 399px;",
            c = " width: 324px;";
        switch (r = r + (s === "compact" ? c : u) + i, a ? r += " max-height: calc(100% - " + l.toString() + "px);" : r += " max-height: 0;", n) {
            case "right":
                r += " right: " + (o + 4) + "px;";
                break;
            case "left":
                r += " left: " + (o - 4) + "px;";
                break
        }
        return r
    }

    function N(e) {
        var t = "position: fixed; z-index: 2147483646; box-shadow: none; border-radius: 0; top: 0px; right: 0px; width: 100%;";
        return e = e === !0 ? " height: 100%; max-height: 100%;" : " max-height: 0px;", t += e, t
    }

    function M(e, t, n, o, a) {
        return t = w(t, n, o), e || (n = a ? r("LiveChatPluginConstants").RE_ENGAGEMENT_COLLAPSED_DIALOG_HEIGHT_COMPACT : r("LiveChatPluginConstants").RE_ENGAGEMENT_COLLAPSED_DIALOG_HEIGHT, o = a ? r("LiveChatPluginConstants").MAIN_IFRAME_PADDING_HEIGHT_WITH_COMPACT : r("LiveChatPluginConstants").MAIN_IFRAME_PADDING_HEIGHT, e = n + o, t += e - r("LiveChatPluginConstants").GREETING_TEXT_BOTTOM_SPACING_OFFEST), t
    }

    function w(n, r, o) {
        var a = L;
        return r === "none" ? o === "compact" ? a += f : a += _ : o === "compact" ? a += t : a += e, a + n
    }

    function A(e, t, n, r, o) {
        switch (n = n - L, t = w(t, r, o), r = {
                padding: 0,
                position: "fixed",
                zIndex: 2147483646,
                borderRadius: "16px",
                top: "auto",
                width: "247px",
                maxHeight: "calc(100% - 80px)",
                background: "none",
                height: "72px"
            }, o = d.extends({}, r, {
                bottom: t + "px"
            }), e) {
            case "right":
                o = d.extends({}, o, {
                    right: "6px",
                    marginRight: n + "px"
                });
                break;
            case "left":
                o = d.extends({}, o, {
                    left: "2px",
                    marginLeft: n + "px"
                });
                break
        }
        return o = d.extends({}, o, {
            animation: "slideInFromBottomDelay 3s ease-out"
        }), r = Object.fromEntries(c("Object", "entries", !1, o).sort()), c("JSON", "stringify", !1, r)
    }

    function F(e, t, n, r, o, a) {
        switch (n = n - L, t = w(t, o, a), o = " bottom: " + t.toString() + "px;", a = "padding: 0; position: fixed; z-index: 2147483646;border-radius: 16px; top: auto; width: 247px; max-height: calc(100% - 80px); background: none;" + o, t = a, e) {
            case "right":
                t += " right: 6px; margin-right: " + n + "px;";
                break;
            case "left":
                t += " left: 2px; margin-left: " + n + "px;";
                break
        }
        return t += r ? " animation: slideInFromBottomDelay 6s ease-out;" : " animation: slideInFromBottomDelay 3s ease-out;", t
    }

    function O(n, r, o, a, i, l) {
        a = l === "compact" ? f : _;
        var s = "position: fixed; z-index: 2147483646; box-shadow: none; border-radius: 18px 0px 18px 18px; right: 0px; width: calc(80% - 40px); bottom: 24px;";
        if (n != null && typeof o == "number") {
            s += " height: " + n + "px;";
            var u = o;
            n < a && (u = o + 12), s += " bottom: " + u + "px;"
        } else s += " height: 60px;";
        if (s += r === "left" ? " left: calc(84px + 5%);" : " left: 5%;", i !== "none" && typeof o == "number") switch (n = l === "compact" ? t : e, a = o + n + 12, s += " bottom: " + a + "px;", r) {
            case "right":
                s += " right: 20px; left: auto;";
                break;
            case "left":
                s += " left: 20px; right: auto;";
                break
        }
        return s
    }

    function B(n, r, o, a, i) {
        if (o = "position: fixed; z-index: 2147483646; box-shadow: none; border-radius: 18px 0px 18px 18px;width: 306px;bottom: 24px; right: 20px;", typeof r == "number" && (i = i === "compact" ? t : e, r = r + i + 12, o += " bottom: " + r + "px;"), typeof a == "number") switch (i = a - L, n) {
            case "right":
                o += " right: " + (i + 4) + "px; left:auto";
                break;
            case "left":
                o += " left: " + (i - 4) + "px; right:auto";
                break
        }
        return o
    }

    function W(e, t) {
        var n = {
                alignItems: "flex-start",
                background: "#FFFFFF",
                borderRadius: "18px",
                bottom: 0,
                boxShadow: "0 4px 12px 0 rgba(0, 0, 0, 0.15)",
                display: "flex",
                flexDirection: "row",
                position: "absolute"
            },
            r = d.extends({}, n, {
                marginLeft: "12px",
                padding: "8px 0px 8px 8px",
                width: "90%"
            });
        return n = d.extends({}, n, {
            padding: "8px 0px 8px 12px",
            width: "93%"
        }), e = e ? r : n, t === "desktop" && (e = d.extends({}, e, {
            cursor: "pointer"
        })), Object.fromEntries(c("Object", "entries", !1, e).sort())
    }

    function q(e, t) {
        var n = {
                display: "inline-block",
                fontSize: "17px",
                lineHeight: "22px",
                textAlign: "left",
                width: "90%",
                wordWrap: "break-word"
            },
            r = d.extends({}, n, {
                paddingRight: "18px"
            });
        return t === "mobile" && (r = d.extends({}, r, {
            paddingLeft: "12px"
        })), t = d.extends({}, n, {
            paddingRight: "12px",
            paddingLeft: "12px"
        }), n = e ? t : r, Object.fromEntries(c("Object", "entries", !1, n).sort())
    }

    function U(e, t) {
        var n = {
            position: "absolute",
            top: "-2px",
            width: "38px"
        };
        return t === "desktop" && (n = d.extends({}, n, {
            cursor: "pointer"
        })), t = d.extends({}, n, {
            left: "-4px"
        }), n = d.extends({}, n, {
            right: "-4px"
        }), e = e ? t : n, Object.fromEntries(c("Object", "entries", !1, e).sort())
    }

    function V(e) {
        return e = {
            visibility: e ? "hidden" : "visible"
        }, Object.fromEntries(c("Object", "entries", !1, e).sort())
    }

    function H() {
        var e = {
            outline: "none"
        };
        return Object.fromEntries(c("Object", "entries", !1, e).sort())
    }

    function G(e, t, n) {
        return {
            animation: K(t, n),
            background: "none",
            bottom: e.toString() + "px",
            display: "block",
            margin: "0 12px 0 12px",
            overflow: "visible",
            padding: "0",
            position: "fixed",
            top: "auto",
            zIndex: 2147483644
        }
    }

    function z(n, r) {
        return n !== "none" ? (n = r === "compact" ? t : e, {
            borderRadius: "60px",
            boxShadow: null,
            height: n + "px",
            width: "auto"
        }) : (n = r === "compact" ? f : _, {
            borderRadius: "60px",
            boxShadow: "0 4px 12px 0 rgba(0, 0, 0, 0.15)",
            height: n + "px",
            width: n + "px"
        })
    }

    function j(e, t) {
        switch (t = t - L, e) {
            case "right":
                return {
                    right: t + "px"
                };
            case "left":
                return {
                    left: t + "px"
                }
        }
    }

    function K(e, t) {
        return e ? null : t ? "slideInFromBottomDelay 3s ease-out" : "slideInFromBottom 0.3s ease-out"
    }
    i.LABELED_ENTRY_POINT_STANDARD_HEIGHT = e, i.LABELED_ENTRY_POINT_COMPACT_HEIGHT = t, i.LABELED_ENTRY_POINT_STANDARD_FONT_SIZE = n, i.LABELED_ENTRY_POINT_COMPACT_FONT_SIZE = o, i.LABELED_ENTRY_POINT_STANDARD_LINE_HEIGHT = a, i.LABELED_ENTRY_POINT_COMPACT_LINE_HEIGHT = l, i.LABELED_ENTRY_POINT_STANDARD_ICON_MARGIN_RIGHT = s, i.LABELED_ENTRY_POINT_COMPACT_ICON_MARGIN_RIGHT = u, i.LABELED_ENTRY_POINT_STANDARD_PADDING_HORIZONTAL = m, i.LABELED_ENTRY_POINT_COMPACT_PADDING_HORIZONTAL = p, i.ICON_ENTRY_POINT_STANDARD_HEIGHT = _, i.ICON_ENTRY_POINT_COMPACT_HEIGHT = f, i.LABELED_ONLY_ENTRY_POINT_STANDARD_WIDTH_SHORT = g, i.LABELED_ONLY_ENTRY_POINT_STANDARD_WIDTH_LONG = h, i.LABELED_ONLY_ENTRY_POINT_COMPACT_WIDTH_SHORT = y, i.LABELED_ONLY_ENTRY_POINT_COMPACT_WIDTH_LONG = C, i.LABELED_WITH_ICON_ENTRY_POINT_STANDARD_WIDTH_SHORT = b, i.LABELED_WITH_ICON_ENTRY_POINT_STANDARD_WIDTH_LONG = v, i.LABELED_WITH_ICON_ENTRY_POINT_COMPACT_WIDTH_SHORT = S, i.LABELED_WITH_ICON_ENTRY_POINT_COMPACT_WIDTH_LONG = R, i.getMobileStyleText = E, i.positionElementAtWindowFooter = k, i.getEntryPointStyle = I, i.getIconStyleText = T, i.getUnreadCountStyleText = D, i.getAvailabilityStatusStyleText = x, i.getMobileLandingStyleText = $, i.getDesktopStyleText = P, i.getMobileFullScreenStyleText = N, i.getDesktopGreetingBottomSpacingWithReEngagementDialog = M, i.getDesktopGreetingBottomSpacing = w, i.getDesktopGreetingStyleText = A, i.getDesktopWelcomeMessageStyleText = F, i.getMobileWelcomeMessageStyleText = O, i.getMobileReengagementCollapsedDialogStyleText = B, i.getWelcomeMessageBubbleStyle = W, i.getWelcomeMessageTextStyle = q, i.getMinusButtonStyle = U, i.getMinusButtonVisibility = V, i.getNoOutlineFocus = H
}, 98)