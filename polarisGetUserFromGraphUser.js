__d("polarisGetUserFromGraphUser", ["filterObject", "nullthrows"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        return e === null ? "" : e
    }

    function s(t) {
        var n, o, a, i, l, s, u, c, d, m, p, _, f = {
                followedBy: t.edge_followed_by && t.edge_followed_by.count,
                follows: t.edge_follow && t.edge_follow.count,
                media: t.edge_owner_to_timeline_media && t.edge_owner_to_timeline_media.count
            },
            g;
        if (t.edge_mutual_followed_by != null) {
            var h = t.edge_mutual_followed_by.edges.map(function(e) {
                    return e.node.username
                }),
                y = r("nullthrows")(t.edge_mutual_followed_by).count - h.length;
            g = {
                additional_count: y,
                usernames: h
            }
        }
        var C;
        if (t.biography_with_entities != null && t.biography_with_entities.entities != null) {
            var b;
            C = {
                entities: t.biography_with_entities.entities,
                rawText: (b = t.biography_with_entities) == null ? void 0 : b.raw_text
            }
        }
        var v = {
            aiAgentOwnerUsername: (n = t.ai_agent_owner_username) != null ? n : void 0,
            aiAgentType: t.ai_agent_type,
            basicAdsTier: (o = t.basic_ads_tier) != null ? o : void 0,
            bio: e(t.biography),
            biographyWithEntities: C,
            bioLinks: t.bio_links,
            blockedByViewer: t.blocked_by_viewer,
            businessAddress: t.business_address_json != null ? JSON.parse((a = t.business_address_json) != null ? a : "") : void 0,
            businessContactMethod: (i = t.business_contact_method) != null ? i : void 0,
            businessEmail: (l = t.business_email) != null ? l : void 0,
            businessPhoneNumber: (s = t.business_phone_number) != null ? s : void 0,
            canFollowHashtag: t.can_follow_hashtag,
            canSeeOrganicInsights: t.can_see_organic_insights,
            categoryEnum: t.category_enum,
            categoryName: t.category_name,
            counts: r("filterObject")(f, function(e) {
                return e !== void 0
            }),
            eligibleForMv4bGracePeriod: t.is_eligible_for_mv4b_grace_period,
            fbid: t.fbid,
            fbProfileBioLink: t.fb_profile_biolink,
            followedByViewer: t.followed_by_viewer,
            followsViewer: t.follows_viewer,
            fullName: t.full_name,
            guardianId: t.guardian_id,
            guardianOfViewer: t.is_guardian_of_viewer,
            hasActiveMv4bApplication: t.has_active_mv4b_application,
            hasAREffects: t.has_ar_effects,
            hasBlockedViewer: t.has_blocked_viewer,
            hasChaining: t.has_chaining,
            hasClips: t.has_clips,
            hasGuides: t.has_guides,
            hasOnboardedToTextPostApp: t.has_onboarded_to_text_post_app,
            hasPhoneNumber: t.has_phone_number,
            hasProfilePic: t.has_profile_pic,
            hasPublicStory: t.has_public_story,
            hasRequestedViewer: t.has_requested_viewer,
            hasTabbedInbox: t.has_tabbed_inbox,
            hideLikeAndViewCounts: t.hide_like_and_view_counts,
            highlightReelCount: t.highlight_reel_count,
            id: r("nullthrows")((t.id != null && t.id !== "" ? String(t.id) : void 0) || (t.pk != null && t.pk !== "" ? String(t.pk) : void 0)),
            interopMessagingUserFbid: t.eimu_id != null && t.eimu_id !== "" ? String(t.eimu_id) : void 0,
            isAggregatedTimeTrackingEnabled: (u = t.is_aggregated_time_tracking_enabled) != null ? u : void 0,
            isBasicAdsOptedIn: (c = t.is_basic_ads_opted_in) != null ? c : void 0,
            isBusinessAccount: t.is_business_account,
            isEmbedsDisabled: !!t.is_embeds_disabled,
            isNew: !!t.is_joined_recently,
            isPrivate: t.is_private,
            isProfessionalAccount: t.is_professional_account,
            isRegulatedC18: t.is_regulated_c18,
            isSupervisedUser: t.is_supervised_user,
            isSupervisionEnabled: t.is_supervision_enabled,
            isUnpublished: t.is_unpublished,
            isUserInCanada: t.is_user_in_canada,
            isVerified: t.is_verified,
            isVerifiedByMv4b: t.is_verified_by_mv4b,
            mutualFollowers: g,
            mv4bGracePeriodExpiryInDays: t.mv4b_grace_period_expiry_in_days,
            overallCategoryName: e(t.overall_category_name),
            passTieringRecommendation: t.pass_tiering_recommendation,
            profilePictureUrl: t.profile_pic_url,
            profilePictureUrlHd: t.profile_pic_url_hd,
            pronouns: t.pronouns,
            requestedByViewer: t.requested_by_viewer,
            restrictedByViewer: (d = t.restricted_by_viewer) != null ? d : void 0,
            shouldRemoveMessageButtonRiskyInteraction: t.remove_message_entrypoint,
            shouldShowCategory: t.should_show_category,
            shouldShowPublicContacts: t.should_show_public_contacts,
            showAccountTransparencyDetails: t.show_account_transparency_details,
            supervisedByViewer: t.is_supervised_by_viewer,
            transparencyLabel: (m = t.transparency_label) != null ? m : void 0,
            transparencyProduct: (p = t.transparency_product) != null ? p : void 0,
            username: t.username,
            warningLabelEligibility: (_ = t.warning_label_eligibility) != null ? _ : void 0,
            website: e(t.external_url),
            websiteLinkshimmed: e(t.external_url_linkshimmed)
        };
        return r("filterObject")(v, function(e) {
            return e !== void 0
        })
    }
    l.default = s
}), 98)