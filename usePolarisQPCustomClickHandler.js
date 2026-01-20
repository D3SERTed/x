__d("usePolarisQPCustomClickHandler", ["FXFetaPreMigrationDialog.entrypoint", "FXFetaToSDialog.entrypoint", "IGDUBIUpsellInterstitial.entrypoint", "PolarisQPHelperModule.react", "react", "react-compiler-runtime", "useIGDSEntryPointDialog", "usePolarisQPCustomActionLaunchOregonCustomGenderConsent"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = r("react"));

    function u() {
        var e = o("react-compiler-runtime").c(8),
            t;
        e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = {
            routeProps: {
                entry_point: "fx_feta_pre_migration_dialog"
            }
        }, e[0] = t) : t = e[0];
        var n = r("useIGDSEntryPointDialog")(r("FXFetaPreMigrationDialog.entrypoint"), t, void 0, d),
            a = n[0],
            i;
        e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = {
            routeProps: {
                entry_point: "fx_feta_migration_tos_dialog"
            }
        }, e[1] = i) : i = e[1];
        var l = r("useIGDSEntryPointDialog")(r("FXFetaToSDialog.entrypoint"), i, void 0, c),
            s = l[0],
            u;
        e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = {}, e[2] = u) : u = e[2];
        var m = r("useIGDSEntryPointDialog")(r("IGDUBIUpsellInterstitial.entrypoint"), u),
            p = m[0],
            _ = r("usePolarisQPCustomActionLaunchOregonCustomGenderConsent")(),
            f;
        return e[3] !== _ || e[4] !== a || e[5] !== s || e[6] !== p ? (f = function(t, n) {
            e: switch (t) {
                case o("PolarisQPHelperModule.react").QPCustomActionURL.FX_FETA_PRE_MIGRATION_DIALOG: {
                    a({
                        routeProps: {
                            noticeType: "IG_PRE_MIGRATION_NOTICE",
                            useDialog: !0
                        }
                    });
                    break e
                }
                case o("PolarisQPHelperModule.react").QPCustomActionURL.FX_FETA_TOS_DIALOG: {
                    s({
                        routeProps: {
                            noticeType: "IG_TERMS_OF_SERVICE_NOTICE",
                            useDialog: !0
                        }
                    });
                    break e
                }
                case o("PolarisQPHelperModule.react").QPCustomActionURL.IG_UBI_INBOX_UPSELL: {
                    p({});
                    break e
                }
                case o("PolarisQPHelperModule.react").QPCustomActionURL.OREGON_CUSTOM_GENDER_CONSENT_URL:
                    _(n)
            }
        }, e[3] = _, e[4] = a, e[5] = s, e[6] = p, e[7] = f) : f = e[7], f
    }

    function c() {
        return s.jsx("div", {})
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d() {
        return s.jsx("div", {})
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = u
}), 98)