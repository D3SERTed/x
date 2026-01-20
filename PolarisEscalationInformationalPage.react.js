__d("PolarisEscalationInformationalPage.react", ["fbt", "ix", "IGCoreImage.react", "IGDSBox.react", "IGDSButton.react", "IGDSChevronIcon.react", "IGDSDeviceDesktopOutlineIcon.react", "IGDSDivider.react", "IGDSIconButton.react", "IGDSShieldPanoOutlineIcon.react", "PolarisAssetManagerGlyphMapping", "PolarisChallengeActions", "PolarisChallengeShell.react", "PolarisContentChallengeConstants", "PolarisEscalationChallengeConstants", "PolarisEscalationPageGuidelineHelpers.react", "PolarisIGCoreIcon.react", "PolarisIGCoreText", "PolarisPageMetadata.react", "PolarisReactRedux.react", "PolarisResponsibleContent.react", "PolarisUA", "gkx", "nullthrows", "react"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react")),
        d = "escalationInformationalPage",
        m = {
            APPEAL: "1",
            NEXT: "2",
            OK: "0"
        },
        p = "france",
        _ = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                    showCommunityGuideline: !1,
                    toggleEURegulationNote: !1
                }, t.$2 = function() {
                    t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                        choice: m.OK
                    })
                }, t.$3 = function() {
                    t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                        choice: m.NEXT
                    })
                }, t.$4 = function() {
                    t.props.onProceedChallenge(t.props.forwardUrl, t.props.step, {
                        choice: m.APPEAL
                    })
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.$1 = function(t, n) {
                var e;
                this.setState((e = {}, e[t] = n, e))
            }, n.$5 = function(t, n) {
                return c.jsxs(r("IGDSBox.react"), {
                    alignItems: "start",
                    direction: "row",
                    marginTop: 6,
                    children: [c.jsx(r("IGDSBox.react"), {
                        flex: "none",
                        width: "15%",
                        children: t
                    }), n]
                })
            }, n.$6 = function() {
                return c.jsxs(r("IGDSBox.react"), {
                    children: [c.jsx(r("IGDSDivider.react"), {}), c.jsxs(r("IGDSBox.react"), {
                        alignItems: "start",
                        direction: "column",
                        display: "flex",
                        justifyContent: "start",
                        marginEnd: 4,
                        marginStart: 4,
                        children: [c.jsx(r("IGDSBox.react"), {
                            alignContent: "start",
                            flex: "shrink",
                            paddingY: 4,
                            children: c.jsx(r("PolarisIGCoreText").Section, {
                                textAlign: "left",
                                children: s._( /*BTDS*/ "How we make decisions")
                            })
                        }), this.$5(c.jsx(r("IGDSShieldPanoOutlineIcon.react"), {
                            alt: s._( /*BTDS*/ "shield icon")
                        }), s._( /*BTDS*/ "We use the same Community Standards around the world, and for everyone on Instagram.")), this.$5(c.jsx(r("IGDSDeviceDesktopOutlineIcon.react"), {
                            alt: s._( /*BTDS*/ "desktop icon")
                        }), s._( /*BTDS*/ "We use either technology or a review team to remove anything that doesn't follow our standards as quickly as possible.")), this.$5(c.jsx(r("PolarisIGCoreIcon.react"), {
                            alt: s._( /*BTDS*/ "globe icon"),
                            icon: o("PolarisAssetManagerGlyphMapping").ICONS.GLOBE_PANO_OUTLINE_24_GREY9
                        }), s._( /*BTDS*/ "Our review team works in many languages to make sure our standards are applied consistently."))]
                    })]
                })
            }, n.$7 = function() {
                var e;
                if (this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BRANDED_CONTENT) return o("PolarisEscalationChallengeConstants").BRANDED_CONTENT_REMOVAL_HEADER;
                if (this.props.responsibleContent) {
                    if (this.props.responsibleContent.content_type === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.COMMENT) return o("PolarisEscalationChallengeConstants").COMMENT_REMOVAL_HEADER;
                    if (this.props.responsibleContent.content_type === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.STORY) {
                        var t;
                        return ((t = this.props.responsibleContent) == null ? void 0 : t.group_profile_username) != null ? s._( /*BTDS*/ "This Story In {group_profile_username} Goes Against Our Community Standards", [s._param("group_profile_username", this.props.responsibleContent.group_profile_username)]) : o("PolarisEscalationChallengeConstants").STORY_REMOVAL_HEADER
                    } else {
                        if (this.props.responsibleContent.content_type === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.GUIDE) return o("PolarisEscalationChallengeConstants").GUIDE_REMOVAL_HEADER;
                        if (this.props.responsibleContent.content_type === o("PolarisContentChallengeConstants").DELETED_CONTENT_TYPE.MESSAGE) return o("PolarisEscalationChallengeConstants").MESSAGE_REMOVAL_HEADER
                    }
                }
                return ((e = this.props.responsibleContent) == null ? void 0 : e.group_profile_username) != null ? s._( /*BTDS*/ "This Post In {group_profile_username} Goes Against Our Community Standards", [s._param("group_profile_username", this.props.responsibleContent.group_profile_username)]) : o("PolarisEscalationChallengeConstants").POST_REMOVAL_HEADER
            }, n.$8 = function() {
                var e;
                return ((e = this.props.responsibleContent) == null ? void 0 : e.group_profile_username) != null ? this.$9() : this.$10()
            }, n.$9 = function() {
                var e, t, n = ((e = this.props.responsibleContent) == null ? void 0 : e.violation_text) || "",
                    r = ((t = this.props.responsibleContent) == null ? void 0 : t.content_type_text) || s._( /*BTDS*/ "content"),
                    a = this.props.decisionMakerString;
                return this.props.showFranceEnhancedContext && a ? this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.LOW ? this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.HATESPEECH_OR_SYMBOLS ? [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. Even if the author didn't mean to offend, our standards encourage people to express themselves in a way that's respectful to everyone.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.NUDITY_OR_SEXUAL_ACTIVITY ? [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. Our standards are based on our global community, and some audiences may be sensitive to different things.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.VIOLENCE_OR_DANGEROUS_ORGANIZATIONS ? [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. We have these standards because violence can make some people feel unsafe on Instagram.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BULLYING_OR_HARASSMENT ? [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. We have these standards because we want our community to feel respected and safe.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.SALE_OF_ILLEGAL_OR_REGULATED_GOODS ? [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. We have these standards because we want to encourage safety and compliance with local legal restrictions that may apply.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.SUICIDE_OR_SELFINJURY ? [s._( /*BTDS*/ "We created our {communityGuidelinesLink} to support and protect our community, and we removed this post because we\u2019re concerned it may encourage self-harm or suicidal behavior. We understand this may not be the author's intention. We care about your safety, and if you\u2019re going through something difficult, we\u2019d like to help. We encourage you to get support through our resources.", [s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BRANDED_CONTENT ? [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {brandedContentPoliciesLink}. Certain goods, services, or brands cannot be promoted with branded content, including tobacco products, weapons, ammunition or explosives. In addition, some categories, including social issues, elections, or politics, are only allowed in branded content posts if the paying partner has been authorized to run related ads.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("brandedContentPoliciesLink", o("PolarisEscalationChallengeConstants").brandedContentPoliciesLink)]), s._( /*BTDS*/ "We created these policies to support and protect our community on Instagram.")] : [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink}. Even if you didn't mean to offend, our standards encourage people to express themselves in a way that's respectful to everyone.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.MEDIUM ? this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.GENERIC ? [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink}. If you learn and follow our standards, you can prevent this group profile from being deleted.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. If a member posts something that goes against our standards again, the group profile account may be deleted, including the posts and members.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.GENERIC ? [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink}. Following our standards is the only way to prevent this group profile from being deleted, including the posts and members.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : [s._( /*BTDS*/ "{decisionMakerString} this {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. Following our standards is the only way to prevent this group profile from being deleted, including the posts and members.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.LOW ? this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.HATESPEECH_OR_SYMBOLS ? [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. Even if the author post didn't mean to offend, our standards encourage people to express themselves in a way that's respectful to everyone.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.NUDITY_OR_SEXUAL_ACTIVITY ? [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. Our standards are based on our global community, and some audiences may be sensitive to different things.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.VIOLENCE_OR_DANGEROUS_ORGANIZATIONS ? [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. We have these standards because violence can make some people feel unsafe on Instagram.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BULLYING_OR_HARASSMENT ? [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. We have these standards because we want our community to feel respected and safe.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.SALE_OF_ILLEGAL_OR_REGULATED_GOODS ? [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. We have these standards because we want to encourage safety and compliance with local legal restrictions that may apply.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.SUICIDE_OR_SELFINJURY ? [s._( /*BTDS*/ "We created our {communityGuidelinesLink} to support and protect our community, and we removed this post because we\u2019re concerned it may encourage self-harm or suicidal behavior. We understand this may not be your intention. We care about your safety, and if you\u2019re going through something difficult, we\u2019d like to help. We encourage you to get support through our resources.", [s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BRANDED_CONTENT ? [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {brandedContentPoliciesLink}. Certain goods, services, or brands cannot be promoted with branded content, including tobacco products, weapons, ammunition or explosives. In addition, some categories, including social issues, elections, or politics, are only allowed in branded content posts if the paying partner has been authorized to run related ads.", [s._param("contentTypeText", r), s._param("brandedContentPoliciesLink", o("PolarisEscalationChallengeConstants").brandedContentPoliciesLink)]), s._( /*BTDS*/ "We created these policies to support and protect our community on Instagram.")] : [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink}. Even if the author didn't mean to offend, our standards encourage people to express themselves in a way that's respectful to everyone.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.MEDIUM ? this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.GENERIC ? [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink}. If you learn and follow our standards, you can prevent this group profile from being deleted.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. If a member posts something that goes against our standards again, the group profile may be deleted, including the posts and members.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.GENERIC ? [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink}. Following our standards is the only way to prevent this group profile from being deleted, including the posts and members.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : [s._( /*BTDS*/ "We removed this {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. Following our standards is the only way to prevent this group profile from being deleted, including the posts and members.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])]
            }, n.$10 = function() {
                var e, t, n = ((e = this.props.responsibleContent) == null ? void 0 : e.violation_text) || "",
                    r = ((t = this.props.responsibleContent) == null ? void 0 : t.content_type_text) || "",
                    a = this.props.decisionMakerString;
                return this.props.showFranceEnhancedContext && a ? this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.LOW ? this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.HATESPEECH_OR_SYMBOLS ? [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. Even if you didn't mean to offend, our standards encourage people to express themselves in a way that's respectful to everyone.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.NUDITY_OR_SEXUAL_ACTIVITY ? [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. Our standards are based on our global community, and some audiences may be sensitive to different things.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.VIOLENCE_OR_DANGEROUS_ORGANIZATIONS ? [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. We have these standards because violence can make some people feel unsafe on Instagram.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BULLYING_OR_HARASSMENT ? [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. We have these standards because we want our community to feel respected and safe.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.SALE_OF_ILLEGAL_OR_REGULATED_GOODS ? [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. We have these standards because we want to encourage safety and compliance with local legal restrictions that may apply.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.SUICIDE_OR_SELFINJURY ? [s._( /*BTDS*/ "We created our {communityGuidelinesLink} to support and protect our community, and we removed your post because we\u2019re concerned it may encourage self-harm or suicidal behavior. We understand this may not be your intention. We care about your safety, and if you\u2019re going through something difficult, we\u2019d like to help. We encourage you to get support through our resources.", [s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BRANDED_CONTENT ? [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {brandedContentPoliciesLink}. Certain goods, services, or brands cannot be promoted with branded content, including tobacco products, weapons, ammunition or explosives. In addition, some categories, including social issues, elections, or politics, are only allowed in branded content posts if the paying partner has been authorized to run related ads.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("brandedContentPoliciesLink", o("PolarisEscalationChallengeConstants").brandedContentPoliciesLink)]), s._( /*BTDS*/ "We created these policies to support and protect our community on Instagram.")] : [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink}. Even if you didn't mean to offend, our standards encourage people to express themselves in a way that's respectful to everyone.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.MEDIUM ? this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.GENERIC ? [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink}. If you learn and follow our standards, you can prevent your account from being deleted.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. If you post something that goes against our standards again, your account may be deleted, including your posts, archive, messages and followers.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.GENERIC ? [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink}. Following our standards is the only way to prevent your account from being deleted, including your posts, archive, messages and followers.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : [s._( /*BTDS*/ "{decisionMakerString} your {contentTypeText} goes against our {communityGuidelinesLink} on {violationText}. Following our standards is the only way to prevent your account from being deleted, including your posts, archive, messages and followers.", [s._param("decisionMakerString", a), s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.LOW ? this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.HATESPEECH_OR_SYMBOLS ? [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. Even if you didn't mean to offend, our standards encourage people to express themselves in a way that's respectful to everyone.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.NUDITY_OR_SEXUAL_ACTIVITY ? [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. Our standards are based on our global community, and some audiences may be sensitive to different things.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.VIOLENCE_OR_DANGEROUS_ORGANIZATIONS ? [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. We have these standards because violence can make some people feel unsafe on Instagram.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BULLYING_OR_HARASSMENT ? [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. We have these standards because we want our community to feel respected and safe.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.SALE_OF_ILLEGAL_OR_REGULATED_GOODS ? [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. We have these standards because we want to encourage safety and compliance with local legal restrictions that may apply.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.SUICIDE_OR_SELFINJURY ? [s._( /*BTDS*/ "We created our {communityGuidelinesLink} to support and protect our community, and we removed your post because we\u2019re concerned it may encourage self-harm or suicidal behavior. We understand this may not be your intention. We care about your safety, and if you\u2019re going through something difficult, we\u2019d like to help. We encourage you to get support through our resources.", [s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BRANDED_CONTENT ? [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {brandedContentPoliciesLink}. Certain goods, services, or brands cannot be promoted with branded content, including tobacco products, weapons, ammunition or explosives. In addition, some categories, including social issues, elections, or politics, are only allowed in branded content posts if the paying partner has been authorized to run related ads.", [s._param("contentTypeText", r), s._param("brandedContentPoliciesLink", o("PolarisEscalationChallengeConstants").brandedContentPoliciesLink)]), s._( /*BTDS*/ "We created these policies to support and protect our community on Instagram.")] : [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink}. Even if you didn't mean to offend, our standards encourage people to express themselves in a way that's respectful to everyone.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : this.props.strikeLevel === o("PolarisEscalationChallengeConstants").STRIKE_LEVEL.MEDIUM ? this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.GENERIC ? [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink}. If you learn and follow our standards, you can prevent your account from being deleted.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. If you post something that goes against our standards again, your account may be deleted, including your posts, archive, messages and followers.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])] : this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.GENERIC ? [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink}. Following our standards is the only way to prevent your account from being deleted, including your posts, archive, messages and followers.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink)])] : [s._( /*BTDS*/ "We removed your {contentTypeText} because it goes against our {communityGuidelinesLink} on {violationText}. Following our standards is the only way to prevent your account from being deleted, including your posts, archive, messages and followers.", [s._param("contentTypeText", r), s._param("communityGuidelinesLink", o("PolarisEscalationChallengeConstants").communityGuidelinesLink), s._param("violationText", n)])]
            }, n.$11 = function() {
                return c.jsxs(r("IGDSBox.react"), {
                    position: "relative",
                    width: "100%",
                    children: [this.props.choice === m.OK && c.jsx(r("IGDSBox.react"), {
                        margin: 4,
                        position: "relative",
                        children: c.jsx(r("IGDSButton.react"), {
                            display: "block",
                            isDisabled: this.props.requestInFlight,
                            isLoading: this.props.requestInFlight,
                            label: this.props.violationContentGroup === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.SUICIDE_OR_SELFINJURY ? o("PolarisEscalationChallengeConstants").RESOURCES : o("PolarisContentChallengeConstants").OK,
                            onClick: this.$2,
                            size: "large"
                        })
                    }), this.props.choice === m.NEXT && c.jsx(r("IGDSBox.react"), {
                        margin: 4,
                        position: "relative",
                        children: c.jsx(r("IGDSButton.react"), {
                            display: "block",
                            isDisabled: this.props.requestInFlight,
                            isLoading: this.props.requestInFlight,
                            label: o("PolarisContentChallengeConstants").NEXT,
                            onClick: this.$3,
                            size: "large"
                        })
                    }), this.props.isAppealable === !0 && c.jsx(r("IGDSBox.react"), {
                        marginBottom: 4,
                        position: "relative",
                        children: c.jsxs(r("PolarisIGCoreText").Body, {
                            textAlign: "center",
                            children: [o("PolarisEscalationChallengeConstants").APPEAL_MESSAGE_TEXT, " ", c.jsx(r("IGDSButton.react"), {
                                display: "block",
                                isDisabled: this.props.requestInFlight,
                                label: o("PolarisEscalationChallengeConstants").APPEAL,
                                onClick: this.$4,
                                variant: "primary_link"
                            })]
                        })
                    })]
                })
            }, n.$12 = function(t, n, o, a, i) {
                var e = this,
                    l;
                return c.jsxs(l = r("IGDSBox.react"), {
                    position: "relative",
                    children: [c.jsx(r("IGDSDivider.react"), {}), c.jsxs(l, {
                        alignItems: "start",
                        direction: "row",
                        display: "flex",
                        justifyContent: "start",
                        marginEnd: 4,
                        marginStart: 4,
                        position: "relative",
                        children: [c.jsx(l, {
                            alignContent: "start",
                            flex: "shrink",
                            paddingY: 4,
                            position: "relative",
                            children: c.jsx(r("PolarisIGCoreText").Section, {
                                textAlign: "left",
                                children: t
                            })
                        }), c.jsx(l, {
                            alignItems: "end",
                            flex: "grow",
                            position: "relative",
                            right: !0,
                            children: c.jsx(r("IGDSIconButton.react"), {
                                onClick: function() {
                                    e.$1(o, !e.state[o])
                                },
                                children: c.jsx(r("IGDSChevronIcon.react"), {
                                    alt: a,
                                    color: "ig-secondary-text",
                                    direction: this.state[o] ? "up" : "down",
                                    size: 21
                                })
                            })
                        })]
                    }), c.jsx(r("IGDSBox.react"), {
                        marginBottom: i ? 8 : 0,
                        marginEnd: 4,
                        marginStart: 4,
                        minHeight: 16,
                        position: "relative",
                        children: this.state[o] && c.jsx(r("IGDSBox.react"), {
                            marginBottom: 4,
                            position: "relative",
                            children: c.jsx(r("PolarisIGCoreText").Body, {
                                color: "ig-secondary-text",
                                zeroMargin: !0,
                                children: n
                            })
                        })
                    })]
                })
            }, n.$13 = function() {
                var e;
                return c.jsx(e = r("IGDSBox.react"), {
                    marginTop: 6,
                    position: "relative",
                    children: c.jsx(e, {
                        alignItems: "start",
                        direction: "column",
                        display: "flex",
                        justifyContent: "start",
                        marginEnd: 4,
                        marginStart: 4,
                        position: "relative",
                        children: c.jsxs(e, {
                            alignContent: "start",
                            flex: "shrink",
                            paddingY: 2,
                            position: "relative",
                            children: [c.jsx(e, {
                                alignContent: "start",
                                flex: "shrink",
                                paddingY: 2,
                                position: "relative",
                                children: c.jsx(r("PolarisIGCoreText").BodyEmphasized, {
                                    color: "ig-secondary-text",
                                    textAlign: "left",
                                    children: s._( /*BTDS*/ "What this can mean legally in France")
                                })
                            }), c.jsx(r("PolarisIGCoreText"), {
                                color: "ig-secondary-text",
                                textAlign: "left",
                                children: s._( /*BTDS*/ "You have the right to challenge our decision in France's courts. In France, there are laws about what you can do online. If you break these laws, you could face criminal or civil legal action.")
                            })]
                        })
                    })
                })
            }, n.showMainTitleSection = function(t) {
                return c.jsx(r("PolarisIGCoreText").Headline2, {
                    textAlign: "center",
                    children: t
                })
            }, n.showIconCenterSection = function() {
                return c.jsx(r("IGCoreImage.react"), {
                    alt: this.$7(),
                    src: {
                        dark: u("162683"),
                        light: u("162682")
                    }
                })
            }, n.showMessageViralCEISectionToEUUser = function() {
                var e;
                return ((e = this.props.responsibleContent) == null ? void 0 : e.content_type) === "message" && this.props.responsibleContent.violation_type === o("PolarisContentChallengeConstants").VIOLATION_TYPE.CEI && r("gkx")("6219") && r("gkx")("25311")
            }, n.render = function() {
                var e, t;
                return c.jsxs(r("PolarisChallengeShell.react"), {
                    customizedButton: this.$11(),
                    hideLanguageSwitcher: !0,
                    hideSwitchAccountsButton: !0,
                    step: this.props.step,
                    children: [c.jsx(r("PolarisPageMetadata.react"), {
                        id: d,
                        title: this.$7()
                    }), c.jsxs(t = r("IGDSBox.react"), {
                        direction: "column",
                        flex: "grow",
                        marginBottom: 4,
                        position: "relative",
                        children: [c.jsx(t, {
                            alignItems: "center",
                            margin: 4,
                            position: "relative",
                            children: this.showIconCenterSection()
                        }), c.jsx(t, {
                            marginEnd: 4,
                            marginStart: 4,
                            marginTop: 4,
                            position: "relative",
                            children: this.showMainTitleSection(this.$7())
                        }), c.jsx(t, {
                            marginBottom: 1,
                            marginEnd: 4,
                            marginStart: 4,
                            marginTop: 4,
                            position: "relative",
                            children: this.$8().map(function(e) {
                                return c.jsx(r("IGDSBox.react"), {
                                    marginBottom: 3,
                                    position: "relative",
                                    children: c.jsx(r("PolarisIGCoreText"), {
                                        color: "ig-secondary-text",
                                        textAlign: "center",
                                        children: e
                                    })
                                }, e.toString())
                            })
                        }), c.jsx(t, {
                            paddingY: 4,
                            position: "relative",
                            children: c.jsx(o("PolarisResponsibleContent.react").ResponsibleContent, {
                                responsibleContent: this.props.responsibleContent
                            })
                        }), this.props.violationContentGroup !== o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.BRANDED_CONTENT && this.$12(this.props.communityGuidelinesHeader, o("PolarisEscalationPageGuidelineHelpers.react").renderCommunityGuidelines(this.props.communityGuidelinesBody, ((e = this.props.responsibleContent) == null ? void 0 : e.violation_text) || "", this.props.violationContentGroup), "showCommunityGuideline", s._( /*BTDS*/ "Community guideline"), !this.showMessageViralCEISectionToEUUser()), this.$6(), this.props.showFranceEnhancedContext && this.$13(), this.showMessageViralCEISectionToEUUser() && this.$12("EU Regulation 2021/1232", c.jsx(r("IGDSBox.react"), {
                            marginBottom: 1,
                            position: "relative",
                            children: c.jsx(r("PolarisIGCoreText").Body, {
                                color: "ig-secondary-text",
                                zeroMargin: !0,
                                children: s._( /*BTDS*/ "You can ask us to review our decision in your Support Requests. You have the right to complain to the Irish Data Protection Commission or any other supervisory authority. You also have the right to seek a judicial remedy before a competent court.")
                            })
                        }, "learnMore"), "toggleEURegulationNote", s._( /*BTDS*/ "EU regulation 2021\/1232"), !0), o("PolarisUA").isMobile() && c.jsx(r("IGDSBox.react"), {
                            alignItems: "center",
                            border: !0,
                            bottom: !0,
                            color: "primaryBackground",
                            direction: "column",
                            justifyContent: "center",
                            left: !0,
                            position: "fixed",
                            right: !0,
                            width: "100%",
                            children: this.$11()
                        })]
                    })]
                })
            }, t
        })(c.Component);

    function f(e) {
        var t, n, o = e.challenge.challenge,
            a = r("nullthrows")(o == null ? void 0 : o.fields);
        return {
            choice: String(r("nullthrows")(a == null ? void 0 : a.choice)),
            communityGuidelinesBody: r("nullthrows")(a == null ? void 0 : a.community_guideline_body),
            communityGuidelinesHeader: r("nullthrows")(a == null ? void 0 : a.community_guideline_header),
            decisionMakerString: a == null ? void 0 : a.decision_maker_string,
            errors: o == null ? void 0 : o.errors,
            forwardUrl: r("nullthrows")(o == null || (t = o.navigation) == null ? void 0 : t.forward),
            isAppealable: !!r("nullthrows")(a == null ? void 0 : a.is_appealable),
            requestInFlight: !!(e != null && (n = e.challenge) != null && n.requestInFlight),
            responsibleContent: a == null ? void 0 : a.responsible_content,
            showFranceEnhancedContext: (a == null ? void 0 : a.take_down_ux_template) === p,
            step: r("nullthrows")(o == null ? void 0 : o.challengeType),
            strikeLevel: Number(a == null ? void 0 : a.strike_level),
            violationContentGroup: r("nullthrows")(a == null ? void 0 : a.violation_content_group)
        }
    }
    var g = o("PolarisReactRedux.react").connect(f, {
        onProceedChallenge: o("PolarisChallengeActions").proceedChallenge
    })(_);
    l.default = g
}), 226)