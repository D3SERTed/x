__d("IGDChatTabsStateContext.react", ["emptyFunction", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useContext,
        c = s.createContext(null),
        d = s.createContext(r("emptyFunction"));

    function m() {
        return u(c)
    }

    function p() {
        return u(d)
    }

    function _() {
        var e = m();
        return e == null ? void 0 : e.activeView
    }
    l.IGDChatTabsStateContext = c, l.IGDChatTabsDispatchContext = d, l.useIGDChatTabsState = m, l.useIGDChatTabsDispatch = p, l.useCurrentChatTabsView = _
}), 98)