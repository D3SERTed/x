__d("CometCompositeFocusIndicator.react", ["fbt", "BaseFocusRing.react", "CometComponentWithKeyCommands.react", "CometCompositeStructureContext", "CometKeys", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useMemo;

    function d(e) {
        var t = e.children,
            n = e.compositeInfo,
            o = e.elementType,
            a = e.suppressFocusRing,
            i = c(function() {
                var e = [];
                return n.horizontal === !0 && e.push({
                    command: {
                        key: r("CometKeys").LEFT
                    },
                    description: s._( /*BTDS*/ "Previous item"),
                    handler: function() {}
                }, {
                    command: {
                        key: r("CometKeys").RIGHT
                    },
                    description: s._( /*BTDS*/ "Next item"),
                    handler: function() {}
                }), n.vertical === !0 && e.push({
                    command: {
                        key: r("CometKeys").UP
                    },
                    description: s._( /*BTDS*/ "Previous item"),
                    handler: function() {}
                }, {
                    command: {
                        key: r("CometKeys").DOWN
                    },
                    description: s._( /*BTDS*/ "Next item"),
                    handler: function() {}
                }), e
            }, [n]);
        return u.jsx(r("CometComponentWithKeyCommands.react"), {
            commandConfigs: i,
            debugName: "composite-role_" + (n.role || ""),
            elementType: o,
            children: u.jsx(r("CometCompositeStructureContext").Provider, {
                value: n,
                children: u.jsx(r("BaseFocusRing.react"), {
                    suppressFocusRing: a,
                    children: function(n) {
                        return t(n)
                    }
                })
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)