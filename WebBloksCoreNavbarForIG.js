__d("WebBloksCoreNavbarForIG", ["fbt", "IGDSChevronIcon.react", "IGDSIconButton.react", "WebBloksComponentContext", "WebBloksErrors", "WebBloksScreen", "WebBloksScreenHost", "WebBloksStyle", "WebBloksTheme", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useMemo,
        d = o("WebBloksStyle").createStyles({
            root: {
                borderBottomColor: o("WebBloksTheme").WebBloksThemeVars.separator
            }
        });

    function m(e) {
        var t = e.node,
            n = o("WebBloksComponentContext").useWebBloksContext(),
            a = n.executeCatch,
            i = n.objectSet,
            l = n.renderNode,
            s = i.navigationManager,
            m = t.getValues(),
            _ = m.contribs,
            f = m.hide_navbar,
            g = m.title,
            h = c(function() {
                var e = [],
                    n = null,
                    s = !1,
                    c = null;
                if (_ == null) return {
                    backButton: n,
                    hideBackButton: s,
                    titleBloksNode: c,
                    trailingButtons: e
                };
                for (var d of _) {
                    var m = d.getValues(),
                        p = d.getExpression("custom_title_parseresult");
                    if (p != null) {
                        var f = a(t, p, []),
                            g = o("WebBloksScreen").WebBloksScreen.fromBloksParseResult(i, o("WebBloksUtils").cast(f), {
                                isEmbedded: !0,
                                isModal: !1
                            });
                        c = u.jsx(r("WebBloksScreenHost"), {
                            screen: g
                        })
                    }
                    if (m.trailing_buttons !== void 0) throw new(o("WebBloksErrors")).WebBloksError("bk.data.contrib.screen.navbar.Fb not supported in IG");
                    if (m.right_buttons !== void 0)
                        for (var h of m.right_buttons) e.push(l(h));
                    m.left_button !== void 0 && (n = l(m.left_button)), m.hide_back_button === !0 && (s = !0)
                }
                return {
                    backButton: n,
                    hideBackButton: s,
                    titleBloksNode: c,
                    trailingButtons: e
                }
            }, [_, a, t, i, l]),
            y = h.backButton,
            C = h.hideBackButton,
            b = h.titleBloksNode,
            v = h.trailingButtons;
        if (f === !0) return null;
        var S = !C && (y != null || s.getScreenCount() > 1),
            R = y == null ? u.jsx(p, {
                onClick: function() {
                    return s.pop()
                }
            }) : y,
            L = S && v.length === 0;
        return u.jsxs("div", {
            className: o("WebBloksStyle").classNames(o("WebBloksStyle").WebBloksStyles.container, d.root, "x7r02ix x1q0q8m5 xso031l xn3w4p2 xl56j7k xh8yej3"),
            "data-bloks-name": t.styleId,
            children: [u.jsxs("div", {
                className: o("WebBloksStyle").classNames({
                    0: "x6s0dn4 x78zum5 x1iyjqo2 x1jchvi3 x1s688f xl56j7k",
                    1: "x6s0dn4 x78zum5 x1iyjqo2 x1jchvi3 x1s688f xl56j7k x11gldyt"
                } [!!L << 0]),
                children: [S && R, u.jsx("div", {
                    className: "x6s0dn4 x1iyjqo2 xl56j7k xdj266r x14z9mp xat24cr x1lziwak x2b8uid",
                    children: b != null ? b : g
                })]
            }), u.jsx("div", {
                className: o("WebBloksStyle").classNames(o("WebBloksStyle").WebBloksStyles.container, "x6s0dn4 x78zum5 x15zctf7 x2lah0s xl56j7k"),
                children: v
            })]
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";

    function p(e) {
        var t = e.onClick;
        return u.jsx("div", {
            className: "x6s0dn4 x78zum5 x1q0g3np x1c4vz4f x2lah0s xl56j7k",
            children: u.jsx(r("IGDSIconButton.react"), {
                onClick: t,
                children: u.jsx(r("IGDSChevronIcon.react"), {
                    alt: s._( /*BTDS*/ "Back"),
                    color: "ig-primary-text",
                    direction: "back"
                })
            })
        })
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = m
}), 226)