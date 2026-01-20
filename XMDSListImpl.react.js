__d("XMDSListImpl.react", ["fbt", "BaseDivider.react", "CDSListCellRefContext", "CDSListTruncationLimitContext", "FocusManager", "XMDSListCell.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useCallback,
        m = c.useEffect,
        p = c.useRef,
        _ = c.useState;

    function f(e, t) {
        switch (t.type) {
            case "see-more":
                return e ? s._( /*BTDS*/ "See less") : s._( /*BTDS*/ "See more");
            case "see-all":
                return s._( /*BTDS*/ "See all")
        }
    }

    function g(e, t, n, o, a) {
        var i = typeof t == "function" ? e.map(function(n, r) {
                return t({
                    index: r,
                    item: n,
                    props: {
                        hasBottomDivider: r < e.length - 1,
                        key: r
                    }
                })
            }) : u.Children.toArray(t),
            l = a != null && (a == null ? void 0 : a.itemLimit) < i.length;
        if (!l) return i;
        var s = a != null && !n ? i.slice(0, a.itemLimit) : i;
        return s.filter(Boolean).map(function(e, t) {
            return n && t === (a == null ? void 0 : a.itemLimit) || !n && t === 0 ? u.jsx(r("CDSListTruncationLimitContext").Provider, {
                value: !0,
                children: e
            }, "item-limit") : e
        }).concat((a == null ? void 0 : a.type) === "see-more" ? u.jsxs(u.Fragment, {
            children: [n && u.jsx(r("BaseDivider.react"), {}), u.jsx(r("XMDSListCell.react"), {
                onPress: o,
                title: f(n, a),
                titleColor: "blueLink"
            })]
        }, "see-more-cell") : []).concat((a == null ? void 0 : a.type) === "see-all" ? u.jsx(r("XMDSListCell.react"), {
            linkProps: a.linkProps,
            onPress: a.onPress,
            title: f(n, a),
            titleColor: "blueLink"
        }, "see-all-cell") : [])
    }

    function h(e) {
        var t = e.children,
            n = e.truncationConfig,
            a = e.items,
            i = a === void 0 ? [] : a,
            l = _(!1),
            s = l[0],
            c = l[1],
            f = d(function() {
                c(function(e) {
                    return !e
                })
            }, []),
            h = (n == null ? void 0 : n.type) !== "see-all" && s,
            y = p(),
            C = p(h),
            b = g(i, t, h, f, n);
        return m(function() {
            C.current !== h && (n == null ? void 0 : n.type) !== "see-all" && y.current != null && o("FocusManager").focusElement(y.current), C.current = h
        }, [h, n == null ? void 0 : n.type]), u.jsx(r("CDSListCellRefContext").Provider, {
            value: y,
            children: b
        })
    }
    h.displayName = h.name + " [from " + i.id + "]", l.default = h
}), 226)