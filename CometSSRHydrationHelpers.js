__d("CometSSRHydrationHelpers", ["CometSSRClientRender", "CometSSRDebugHelper", "CometSSRMergedContentInjector", "FBLogger", "UserTimingUtils", "cr:2602", "gkx", "performanceNow"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = function(t) {
            s = t
        },
        c = r("gkx")("4161"),
        d = function(n, a) {
            if (n != null && typeof n.message == "string") {
                var t, i, l, u = n.message;
                if (u.indexOf(o("CometSSRClientRender").CometSSRClientRenderErrorSentinel) === -1 && o("CometSSRMergedContentInjector").logRecoverableHydrationError(u, a, n), u.indexOf("Minified React error #421;") !== -1) {
                    var c;
                    (c = s) == null || c.addAnnotationBoolean("ssr_suspense_boundary_received_update", !0);
                    return
                }
                if (u.indexOf(o("CometSSRDebugHelper").ABORT_DUE_TO_PENDING_PROMISES) !== -1 && r("FBLogger")("comet_ssr").warn("There are pending promises taking too long, have to switch back to client rendering."), u.indexOf("The server could not finish this Suspense boundary") !== -1 || u.indexOf("Minified React error #419;") !== -1 || u.indexOf("This Suspense boundary received an update") !== -1 || u.indexOf("The render was aborted by the server without a reason") !== -1 || u.indexOf("The server did not finish this Suspense boundary") !== -1 || u.indexOf(o("CometSSRClientRender").CometSSRClientRenderErrorSentinel) !== -1) return;
                var d = null;
                if (typeof(a == null ? void 0 : a.componentStack) == "string" ? d = a.componentStack : d = JSON.stringify(a == null ? void 0 : a.componentStack), r("gkx")("13494")) {
                    var m = (e || (e = r("performanceNow")))();
                    o("UserTimingUtils").markModern("ssr hydration error", {
                        detail: {
                            devtools: {
                                dataType: "track-entry",
                                properties: [
                                    ["error_type", "hydration_error"],
                                    ["error_message", u],
                                    ["error_componentStack", d]
                                ],
                                track: "SSR Client Side Logger",
                                trackGroup: "SSR"
                            }
                        },
                        startTime: m
                    })
                }
                if (u.indexOf("Minified React error #418; visit https://react.dev/errors/418?args[]=HTML") !== -1 || u.indexOf("Hydration failed because the initial UI does not match what was rendered on the server.") !== -1) {
                    var p;
                    (p = s) == null || p.addAnnotationBoolean("hadSSRMismatch", !0)
                }
                if (u.indexOf("Minified React error #418; visit https://react.dev/errors/418?args[]=text") !== -1 || u.indexOf("Hydration failed because the server rendered text") !== -1) {
                    var _;
                    (_ = s) == null || _.addAnnotationBoolean("hadSSRTextMismatch", !0)
                }
                typeof reportError == "function" && (a != null && a.componentStack && (n.componentStack = a.componentStack), reportError(n)), (t = s) == null || t.addAnnotationBoolean("hadSSRError", !0), (i = s) == null || i.addAnnotation("ssr_error_message", u.slice(0, 500)), (l = s) == null || l.addAnnotation("ssr_error_componentStack", d.slice(0, 500))
            }
        };
    l.initHydrationHelperTraceAPIObj = u, l.onRecoverableError = d
}), 98)