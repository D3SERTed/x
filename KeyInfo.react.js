__d("KeyInfo.react", ["CometKeyCommandSettingsContext", "CometPressable.react", "FDSText.react", "JSResourceForInteraction", "KeyBlocks.react", "createKeyCommand", "isSingleCharKey", "react", "useCometLazyDialog"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useRef,
        m = r("JSResourceForInteraction")("KeyBindDialog.react").__setRef("KeyInfo.react");

    function p(e) {
        var t = c(r("CometKeyCommandSettingsContext")),
            n = (t == null ? void 0 : t.getAreSingleKeysDisabled()) || !1,
            o = d(),
            a = e.command,
            i = e.commandID,
            l = e.description,
            u = e.displayType,
            p = e.groupID,
            _ = e.index,
            f = e.isActive,
            g = e.keyCommand,
            h = r("useCometLazyDialog")(m),
            y = h[0],
            C = a,
            b = g;
        p != null && i != null && (C = t.getCustomKeyCombination(p, i) || C, b = r("createKeyCommand")(C));
        var v = r("isSingleCharKey")(b),
            S = n && v,
            R = b != null && _ != null ? b + "_" + _ + "_" + (S ? "1" : "0") : C.key;
        switch (u) {
            case "compact":
            case "full":
                return s.createElement("tr", babelHelpers.extends({}, {
                    0: {
                        className: "xexx8yu xyri2b x18d9i69 x1c1uobl x1yc453h"
                    },
                    2: {
                        className: "xexx8yu xyri2b x18d9i69 x1c1uobl x1yc453h x1dntmbh"
                    },
                    1: {
                        className: "xexx8yu xyri2b x18d9i69 x1c1uobl x1yc453h xzsf02u"
                    },
                    3: {
                        className: "xexx8yu xyri2b x18d9i69 x1c1uobl x1yc453h xzsf02u"
                    }
                } [!!S << 1 | !S << 0], {
                    key: R,
                    ref: o
                }), s.jsx("th", babelHelpers.extends({}, {
                    0: {
                        className: "x6prxxf x1pd3egz x1evy7pa x10b6aqq x1yrsyyn"
                    },
                    2: {
                        className: "x6prxxf x1pd3egz x1evy7pa xwib8y2 x5zjp28 x1y1aw1k"
                    },
                    1: {
                        className: "x6prxxf x1pd3egz x1evy7pa x10b6aqq x1yrsyyn x2vl965"
                    },
                    3: {
                        className: "x6prxxf x1pd3egz x1evy7pa xwib8y2 x1y1aw1k x2vl965"
                    }
                } [(u === "full") << 1 | (u === "compact") << 0], {
                    children: s.jsx(r("FDSText.react"), {
                        color: e.disabled === !0 ? "disabled" : "primary",
                        type: "body3",
                        children: l
                    })
                })), s.jsx("td", {
                    className: "x6prxxf x1pd3egz x1evy7pa x10b6aqq x1yrsyyn xp4054r xuxw1ft x10vfum5",
                    children: s.jsx(r("FDSText.react"), {
                        color: e.disabled === !0 ? "disabled" : "primary",
                        type: u === "full" ? "body3" : "body4",
                        children: e.editable === !0 && p != null && i != null ? s.jsx(r("CometPressable.react"), {
                            onPress: function() {
                                y({
                                    commandID: i,
                                    defaultCommand: a,
                                    groupID: p
                                })
                            },
                            overlayOffset: {
                                bottom: 0,
                                left: 4,
                                right: 4,
                                top: 0
                            },
                            overlayRadius: 8,
                            children: s.jsx(r("KeyBlocks.react"), {
                                command: C,
                                displayType: u,
                                isActive: f
                            })
                        }) : s.jsx(r("KeyBlocks.react"), {
                            command: C,
                            displayType: u,
                            isActive: f
                        })
                    })
                }));
            default:
                return s.jsxs("div", {
                    className: "x6s0dn4 x78zum5 xozqiw3 xuxw1ft",
                    ref: o,
                    children: [s.jsx("span", {
                        children: l
                    }), s.jsx(r("KeyBlocks.react"), {
                        command: C,
                        displayType: u,
                        isActive: f
                    })]
                })
        }
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)