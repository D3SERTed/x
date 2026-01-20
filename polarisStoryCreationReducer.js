__d("polarisStoryCreationReducer", ["FBLogger", "PolarisMediaConstants", "PolarisStoryCreationUtils", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
            activeBrush: "marker",
            activeDrawing: {
                activeColor: "white",
                linesArray: [],
                startDrawIndex: []
            },
            activeText: {
                color: "white",
                fontSize: (e = o("PolarisStoryCreationUtils")).DEFAULT_FONT_SIZE,
                fontWeight: e.DEFAULT_FONT_WEIGHT,
                height: 0,
                rawText: "",
                renderText: [],
                textShadow: {
                    shadowBlur: 2,
                    shadowColor: "rgba(150, 150, 150, 0.3)",
                    shadowOffsetX: 0,
                    shadowOffsetY: 1
                },
                transformation: {
                    cos: 1,
                    scale: 1,
                    sin: 0
                },
                type: e.TEXT_TYPE,
                width: 0,
                x: 0,
                y: 0
            },
            brushSize: 10,
            canvasDimensions: {
                height: 0,
                width: 0
            },
            canvasStickers: [],
            coverPhoto: null,
            facebookCrosspostingConfig: {
                destinationId: null,
                isAutomaticFacebookStoryCrosspostingEnabled: null,
                isSharingToFacebookStory: null,
                profilePictureUrl: null,
                storyDefaultAudience: null,
                username: null
            },
            isEditingDrawing: !1,
            isEditingText: !1,
            isExitingStoryCreation: !1,
            isMovingSticker: !1,
            isTextSaved: !1,
            isUploading: !1,
            isUsingModal: !1,
            logData: {
                color_toggle_count: 0,
                duration: 0,
                entry_point: "quick_cam_button",
                has_flash: !1,
                save_media_count: 0,
                start_time: 0,
                sticker_ids: [],
                sticker_toggle_count: 0,
                text_edit_count: 0,
                text_edit_duration: 0,
                tool_toggle_count: 0,
                upload_id: ""
            },
            mediaType: null,
            overTrash: !1,
            sessionId: null,
            sourceImage: null,
            sourceVideo: null,
            stickerResults: [],
            stickerToolOpen: !1,
            uploadedBlob: null
        },
        u = {
            color: "white",
            fontSize: e.DEFAULT_FONT_SIZE,
            fontWeight: 600,
            height: 0,
            rawText: "",
            renderText: [],
            textShadow: {
                shadowBlur: 2,
                shadowColor: "rgba(150, 150, 150, 0.3)",
                shadowOffsetX: 0,
                shadowOffsetY: 1
            },
            transformation: {
                cos: 1,
                scale: 1,
                sin: 0
            },
            type: e.TEXT_TYPE,
            width: 0,
            x: 0,
            y: 0
        },
        c = {
            cos: 1,
            scale: 1,
            sin: 0
        };

    function d(e, t) {
        return e === void 0 && (e = s), r("qex")._("1008") ? m(e, t) : p(e, t)
    }

    function m(e, t) {
        var n;
        switch (e === void 0 && (e = s), t.type) {
            case "STORY_CREATION_SESSION_STARTED":
                return babelHelpers.extends({}, s, {
                    logData: babelHelpers.extends({}, s.logData, {
                        entry_point: t.entryPoint,
                        start_time: t.startTime
                    }),
                    sessionId: t.sessionId,
                    sourceImage: babelHelpers.extends({}, s.sourceImage, {
                        isProcessing: !0
                    }),
                    stickerResults: e.stickerResults
                });
            case "STORY_CREATION_SET_CANVAS_DIMENSIONS":
                return babelHelpers.extends({}, e, {
                    canvasDimensions: {
                        height: t.canvasHeight,
                        width: t.canvasWidth
                    }
                });
            case "STORY_CREATION_IMAGE_PROCESSED":
                return babelHelpers.extends({}, e, {
                    logData: babelHelpers.extends({}, e.logData, {
                        has_flash: t.flash
                    }),
                    mediaType: o("PolarisMediaConstants").MediaTypes.IMAGE,
                    sourceImage: {
                        dataURL: t.sourceDataURL,
                        file: t.sourceImage,
                        height: t.height,
                        isProcessing: !1,
                        location: t.location,
                        orientation: t.orientation,
                        width: t.width
                    }
                });
            case "STORY_CREATION_VIDEO_PROCESSED":
                return babelHelpers.extends({}, e, {
                    mediaType: o("PolarisMediaConstants").MediaTypes.VIDEO,
                    sourceVideo: {
                        dataURL: t.dataURL,
                        entityName: t.entityName,
                        file: t.file,
                        isProcessing: !1,
                        mediaPublishMode: t.mediaPublishMode,
                        uploadId: t.uploadId,
                        uploadMediaDurationMs: t.uploadMediaDurationMs,
                        uploadMediaHeight: t.uploadMediaHeight,
                        uploadMediaWidth: t.uploadMediaWidth,
                        videoTransform: t.videoTransform
                    }
                });
            case "STORY_CREATION_VIDEO_COVER_PHOTO_UPDATED":
                return babelHelpers.extends({}, e, {
                    coverPhoto: {
                        dataURL: t.dataURL,
                        entityName: t.entityName,
                        file: t.file,
                        uploadId: t.uploadId,
                        uploadMediaHeight: t.uploadMediaHeight,
                        uploadMediaWidth: t.uploadMediaWidth
                    }
                });
            case "STORY_CREATION_UPLOAD_REQUESTED":
                return babelHelpers.extends({}, e, {
                    isUploading: !0,
                    uploadedBlob: t.uploadedBlob
                });
            case "STORY_CREATION_VIDEO_UPLOAD_REQUESTED":
                return babelHelpers.extends({}, e, {
                    isUploading: !0
                });
            case "STORY_CREATION_UPLOAD_STAGED":
                return babelHelpers.extends({}, e, {
                    logData: babelHelpers.extends({}, e.logData, {
                        upload_id: t.uploadId
                    })
                });
            case "STORY_CREATION_UPLOAD_FAILED":
                return babelHelpers.extends({}, e, {
                    isUploading: !1
                });
            case "STORY_CREATION_SET_FACEBOOK_STORY_CROSSPOSTING_METADATA":
                return babelHelpers.extends({}, e, {
                    facebookCrosspostingConfig: babelHelpers.extends({}, e.facebookCrosspostingConfig, {
                        destinationId: t.destinationId,
                        destinationType: t.destinationType,
                        isAutomaticFacebookStoryCrosspostingEnabled: t.isAutomaticFacebookStoryCrosspostingEnabled,
                        isSharingToFacebookStory: t.isSharingToFacebookStory,
                        profilePictureUrl: t.profilePictureUrl,
                        storyDefaultAudience: t.storyDefaultAudience,
                        username: t.username
                    })
                });
            case "STORY_CREATION_ENTER_ADD_TEXT":
                return babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers, [babelHelpers.extends({}, u, {
                        x: e.canvasDimensions.width / 2,
                        y: e.canvasDimensions.height / 2
                    })]),
                    isEditingText: !0,
                    logData: babelHelpers.extends({}, e.logData, {
                        text_edit_count: e.logData.text_edit_count + 1
                    })
                });
            case "STORY_CREATION_TOGGLE_SHARE_TO_FACEBOOK_STORY":
                return babelHelpers.extends({}, e, {
                    facebookCrosspostingConfig: babelHelpers.extends({}, e.facebookCrosspostingConfig, {
                        isSharingToFacebookStory: !((n = e.facebookCrosspostingConfig) != null && n.isSharingToFacebookStory)
                    })
                });
            case "STORY_CREATION_ENTER_EDIT_TEXT":
                return babelHelpers.extends({}, e, {
                    isEditingText: !0,
                    isTextSaved: !1,
                    logData: babelHelpers.extends({}, e.logData, {
                        text_edit_count: e.logData.text_edit_count + 1
                    })
                });
            case "STORY_CREATION_CHANGE_TEXT": {
                if (e.canvasStickers.length > 0) {
                    var a = e.canvasStickers[e.canvasStickers.length - 1];
                    if (a.type === o("PolarisStoryCreationUtils").TEXT_TYPE) return babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, a, {
                            height: t.height,
                            rawText: t.rawText,
                            width: t.width
                        })]),
                        isTextSaved: !1
                    })
                }
                return r("FBLogger")("ig_web").mustfix("Should only change a text element"), e
            }
            case "STORY_CREATION_SAVE_TEXT": {
                if (t.renderText.length === 0) return babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, -1)),
                    isEditingText: !1,
                    logData: babelHelpers.extends({}, e.logData, {
                        text_edit_duration: e.logData.text_edit_duration + t.timeSpent
                    })
                });
                var i = e.canvasStickers[e.canvasStickers.length - 1];
                return i.type === o("PolarisStoryCreationUtils").TEXT_TYPE ? babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, i, {
                        renderText: t.renderText
                    })]),
                    isEditingText: !1,
                    logData: babelHelpers.extends({}, e.logData, {
                        text_edit_duration: e.logData.text_edit_duration + t.timeSpent
                    })
                }) : (r("FBLogger")("ig_web").mustfix("Should only save a text element"), e)
            }
            case "STORY_CREATION_CHANGE_COLOR": {
                var l = e.canvasStickers[e.canvasStickers.length - 1];
                return l.type === o("PolarisStoryCreationUtils").TEXT_TYPE ? babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, l, {
                        color: t.color
                    })])
                }) : (r("FBLogger")("ig_web").mustfix("Should only save a text element"), e)
            }
            case "STORY_CREATION_MOVE_CANVAS_STICKER": {
                if (e.canvasStickers.length > 0) {
                    var d = t.deltaX,
                        m = t.deltaY,
                        p = e.canvasStickers[e.canvasStickers.length - 1];
                    return p.type === o("PolarisStoryCreationUtils").TEXT_TYPE ? babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, p, {
                            type: o("PolarisStoryCreationUtils").TEXT_TYPE,
                            x: p.x + d,
                            y: p.y + m
                        })]),
                        isMovingSticker: !0,
                        overTrash: t.overTrash
                    }) : babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, p, {
                            type: o("PolarisStoryCreationUtils").PLACED_TYPE,
                            x: p.x + d,
                            y: p.y + m
                        })]),
                        isMovingSticker: !0,
                        overTrash: t.overTrash
                    })
                }
                return r("FBLogger")("ig_web").mustfix("Should not be able to move stickers when there are none"), e
            }
            case "STORY_CREATION_TRANSFORM_CANVAS_STICKER": {
                if (e.canvasStickers.length > 0) {
                    var _ = e.canvasStickers[e.canvasStickers.length - 1],
                        f = _.transformation,
                        g = f.cos,
                        h = f.scale,
                        y = f.sin;
                    return _.type === o("PolarisStoryCreationUtils").TEXT_TYPE ? babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, _, {
                            transformation: {
                                cos: g * t.transform.cos - y * t.transform.sin,
                                scale: Math.min(h * t.transform.scale, o("PolarisStoryCreationUtils").MAX_SCALE),
                                sin: y * t.transform.cos + g * t.transform.sin
                            },
                            type: o("PolarisStoryCreationUtils").TEXT_TYPE
                        })]),
                        isMovingSticker: t.stillMoving
                    }) : babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, _, {
                            transformation: {
                                cos: g * t.transform.cos - y * t.transform.sin,
                                scale: Math.min(h * t.transform.scale, o("PolarisStoryCreationUtils").MAX_SCALE),
                                sin: y * t.transform.cos + g * t.transform.sin
                            },
                            type: o("PolarisStoryCreationUtils").PLACED_TYPE
                        })]),
                        isMovingSticker: t.stillMoving
                    })
                }
                return e
            }
            case "STORY_CREATION_EDIT_DRAWING":
                return babelHelpers.extends({}, e, {
                    isEditingDrawing: !0,
                    logData: babelHelpers.extends({}, e.logData, {
                        tool_toggle_count: e.logData.tool_toggle_count + 1
                    })
                });
            case "STORY_CREATION_START_DRAWING":
                return babelHelpers.extends({}, e, {
                    activeDrawing: babelHelpers.extends({}, e.activeDrawing, {
                        startDrawIndex: [].concat(e.activeDrawing.startDrawIndex, [t.startIndex])
                    })
                });
            case "STORY_CREATION_DRAW_LINE":
                return babelHelpers.extends({}, e, {
                    activeDrawing: babelHelpers.extends({}, e.activeDrawing, {
                        linesArray: [].concat(e.activeDrawing.linesArray, [t.line])
                    })
                });
            case "STORY_CREATION_CHANGE_DRAW_COLOR":
                return babelHelpers.extends({}, e, {
                    activeDrawing: babelHelpers.extends({}, e.activeDrawing, {
                        activeColor: t.color
                    }),
                    logData: babelHelpers.extends({}, e.logData, {
                        color_toggle_count: e.logData.color_toggle_count + 1
                    })
                });
            case "STORY_CREATION_UNDO_DRAWING":
                return e.activeDrawing.startDrawIndex.length > 0 ? babelHelpers.extends({}, e, {
                    activeDrawing: babelHelpers.extends({}, e.activeDrawing, {
                        linesArray: e.activeDrawing.linesArray.slice(0, e.activeDrawing.startDrawIndex[e.activeDrawing.startDrawIndex.length - 1]),
                        startDrawIndex: e.activeDrawing.startDrawIndex.slice(0, e.activeDrawing.startDrawIndex.length - 1)
                    })
                }) : e;
            case "STORY_CREATION_SAVE_DRAWING":
                return babelHelpers.extends({}, e, {
                    isEditingDrawing: !1,
                    logData: babelHelpers.extends({}, e.logData, {
                        duration: e.logData.duration + t.timeSpent
                    })
                });
            case "STORY_CREATION_CHANGE_ACTIVE_BRUSH":
                return babelHelpers.extends({}, e, {
                    activeBrush: t.brush
                });
            case "STORY_CREATION_CHANGE_BRUSH_SIZE":
                return babelHelpers.extends({}, e, {
                    brushSize: t.size
                });
            case "STORY_CREATION_OPEN_STICKER_TOOL":
                return babelHelpers.extends({}, e, {
                    logData: babelHelpers.extends({}, e.logData, {
                        sticker_toggle_count: e.logData.sticker_toggle_count + 1
                    }),
                    stickerToolOpen: !0
                });
            case "STORY_CREATION_CLOSE_STICKER_TOOL":
                return babelHelpers.extends({}, e, {
                    stickerToolOpen: !1
                });
            case "STORY_CREATION_CHANGE_STICKER_ORDER":
                return babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, t.bumpIndex).concat(e.canvasStickers.slice(t.bumpIndex + 1)), [e.canvasStickers[t.bumpIndex]])
                });
            case "STORY_CREATION_ADD_STICKER":
                return babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers, [{
                        selectedVariant: 0,
                        transformation: babelHelpers.extends({}, c, {
                            scale: t.sticker[0].image_width_ratio
                        }),
                        type: o("PolarisStoryCreationUtils").PLACED_TYPE,
                        variants: t.sticker,
                        x: e.canvasDimensions.width / 2,
                        y: e.canvasDimensions.height / 2
                    }]),
                    stickerToolOpen: !1
                });
            case "STORY_CREATION_DELETE_CANVAS_STICKER":
                return babelHelpers.extends({}, e, {
                    canvasStickers: e.canvasStickers.slice(0, e.canvasStickers.length - 1),
                    overTrash: !1
                });
            case "STORY_CREATION_TOGGLE_STICKER_VARIANT": {
                var C = e.canvasStickers[e.canvasStickers.length - 1];
                return C.type === o("PolarisStoryCreationUtils").PLACED_TYPE ? babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, C, {
                        selectedVariant: (C.selectedVariant + 1) % C.variants.length
                    })])
                }) : (r("FBLogger")("ig_web").mustfix("Toggle should only be called with stickers"), e)
            }
            case "STORY_CREATION_CACHE_STICKER_RESULTS":
                return babelHelpers.extends({}, e, {
                    stickerResults: t.results
                });
            case "STORY_CREATION_RESET_STICKER_RESULTS":
                return babelHelpers.extends({}, e, {
                    stickerResults: []
                });
            case "STORY_CREATION_SAVE_STORY":
                return babelHelpers.extends({}, e, {
                    logData: babelHelpers.extends({}, e.logData, {
                        save_media_count: e.logData.save_media_count + 1
                    })
                });
            case "STORY_CREATION_EXIT_ATTEMPT":
                return babelHelpers.extends({}, e, {
                    isExitingStoryCreation: !0
                });
            case "STORY_CREATION_EXIT":
                return babelHelpers.extends({}, e, {
                    isExitingStoryCreation: !1
                });
            case "STORY_CREATION_EXIT_CANCEL":
                return babelHelpers.extends({}, e, {
                    isExitingStoryCreation: !1
                });
            case "NAVIGATION_LOCATION_LOADED":
                return e;
            default:
                return e
        }
    }

    function p(e, t) {
        var n;
        switch (e === void 0 && (e = s), t.type) {
            case "STORY_CREATION_SESSION_STARTED":
                return babelHelpers.extends({}, e, {
                    logData: babelHelpers.extends({}, e.logData, {
                        entry_point: t.entryPoint,
                        start_time: t.startTime
                    }),
                    sessionId: t.sessionId,
                    sourceImage: babelHelpers.extends({}, e.sourceImage, {
                        isProcessing: !0
                    })
                });
            case "STORY_CREATION_SET_CANVAS_DIMENSIONS":
                return babelHelpers.extends({}, e, {
                    canvasDimensions: {
                        height: t.canvasHeight,
                        width: t.canvasWidth
                    }
                });
            case "STORY_CREATION_IMAGE_PROCESSED":
                return babelHelpers.extends({}, e, {
                    logData: babelHelpers.extends({}, e.logData, {
                        has_flash: t.flash
                    }),
                    mediaType: o("PolarisMediaConstants").MediaTypes.IMAGE,
                    sourceImage: {
                        dataURL: t.sourceDataURL,
                        file: t.sourceImage,
                        height: t.height,
                        isProcessing: !1,
                        location: t.location,
                        orientation: t.orientation,
                        width: t.width
                    }
                });
            case "STORY_CREATION_VIDEO_PROCESSED":
                return babelHelpers.extends({}, e, {
                    mediaType: o("PolarisMediaConstants").MediaTypes.VIDEO,
                    sourceVideo: {
                        dataURL: t.dataURL,
                        entityName: t.entityName,
                        file: t.file,
                        isProcessing: !1,
                        mediaPublishMode: t.mediaPublishMode,
                        uploadId: t.uploadId,
                        uploadMediaDurationMs: t.uploadMediaDurationMs,
                        uploadMediaHeight: t.uploadMediaHeight,
                        uploadMediaWidth: t.uploadMediaWidth,
                        videoTransform: t.videoTransform
                    }
                });
            case "STORY_CREATION_VIDEO_COVER_PHOTO_UPDATED":
                return babelHelpers.extends({}, e, {
                    coverPhoto: {
                        dataURL: t.dataURL,
                        entityName: t.entityName,
                        file: t.file,
                        uploadId: t.uploadId,
                        uploadMediaHeight: t.uploadMediaHeight,
                        uploadMediaWidth: t.uploadMediaWidth
                    }
                });
            case "STORY_CREATION_UPLOAD_REQUESTED":
                return babelHelpers.extends({}, e, {
                    isUploading: !0,
                    uploadedBlob: t.uploadedBlob
                });
            case "STORY_CREATION_VIDEO_UPLOAD_REQUESTED":
                return babelHelpers.extends({}, e, {
                    isUploading: !0
                });
            case "STORY_CREATION_UPLOAD_STAGED":
                return babelHelpers.extends({}, e, {
                    logData: babelHelpers.extends({}, e.logData, {
                        upload_id: t.uploadId
                    })
                });
            case "STORY_CREATION_UPLOAD_FAILED":
                return babelHelpers.extends({}, e, {
                    isUploading: !1
                });
            case "STORY_CREATION_SET_FACEBOOK_STORY_CROSSPOSTING_METADATA":
                return babelHelpers.extends({}, e, {
                    facebookCrosspostingConfig: babelHelpers.extends({}, e.facebookCrosspostingConfig, {
                        destinationId: t.destinationId,
                        destinationType: t.destinationType,
                        isAutomaticFacebookStoryCrosspostingEnabled: t.isAutomaticFacebookStoryCrosspostingEnabled,
                        isSharingToFacebookStory: t.isSharingToFacebookStory,
                        profilePictureUrl: t.profilePictureUrl,
                        storyDefaultAudience: t.storyDefaultAudience,
                        username: t.username
                    })
                });
            case "STORY_CREATION_ENTER_ADD_TEXT":
                return babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers, [babelHelpers.extends({}, u, {
                        x: e.canvasDimensions.width / 2,
                        y: e.canvasDimensions.height / 2
                    })]),
                    isEditingText: !0,
                    logData: babelHelpers.extends({}, e.logData, {
                        text_edit_count: e.logData.text_edit_count + 1
                    })
                });
            case "STORY_CREATION_TOGGLE_SHARE_TO_FACEBOOK_STORY":
                return babelHelpers.extends({}, e, {
                    facebookCrosspostingConfig: babelHelpers.extends({}, e.facebookCrosspostingConfig, {
                        isSharingToFacebookStory: !((n = e.facebookCrosspostingConfig) != null && n.isSharingToFacebookStory)
                    })
                });
            case "STORY_CREATION_ENTER_EDIT_TEXT":
                return babelHelpers.extends({}, e, {
                    isEditingText: !0,
                    isTextSaved: !1,
                    logData: babelHelpers.extends({}, e.logData, {
                        text_edit_count: e.logData.text_edit_count + 1
                    })
                });
            case "STORY_CREATION_CHANGE_TEXT": {
                if (e.canvasStickers.length > 0) {
                    var a = e.canvasStickers[e.canvasStickers.length - 1];
                    if (a.type === o("PolarisStoryCreationUtils").TEXT_TYPE) return babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, a, {
                            height: t.height,
                            rawText: t.rawText,
                            width: t.width
                        })]),
                        isTextSaved: !1
                    })
                }
                return r("FBLogger")("ig_web").mustfix("Should only change a text element"), e
            }
            case "STORY_CREATION_SAVE_TEXT": {
                if (t.renderText.length === 0) return babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, -1)),
                    isEditingText: !1,
                    logData: babelHelpers.extends({}, e.logData, {
                        text_edit_duration: e.logData.text_edit_duration + t.timeSpent
                    })
                });
                var i = e.canvasStickers[e.canvasStickers.length - 1];
                return i.type === o("PolarisStoryCreationUtils").TEXT_TYPE ? babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, i, {
                        renderText: t.renderText
                    })]),
                    isEditingText: !1,
                    logData: babelHelpers.extends({}, e.logData, {
                        text_edit_duration: e.logData.text_edit_duration + t.timeSpent
                    })
                }) : (r("FBLogger")("ig_web").mustfix("Should only save a text element"), e)
            }
            case "STORY_CREATION_CHANGE_COLOR": {
                var l = e.canvasStickers[e.canvasStickers.length - 1];
                return l.type === o("PolarisStoryCreationUtils").TEXT_TYPE ? babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, l, {
                        color: t.color
                    })])
                }) : (r("FBLogger")("ig_web").mustfix("Should only save a text element"), e)
            }
            case "STORY_CREATION_MOVE_CANVAS_STICKER": {
                if (e.canvasStickers.length > 0) {
                    var d = t.deltaX,
                        m = t.deltaY,
                        p = e.canvasStickers[e.canvasStickers.length - 1];
                    return p.type === o("PolarisStoryCreationUtils").TEXT_TYPE ? babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, p, {
                            type: o("PolarisStoryCreationUtils").TEXT_TYPE,
                            x: p.x + d,
                            y: p.y + m
                        })]),
                        isMovingSticker: !0,
                        overTrash: t.overTrash
                    }) : babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, p, {
                            type: o("PolarisStoryCreationUtils").PLACED_TYPE,
                            x: p.x + d,
                            y: p.y + m
                        })]),
                        isMovingSticker: !0,
                        overTrash: t.overTrash
                    })
                }
                return r("FBLogger")("ig_web").mustfix("Should not be able to move stickers when there are none"), e
            }
            case "STORY_CREATION_TRANSFORM_CANVAS_STICKER": {
                if (e.canvasStickers.length > 0) {
                    var _ = e.canvasStickers[e.canvasStickers.length - 1],
                        f = _.transformation,
                        g = f.cos,
                        h = f.scale,
                        y = f.sin;
                    return _.type === o("PolarisStoryCreationUtils").TEXT_TYPE ? babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, _, {
                            transformation: {
                                cos: g * t.transform.cos - y * t.transform.sin,
                                scale: Math.min(h * t.transform.scale, o("PolarisStoryCreationUtils").MAX_SCALE),
                                sin: y * t.transform.cos + g * t.transform.sin
                            },
                            type: o("PolarisStoryCreationUtils").TEXT_TYPE
                        })]),
                        isMovingSticker: t.stillMoving
                    }) : babelHelpers.extends({}, e, {
                        canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, _, {
                            transformation: {
                                cos: g * t.transform.cos - y * t.transform.sin,
                                scale: Math.min(h * t.transform.scale, o("PolarisStoryCreationUtils").MAX_SCALE),
                                sin: y * t.transform.cos + g * t.transform.sin
                            },
                            type: o("PolarisStoryCreationUtils").PLACED_TYPE
                        })]),
                        isMovingSticker: t.stillMoving
                    })
                }
                return e
            }
            case "STORY_CREATION_EDIT_DRAWING":
                return babelHelpers.extends({}, e, {
                    isEditingDrawing: !0,
                    logData: babelHelpers.extends({}, e.logData, {
                        tool_toggle_count: e.logData.tool_toggle_count + 1
                    })
                });
            case "STORY_CREATION_START_DRAWING":
                return babelHelpers.extends({}, e, {
                    activeDrawing: babelHelpers.extends({}, e.activeDrawing, {
                        startDrawIndex: [].concat(e.activeDrawing.startDrawIndex, [t.startIndex])
                    })
                });
            case "STORY_CREATION_DRAW_LINE":
                return babelHelpers.extends({}, e, {
                    activeDrawing: babelHelpers.extends({}, e.activeDrawing, {
                        linesArray: [].concat(e.activeDrawing.linesArray, [t.line])
                    })
                });
            case "STORY_CREATION_CHANGE_DRAW_COLOR":
                return babelHelpers.extends({}, e, {
                    activeDrawing: babelHelpers.extends({}, e.activeDrawing, {
                        activeColor: t.color
                    }),
                    logData: babelHelpers.extends({}, e.logData, {
                        color_toggle_count: e.logData.color_toggle_count + 1
                    })
                });
            case "STORY_CREATION_UNDO_DRAWING":
                return e.activeDrawing.startDrawIndex.length > 0 ? babelHelpers.extends({}, e, {
                    activeDrawing: babelHelpers.extends({}, e.activeDrawing, {
                        linesArray: e.activeDrawing.linesArray.slice(0, e.activeDrawing.startDrawIndex[e.activeDrawing.startDrawIndex.length - 1]),
                        startDrawIndex: e.activeDrawing.startDrawIndex.slice(0, e.activeDrawing.startDrawIndex.length - 1)
                    })
                }) : e;
            case "STORY_CREATION_SAVE_DRAWING":
                return babelHelpers.extends({}, e, {
                    isEditingDrawing: !1,
                    logData: babelHelpers.extends({}, e.logData, {
                        duration: e.logData.duration + t.timeSpent
                    })
                });
            case "STORY_CREATION_CHANGE_ACTIVE_BRUSH":
                return babelHelpers.extends({}, e, {
                    activeBrush: t.brush
                });
            case "STORY_CREATION_CHANGE_BRUSH_SIZE":
                return babelHelpers.extends({}, e, {
                    brushSize: t.size
                });
            case "STORY_CREATION_OPEN_STICKER_TOOL":
                return babelHelpers.extends({}, e, {
                    logData: babelHelpers.extends({}, e.logData, {
                        sticker_toggle_count: e.logData.sticker_toggle_count + 1
                    }),
                    stickerToolOpen: !0
                });
            case "STORY_CREATION_CLOSE_STICKER_TOOL":
                return babelHelpers.extends({}, e, {
                    stickerToolOpen: !1
                });
            case "STORY_CREATION_CHANGE_STICKER_ORDER":
                return babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, t.bumpIndex).concat(e.canvasStickers.slice(t.bumpIndex + 1)), [e.canvasStickers[t.bumpIndex]])
                });
            case "STORY_CREATION_ADD_STICKER":
                return babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers, [{
                        selectedVariant: 0,
                        transformation: babelHelpers.extends({}, c, {
                            scale: t.sticker[0].image_width_ratio
                        }),
                        type: o("PolarisStoryCreationUtils").PLACED_TYPE,
                        variants: t.sticker,
                        x: e.canvasDimensions.width / 2,
                        y: e.canvasDimensions.height / 2
                    }]),
                    stickerToolOpen: !1
                });
            case "STORY_CREATION_DELETE_CANVAS_STICKER":
                return babelHelpers.extends({}, e, {
                    canvasStickers: e.canvasStickers.slice(0, e.canvasStickers.length - 1),
                    overTrash: !1
                });
            case "STORY_CREATION_TOGGLE_STICKER_VARIANT": {
                var C = e.canvasStickers[e.canvasStickers.length - 1];
                return C.type === o("PolarisStoryCreationUtils").PLACED_TYPE ? babelHelpers.extends({}, e, {
                    canvasStickers: [].concat(e.canvasStickers.slice(0, -1), [babelHelpers.extends({}, C, {
                        selectedVariant: (C.selectedVariant + 1) % C.variants.length
                    })])
                }) : (r("FBLogger")("ig_web").mustfix("Toggle should only be called with stickers"), e)
            }
            case "STORY_CREATION_CACHE_STICKER_RESULTS":
                return babelHelpers.extends({}, e, {
                    stickerResults: t.results
                });
            case "STORY_CREATION_RESET_STICKER_RESULTS":
                return babelHelpers.extends({}, e, {
                    stickerResults: []
                });
            case "STORY_CREATION_SAVE_STORY":
                return babelHelpers.extends({}, e, {
                    logData: babelHelpers.extends({}, e.logData, {
                        save_media_count: e.logData.save_media_count + 1
                    })
                });
            case "NAVIGATION_LOCATION_LOADED":
                return t.path.startsWith("/create/story") ? e : babelHelpers.extends({}, s, {
                    stickerResults: e.stickerResults
                });
            case "STORY_CREATION_EXIT_ATTEMPT":
                return babelHelpers.extends({}, e, {
                    isExitingStoryCreation: !0
                });
            case "STORY_CREATION_EXIT":
                return babelHelpers.extends({}, e, {
                    isExitingStoryCreation: !1
                });
            case "STORY_CREATION_EXIT_CANCEL":
                return babelHelpers.extends({}, e, {
                    isExitingStoryCreation: !1
                });
            default:
                return e
        }
    }
    l.DEFAULT_STATE = s, l.DEFAULT_TEXT = u, l.DEFAULT_TRANSFORMATION = c, l.storyCreationReducer = d
}), 98)