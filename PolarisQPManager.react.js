__d("PolarisQPManager.react", ["FBLogger", "PolarisQPActions", "PolarisQPActorGatewayInterstitial.react", "PolarisQPCelebBaitDialog.react", "PolarisQPConsentExperiencesKitDialog.react", "PolarisQPConstants", "PolarisQPContainer.react", "PolarisQPFetaAccountAutoMigrationDialog.react", "PolarisQPFetaSavePasswordInterstitial.react", "PolarisQPFooterBanner.react", "PolarisQPFullscreenBulletListInterstitial.react", "PolarisQPFullscreenInterstitial.react", "PolarisQPNidoEnrollmentInterstitial.react", "PolarisQPNidoGraduationInterstitial.react", "PolarisQPStandardMegaphone.react", "PolarisQPWWWBloksRenderer.react", "PolarisReactRedux.react", "polarisLogAction", "polarisQPSelectors", "react", "vulture"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        var t = e.WrapperComponent,
            n = t === void 0 ? s.Fragment : t,
            a = e.filter,
            i = e.slot,
            l = e.triggerContext,
            c = o("PolarisReactRedux.react").useSelector(o("polarisQPSelectors").getValidPromotion({
                filter: a,
                slot: i
            })),
            d = o("PolarisReactRedux.react").useDispatch();
        u(function() {
            c || d(o("PolarisQPActions").fetchBatchQuickPromotionAction(i, o("PolarisQPConstants").SLOT_TO_SURFACES[i], l))
        }, [d, c, i, l]);
        var m = function(t) {
            var e = o("PolarisQPConstants").TEMPLATES;
            switch (t.name) {
                case e.standard_megaphone_ig:
                case e.standard_megaphone:
                    return r("vulture")("-rayh2SNhLEcf9KlbZo4K_TX94Q="), o("PolarisQPStandardMegaphone.react").QPStandardMegaphone;
                case e.iig_celeb_bait_dialog:
                    return r("PolarisQPCelebBaitDialog.react");
                case e.consent_experience_kit_interstitial:
                    return r("PolarisQPConsentExperiencesKitDialog.react");
                case e.iig_fullscreen_bullet_list:
                    return r("PolarisQPFullscreenBulletListInterstitial.react");
                case e.iig_celebration_fullscreen:
                case e.iig_fullscreen:
                case e.iig_fullscreen_rectangular_image:
                    return r("PolarisQPFullscreenInterstitial.react");
                case e.instagram_direct_launcher:
                    return r("vulture")("rzWEOYlGmHKjT0tJR5nFV-T6I5Q="), r("FBLogger")("ig_web").mustfix("IG Web does not currently support the instagram_direct_launcher template"), null;
                case e.instagram_footer_banner:
                    return r("vulture")("t7Rz0wHrejVyVyxpg0dc1vMBT3A="), r("PolarisQPFooterBanner.react");
                case e.feta_account_auto_migration_dialog:
                    return r("PolarisQPFetaAccountAutoMigrationDialog.react");
                case e.feta_save_password_interstitial:
                    return r("PolarisQPFetaSavePasswordInterstitial.react");
                case e.ig_nido_enrollment:
                    return r("PolarisQPNidoEnrollmentInterstitial.react");
                case e.ig_nido_graduation:
                    return r("PolarisQPNidoGraduationInterstitial.react");
                case e.actor_gateway_interstitial:
                    return r("PolarisQPActorGatewayInterstitial.react");
                default:
                    return r("FBLogger")("ig_web").mustfix("Attempted to render unsupported QP template type: %s", t.name), null
            }
        };
        if (!c) return null;
        var p = c.bloks_view_v2,
            _ = c.creatives,
            f = c.encrypted_logging_data,
            g = c.id,
            h = c.logging_data,
            y = c.surface_id,
            C = c.template,
            b = c.triggers,
            v = _[0],
            S = v.bullet_list,
            R = v.content,
            L = v.dismiss_action,
            E = v.image,
            k = v.primary_action,
            I = v.secondary_action,
            T = v.title;
        if (p) {
            r("polarisLogAction")("bloksRenderQP", {
                target_id: g
            });
            var D = s.jsx(r("PolarisQPWWWBloksRenderer.react"), {
                bloks_payload: p.component.bundle.bloks_bundle_tree,
                encrypted_logging_data: f,
                logging_data: h,
                promotionId: g,
                surfaceId: y,
                triggers: b
            });
            return C.name === "fixed_banner_ig" ? s.jsx(n, {
                children: s.jsx("div", {
                    className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x1n2onr6 x11njtxf x1fj9vlw",
                    children: D
                })
            }) : s.jsx(n, {
                children: D
            })
        }
        return s.jsx(n, {
            children: s.jsx(r("PolarisQPContainer.react"), {
                body: R,
                bulletList: S,
                component: m(C),
                dismissAction: L,
                image: E,
                imageSize: o("PolarisQPConstants").IMAGE_SIZES[C.name],
                parameters: C.parameters,
                primaryAction: k,
                promotionId: g,
                refetchPromotions: i === o("PolarisQPConstants").SLOTS.settings ? function() {
                    return d(o("PolarisQPActions").fetchBatchQuickPromotionAction(i, o("PolarisQPConstants").SLOT_TO_SURFACES[i], l))
                } : null,
                secondaryAction: I,
                slot: i,
                surfaceId: y,
                title: T
            })
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)