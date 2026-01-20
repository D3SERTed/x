__d("PolarisNavigationPopover.react", ["IGDSListItem.react", "IGDSText.react", "PolarisIGCorePopover.react", "PolarisNavigationStrings", "emptyFunction", "polarisLogAction", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = {
            listItem: {
                height: "xn3w4p2",
                $$css: !0
            },
            sectionSeparator: {
                borderTopColor: "xbhhrqq",
                borderTopStyle: "x13fuv20",
                borderTopWidth: "x1kr8tdy",
                $$css: !0
            },
            separator: {
                borderTopColor: "x5ur3kl",
                borderTopStyle: "x13fuv20",
                borderTopWidth: "xt8cgyo",
                $$css: !0
            }
        };

    function c(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.isVisible,
            a = e.items,
            i = e.onClose,
            l = e.popoverStyle,
            u = i === void 0 ? r("emptyFunction") : i,
            c;
        t[0] !== a ? (c = a.map(d), t[0] = a, t[1] = c) : c = t[1];
        var m = c,
            p;
        return t[2] !== n || t[3] !== m || t[4] !== u || t[5] !== l ? (p = s.jsx(r("PolarisIGCorePopover.react"), {
            hideArrow: !0,
            isVisible: n,
            onClose: u,
            style: l,
            children: m
        }), t[2] = n, t[3] = m, t[4] = u, t[5] = l, t[6] = p) : p = t[6], p
    }

    function d(e, t) {
        var n = e.actionName,
            a = e.bodyHref,
            i = e["data-testid"],
            l = e.disabled,
            c = e.icon,
            d = e.newSection,
            m = e.onClick,
            p = e.onHoverIn,
            _ = e.ref,
            f = e.target,
            g = e.title,
            h = l === void 0 ? !1 : l;
        return g === o("PolarisNavigationStrings").META_BUSINESS_SUITE ? null : s.jsx(r("IGDSListItem.react"), {
            addOnEnd: c,
            disabled: h,
            linkProps: {
                target: f,
                url: a
            },
            onHoverIn: p,
            onPress: function() {
                m != null && m(), n != null && r("polarisLogAction")(n)
            },
            ref: _,
            testid: void 0,
            title: s.jsx(r("IGDSText.react"), {
                maxLines: 1,
                size: "label",
                zeroMargin: !0,
                children: g
            }),
            xstyle: [u.listItem, t !== 0 && u.separator, d === !0 && u.sectionSeparator]
        }, t)
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = c
}), 98)