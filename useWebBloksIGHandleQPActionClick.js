__d("useWebBloksIGHandleQPActionClick", ["PolarisLogger", "PolarisNavigationUtils", "PolarisQPConstants", "PolarisQPHelperModule.react", "WebBloksAsyncActions", "isStringNullOrEmpty", "react", "usePolarisQPCustomClickHandler"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = (e || (e = o("react"))).useCallback;

    function u(e, t) {
        var n = r("usePolarisQPCustomClickHandler")(),
            a = s(function(a, i, l) {
                if (o("PolarisLogger").logQuickPromotionEvent(o("PolarisQPConstants").LOG_EVENTS.click, babelHelpers.extends({}, t, {
                        object_id: l.toLowerCase()
                    })), l === "DISMISS" || i.length === 0) {
                    e(!1);
                    return
                }
                var s = o("PolarisQPHelperModule.react").getQPCustomActionDataFromUrl(i);
                if (l === "PRIMARY" && s != null) {
                    var u = s.action,
                        c = s.actionData;
                    u != null && n(u, c), e(!1);
                    return
                }
                var d = i.replace(/\\/g, ""),
                    m = o("PolarisQPHelperModule.react").getQPDeepLinkUrl(d);
                if (!r("isStringNullOrEmpty")(m)) o("PolarisNavigationUtils").openURL(m);
                else if (d.includes("webview")) {
                    var p = decodeURIComponent(d.split("url=")[1]);
                    p.includes("www.instagram.com") && (p = p.split("www.instagram.com")[1]), o("PolarisNavigationUtils").openURL(p)
                } else if (d.includes("instagram://run_bloks_action")) {
                    var _, f = (_ = d.split("?")[1]) != null ? _ : "",
                        g = new URLSearchParams(f),
                        h = g.get("bloks_app_id");
                    switch (h) {
                        case "com.bloks.www.privacy.consent.prompt.action": {
                            var y = g.get("params");
                            y != null && o("WebBloksAsyncActions").executeAsyncActionCatch(a, h, JSON.parse(y));
                            break
                        }
                        case "com.bloks.www.yp.supervision_launch_qp_landing.async": {
                            var C = g.get("page_type");
                            C != null && o("WebBloksAsyncActions").executeAsyncActionCatch(a, h, {
                                page_type: C
                            });
                            break
                        }
                        case "com.bloks.www.nido.how_teen_account_keeps_you_safe.async": {
                            o("WebBloksAsyncActions").executeAsyncActionCatch(a, h);
                            break
                        }
                        case "com.bloks.www.youth_ads.tier_two_onboarding.async": {
                            o("WebBloksAsyncActions").executeAsyncActionCatch(a, h);
                            break
                        }
                    }
                } else o("PolarisNavigationUtils").openURL(d)
            }, [n, t, e]);
        return a
    }
    l.default = u
}), 98)