__d("IGDChatTabsStateContextProvider", ["FBLogger", "IGDChatTabsStateContext.react", "IGDChatTabsStateReducer", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useReducer;

    function m(e) {
        var t = o("react-compiler-runtime").c(5),
            n = e.children,
            a = d(o("IGDChatTabsStateReducer").IGDChatTabsStateReducer, o("IGDChatTabsStateReducer").DEFAULT_STATE),
            i = a[0],
            l = a[1],
            u = c(o("IGDChatTabsStateContext.react").IGDChatTabsStateContext);
        if (u != null) throw r("FBLogger")("igd_msgr_on_web").mustfixThrow("IGDChatTabsStateContextProvider: There should only ever be one context defined per page");
        var m;
        t[0] !== n ? (m = s.jsx(o("IGDChatTabsStateContext.react").IGDChatTabsDispatchContext.Provider, {
            value: l,
            children: n
        }), t[0] = n, t[1] = m) : m = t[1];
        var p;
        return t[2] !== i || t[3] !== m ? (p = s.jsx(o("IGDChatTabsStateContext.react").IGDChatTabsStateContext.Provider, {
            value: i,
            children: m
        }), t[2] = i, t[3] = m, t[4] = p) : p = t[4], p
    }
    l.default = m
}), 98)