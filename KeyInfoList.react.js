__d("KeyInfoList.react", ["fbt", "CometScreenReaderText.react", "KeyInfo.react", "isSingleCharKey", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c(e) {
        var t = e.commands,
            n = e.isFullTable,
            o = [],
            a = -1;
        if (t != null) {
            var i = Array.from(t.keys()),
                l = Array.from(t.values()),
                c = l.some(function(e) {
                    return "order" in e[0]
                });
            c ? i.sort(function(e, n) {
                var r, o, a, i, l = (r = t.get(e)) != null ? r : [{}],
                    s = (o = t.get(n)) != null ? o : [{}],
                    u = (a = l[0].order) != null ? a : 99999,
                    c = (i = s[0].order) != null ? i : 99999;
                return u - c
            }) : i.sort(function(e, t) {
                return e < t ? -1 : t > e ? 1 : 0
            }), i.forEach(function(l, s) {
                var c = t.get(l);
                c && c.forEach(function(t, d) {
                    if (a++, !(t.isHiddenCommand || t.command == null || e.hideSingleCharKeys === !0 && r("isSingleCharKey")(l))) {
                        var m = s === i.length - 1 && d === c.length - 1;
                        return o.push(u.jsx(r("KeyInfo.react"), {
                            command: t.command,
                            commandID: t.commandID,
                            description: t.description,
                            disabled: e.disabled,
                            displayType: n ? "full" : "compact",
                            editable: e.editable,
                            groupID: t.groupID,
                            index: d,
                            isEndOfList: m,
                            keyCommand: l
                        }, a))
                    }
                })
            })
        }
        return u.jsx("table", {
            cellSpacing: "0",
            className: "xh8yej3",
            children: u.jsxs("tbody", {
                children: [u.jsxs("tr", {
                    children: [u.jsx("th", {
                        children: u.jsx(r("CometScreenReaderText.react"), {
                            text: s._( /*BTDS*/ "To Do This")
                        })
                    }), u.jsx("th", {
                        children: u.jsx(r("CometScreenReaderText.react"), {
                            text: s._( /*BTDS*/ "Use Command")
                        })
                    })]
                }), o]
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 226)