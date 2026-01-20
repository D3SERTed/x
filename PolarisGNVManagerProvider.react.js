__d("PolarisGNVManagerProvider.react", ["FBLogger", "GnvGenericClickFalcoEvent", "InstagramWebAdClickSecondChannelFalcoEvent", "PolarisContainerModuleUtils", "PolarisGNVManager", "PolarisGNVManagerContext.react", "PolarisTrackingConstants", "URI", "collectDataAttributes", "getErrorSafe", "getPolarisALGestureType", "polarisOnlyHandleSingleClick", "react", "usePolarisEventListener"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = s.useRef;

    function d(t) {
        var n, a = t.children,
            i = c(new(r("PolarisGNVManager"))),
            l = function(n) {
                var t, a, l = n.target || n.srcElement;
                if (l instanceof Node && !(n instanceof MouseEvent && n.type === "auxclick" && n.button !== 1)) {
                    var s = r("collectDataAttributes")(l, [], ["href"]),
                        u = s.normal,
                        c = u.href,
                        d = i.current.getGestureTrackingData();
                    i.current.clearGestureTrackingData();
                    var m = d == null ? void 0 : d.trackingNodes,
                        p = m == null ? void 0 : m[0],
                        _ = (t = d == null ? void 0 : d.tracking) != null ? t : [],
                        f = (a = d == null ? void 0 : d.containerModule) != null ? a : o("PolarisContainerModuleUtils").UNKNOWN_CONTAINER_MODULE;
                    if ((p == null ? void 0 : p.type) === 156) try {
                        var g = _[0],
                            h = null;
                        if (g != null && g !== "") {
                            var y = JSON.parse(g);
                            y != null && (h = y.m_pk.split("_")[0], h != null && r("GnvGenericClickFalcoEvent").log(function() {
                                return {
                                    clicked_target_description: "share_button",
                                    content_id: h,
                                    module: d == null ? void 0 : d.containerModule,
                                    purpose: "mutation_2nd_channel",
                                    tracking_models: [{
                                        is_ad: !0
                                    }]
                                }
                            }))
                        }
                        return
                    } catch (e) {
                        var C = r("getErrorSafe")(e);
                        r("FBLogger")("igd_web").info("Error logging ad share second chanel: %s", C.message)
                    }
                    if (!(_.length === 0 || c == null || ![86, 69, 10].includes(p == null ? void 0 : p.type))) {
                        var b = null;
                        n instanceof MouseEvent && (b = r("getPolarisALGestureType")(n));
                        var v = new(e || (e = r("URI")))(c).getQueryData()[o("PolarisTrackingConstants").EVENT_TRACE_ID],
                            S = {
                                container_module: f,
                                event_trace_id: v,
                                gesture_type: b,
                                tracking: _,
                                tracking_nodes: m,
                                uri: c
                            };
                        r("InstagramWebAdClickSecondChannelFalcoEvent").logImmediately(function() {
                            return S
                        })
                    }
                }
            },
            s = o("polarisOnlyHandleSingleClick").onlyHandleSingleClick(function(e) {
                l(e)
            }),
            d = function(t) {
                var e = t.target || t.srcElement;
                if (e instanceof Node) {
                    var n = r("collectDataAttributes")(e, [], ["name"]),
                        a = n.normal,
                        i = a.name;
                    i === o("PolarisTrackingConstants").HANDLE_ONLY_SINGLE_CLICK ? s(t) : l(t)
                }
            };
        return (n = r("usePolarisEventListener"))(document, "click", d), n(document, "contextmenu", d), n(document, "auxclick", d), n(document, "visibilityState", d), u.jsx(r("PolarisGNVManagerContext.react").Provider, {
            value: i.current,
            children: a
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)