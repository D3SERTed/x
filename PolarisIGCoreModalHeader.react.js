__d("PolarisIGCoreModalHeader.react", ["cx", "IGDSBox.react", "IGDSChevronIcon.react", "IGDSXPanoFilledIcon.react", "PolarisGenericStrings", "PolarisIGCoreSVGIconButton.react", "PolarisIGCoreSheetDraggable.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useRef;

    function d(e) {
        var t = e.children,
            n = e.endAdornment,
            a = e.leftAlign,
            i = a === void 0 ? !1 : a,
            l = e.onBack,
            s = e.onClose,
            d = e.showBottomLine,
            m = d === void 0 ? !0 : d,
            p = e.size,
            _ = p === void 0 ? "default" : p,
            f = e.startAdornment,
            g = e.truncateText,
            h = c(null),
            y = c(null),
            C = function() {
                var e, t, n = l != null ? 50 : h == null || (e = h.current) == null ? void 0 : e.getBoundingClientRect().width,
                    r = s != null ? 50 : y == null || (t = y.current) == null ? void 0 : t.getBoundingClientRect().width;
                return n != null && r != null ? Math.max(n, r) : n != null ? n : r != null ? r : 0
            },
            b = C();
        return u.jsx(r("PolarisIGCoreSheetDraggable.react"), {
            children: u.jsxs("div", {
                className: "_ac76" + (m ? " _ar86" : "") + (_ === "med" ? " _ac77" : "") + (_ === "large" ? " _ar7y" : ""),
                children: [u.jsx(r("IGDSBox.react"), {
                    alignItems: i ? "start" : "center",
                    height: "100%",
                    justifyContent: "center",
                    position: "absolute",
                    width: "100%",
                    children: u.jsx("div", {
                        className: "_ac78" + (_ === "med" ? " _ac79" : "") + (_ === "large" ? " _ar7-" : ""),
                        dir: "auto",
                        style: {
                            alignItems: i ? "flex-start" : "center",
                            width: "calc(100% - " + b * 2 + "px)"
                        },
                        children: u.jsx("div", {
                            "aria-level": "1",
                            className: g === !0 ? "_ac7a" : "",
                            role: "heading",
                            children: t
                        })
                    })
                }), u.jsx("div", {
                    className: "_ac7b _ac7c",
                    ref: h,
                    children: f != null ? f : l && u.jsx(r("IGDSBox.react"), {
                        paddingX: 2,
                        position: "relative",
                        children: u.jsx(r("PolarisIGCoreSVGIconButton.react"), {
                            onClick: l,
                            children: u.jsx(r("IGDSChevronIcon.react"), {
                                alt: o("PolarisGenericStrings").BACK_TEXT,
                                direction: "back",
                                size: 18
                            })
                        })
                    })
                }), u.jsx("div", {
                    className: "_ac7b _ac7d",
                    ref: y,
                    children: s ? u.jsx(r("IGDSBox.react"), {
                        paddingX: _ === "large" ? 4 : 2,
                        position: "relative",
                        children: u.jsx(r("PolarisIGCoreSVGIconButton.react"), {
                            onClick: s,
                            children: u.jsx(r("IGDSXPanoFilledIcon.react"), {
                                alt: o("PolarisGenericStrings").CLOSE_TEXT,
                                size: 18
                            })
                        })
                    }) : n
                })]
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)