__d("WebBloksIGNavbarBase", ["fbt", "IGDSChevronIcon.react", "IGDSIconButton.react", "WebBloksComponentContext", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e,
        d = c.useEffect,
        m = c.useRef,
        p = c.useState;

    function _(e) {
        var t = e["data-bloks-name"],
            n = e.hideDivider,
            a = e.leftButton,
            i = e.rightButtons,
            l = e.title,
            c = o("WebBloksComponentContext").useWebBloksContext(),
            _ = p(0),
            f = _[0],
            g = _[1],
            h = m(null);
        d(function() {
            var e = h.current;
            e && e.clientWidth !== f && g(e.clientWidth)
        }, [f]);
        var y = null;
        return a != null ? y = a : c.objectSet.navigationManager.getScreenCount() > 1 && (y = u.jsx(r("IGDSIconButton.react"), {
            onClick: function() {
                c.objectSet.navigationManager.pop()
            },
            children: u.jsx(r("IGDSChevronIcon.react"), {
                alt: s._( /*BTDS*/ "Back"),
                color: "ig-primary-text",
                direction: "back"
            })
        })), u.jsxs("div", babelHelpers.extends({}, {
            0: {
                className: "x6s0dn4 x7r02ix x9f619 x78zum5 x1q0g3np x2lah0s x1jchvi3 x1s688f xn3w4p2 x1n2onr6"
            },
            1: {
                className: "x6s0dn4 x7r02ix x9f619 x78zum5 x1q0g3np x2lah0s x1jchvi3 x1s688f xn3w4p2 x1n2onr6 x1ixjvfu x1q0q8m5 xso031l"
            }
        } [(n !== !0) << 0], {
            "data-bloks-name": t,
            children: [u.jsx("div", {
                className: "x1ey2m1c x1c4vz4f xs83m0k x1o0tod x10l6tqk x13vifvy",
                ref: h,
                children: y
            }), u.jsx("div", {
                className: "x78zum5 x1iyjqo2 xl56j7k",
                style: {
                    margin: "0 " + f + "px"
                },
                children: l
            }), i]
        }))
    }
    _.displayName = _.name + " [from " + i.id + "]", l.default = _
}), 226)