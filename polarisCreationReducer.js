__d("polarisCreationReducer", ["PolarisCreationConstants", "PolarisCreationMode", "PolarisCreationUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        coverPhoto: {},
        creationDialogStatus: "default",
        creationMode: o("PolarisCreationMode").CreationMode.POST,
        croppedImage: null,
        cropRenderedCanvas: null,
        error: null,
        facebookCrosspostingConfig: {
            isAutomaticFacebookFeedCrosspostingEnabled: null,
            isSharingToFacebookFeed: null,
            profilePictureUrl: null,
            username: null
        },
        filter: {
            filterName: "normal",
            params: {
                TOOL_ON_EPSILON: o("PolarisCreationConstants").TOOL_ON_EPSILON_VALUE,
                filterStrength: 1
            }
        },
        finalizedMedia: {},
        hasCommentsDisabled: !1,
        hasLikeViewCountsDisabled: !1,
        isInternalOnlyEnabled: !1,
        sessionId: null,
        showChangeProfilePicConfirmDialog: !1,
        sourceImage: null,
        sourceVideo: null,
        stagedImage: {}
    };

    function s(t, n) {
        var r, a;
        switch (t === void 0 && (t = e), n.type) {
            case "CREATION_SESSION_STARTED":
                return babelHelpers.extends({}, t, {
                    creationMode: n.creationMode,
                    sessionId: n.sessionId,
                    showChangeProfilePicConfirmDialog: n.showChangeProfilePicConfirmDialog,
                    sourceImage: babelHelpers.extends({}, t.sourceImage, {
                        isProcessing: !0
                    }),
                    sourceVideo: babelHelpers.extends({}, t.sourceVideo, {
                        isProcessing: !0
                    })
                });
            case "CREATION_IMAGE_PROCESSED":
                return babelHelpers.extends({}, t, {
                    croppedImage: babelHelpers.extends({}, o("PolarisCreationUtils").getDefaultCrop(n.width, n.height), {
                        mirrored: n.mirrored,
                        rotationAngle: n.rotationAngle
                    }),
                    sourceImage: {
                        dataURL: n.sourceDataURL,
                        file: n.sourceImage,
                        height: n.height,
                        isProcessing: !1,
                        location: n.location,
                        orientation: n.orientation,
                        width: n.width
                    }
                });
            case "CREATION_PHOTO_CROP_CHANGED":
                return babelHelpers.extends({}, t, {
                    croppedImage: n.croppedImage
                });
            case "CREATION_CAPTION_CHANGED":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        caption: n.caption
                    })
                });
            case "CREATION_GEO_TAG_ADDED":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        geoTag: n.geoTag
                    })
                });
            case "CREATION_GEO_TAG_REMOVED":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        geoTag: null
                    })
                });
            case "CREATION_RELEASED":
                return e;
            case "CREATION_STAGE_PHOTO_REQUESTED":
                return babelHelpers.extends({}, t, {
                    stagedImage: {
                        blob: n.blob,
                        dataURL: n.imageURL,
                        error: null,
                        isStaging: !0
                    }
                });
            case "CREATION_STAGE_PHOTO_SUCCEEDED":
                return babelHelpers.extends({}, t, {
                    stagedImage: babelHelpers.extends({}, t.stagedImage, {
                        isStaging: !1,
                        uploadId: n.uploadId
                    })
                });
            case "CREATION_STAGE_PHOTO_FAILED":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        isFinalizing: !1
                    }),
                    stagedImage: babelHelpers.extends({}, t.stagedImage, {
                        error: n.error,
                        isStaging: !1
                    })
                });
            case "CREATION_SUGGESTED_GEO_TAGS_LOADED":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        suggestedGeoTags: n.suggestedGeoTags
                    })
                });
            case "CREATION_TOGGLE_SHARE_TO_FACEBOOK_FEED":
                return babelHelpers.extends({}, t, {
                    facebookCrosspostingConfig: babelHelpers.extends({}, t.facebookCrosspostingConfig, {
                        isSharingToFacebookFeed: !((r = t.facebookCrosspostingConfig) != null && r.isSharingToFacebookFeed)
                    })
                });
            case "CREATION_SET_AUTOMATIC_SHARE_TO_FACEBOOK_FEED":
                return babelHelpers.extends({}, t, {
                    facebookCrosspostingConfig: babelHelpers.extends({}, t.facebookCrosspostingConfig, {
                        isAutomaticFacebookFeedCrosspostingEnabled: n.enabled,
                        isSharingToFacebookFeed: n.enabled
                    })
                });
            case "CREATION_FINALIZE_PHOTO_ATTEMPTED":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        error: null,
                        isFinalizing: !0
                    })
                });
            case "CREATION_SET_FACEBOOK_CROSSPOSTING_METADATA":
                return ((a = t.facebookCrosspostingConfig) == null ? void 0 : a.isSharingToFacebookFeed) === null ? babelHelpers.extends({}, t, {
                    facebookCrosspostingConfig: babelHelpers.extends({}, t.facebookCrosspostingConfig, {
                        destinationId: n.destinationId,
                        destinationType: n.destinationType,
                        feedDefaultAudience: n.feedDefaultAudience,
                        isAutomaticFacebookFeedCrosspostingEnabled: n.isAutomaticFacebookFeedCrosspostingEnabled,
                        isSharingToFacebookFeed: n.isSharingToFacebookFeed,
                        profilePictureUrl: n.profilePictureUrl,
                        username: n.username
                    })
                }) : babelHelpers.extends({}, t);
            case "CREATION_SET_INTERNAL_ONLY":
                return babelHelpers.extends({}, t, {
                    isInternalOnlyEnabled: !t.isInternalOnlyEnabled
                });
            case "CREATION_TOGGLE_COMMENTS":
                return babelHelpers.extends({}, t, {
                    hasCommentsDisabled: !t.hasCommentsDisabled
                });
            case "CREATION_TOGGLE_LIKE_VIEW_COUNTS":
                return babelHelpers.extends({}, t, {
                    hasLikeViewCountsDisabled: !t.hasLikeViewCountsDisabled
                });
            case "CREATION_FINALIZE_PHOTO_SUCCESS":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        isFinalizing: !0,
                        mediaKey: n.mediaKey
                    }),
                    stagedImage: babelHelpers.extends({}, t.stagedImage, {
                        uploadId: null
                    })
                });
            case "CREATION_FINALIZE_PHOTO_FAILED":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        error: n.error,
                        isFinalizing: !1
                    })
                });
            case "CREATION_CROP_RENDERED":
                return babelHelpers.extends({}, t, {
                    cropRenderedCanvas: n.canvas
                });
            case "CREATION_VIDEO_PROCESSED":
                return babelHelpers.extends({}, t, {
                    sourceVideo: {
                        dataURL: n.dataURL,
                        entityName: n.entityName,
                        file: n.file,
                        isProcessing: !1,
                        mediaPublishMode: n.mediaPublishMode,
                        uploadId: n.uploadId,
                        uploadMediaDurationMs: n.uploadMediaDurationMs,
                        uploadMediaHeight: n.uploadMediaHeight,
                        uploadMediaWidth: n.uploadMediaWidth,
                        videoTransform: n.videoTransform
                    }
                });
            case "CREATION_VIDEO_COVER_PHOTO_UPDATED":
                return babelHelpers.extends({}, t, {
                    coverPhoto: {
                        dataURL: n.dataURL,
                        entityName: n.entityName,
                        file: n.file,
                        uploadId: n.uploadId,
                        uploadMediaHeight: n.uploadMediaHeight,
                        uploadMediaWidth: n.uploadMediaWidth
                    }
                });
            case "CREATION_SET_FILTER_NAME":
                return babelHelpers.extends({}, t, {
                    filter: babelHelpers.extends({}, t.filter, {
                        filterName: n.filterName,
                        params: babelHelpers.extends({}, t.filter.params, {
                            filterStrength: 1
                        })
                    })
                });
            case "CREATION_USERTAGS_UPDATED":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        usertags: n.usertags
                    })
                });
            case "CREATION_CUSTOM_ACCESSIBILITY_CAPTION_UPDATED":
                return babelHelpers.extends({}, t, {
                    finalizedMedia: babelHelpers.extends({}, t.finalizedMedia, {
                        customAccessibilityCaption: n.customAccessibilityCaption
                    })
                });
            case "CREATION_DIALOG_STATUS":
                return babelHelpers.extends({}, t, {
                    creationDialogStatus: n.creationDialogStatus
                });
            case "CREATION_ERROR":
                return babelHelpers.extends({}, t, {
                    error: n.error
                });
            default:
                return t
        }
    }
    l.INITIAL_STATE = e, l.creationReducer = s
}), 98)