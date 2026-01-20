__d("BaseMultiPageView.react", ["BaseMultiPageViewContainer.react", "BaseMultiPageViewReducer", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u = s || (s = o("react")),
        c = s,
        d = c.useCallback,
        m = c.useReducer;

    function p(t) {
        var n = t.ref,
            a = babelHelpers.objectWithoutPropertiesLoose(t, e),
            i = m(o("BaseMultiPageViewReducer").reducer, o("BaseMultiPageViewReducer").initialState),
            l = i[0],
            s = i[1],
            c = d(function(e, t, n) {
                s({
                    component: t,
                    direction: e,
                    pageKey: n == null ? void 0 : n.pageKey,
                    type: "push_page"
                })
            }, [s]),
            p = d(function(e) {
                return s({
                    index: e == null ? void 0 : e.index,
                    pageKey: e == null ? void 0 : e.pageKey,
                    type: "pop_page"
                })
            }, [s]),
            _ = d(function() {
                s({
                    type: "clear_removed_pages"
                })
            }, [s]);
        return u.jsx(r("BaseMultiPageViewContainer.react"), babelHelpers.extends({}, a, {
            onAddPage: c,
            onClearRemovedPages: _,
            onPopPage: p,
            pageHistory: l,
            ref: n
        }))
    }
    p.displayName = p.name + " [from " + i.id + "]";
    var _ = p;
    l.default = _
}), 98)