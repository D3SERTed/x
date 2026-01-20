__d("WebBloksNavbar", ["WebBloksAbstractButton", "WebBloksComponentContext", "WebBloksNavbarBackButton", "WebBloksScreen", "WebBloksScreenHost", "WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react", "useClickablePropsForWebBloks"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react")),
        u = e.useMemo,
        c = o("WebBloksStyle").createStyles({
            root: {
                height: 52,
                width: "100%",
                zIndex: 1,
                backgroundColor: o("WebBloksTheme").WebBloksThemeVars["navbar-bg"],
                padding: 8,
                borderBottomStyle: "solid",
                borderBottomColor: o("WebBloksTheme").WebBloksThemeVars.separator,
                borderBottomWidth: 1,
                justifyContent: "center"
            },
            backButton: {
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
                flexGrow: 0,
                flexDirection: "row",
                justifyContent: "center"
            },
            titleContainer: {
                alignItems: "center",
                flexGrow: 1,
                fontWeight: 600,
                justifyContent: "center"
            },
            titleContainerMargin: {
                marginRight: 28
            },
            title: {
                flexGrow: 1,
                alignItems: "center",
                justifyContent: "center",
                margin: "0 0px",
                textAlign: "center"
            },
            trailingButtons: {
                display: "flex",
                flexShrink: 0,
                alignItems: "center",
                flexDirection: "row-reverse",
                justifyContent: "center"
            }
        });

    function d(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            a = n.objectSet,
            i = n.executeCatch,
            l = n.renderNode,
            d = n.ownerContext,
            p = n.isLoadingNode,
            _ = a.navigationManager,
            f = t.getValues(),
            g = f.contribs,
            h = f.hide_navbar,
            y = f.title,
            C = u(function() {
                var e = [],
                    n = null;
                if (g == null) return {
                    titleBloksNode: n,
                    trailingButtons: e
                };
                for (var u of g) {
                    var c = u.getValues(),
                        _ = u.getExpression("custom_title_parseresult");
                    if (_ != null) {
                        var f = void 0;
                        p && d ? f = d.executeCatch(_.getValue(), []) : f = i(t, _, []);
                        var h = o("WebBloksScreen").WebBloksScreen.fromBloksParseResult(a, o("WebBloksUtils").cast(f), {
                            isModal: !1,
                            isEmbedded: !0
                        });
                        n = s.jsx(r("WebBloksScreenHost"), {
                            screen: h
                        })
                    }
                    if (c.trailing_buttons !== void 0)
                        for (var y of c.trailing_buttons) e.push(s.jsx(m, {
                            node: y
                        }, y.clientId));
                    if (c.right_buttons !== void 0)
                        for (var C of c.right_buttons) e.push(l(C))
                }
                return {
                    titleBloksNode: n,
                    trailingButtons: e
                }
            }, [g, i, p, t, a, d, l]),
            b = C.titleBloksNode,
            v = C.trailingButtons;
        if (h === !0) return null;
        var S = _.getScreenCount() > 1,
            R = S && v.length === 0;
        return s.jsxs("div", {
            "data-bloks-name": t.styleId,
            className: o("WebBloksStyle").classNames(o("WebBloksStyle").WebBloksStyles.container, c.root),
            children: [s.jsxs("div", {
                className: o("WebBloksStyle").classNames(o("WebBloksStyle").WebBloksStyles.container, c.titleContainer, R ? c.titleContainerMargin : null),
                children: [S ? s.jsx(r("WebBloksNavbarBackButton"), {
                    onClick: function() {
                        return _.pop()
                    }
                }) : null, s.jsx("div", {
                    className: c.title,
                    children: b != null ? b : y
                })]
            }), s.jsx("div", {
                className: o("WebBloksStyle").classNames(o("WebBloksStyle").WebBloksStyles.container, c.trailingButtons),
                children: v
            })]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(e) {
        var t = e.node,
            n = t.getExpression("on_click"),
            a = t.get("icon"),
            i = t.get("title"),
            l = t.get("accessibility_label"),
            u = t.get("badge_count"),
            c = o("WebBloksComponentContext").useWebBloksContext(),
            d = c.objectSet,
            m = r("useClickablePropsForWebBloks")(t, n);
        if (m.onClick === void 0 || !a && (i == null || i === "")) return null;
        var _ = p(d, a);
        return s.jsx(r("WebBloksAbstractButton"), babelHelpers.extends({
            trailing: !0,
            "data-bloks-name": t.styleId,
            icon: _,
            title: i,
            accessibility_label: l,
            badge_count: u
        }, m))
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e, t) {
        if (!t) return null;
        switch (t) {
            case "nav-app-messenger":
                return e.getAsset("appMessenger");
            case "nav-navicon":
                return e.getAsset("navIcon");
            case "nav-shopping-cart":
                return e.getAsset("navShoppingCart");
            case "nav-info-circle":
                return e.getAsset("navInfoCircle")
        }
    }
    l.default = d
}), 98)