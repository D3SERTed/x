__d("WebBloksCollection", ["WebBloksCollectionGrid_EXPERIMENTAL", "WebBloksCollectionHelpers", "WebBloksCollectionV1", "WebBloksCollectionV2", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.node.get("layout_config_type");
        return t === "grid" ? s.jsx(r("WebBloksCollectionGrid_EXPERIMENTAL"), babelHelpers.extends({}, e)) : o("WebBloksCollectionHelpers").shouldUseWebBloksCollectionV2(e.node) ? s.jsx(r("WebBloksCollectionV2"), babelHelpers.extends({}, e)) : s.jsx(r("WebBloksCollectionV1"), babelHelpers.extends({}, e))
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)