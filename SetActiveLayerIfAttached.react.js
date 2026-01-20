__d("SetActiveLayerIfAttached.react", ["CometKeyCommandUtilsContext", "CometLayerKeyCommandWidget", "FBLogger", "HiddenSubtreeContext", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = s.useContext,
        c = s.useEffect;

    function d(e) {
        var t = e.debugName,
            n = u(r("HiddenSubtreeContext")),
            o = u(r("CometKeyCommandUtilsContext")),
            a = o && o.setActiveLayer,
            i = u(r("CometLayerKeyCommandWidget").Context);
        return c(function() {
            if (!a) {
                r("FBLogger")("comet_ax").mustfix("The current layer is not wrapped in a *KeyCommandListener");
                return
            }
            if (!i) {
                r("FBLogger")("comet_ax").mustfix("setActiveLayer not wrapped in CometLayerKeyCommandWidget.Wrapper");
                return
            }
            n.hiddenOrBackgrounded || a(i)
        }, [i, n, a]), null
    }
    l.default = d
}), 98)