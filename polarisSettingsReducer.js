__d("polarisSettingsReducer", ["PolarisManageApplicationsStatus", "PolarisSettingsTypes", "deepEquals", "filterObject", "nullthrows", "reselect", "warning"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
            errorMessage: "",
            type: o("PolarisSettingsTypes").ToastTypes.TOAST_NONE
        },
        s = {
            errorMessage: "",
            type: o("PolarisSettingsTypes").ToastTypes.TOAST_SUCCESS
        },
        u = {
            confirm: "",
            new: "",
            old: ""
        },
        c = {
            data: {
                cursor: "",
                data: [],
                link: ""
            },
            isLoading: !1,
            pageName: null
        },
        d = new Set(["fullName", "username", "bio", "website", "hasProfilePic", "profilePictureUrl"]),
        m = {
            offsiteTrackingEnabled: {
                loading: !1,
                value: !1
            },
            presenceDisabled: {
                loading: !1,
                value: !1
            },
            privateAccount: {
                loading: !1,
                value: !1
            },
            shouldShowConsentSettings: {
                loading: !1,
                value: !1
            },
            thirdPartyCookiesEnabled: {
                loading: !1,
                value: !1
            },
            twoFactorEnabled: {
                loading: !1,
                value: !1
            },
            userCallSettings: {
                loading: !0,
                value: null
            },
            usertagReviewEnabled: {
                loading: !1,
                value: !1
            }
        },
        p = {
            codeSent: !1,
            requestInFlight: !1,
            showPhoneForm: !1,
            showTrustedDevices: !1,
            totpTwoFactorEnabled: !1,
            twoFactorEnabled: !1
        },
        _ = {
            acceptedInvites: [],
            accessToolViewAll: babelHelpers.extends({}, c),
            appAuthorizations: [],
            areCommentFilteringKeywordsSaving: !1,
            commentFilteringConfig: !1,
            commentFilteringKeywords: "",
            commentFilteringKeywordsToast: e,
            emailsSentData: {
                otherEmails: [],
                securityEmails: []
            },
            isPasswordSaving: !1,
            isProfileSaving: !1,
            isResetProcessing: !1,
            loginActivityData: {
                sessions: [],
                suspiciousLogins: []
            },
            passwordChangeToast: e,
            passwordResetModal: null,
            passwordResetStatus: null,
            pendingInvites: [],
            privacyAndSecurityData: m,
            privateProfileData: {},
            profileSaveToast: e,
            proOnboardingProfileInfoSaved: !1,
            requestInFlight: !1,
            revokingAccessForAppTokens: [],
            revokingPermissionRequests: [],
            twoFactorAuthConfig: p,
            uncommittedCommentFilteringKeywords: "",
            uncommittedPasswordChange: babelHelpers.extends({}, u),
            uncommittedProfileEdits: {}
        };

    function f(e) {
        return e.settings.appAuthorizations
    }

    function g(e) {
        return e.settings.pendingInvites
    }

    function h(e) {
        return e.settings.acceptedInvites
    }

    function y(e) {
        return e.settings.commentFilteringConfig
    }

    function C(e) {
        return e.settings.uncommittedCommentFilteringKeywords
    }

    function b(e) {
        return e.settings.areCommentFilteringKeywordsSaving
    }

    function v(e) {
        return e.settings.commentFilteringKeywordsToast
    }

    function S(e) {
        var t = e.users,
            n = t.users,
            o = t.viewerId;
        return r("nullthrows")(n.get(r("nullthrows")(o)))
    }
    var R = o("reselect").createSelector(S, function(e) {
        return e.settings.uncommittedProfileEdits
    }, function(e) {
        return e.settings.privateProfileData
    }, function(e, t, n) {
        return babelHelpers.extends({}, n, r("filterObject")(e, function(e, t) {
            return d.has(t)
        }), t)
    });

    function L(e) {
        return e.settings.profileSaveToast
    }

    function E(e) {
        return e.settings.revokingAccessForAppTokens
    }

    function k(e) {
        return e.settings.uncommittedPasswordChange
    }

    function I(e) {
        return e.settings.passwordChangeToast
    }

    function T(e) {
        return e.settings.passwordResetStatus
    }

    function D(e) {
        return e.settings.revokingPermissionRequests
    }

    function x(e) {
        return e.settings.isResetProcessing
    }

    function $(e) {
        return e.settings.isProfileSaving
    }

    function P(e) {
        return e.settings.isPasswordSaving
    }

    function N(t, n) {
        var a;
        switch (t === void 0 && (t = _), n.type) {
            case "PROFILE_EDIT_PAGE_LOADED":
                return babelHelpers.extends({}, t, {
                    privateProfileData: r("filterObject")(n.formData, function(e, t) {
                        return !d.has(t)
                    })
                });
            case "NAVIGATION_LOCATION_CHANGED": {
                var i = babelHelpers.extends({}, t, {
                    passwordResetStatus: null
                });
                return t.isPasswordSaving || (i.uncommittedPasswordChange = babelHelpers.extends({}, u), i.passwordChangeToast = e), i
            }
            case "EMAILS_SENT_PAGE_LOADED":
                return babelHelpers.extends({}, t, {
                    emailsSentData: babelHelpers.extends({}, n.formData)
                });
            case "COMMENT_FILTERING_PAGE_LOADED":
                return babelHelpers.extends({}, t, {
                    commentFilteringConfig: n.commentFilteringConfig,
                    commentFilteringKeywords: n.commentFilteringKeywords,
                    uncommittedCommentFilteringKeywords: n.commentFilteringKeywords
                });
            case "MANAGE_APPLICATIONS_PAGE_LOADED":
                return babelHelpers.extends({}, t, {
                    acceptedInvites: n.acceptedInvites,
                    appAuthorizations: n.authorizations,
                    pendingInvites: n.pendingInvites
                });
            case "PROFILE_FIELD_CHANGED_LOCALLY": {
                var l;
                return babelHelpers.extends({}, t, {
                    uncommittedProfileEdits: babelHelpers.extends({}, t.uncommittedProfileEdits, (l = {}, l[n.fieldName] = n.newValue, l))
                })
            }
            case "REVOKE_ACCESS_FAILED":
                return babelHelpers.extends({}, t, {
                    revokingAccessForAppTokens: []
                });
            case "REVOKE_ACCESS_REQUESTED": {
                var c = [].concat(t.revokingAccessForAppTokens);
                return c.push(n.token), babelHelpers.extends({}, t, {
                    revokingAccessForAppTokens: c
                })
            }
            case "REVOKE_ACCESS_CONFIRMED": {
                var m = [].concat(t.revokingAccessForAppTokens),
                    p = n.revokedAppToken,
                    f = m.indexOf(p);
                f !== -1 && m.splice(f, 1);
                var g = [].concat(t.appAuthorizations),
                    h = g.find(function(e) {
                        return e.token === p
                    });
                return h !== void 0 && (h.status = o("PolarisManageApplicationsStatus").APPLICATION_STATUS.REMOVED), babelHelpers.extends({}, t, {
                    appAuthorizations: g,
                    revokingAccessForAppTokens: m
                })
            }
            case "DECLINE_INVITE_CONFIRMED": {
                var y = [].concat(t.pendingInvites),
                    C = [].concat(t.acceptedInvites),
                    b = n.appId,
                    v = y.filter(function(e) {
                        return e.appId !== b
                    }),
                    S = C.filter(function(e) {
                        return e.appId !== b
                    });
                return babelHelpers.extends({}, t, {
                    acceptedInvites: S,
                    pendingInvites: v
                })
            }
            case "ACCEPT_INVITE_CONFIRMED": {
                var R = [].concat(t.pendingInvites),
                    L = [].concat(t.acceptedInvites),
                    E = n.acceptedAt,
                    k = n.appId,
                    I = R.filter(function(e) {
                        return e.appId === k
                    })[0];
                I.acceptedAt = E;
                var T = R.filter(function(e) {
                    return e.appId !== k
                });
                return L.push(I), babelHelpers.extends({}, t, {
                    acceptedInvites: L,
                    pendingInvites: T
                })
            }
            case "SAVE_PROFILE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    isProfileSaving: !0
                });
            case "SAVE_PROFILE_CONFIRMED": {
                var D = n.profileData;
                return babelHelpers.extends({}, t, {
                    isProfileSaving: !1,
                    privateProfileData: r("filterObject")(D, function(e, t) {
                        return !d.has(t)
                    }),
                    profileSaveToast: s,
                    uncommittedProfileEdits: r("filterObject")(t.uncommittedProfileEdits, function(e, t) {
                        return e !== D[t]
                    })
                })
            }
            case "SAVE_PROFILE_FAILED":
                return r("warning")(!!n.errorMessage, "Profile save failures should come with a non-empty error message"), babelHelpers.extends({}, t, {
                    isProfileSaving: !1,
                    profileSaveToast: {
                        errorMessage: n.errorMessage || "",
                        type: o("PolarisSettingsTypes").ToastTypes.TOAST_ERROR
                    },
                    uncommittedProfileEdits: {}
                });
            case "PASSWORD_FIELD_CHANGED":
                return babelHelpers.extends({}, t, {
                    uncommittedPasswordChange: babelHelpers.extends({}, t.uncommittedPasswordChange, (a = {}, a[n.fieldName] = n.newValue, a))
                });
            case "PASSWORD_CHANGE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    isPasswordSaving: !0,
                    passwordChangeToast: e
                });
            case "PASSWORD_CHANGE_CONFIRMED":
                return babelHelpers.extends({}, t, {
                    isPasswordSaving: !1,
                    passwordChangeToast: s,
                    uncommittedPasswordChange: babelHelpers.extends({}, u)
                });
            case "PASSWORD_CHANGE_FAILED":
                return r("warning")(!!n.errorMessage, "Password change failures should come with a non-empty error message"), babelHelpers.extends({}, t, {
                    isPasswordSaving: !1,
                    passwordChangeToast: {
                        errorMessage: n.errorMessage || "",
                        type: o("PolarisSettingsTypes").ToastTypes.TOAST_ERROR
                    }
                });
            case "PASSWORD_RESET_REQUESTED":
                return babelHelpers.extends({}, t, {
                    isResetProcessing: !0
                });
            case "PASSWORD_RESET_CONFIRMED":
                return babelHelpers.extends({}, t, {
                    isResetProcessing: !1,
                    passwordResetModal: n.modal,
                    passwordResetStatus: n.status
                });
            case "PASSWORD_RESET_FAILED":
                return babelHelpers.extends({}, t, {
                    isResetProcessing: !1,
                    passwordResetStatus: n.status
                });
            case "COMMENT_FILTERING_CONFIG_CHANGE_REQUESTED":
            case "COMMENT_FILTERING_CONFIG_CHANGE_CONFIRMED":
                return babelHelpers.extends({}, t, {
                    commentFilteringConfig: n.newValue
                });
            case "COMMENT_FILTERING_CONFIG_CHANGE_FAILED":
                return babelHelpers.extends({}, t, {
                    commentFilteringConfig: n.oldValue
                });
            case "COMMENT_FILTERING_KEYWORDS_CHANGED_LOCALLY":
                return babelHelpers.extends({}, t, {
                    commentFilteringKeywordsToast: e,
                    uncommittedCommentFilteringKeywords: n.newValue
                });
            case "COMMENT_FILTERING_KEYWORDS_CHANGE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    areCommentFilteringKeywordsSaving: !0
                });
            case "COMMENT_FILTERING_KEYWORDS_CHANGE_CONFIRMED":
                return babelHelpers.extends({}, t, {
                    areCommentFilteringKeywordsSaving: !1,
                    commentFilteringKeywords: n.keywords,
                    commentFilteringKeywordsToast: s
                });
            case "COMMENT_FILTERING_KEYWORDS_CHANGE_FAILED":
                return r("warning")(!!n.errorMessage, "Keywords save failures should come with a non-empty error message"), babelHelpers.extends({}, t, {
                    areCommentFilteringKeywordsSaving: !1,
                    commentFilteringKeywordsToast: {
                        errorMessage: n.errorMessage || "",
                        type: o("PolarisSettingsTypes").ToastTypes.TOAST_ERROR
                    }
                });
            case "COOKIE_SETTINGS_PAGE_LOADED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        offsiteTrackingEnabled: {
                            loading: !1,
                            value: n.formData.offsiteTrackingEnabled
                        },
                        shouldShowConsentSettings: {
                            loading: !1,
                            value: n.formData.shouldShowConsentSettings
                        },
                        thirdPartyCookiesEnabled: {
                            loading: !1,
                            value: n.formData.thirdPartyCookiesEnabled
                        }
                    })
                });
            case "PRIVACY_AND_SECURITY_PAGE_LOADED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, n.formData)
                });
            case "LOGIN_ACTIVITY_PAGE_LOADED":
                return babelHelpers.extends({}, t, {
                    loginActivityData: babelHelpers.extends({}, n.formData)
                });
            case "AVOW_LOGIN_ACTIVITY_CONFIRMED": {
                var x = [].concat(t.loginActivityData.suspiciousLogins);
                return x.forEach(function(e) {
                    e.loginId === n.loginId && (e.isConfirmed = !0)
                }), babelHelpers.extends({}, t, {
                    loginActivityData: babelHelpers.extends({}, t.loginActivityData, {
                        suspiciousLogins: x
                    })
                })
            }
            case "AVOW_LOGIN_ACTIVITY_FAILED":
                return babelHelpers.extends({}, t);
            case "UNDO_AVOW_LOGIN_ACTIVITY_CONFIRMED": {
                var $ = [].concat(t.loginActivityData.suspiciousLogins);
                return $.forEach(function(e) {
                    e.loginId === n.loginId && (e.isConfirmed = !1)
                }), babelHelpers.extends({}, t, {
                    loginActivityData: babelHelpers.extends({}, t.loginActivityData, {
                        suspiciousLogins: $
                    })
                })
            }
            case "UNDO_AVOW_LOGIN_ACTIVITY_FAILED":
                return babelHelpers.extends({}, t);
            case "DISAVOW_LOGIN_ACTIVITY_FAILED":
                return babelHelpers.extends({}, t);
            case "LOG_OUT_LOGIN_ACTIVITY_CONFIRMED": {
                var P = [].concat(t.loginActivityData.sessions);
                return babelHelpers.extends({}, t, {
                    loginActivityData: babelHelpers.extends({}, t.loginActivityData, {
                        sessions: P.filter(function(e) {
                            return e.id !== n.id
                        })
                    })
                })
            }
            case "LOG_OUT_LOGIN_ACTIVITY_FAILED":
                return babelHelpers.extends({}, t);
            case "OFFSITE_TRACKING_UPDATE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        offsiteTrackingEnabled: {
                            loading: !1,
                            value: n.enabled
                        }
                    })
                });
            case "PRIVATE_ACCOUNT_UPDATE_FAILED":
            case "PRIVATE_ACCOUNT_UPDATE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        privateAccount: {
                            loading: !1,
                            value: n.privateAccount
                        }
                    })
                });
            case "PRIVATE_ACCOUNT_UPDATE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        privateAccount: {
                            loading: !0,
                            value: n.privateAccount
                        }
                    })
                });
            case "THIRD_PARTY_COOKIES_UPDATE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        thirdPartyCookiesEnabled: {
                            loading: !1,
                            value: n.enabled
                        }
                    })
                });
            case "TWO_FACTOR_AUTH_PAGE_LOADED":
                return babelHelpers.extends({}, t, {
                    twoFactorAuthConfig: {
                        codeSent: !1,
                        phoneNumber: n.phoneNumber,
                        requestInFlight: !1,
                        showPhoneForm: !1,
                        showTrustedDevices: n.showTrustedDevices,
                        totpTwoFactorEnabled: n.totpTwoFactorEnabled,
                        twoFactorEnabled: n.twoFactorEnabled
                    }
                });
            case "TWO_FACTOR_ENABLE_CODE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        requestInFlight: !0
                    })
                });
            case "TWO_FACTOR_ENABLE_CODE_SENT":
                return babelHelpers.extends({}, t, {
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        codeSent: !0,
                        requestInFlight: !1,
                        showPhoneForm: !1
                    })
                });
            case "TWO_FACTOR_GET_BACKUP_CODES_SENT":
                return babelHelpers.extends({}, t, {
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        backupCodes: n.backupCodes,
                        requestInFlight: !1
                    })
                });
            case "TWO_FACTOR_GET_TRUSTED_DEVICES":
                return babelHelpers.extends({}, t, {
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        trustedDevices: n.trustedDevices
                    })
                });
            case "TWO_FACTOR_DISABLE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        twoFactorEnabled: {
                            loading: !1,
                            value: !1
                        }
                    }),
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        requestInFlight: !1,
                        showPhoneForm: !1,
                        twoFactorEnabled: !1
                    })
                });
            case "TWO_FACTOR_ENABLE_REQUESTED":
            case "TOTP_TWO_FACTOR_DISABLE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        requestInFlight: !0
                    })
                });
            case "TWO_FACTOR_ENABLE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        twoFactorEnabled: {
                            loading: !1,
                            value: n.enabled
                        }
                    }),
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        backupCodes: n.backupCodes,
                        requestInFlight: !1,
                        showPhoneForm: !1,
                        twoFactorEnabled: n.enabled
                    })
                });
            case "TWO_FACTOR_SHOW_PHONE_FORM":
                return babelHelpers.extends({}, t, {
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        showPhoneForm: !0
                    })
                });
            case "TWO_FACTOR_ENABLE_CODE_SEND_FAILED":
            case "TWO_FACTOR_ENABLE_FAILED":
            case "TWO_FACTOR_GET_BACKUP_CODES_FAILED":
            case "TWO_FACTOR_GET_TRUSTED_DEVICES_FAILED":
            case "TWO_FACTOR_DISABLED_FAILED":
            case "TOTP_TWO_FACTOR_DISABLE_FAILED":
                return babelHelpers.extends({}, t, {
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        requestInFlight: !1
                    })
                });
            case "TOTP_TWO_FACTOR_DISABLE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    twoFactorAuthConfig: babelHelpers.extends({}, t.twoFactorAuthConfig, {
                        requestInFlight: !1,
                        showPhoneForm: !1,
                        totpTwoFactorEnabled: n.enabled
                    })
                });
            case "USERTAG_REVIEW_UPDATE_FAILED":
            case "USERTAG_REVIEW_UPDATE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        usertagReviewEnabled: {
                            loading: !1,
                            value: n.enabled
                        }
                    })
                });
            case "USERTAG_REVIEW_UPDATE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        usertagReviewEnabled: {
                            loading: !1,
                            value: n.enabled
                        }
                    })
                });
            case "USER_CALL_SETTINGS_UPDATE_REQUESTED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        userCallSettings: {
                            loading: !0,
                            value: n.settingType
                        }
                    })
                });
            case "USER_CALL_SETTINGS_UPDATE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        userCallSettings: babelHelpers.extends({}, t.privacyAndSecurityData.userCallSettings, {
                            loading: !1
                        })
                    })
                });
            case "USER_CALL_SETTINGS_RETRIEVE_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        userCallSettings: {
                            loading: !1,
                            value: n.settingType
                        }
                    })
                });
            case "ACCOUNT_PRIVACY_PUBLIC_TO_PRIVATE_SWITCH_RATE_LIMITED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        privateAccount: {
                            loading: !1,
                            value: !1
                        }
                    })
                });
            case "ACCOUNT_PRIVACY_PRIVATE_TO_PUBLIC_SWITCH_RATE_LIMITED":
                return babelHelpers.extends({}, t, {
                    privacyAndSecurityData: babelHelpers.extends({}, t.privacyAndSecurityData, {
                        privateAccount: {
                            loading: !1,
                            value: !1
                        }
                    })
                });
            case "ADD_REVOKING_PERMISSION_REQUEST":
                return babelHelpers.extends({}, t, {
                    revokingPermissionRequests: [].concat(t.revokingPermissionRequests, [n.request])
                });
            case "REMOVE_REVOKING_PERMISSION_REQUEST":
                return babelHelpers.extends({}, t, {
                    revokingPermissionRequests: t.revokingPermissionRequests.filter(function(e) {
                        return !r("deepEquals")(e, n.request)
                    })
                });
            case "CLEAR_REVOKING_PERMISSION_REQUESTS":
                return babelHelpers.extends({}, t, {
                    revokingPermissionRequests: []
                });
            case "REVOKE_PERMISSION_CONFIRMED": {
                var N = [].concat(t.revokingPermissionRequests),
                    M = N.filter(function(e) {
                        return !r("deepEquals")(e, n.request)
                    }),
                    w = t.appAuthorizations.map(function(e) {
                        if (e.token.toString() === n.request.token) {
                            var t = JSON.parse(JSON.stringify(e));
                            return t.scopes = t.scopes.filter(function(e) {
                                return e.name !== n.request.scope
                            }), t
                        }
                        return e
                    });
                return babelHelpers.extends({}, t, {
                    appAuthorizations: w,
                    revokingPermissionRequests: M
                })
            }
            case "REVOKE_PERMISSION_FAILED": {
                var A = [].concat(t.revokingPermissionRequests),
                    F = A.filter(function(e) {
                        return !r("deepEquals")(e, n.request)
                    });
                return babelHelpers.extends({}, t, {
                    revokingPermissionRequests: F
                })
            }
            case "PRO_ONBOARDING_PROFILE_INFO_SAVED":
                return babelHelpers.extends({}, t, {
                    proOnboardingProfileInfoSaved: n.proOnboardingProfileInfoSaved
                });
            case "REQUEST_IN_FLIGHT":
                return babelHelpers.extends({}, t, {
                    requestInFlight: n.requestInFlight
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = _, l.getAppAuthorizations = f, l.getPendingInvites = g, l.getAcceptedInvites = h, l.getCommentFilteringConfig = y, l.getUncommittedCommentFilteringKeywords = C, l.areCommentFilteringKeywordsSaving = b, l.getCommentFilteringKeywordsToast = v, l.getProfileDataWithUncommittedEdits = R, l.getProfileSaveToast = L, l.revokingAccessForAppTokens = E, l.getUncommittedPasswordChange = k, l.getPasswordChangeToast = I, l.getPasswordResetStatus = T, l.getRevokingPermissionRequests = D, l.isResetProcessing = x, l.isProfileSaving = $, l.isPasswordSaving = P, l.settingsReducer = N
}), 98)