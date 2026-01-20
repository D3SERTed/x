__d("WebBloksLayout", ["WebBloksCSSUtils", "WebBloksEnvironmentContext", "WebBloksUtils", "react"], (function(t, n, r, o, a, i, l) {
    var e, s = (e || (e = o("react"))).useMemo;

    function u(e) {
        var t = o("WebBloksEnvironmentContext").useWebBloksEnvironment().isRtl;
        return s(function() {
            var n = o("WebBloksUtils").isStyle(e._style, "flex"),
                r = {};
            if (e.alpha != null && (r.opacity = e.alpha), n) {
                var a = o("WebBloksUtils").nullthrows(e._style).getValues();
                for (var i of Object.entries(a)) {
                    var l = i[0],
                        s = i[1];
                    if (!c(l)) {
                        var u = o("WebBloksCSSUtils").getRtlAwareCssAttr(o("WebBloksUtils").toCamel(l), t);
                        switch (u) {
                            case "grow":
                                r.flexGrow = String(s);
                                break;
                            case "shrink":
                                r.flexShrink = String(s);
                                break;
                            case "alignSelf":
                                r.alignSelf = o("WebBloksUtils").toHyphen(String(s));
                                break;
                            case "justifyContent":
                                r.justifyContent = o("WebBloksUtils").toHyphen(String(s));
                                break;
                            case "position_type":
                            case "positionType":
                                r.position = String(s);
                                break;
                            case "bottom":
                            case "left":
                            case "right":
                            case "top":
                                r[u] = o("WebBloksUtils").toPx(String(s)), r.position = "absolute";
                                break;
                            case "aspectRatio":
                                break;
                            case "ntDebugMetadataV2":
                                break;
                            case "width":
                            case "height":
                            case "minHeight":
                            case "maxHeight":
                            case "minWidth":
                            case "maxWidth":
                            case "marginTop":
                            case "marginRight":
                            case "marginBottom":
                            case "marginLeft":
                            case "paddingTop":
                            case "paddingRight":
                            case "paddingBottom":
                            case "paddingLeft":
                                r[u] = o("WebBloksUtils").toPx(o("WebBloksUtils").toHyphen(String(s)));
                                break;
                            case "transform":
                                r[u] = String(s);
                                break;
                            default:
                                r[u] = o("WebBloksUtils").toPx(o("WebBloksUtils").toHyphen(String(s)));
                                break
                        }
                    }
                }
            }
            var d = o("WebBloksUtils").isStyle(e._style, "collection");
            if (d) {
                var m = o("WebBloksUtils").nullthrows(e._style).getValues();
                for (var p of Object.entries(m)) {
                    var _ = p[0],
                        f = p[1];
                    {
                        if (c(_)) continue;
                        var g = o("WebBloksUtils").toCamel(_);
                        switch (g) {
                            case "isSticky":
                                f === !0 && (r.position = "sticky");
                                break;
                            case "onAppear":
                            case "onDisappear":
                                break;
                            case "height":
                                r.height = o("WebBloksUtils").toPx(String(f));
                                break;
                            case "width":
                                r.width = o("WebBloksUtils").toPx(String(f));
                                break;
                            case "ntDebugMetadataV2":
                                break;
                            default:
                                r[g] = o("WebBloksUtils").toPx(o("WebBloksUtils").toHyphen(String(f)));
                                break
                        }
                    }
                }
            }
            return o("WebBloksUtils").isStyle(e._style, "ig.style.SearchStyle") && (r.width = "100%"), r
        }, [e._style, e.alpha, t])
    }

    function c(e) {
        return e[0] === "$" || e === "id" || e === "on_bind"
    }
    l.default = u
}), 98)