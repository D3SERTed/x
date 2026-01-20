__d("CometHideLayerOnEscape.react", ["fbt", "CometComponentWithKeyCommands.react", "CometKeys", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useMemo;

    function d(e) {
        var t = e.children,
            n = e.debugName,
            o = n === void 0 ? "ModalLayer" : n,
            a = e.onHide,
            i = c(function() {
                return [{
                    command: {
                        key: r("CometKeys").ESCAPE
                    },
                    description: s._( /*BTDS*/ "Close"),
                    handler: a,
                    triggerFromInputs: !0,
                    triggerOnRepeats: !1
                }]
            }, [a]);
        return u.jsx(r("CometComponentWithKeyCommands.react"), {
            commandConfigs: i,
            debugName: o,
            isWrapperFocusable: !0,
            children: t
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)