/* Generated from docs/static/frigate-api.yaml by packages/contracts/scripts/generate.ts. Do not edit. */

export interface paths {
    "/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Is Healthy
         * @description **Access:** Public — no authentication required.
         */
        get: operations["is_healthy__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Mjpeg Feed
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["mjpeg_feed__camera_name__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/{label}/best.jpg": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Label Thumbnail
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["label_thumbnail__camera_name___label__best_jpg_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/{label}/clip.mp4": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Label Clip
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["label_clip__camera_name___label__clip_mp4_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/{label}/snapshot.jpg": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Label Snapshot
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns the snapshot image from the latest event for the given camera and label combo
         */
        get: operations["label_snapshot__camera_name___label__snapshot_jpg_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/{label}/thumbnail.jpg": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Label Thumbnail
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["label_thumbnail__camera_name___label__thumbnail_jpg_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/grid.jpg": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Grid Snapshot
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["grid_snapshot__camera_name__grid_jpg_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/latest.{extension}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Latest Frame
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns the latest frame from the specified camera in the requested format (jpg, png, webp). Falls back to preview frames if the camera is offline.
         */
        get: operations["latest_frame__camera_name__latest__extension__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/plus/{frame_time}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Submit Recording Snapshot To Plus
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        post: operations["submit_recording_snapshot_to_plus__camera_name__plus__frame_time__post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/ptz/info": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Camera Ptz Info
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["camera_ptz_info__camera_name__ptz_info_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/recordings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Recordings
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Return specific camera recordings between the given 'after'/'end' times. If not provided the last hour will be used
         */
        get: operations["recordings__camera_name__recordings_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/recordings/{frame_time}/snapshot.{format}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Snapshot From Recording
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/recordings/coverage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Recordings Coverage
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns merged recording coverage spans plus codec compatibility.
         *
         *     codecs_compatible is false only when more than one known video codec
         *     appears across the range's rows, the case where the merged vod route
         *     degrades to a single-stream manifest.
         */
        get: operations["recordings_coverage__camera_name__recordings_coverage_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/recordings/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Recordings Summary
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns hourly summary for recordings of given camera
         */
        get: operations["recordings_summary__camera_name__recordings_summary_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/region_grid": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Clear Region Grid
         * @description **Access:** Admin role required.
         *
         *     Clear the region grid for a camera.
         */
        delete: operations["clear_region_grid__camera_name__region_grid_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/search/motion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start motion search job
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Starts an asynchronous search for significant motion changes within
         *         a user-defined Region of Interest (ROI) over a specified time range. Returns a job_id
         *         that can be used to poll for results.
         */
        post: operations["start_motion_search__camera_name__search_motion_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/search/motion/{job_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get motion search job status
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns the status and results (if complete) of a motion search job.
         */
        get: operations["get_motion_search_status_endpoint__camera_name__search_motion__job_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/search/motion/{job_id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Cancel motion search job
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Cancels an active motion search job if it is still processing.
         */
        post: operations["cancel_motion_search_endpoint__camera_name__search_motion__job_id__cancel_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/start/{start_ts}/end/{end_ts}/clip.mp4": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Recording Clip
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     For iOS devices, use the master.m3u8 HLS link instead of clip.mp4. Safari does not reliably process progressive mp4 files.
         */
        get: operations["recording_clip__camera_name__start__start_ts__end__end_ts__clip_mp4_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/start/{start_ts}/end/{end_ts}/preview.gif": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Preview Gif
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/{camera_name}/start/{start_ts}/end/{end_ts}/preview.mp4": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Preview Mp4
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/audio_labels": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Audio Labels
         * @description **Access:** Admin role required.
         */
        get: operations["get_audio_labels_audio_labels_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/audio/transcribe": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Transcribe audio
         * @description **Access:** Admin role required.
         *
         *     Transcribes audio from a specific event.
         *         Requires audio transcription to be enabled in the configuration. The event_id
         *         must exist in the database. Returns a success message or an error if audio transcription is not enabled or the event_id is invalid.
         */
        put: operations["transcribe_audio_audio_transcribe_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Authenticate request
         * @description **Access:** Public — no authentication required.
         *
         *     Authenticates the current request based on proxy headers or JWT token. This endpoint verifies authentication credentials and manages JWT token refresh. On success, no JSON body is returned; authentication state is communicated via response headers and cookies.
         */
        get: operations["auth_auth_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/first_time_login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * First Time Login
         * @description **Access:** Public — no authentication required.
         *
         *     Return whether the admin first-time login help flag is set in config.
         *
         *     This endpoint is intentionally unauthenticated so the login page can
         *     query it before a user is authenticated.
         */
        get: operations["first_time_login_auth_first_time_login_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/sessions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List signed-in apps
         * @description **Access:** Any authenticated user.
         *
         *     Lists the apps signed in to the current user's account.
         */
        get: operations["list_app_sessions_auth_sessions_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/sessions/{session_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Sign out an app
         * @description **Access:** Any authenticated user.
         *
         *     Signs out a signed-in app. Its tokens stop working at once. Users can sign out their own apps; admins can sign out anyone's.
         */
        delete: operations["remove_app_session_auth_sessions__session_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/token": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Sign in an app
         * @description **Access:** Public — no authentication required.
         *
         *     Signs in an app with a username and password and starts a session for it. Returns a short-lived access token to send as `Authorization: Bearer <token>`, and a refresh token for `/auth/token/refresh`. Store the refresh token securely; it keeps the app signed in until it is unused for 90 days, the session is removed, or the user's password changes.
         */
        post: operations["app_sign_in_auth_token_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/auth/token/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Refresh an app's access token
         * @description **Access:** Public — no authentication required.
         *
         *     Trades a refresh token for a new access token and a new refresh token, which replaces the old one. Send one refresh at a time: a replaced refresh token is accepted again only for a minute, and after that using it signs the app out.
         */
        post: operations["app_refresh_auth_token_refresh_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/camera/{camera_name}/set/{feature}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Camera Set
         * @description **Access:** Admin role required.
         *
         *     Set a camera feature state. Use camera_name='*' to target all cameras.
         *
         *     The value to set is sent in the request body as `{"value": "<value>"}`.
         *
         *     | Feature | Accepted values |
         *     | --- | --- |
         *     | `enabled` | `ON`, `OFF` |
         *     | `detect` | `ON`, `OFF` |
         *     | `motion` | `ON`, `OFF` |
         *     | `recordings` | `ON`, `OFF` |
         *     | `snapshots` | `ON`, `OFF` |
         *     | `audio` | `ON`, `OFF` |
         *     | `audio_transcription` | `ON`, `OFF` |
         *     | `notifications` | `ON`, `OFF` |
         *     | `review_alerts` | `ON`, `OFF` |
         *     | `review_detections` | `ON`, `OFF` |
         *     | `object_descriptions` | `ON`, `OFF` |
         *     | `review_descriptions` | `ON`, `OFF` |
         *     | `improve_contrast` | `ON`, `OFF` |
         *     | `ptz_autotracker` | `ON`, `OFF` |
         *     | `birdseye` | `ON`, `OFF` |
         *     | `birdseye_modes` | `CONTINUOUS`, `MOTION`, `ALL_OBJECTS`, `ALERTS`, `DETECTIONS`, `NONE`, or a comma-separated combination |
         *     | `motion_contour_area` | integer |
         *     | `motion_threshold` | integer |
         *     | `motion_mask` | `ON`, `OFF` |
         *     | `object_mask` | `ON`, `OFF` |
         *     | `zone` | `ON`, `OFF` |
         *     | `profile` | a profile name, or `none` to deactivate |
         *
         *     `motion_mask`, `object_mask`, and `zone` require the `sub_command` path
         *     parameter to be set to the name of the mask or zone. All other features
         *     reject a sub-command.
         *
         *     `profile` applies globally rather than per camera, so it requires
         *     `camera_name` to be `*`.
         *
         *     These features map to the equivalent MQTT topics, which document the
         *     behavior of each value in more detail.
         */
        put: operations["camera_set_camera__camera_name__set__feature__put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/camera/{camera_name}/set/{feature}/{sub_command}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Camera Set
         * @description **Access:** Admin role required.
         *
         *     Set a camera feature state. Use camera_name='*' to target all cameras.
         *
         *     The value to set is sent in the request body as `{"value": "<value>"}`.
         *
         *     | Feature | Accepted values |
         *     | --- | --- |
         *     | `enabled` | `ON`, `OFF` |
         *     | `detect` | `ON`, `OFF` |
         *     | `motion` | `ON`, `OFF` |
         *     | `recordings` | `ON`, `OFF` |
         *     | `snapshots` | `ON`, `OFF` |
         *     | `audio` | `ON`, `OFF` |
         *     | `audio_transcription` | `ON`, `OFF` |
         *     | `notifications` | `ON`, `OFF` |
         *     | `review_alerts` | `ON`, `OFF` |
         *     | `review_detections` | `ON`, `OFF` |
         *     | `object_descriptions` | `ON`, `OFF` |
         *     | `review_descriptions` | `ON`, `OFF` |
         *     | `improve_contrast` | `ON`, `OFF` |
         *     | `ptz_autotracker` | `ON`, `OFF` |
         *     | `birdseye` | `ON`, `OFF` |
         *     | `birdseye_modes` | `CONTINUOUS`, `MOTION`, `ALL_OBJECTS`, `ALERTS`, `DETECTIONS`, `NONE`, or a comma-separated combination |
         *     | `motion_contour_area` | integer |
         *     | `motion_threshold` | integer |
         *     | `motion_mask` | `ON`, `OFF` |
         *     | `object_mask` | `ON`, `OFF` |
         *     | `zone` | `ON`, `OFF` |
         *     | `profile` | a profile name, or `none` to deactivate |
         *
         *     `motion_mask`, `object_mask`, and `zone` require the `sub_command` path
         *     parameter to be set to the name of the mask or zone. All other features
         *     reject a sub-command.
         *
         *     `profile` applies globally rather than per camera, so it requires
         *     `camera_name` to be `*`.
         *
         *     These features map to the equivalent MQTT topics, which document the
         *     behavior of each value in more detail.
         */
        put: operations["camera_set_camera__camera_name__set__feature___sub_command__put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cameras/{camera_name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete Camera
         * @description **Access:** Admin role required.
         *
         *     Delete a camera and all its associated data.
         *
         *     Removes the camera from config, stops processes, and cleans up
         *     all database entries and media files.
         *
         *     Args:
         *         camera_name: Name of the camera to delete
         *         delete_exports: Whether to also delete exports for this camera
         */
        delete: operations["delete_camera_cameras__camera_name__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get export cases
         * @description **Access:** Any authenticated user.
         *
         *     Gets all export cases from the database.
         */
        get: operations["get_export_cases_cases_get"];
        put?: never;
        /**
         * Create export case
         * @description **Access:** Admin role required.
         *
         *     Creates a new export case.
         */
        post: operations["create_export_case_cases_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/cases/{case_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a single export case
         * @description **Access:** Any authenticated user.
         *
         *     Gets a specific export case by ID.
         */
        get: operations["get_export_case_cases__case_id__get"];
        put?: never;
        post?: never;
        /**
         * Delete export case
         * @description **Access:** Admin role required.
         *
         *     Deletes an export case.
         *         Exports that reference this case will have their export_case set to null.
         */
        delete: operations["delete_export_case_cases__case_id__delete"];
        options?: never;
        head?: never;
        /**
         * Update export case
         * @description **Access:** Admin role required.
         *
         *     Updates an existing export case.
         */
        patch: operations["update_export_case_cases__case_id__patch"];
        trace?: never;
    };
    "/cases/{case_id}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Download export case as zip
         * @description **Access:** Any authenticated user.
         *
         *     Streams a zip archive containing every completed export's mp4 for the given case.
         */
        get: operations["download_export_case_cases__case_id__download_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/categorized_object_names": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get known object names by object type
         * @description **Access:** Any authenticated user.
         *
         *     Returns the sub labels and attributes this install can attach,
         *         grouped by object type. Unlike /sub_labels, which reflects what has already been
         *         detected, this reads the config and model files, so it covers recognized face
         *         names, named license plates, custom object classification categories, and the
         *         detector attributes of tracked objects.
         */
        get: operations["categorized_object_names_categorized_object_names_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chat/completion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Chat completion with tool calling
         * @description **Access:** Admin role required.
         *
         *     Send a chat message to the configured GenAI provider with tool calling support. The LLM can call Frigate tools to answer questions about your cameras and events.
         */
        post: operations["chat_completion_chat_completion_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chat/execute": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Execute a tool
         * @description **Access:** Admin role required.
         *
         *     Execute a tool function call from an LLM.
         */
        post: operations["execute_tool_chat_execute_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/chat/tools": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get available tools
         * @description **Access:** Admin role required.
         *
         *     Returns OpenAI-compatible tool definitions for function calling.
         */
        get: operations["get_tools_chat_tools_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete a classification model
         * @description **Access:** Admin role required.
         *
         *     Deletes a specific classification model and all its associated data.
         *         Works even if the model is not in the config (e.g., partially created during wizard).
         *         Returns a success message.
         */
        delete: operations["delete_classification_model_classification__name__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/{name}/dataset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get classification dataset
         * @description **Access:** Admin role required.
         *
         *     Gets the dataset for a specific classification model.
         *         The name must exist in the classification models. Returns a success message or an error if the name is invalid.
         */
        get: operations["get_classification_dataset_classification__name__dataset_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/{name}/dataset/{category}/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create an empty classification category folder
         * @description **Access:** Admin role required.
         *
         *     Creates an empty folder for a classification category.
         *         This is used to create folders for categories that don't have images yet.
         *         Returns a success message or an error if the name is invalid.
         */
        post: operations["create_classification_category_classification__name__dataset__category__create_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/{name}/dataset/{category}/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete classification dataset images
         * @description **Access:** Admin role required.
         *
         *     Deletes specific dataset images for a given classification model and category.
         *         The image IDs must belong to the specified category. Returns a success message or an error if the name or category is invalid.
         */
        post: operations["delete_classification_dataset_images_classification__name__dataset__category__delete_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/{name}/dataset/{category}/reclassify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reclassify a dataset image to a different category
         * @description **Access:** Admin role required.
         *
         *     Moves a single dataset image from one category to another.
         *         The image is re-saved as PNG in the target category and removed from the source.
         */
        post: operations["reclassify_classification_image_classification__name__dataset__category__reclassify_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/{name}/dataset/{old_category}/rename": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Rename a classification category
         * @description **Access:** Admin role required.
         *
         *     Renames a classification category for a given classification model.
         *         The old category must exist and the new name must be valid. Returns a success message or an error if the name is invalid.
         */
        put: operations["rename_classification_category_classification__name__dataset__old_category__rename_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/{name}/dataset/categorize": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Categorize a classification image
         * @description **Access:** Admin role required.
         *
         *     Categorizes a specific classification image for a given classification model and category.
         *         The image must exist in the specified category. Returns a success message or an error if the name or category is invalid.
         */
        post: operations["categorize_classification_image_classification__name__dataset_categorize_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/{name}/train": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get classification train images
         * @description **Access:** Admin role required.
         *
         *     Gets the train images for a specific classification model.
         *         The name must exist in the classification models. Returns a success message or an error if the name is invalid.
         */
        get: operations["get_classification_images_classification__name__train_get"];
        put?: never;
        /**
         * Train a classification model
         * @description **Access:** Admin role required.
         *
         *     Trains a specific classification model.
         *         The name must exist in the classification models. Returns a success message or an error if the name is invalid.
         */
        post: operations["train_configured_model_classification__name__train_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/{name}/train/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete classification train images
         * @description **Access:** Admin role required.
         *
         *     Deletes specific train images for a given classification model.
         *         The image IDs must belong to the specified train folder. Returns a success message or an error if the name is invalid.
         */
        post: operations["delete_classification_train_images_classification__name__train_delete_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/attributes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get custom classification attributes
         * @description **Access:** Authenticated user with access to all cameras.
         *
         *     Returns custom classification attributes for a given object type.
         *         Only includes models with classification_type set to 'attribute'.
         *         By default returns a flat sorted list of all attribute labels.
         *         If group_by_model is true, returns attributes grouped by model name.
         */
        get: operations["get_custom_attributes_classification_attributes_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/generate_examples/object": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Generate object classification examples
         * @description **Access:** Admin role required.
         *
         *     Generate examples for object classification.
         */
        post: operations["generate_object_examples_classification_generate_examples_object_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/classification/generate_examples/state": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Generate state classification examples
         * @description **Access:** Admin role required.
         *
         *     Generate examples for state classification.
         */
        post: operations["generate_state_examples_classification_generate_examples_state_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/config": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Config
         * @description **Access:** Any authenticated user.
         */
        get: operations["config_config_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/config/raw": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Config Raw
         * @description **Access:** Admin role required.
         */
        get: operations["config_raw_config_raw_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/config/raw_paths": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Config Raw Paths
         * @description **Access:** Admin role required.
         *
         *     Admin-only endpoint that returns camera paths and go2rtc streams without credential masking.
         */
        get: operations["config_raw_paths_config_raw_paths_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/config/save": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Config Save
         * @description **Access:** Admin role required.
         */
        post: operations["config_save_config_save_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/config/schema.json": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Config Schema
         * @description **Access:** Public — no authentication required.
         */
        get: operations["config_schema_config_schema_json_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/config/set": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Config Set
         * @description **Access:** Admin role required.
         */
        put: operations["config_set_config_set_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/debug_replay/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start debug replay
         * @description **Access:** Admin role required.
         *
         *     Start a debug replay session from camera recordings. Returns immediately while clip generation runs as a background job; subscribe to the 'debug_replay' job_state WS topic to track progress.
         */
        post: operations["start_debug_replay_debug_replay_start_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/debug_replay/start_from_export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start debug replay from an export
         * @description **Access:** Admin role required.
         *
         *     Start a debug replay session covering an existing export's time range. The end time is derived from the export's video duration.
         */
        post: operations["start_debug_replay_from_export_debug_replay_start_from_export_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/debug_replay/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get debug replay status
         * @description **Access:** Admin role required.
         *
         *     Get the status of the current debug replay session.
         */
        get: operations["get_debug_replay_status_debug_replay_status_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/debug_replay/stop": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Stop debug replay
         * @description **Access:** Admin role required.
         *
         *     Stop the active debug replay session and clean up all artifacts.
         */
        post: operations["stop_debug_replay_debug_replay_stop_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/description/generate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Generate description embedding
         * @description **Access:** Admin role required.
         *
         *     Generates an embedding for an event's description.
         *         Returns a success message or an error if the event is not found.
         */
        post: operations["generate_description_embedding_description_generate_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/event_ids": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get events by ids
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Gets events by a list of ids.
         *         Returns a list of events.
         */
        get: operations["event_ids_event_ids_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get events
         * @description **Access:** Any authenticated user.
         *
         *     Returns a list of events.
         */
        get: operations["events_events_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete events
         * @description **Access:** Admin role required.
         *
         *     Deletes a list of events from the database.
         *         Returns a success message or an error if the events are not found.
         */
        delete: operations["delete_events_events__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{camera_name}/{label}/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create manual event
         * @description **Access:** Admin role required.
         *
         *     Creates a manual event in the database.
         *         Returns a success message or an error if the event is not found.
         *         NOTES:
         *         - Creating a manual event does not trigger an update to /events MQTT topic.
         *         - If a duration is set to null, the event will need to be ended manually by calling /events/{event_id}/end.
         *         - The review item is an alert unless the label is listed in the camera's review -> detections -> labels config.
         */
        post: operations["create_event_events__camera_name___label__create_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get event by id
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Gets an event by its id.
         */
        get: operations["event_events__event_id__get"];
        put?: never;
        post?: never;
        /**
         * Delete event
         * @description **Access:** Admin role required.
         *
         *     Deletes an event from the database.
         *         Returns a success message or an error if the event is not found.
         */
        delete: operations["delete_event_events__event_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/attributes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Set custom classification attributes
         * @description **Access:** Admin role required.
         *
         *     Sets an event's custom classification attributes for all attribute-type models that apply to the event's object type.
         */
        post: operations["set_attributes_events__event_id__attributes_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/clip.mp4": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Event Clip
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["event_clip_events__event_id__clip_mp4_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/description": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Set event description
         * @description **Access:** Admin role required.
         *
         *     Sets an event's description.
         *         Returns a success message or an error if the event is not found.
         */
        post: operations["set_description_events__event_id__description_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/description/regenerate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Regenerate event description
         * @description **Access:** Admin role required.
         *
         *     Regenerates an event's description.
         *         Returns a success message or an error if the event is not found.
         */
        put: operations["regenerate_description_events__event_id__description_regenerate_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/end": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * End manual event
         * @description **Access:** Admin role required.
         *
         *     Ends a manual event.
         *         Returns a success message or an error if the event is not found.
         *         NOTE: This should only be used for manual events.
         */
        put: operations["end_event_events__event_id__end_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/false_positive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Submit false positive to Frigate+
         * @description **Access:** Admin role required.
         *
         *     Submit an event as a false positive to Frigate+.
         *         This endpoint is the same as the standard Frigate+ submission endpoint,
         *         but is specifically for marking an event as a false positive.
         */
        put: operations["false_positive_events__event_id__false_positive_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/plus": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Send event to Frigate+
         * @description **Access:** Admin role required.
         *
         *     Sends an event to Frigate+.
         *         Returns a success message or an error if the event is not found.
         */
        post: operations["send_to_plus_events__event_id__plus_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/preview.gif": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Event Preview
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["event_preview_events__event_id__preview_gif_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/recognized_license_plate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Set event license plate
         * @description **Access:** Admin role required.
         *
         *     Sets an event's license plate.
         *         Returns a success message or an error if the event is not found.
         */
        post: operations["set_plate_events__event_id__recognized_license_plate_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/retain": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Set event retain indefinitely.
         * @description **Access:** Admin role required.
         *
         *     Sets an event to retain indefinitely.
         *         Returns a success message or an error if the event is not found.
         *         NOTE: This is a legacy endpoint and is not supported in the frontend.
         */
        post: operations["set_retain_events__event_id__retain_post"];
        /**
         * Stop event from being retained indefinitely
         * @description **Access:** Admin role required.
         *
         *     Stops an event from being retained indefinitely.
         *         Returns a success message or an error if the event is not found.
         *         NOTE: This is a legacy endpoint and is not supported in the frontend.
         */
        delete: operations["delete_retain_events__event_id__retain_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/snapshot-clean.webp": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Event Snapshot Clean
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["event_snapshot_clean_events__event_id__snapshot_clean_webp_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/snapshot.jpg": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Event Snapshot
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns a snapshot image for the specified object id.
         */
        get: operations["event_snapshot_events__event_id__snapshot_jpg_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/sub_label": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Set event sub label
         * @description **Access:** Admin role required.
         *
         *     Sets an event's sub label.
         *         Returns a success message or an error if the event is not found.
         */
        post: operations["set_sub_label_events__event_id__sub_label_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/{event_id}/thumbnail.{extension}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Event Thumbnail
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["event_thumbnail_events__event_id__thumbnail__extension__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/explore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get summary of objects
         * @description **Access:** Any authenticated user.
         *
         *     Gets a summary of objects from the database.
         *         Returns a list of objects with a max of `limit` objects for each label.
         */
        get: operations["events_explore_events_explore_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Search events
         * @description **Access:** Any authenticated user.
         *
         *     Searches for events in the database.
         *         Returns a list of events.
         */
        get: operations["events_search_events_search_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/events/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Events Summary
         * @description **Access:** Any authenticated user.
         */
        get: operations["events_summary_events_summary_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/export/{camera_name}/start/{start_time}/end/{end_time}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start recording export
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Starts an export of a recording for the specified time range.
         *         The export can be from recordings or preview footage. Returns the export ID if
         *         successful, or an error message if the camera is invalid or no recordings/previews
         *         are found for the time range.
         */
        post: operations["export_recording_export__camera_name__start__start_time__end__end_time__post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/export/{event_id}/rename": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * Rename export
         * @description **Access:** Admin role required.
         *
         *     Renames an export.
         *         NOTE: This changes the friendly name of the export, not the filename.
         */
        patch: operations["export_rename_export__event_id__rename_patch"];
        trace?: never;
    };
    "/export/custom/{camera_name}/start/{start_time}/end/{end_time}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start custom recording export
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Starts an export of a recording for the specified time range using custom FFmpeg arguments.
         *         The export can be from recordings or preview footage. Returns the export ID if
         *         successful, or an error message if the camera is invalid or no recordings/previews
         *         are found for the time range. If ffmpeg_input_args and ffmpeg_output_args are not provided,
         *         defaults to timelapse export settings.
         */
        post: operations["export_recording_custom_export_custom__camera_name__start__start_time__end__end_time__post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/exports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get exports
         * @description **Access:** Any authenticated user.
         *
         *     Gets all exports from the database for cameras the user has access to.
         *         Returns a list of exports ordered by date (most recent first).
         */
        get: operations["get_exports_exports_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/exports/{export_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get a single export
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Gets a specific export by ID. The user must have access to the camera
         *         associated with the export.
         */
        get: operations["get_export_exports__export_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/exports/batch": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start recording export batch
         * @description **Access:** Any authenticated user.
         *
         *     Starts recording exports for a batch of items, each with its own camera and time range, and assigns them to a single export case. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.
         */
        post: operations["export_recordings_batch_exports_batch_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/exports/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk delete exports
         * @description **Access:** Admin role required.
         *
         *     Deletes one or more exports by ID. All IDs must exist and none can be in-progress.
         */
        post: operations["bulk_delete_exports_exports_delete_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/exports/reassign": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Bulk reassign exports to a case
         * @description **Access:** Admin role required.
         *
         *     Assigns or unassigns one or more exports to/from a case. All IDs must exist.
         */
        post: operations["bulk_reassign_exports_exports_reassign_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/faces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get all registered faces
         * @description **Access:** Admin role required.
         *
         *     Returns a dictionary mapping face names to lists of image filenames.
         *         Each key represents a registered face name, and the value is a list of image
         *         files associated with that face. Supported image formats include .webp, .png,
         *         .jpg, and .jpeg.
         */
        get: operations["get_faces_faces_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/faces/{name}/create": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create a new face name
         * @description **Access:** Admin role required.
         *
         *     Creates a new folder for a face name in the faces directory.
         *         This is used to organize face training images. The face name is sanitized and
         *         spaces are replaced with underscores. Returns a success message or an error if
         *         face recognition is not enabled.
         */
        post: operations["create_face_faces__name__create_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/faces/{name}/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete face images
         * @description **Access:** Admin role required.
         *
         *     Deletes specific face images for a given face name. The image IDs must belong
         *         to the specified face folder. To delete an entire face folder, all image IDs in that
         *         folder must be sent. Returns a success message or an error if face recognition is not enabled.
         */
        post: operations["deregister_faces_faces__name__delete_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/faces/{name}/reclassify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reclassify a face image to a different name
         * @description **Access:** Admin role required.
         *
         *     Moves a single face image from one person's folder to another.
         *         The image is moved and renamed, and the face classifier is cleared to
         *         incorporate the change. Returns a success message or an error if the
         *         image or target name is invalid.
         */
        post: operations["reclassify_face_image_faces__name__reclassify_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/faces/{name}/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register a face image
         * @description **Access:** Admin role required.
         *
         *     Registers a face image for a specific face name by uploading an image file.
         *         The uploaded image is processed and added to the face recognition system. Returns a
         *         success response with details about the registration, or an error if face recognition
         *         is not enabled or the image cannot be processed.
         */
        post: operations["register_face_faces__name__register_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/faces/{old_name}/rename": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Rename a face name
         * @description **Access:** Admin role required.
         *
         *     Renames a face name in the system. The old name must exist and the new
         *         name must be valid. Returns a success message or an error if face recognition is not enabled.
         */
        put: operations["rename_face_faces__old_name__rename_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/faces/recognize": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Recognize a face from an uploaded image
         * @description **Access:** Admin role required.
         *
         *     Recognizes a face from an uploaded image file by comparing it against
         *         registered faces in the system. Returns the recognized face name and confidence score,
         *         or an error if face recognition is not enabled or the image cannot be processed.
         */
        post: operations["recognize_face_faces_recognize_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/faces/reprocess": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Reprocess a face training image
         * @description **Access:** Admin role required.
         *
         *     Reprocesses a face training image to update the prediction.
         *         Requires face recognition to be enabled in the configuration. The training file
         *         must exist in the faces/train directory. Returns a success response or an error
         *         message if face recognition is not enabled or the training file is invalid.
         */
        post: operations["reclassify_face_faces_reprocess_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/faces/train/{name}/classify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Classify and save a face training image
         * @description **Access:** Admin role required.
         *
         *     Adds a training image to a specific face name for face recognition.
         *         Accepts either a training file from the train directory or an event_id to extract
         *         the face from. The image is saved to the face's directory and the face classifier
         *         is cleared to incorporate the new training data. Returns a success message with
         *         the new filename or an error if face recognition is not enabled, the file/event
         *         is invalid, or the face cannot be extracted.
         */
        post: operations["train_face_faces_train__name__classify_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ffmpeg/presets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Ffmpeg Presets
         * @description **Access:** Admin role required.
         *
         *     Return available ffmpeg preset keys for config UI usage.
         */
        get: operations["ffmpeg_presets_ffmpeg_presets_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ffprobe": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Ffprobe
         * @description **Access:** Admin role required.
         */
        get: operations["ffprobe_ffprobe_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ffprobe/snapshot": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Ffprobe Snapshot
         * @description **Access:** Admin role required.
         *
         *     Get a snapshot from a stream URL using ffmpeg.
         */
        get: operations["ffprobe_snapshot_ffprobe_snapshot_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/genai/models": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List available GenAI models
         * @description **Access:** Admin role required.
         *
         *     Returns available models for each configured GenAI provider.
         */
        get: operations["genai_models_genai_models_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/genai/probe": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Probe a GenAI provider without saving config
         * @description **Access:** Admin role required.
         *
         *     Builds a transient client from the request body and returns its available models. Used to validate provider credentials in the UI before saving the configuration.
         */
        post: operations["genai_probe_genai_probe_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/genai/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get the model assigned to each GenAI role
         * @description **Access:** Admin role required.
         *
         *     Returns the selected model and its context size for each configured GenAI role. Reads only what the client saved when it initialized, so the provider is not queried for its model list.
         */
        get: operations["genai_roles_genai_roles_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/go2rtc/streams": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Go2Rtc Streams
         * @description **Access:** Any authenticated user.
         */
        get: operations["go2rtc_streams_go2rtc_streams_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/go2rtc/streams/{stream_name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Go2Rtc Camera Stream
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["go2rtc_camera_stream_go2rtc_streams__stream_name__get"];
        /**
         * Go2Rtc Add Stream
         * @description **Access:** Admin role required.
         *
         *     Add or update a go2rtc stream configuration.
         */
        put: operations["go2rtc_add_stream_go2rtc_streams__stream_name__put"];
        post?: never;
        /**
         * Go2Rtc Delete Stream
         * @description **Access:** Admin role required.
         *
         *     Delete a go2rtc stream.
         */
        delete: operations["go2rtc_delete_stream_go2rtc_streams__stream_name__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/go2rtc/streams/{stream_name}/bitrate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Go2Rtc Stream Bitrate
         * @description **Access:** Admin role required.
         *
         *     Measure a go2rtc stream's bitrate over a few seconds.
         */
        get: operations["go2rtc_stream_bitrate_go2rtc_streams__stream_name__bitrate_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/hardware/hwaccel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Hwaccel Recommendation
         * @description **Access:** Admin role required.
         *
         *     Get the hardware decoding this system can do.
         *
         *     Args:
         *         detector: Hardware key of the detection hardware in use, which biases
         *             the recommendation toward that hardware's GPU
         *         codecs: Comma separated codecs of the streams that will be decoded,
         *             used to drop families that cannot decode one of them
         *
         *     Returns:
         *         The recommended family (empty when none fits) and every usable family
         */
        get: operations["hwaccel_recommendation_hardware_hwaccel_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/hardware/probe": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Probe Hardware
         * @description **Access:** Admin role required.
         *
         *     Get the object detection hardware attached to this system.
         *
         *     Args:
         *         refresh: Probe again instead of returning the cached result
         *
         *     Returns:
         *         Every kind of detection hardware that was found
         */
        get: operations["probe_hardware_hardware_probe_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/info": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Server info for apps
         * @description **Access:** Public — no authentication required.
         *
         *     What an app needs before signing in: the API version range this server supports, and whether it requires sign-in. An app should refuse to connect when its own API version is outside `api_min_version`..`api_version`.
         */
        get: operations["server_info_info_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/jobs/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get active export jobs
         * @description **Access:** Any authenticated user.
         *
         *     Gets queued and running export jobs.
         */
        get: operations["get_active_export_jobs_jobs_export_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/jobs/export/{export_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get export job status
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Gets queued, running, or completed status for a specific export job.
         */
        get: operations["get_export_job_status_jobs_export__export_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/keyframe_analysis": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Keyframe Analysis
         * @description **Access:** Admin role required.
         *
         *     Probe a camera's record stream and classify its keyframe spacing.
         *
         *     Detects smart/+ codecs and long/variable GOPs that degrade recording.
         */
        get: operations["keyframe_analysis_keyframe_analysis_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/labels": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Labels
         * @description **Access:** Any authenticated user.
         */
        get: operations["get_labels_labels_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Login with credentials
         * @description **Access:** Public — no authentication required.
         *
         *     Authenticates a user with username and password. Returns a JWT token as a secure HTTP-only cookie that can be used for subsequent API requests. The JWT token can also be retrieved from the response and used as a Bearer token in the Authorization header.
         *
         *     Example using Bearer token:
         *     ```
         *     curl -H "Authorization: Bearer <token_value>" https://frigate_ip:8971/api/profile
         *     ```
         */
        post: operations["login_login_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Logout user
         * @description **Access:** Public — no authentication required.
         *
         *     Logs out the current user by clearing the session cookie. After logout, subsequent requests will require re-authentication.
         */
        get: operations["logout_logout_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/logs/{service}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Logs
         * @description **Access:** Admin role required.
         *
         *     Get logs for the requested service (frigate/nginx/go2rtc)
         */
        get: operations["logs_logs__service__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/lpr/reprocess": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Reprocess a license plate
         * @description **Access:** Admin role required.
         *
         *     Reprocesses a license plate image to update the plate.
         *         Requires license plate recognition to be enabled in the configuration. The event_id
         *         must exist in the database. Returns a success message or an error if license plate
         *         recognition is not enabled or the event_id is invalid.
         */
        put: operations["reprocess_license_plate_lpr_reprocess_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/media/sync": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start media sync job
         * @description **Access:** Admin role required.
         *
         *     Start an asynchronous media sync job to find and (optionally) remove orphaned media files.
         *         Returns 202 with job details when queued, or 409 if a job is already running.
         */
        post: operations["sync_media_media_sync_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/media/sync/current": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get current media sync job
         * @description **Access:** Admin role required.
         *
         *     Retrieve the current running media sync job, if any. Returns the job details
         *         or null when no job is active.
         */
        get: operations["get_media_sync_current_media_sync_current_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/media/sync/status/{job_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get media sync job status
         * @description **Access:** Admin role required.
         *
         *     Get status and results for the specified media sync job id. Returns 200 with
         *         job details including results, or 404 if the job is not found.
         */
        get: operations["get_media_sync_status_media_sync_status__job_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/metrics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Metrics
         * @description **Access:** Any authenticated user.
         *
         *     Expose Prometheus metrics endpoint and update metrics with latest stats
         */
        get: operations["metrics_metrics_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Notices
         * @description **Access:** Admin role required.
         *
         *     Get notices, most severe first.
         *
         *     Args:
         *         include_hidden: Also return acknowledged and muted notices, for the
         *             hidden list
         *
         *     Returns:
         *         The notices
         */
        get: operations["get_notices_notices_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notices/{notice_id}/acknowledge": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Acknowledge Notice
         * @description **Access:** Admin role required.
         *
         *     Hide a notice until it happens again.
         *
         *     Config and stream check rows and the update notice never repeat, so they
         *     can only be muted.
         */
        post: operations["acknowledge_notice_notices__notice_id__acknowledge_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notices/{notice_id}/hidden": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Unhide Notice
         * @description **Access:** Admin role required.
         *
         *     Show an acknowledged or muted notice or check row again.
         */
        delete: operations["unhide_notice_notices__notice_id__hidden_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notices/{notice_id}/mute": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Mute Notice
         * @description **Access:** Admin role required.
         *
         *     Hide a notice or a config or stream check row for good.
         */
        post: operations["mute_notice_notices__notice_id__mute_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notices/hidden": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Unhide All Notices
         * @description **Access:** Admin role required.
         *
         *     Show every acknowledged and muted notice and check row again.
         */
        delete: operations["unhide_all_notices_notices_hidden_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notices/muted_checks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Muted Checks
         * @description **Access:** Admin role required.
         *
         *     Get the muted config and stream check rows, newest first.
         */
        get: operations["get_muted_checks_notices_muted_checks_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notices/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Notice Stats
         * @description **Access:** Admin role required.
         *
         *     Get lifetime occurrence counts per notice kind.
         */
        get: operations["get_notice_stats_notices_stats_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications/pubkey": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get VAPID public key
         * @description **Access:** Any authenticated user.
         *
         *     Gets the VAPID public key for the notifications.
         *         Returns the public key or an error if notifications are not enabled.
         */
        get: operations["get_vapid_pub_key_notifications_pubkey_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/notifications/register": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Register notifications
         * @description **Access:** Any authenticated user.
         *
         *     Registers a notifications subscription.
         *         Returns a success message or an error if the subscription is not provided.
         */
        post: operations["register_notifications_notifications_register_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/nvinfo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Nvinfo
         * @description **Access:** Any authenticated user.
         */
        get: operations["nvinfo_nvinfo_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/onvif/probe": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Probe ONVIF device
         * @description **Access:** Admin role required.
         *
         *     Probe an ONVIF device to determine capabilities and optionally test available stream URIs. Query params: host (required), port (default 80), username, password, test (boolean), auth_type (basic or digest, default basic).
         */
        get: operations["onvif_probe_onvif_probe_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/plus/models": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Plusmodels
         * @description **Access:** Any authenticated user.
         */
        get: operations["plusModels_plus_models_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/preview/{camera_name}/start/{start_ts}/end/{end_ts}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get preview clips for time range
         * @description **Access:** Any authenticated user.
         *
         *     Gets all preview clips for a specified camera and time range.
         *         Returns a list of preview video clips that overlap with the requested time period,
         *         ordered by start time. Use camera_name='all' to get previews from all cameras.
         *         Returns an error if no previews are found.
         */
        get: operations["preview_ts_preview__camera_name__start__start_ts__end__end_ts__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/preview/{camera_name}/start/{start_ts}/end/{end_ts}/frames": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get cached preview frame filenames
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Gets a list of cached preview frame filenames for a specific camera and time range.
         *         Returns an array of filenames for preview frames that fall within the specified time period,
         *         sorted in chronological order. These are individual frame images cached for quick preview display.
         */
        get: operations["get_preview_frames_from_cache_preview__camera_name__start__start_ts__end__end_ts__frames_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/preview/{file_name}/thumbnail.jpg": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Preview Thumbnail
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Get a thumbnail from the cached preview frames.
         */
        get: operations["preview_thumbnail_preview__file_name__thumbnail_jpg_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/preview/{file_name}/thumbnail.webp": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Preview Thumbnail
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Get a thumbnail from the cached preview frames.
         */
        get: operations["preview_thumbnail_preview__file_name__thumbnail_webp_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/preview/{year_month}/{day}/{hour}/{camera_name}/{tz_name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get preview clips for specific hour
         * @description **Access:** Any authenticated user.
         *
         *     Gets all preview clips for a specific hour in a given timezone.
         *         Converts the provided date/time from the specified timezone to UTC and retrieves
         *         all preview clips for that hour. Use camera_name='all' to get previews from all cameras.
         *         The tz_name should be a timezone like 'America/New_York' (use commas instead of slashes).
         */
        get: operations["preview_hour_preview__year_month___day___hour___camera_name___tz_name__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get user profile
         * @description **Access:** Any authenticated user.
         *
         *     Returns the current authenticated user's profile including username, role, and allowed cameras. This endpoint requires authentication and returns information about the user's permissions.
         */
        get: operations["profile_profile_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/profile/active": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Active Profile
         * @description **Access:** Admin role required.
         *
         *     Get the currently active profile.
         */
        get: operations["get_active_profile_profile_active_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/profiles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Profiles
         * @description **Access:** Any authenticated user.
         *
         *     List all available profiles and the currently active profile.
         */
        get: operations["get_profiles_profiles_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recognized_license_plates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Recognized License Plates
         * @description **Access:** Any authenticated user.
         */
        get: operations["get_recognized_license_plates_recognized_license_plates_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recordings/start/{start}/end/{end}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete recordings
         * @description **Access:** Admin role required.
         *
         *     Deletes recordings within the specified time range.
         *         Recordings can be filtered by cameras and kept based on motion, objects, or audio attributes.
         */
        delete: operations["delete_recordings_recordings_start__start__end__end__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recordings/storage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Recordings Storage Usage
         * @description **Access:** Admin role required.
         */
        get: operations["get_recordings_storage_usage_recordings_storage_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recordings/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * All Recordings Summary
         * @description **Access:** Any authenticated user.
         *
         *     Returns true/false by day indicating if recordings exist
         */
        get: operations["all_recordings_summary_recordings_summary_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/recordings/unavailable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * No Recordings
         * @description **Access:** Any authenticated user.
         *
         *     Get time ranges with no recordings.
         */
        get: operations["no_recordings_recordings_unavailable_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reindex": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Reindex embeddings
         * @description **Access:** Admin role required.
         *
         *     Reindexes the embeddings for all tracked objects.
         *         Requires semantic search to be enabled in the configuration. Returns a success message or an error if semantic search is not enabled.
         */
        put: operations["reindex_embeddings_reindex_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/remote_access": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Remote Access
         * @description **Access:** Admin role required.
         *
         *     Get the state of the Connect and Tailscale routes.
         *
         *     Returns:
         *         Both routes' state, and the auth settings remote access depends on
         */
        get: operations["get_remote_access_remote_access_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/remote_access/connect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Unlink Connect
         * @description **Access:** Admin role required.
         *
         *     Stop the tunnel and remove this Frigate from its account.
         */
        delete: operations["unlink_connect_remote_access_connect_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/remote_access/connect/link": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Start Connect Link
         * @description **Access:** Admin role required.
         *
         *     Ask the relay for a code that links this Frigate to an account.
         *
         *     Frigate polls the relay until the code is approved there, then starts
         *     the tunnel.
         *
         *     Args:
         *         body: The name to list this Frigate under on the account
         *
         *     Returns:
         *         The state, with the code and the page to approve it on
         */
        post: operations["start_connect_link_remote_access_connect_link_post"];
        /**
         * Cancel Connect Link
         * @description **Access:** Admin role required.
         *
         *     Stop waiting for a link code to be approved.
         */
        delete: operations["cancel_connect_link_remote_access_connect_link_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/remote_access/tailscale/disable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Disable Tailscale
         * @description **Access:** Admin role required.
         *
         *     Stop serving Frigate on the tailnet, keeping the node signed in.
         */
        post: operations["disable_tailscale_remote_access_tailscale_disable_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/remote_access/tailscale/enable": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Enable Tailscale
         * @description **Access:** Admin role required.
         *
         *     Start the Tailscale node, signing in if needed, and serve Frigate on it.
         */
        post: operations["enable_tailscale_remote_access_tailscale_enable_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/remote_access/tailscale/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Logout Tailscale
         * @description **Access:** Admin role required.
         *
         *     Sign the node out of the tailnet and turn Tailscale off.
         */
        post: operations["logout_tailscale_remote_access_tailscale_logout_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reolink/detect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Reolink Detect
         * @description **Access:** Admin role required.
         *
         *     Detect Reolink camera capabilities and recommend optimal protocol.
         *
         *     Queries the Reolink camera API to determine the camera's resolution
         *     and recommends either http-flv (for 5MP and below) or rtsp (for higher resolutions).
         */
        get: operations["reolink_detect_reolink_detect_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/restart": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Restart
         * @description **Access:** Admin role required.
         */
        post: operations["restart_restart_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Review
         * @description **Access:** Any authenticated user.
         */
        get: operations["review_review_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review_ids": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Review Ids
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["review_ids_review_ids_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review/{event_id}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Review Preview
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["review_preview_review__event_id__preview_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review/{review_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Review
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["get_review_review__review_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review/{review_id}/clip.mp4": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Review Clip
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["review_clip_review__review_id__clip_mp4_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review/{review_id}/regenerate_description": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Generate a review item description
         * @description **Access:** Admin role required.
         *
         *     Re-runs a review item through the GenAI descriptions process.
         *         Frames are always taken from recordings, and both alerts and detections are
         *         accepted regardless of the camera's GenAI alerts/detections toggles.
         */
        put: operations["regenerate_review_description_review__review_id__regenerate_description_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review/{review_id}/viewed": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Set Not Reviewed
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        delete: operations["set_not_reviewed_review__review_id__viewed_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review/activity/motion": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Motion Activity
         * @description **Access:** Any authenticated user.
         *
         *     Get motion and audio activity.
         */
        get: operations["motion_activity_review_activity_motion_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review/event/{event_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Review From Event
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        get: operations["get_review_from_event_review_event__event_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review/summarize/start/{start_ts}/end/{end_ts}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Generate Review Summary
         * @description **Access:** Authenticated user with access to all cameras.
         *
         *     Use GenAI to summarize review items over a period of time.
         */
        post: operations["generate_review_summary_review_summarize_start__start_ts__end__end_ts__post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/review/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Review Summary
         * @description **Access:** Any authenticated user.
         */
        get: operations["review_summary_review_summary_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reviews/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Delete Reviews
         * @description **Access:** Admin role required.
         */
        post: operations["delete_reviews_reviews_delete_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/reviews/viewed": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Set Multiple Reviewed
         * @description **Access:** Authenticated user with access to the referenced camera.
         */
        post: operations["set_multiple_reviewed_reviews_viewed_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/stats": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Stats
         * @description **Access:** Any authenticated user.
         */
        get: operations["stats_stats_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/stats/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Stats History
         * @description **Access:** Admin role required.
         */
        get: operations["stats_history_stats_history_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sub_labels": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get Sub Labels
         * @description **Access:** Any authenticated user.
         */
        get: operations["get_sub_labels_sub_labels_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/timeline": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Timeline
         * @description **Access:** Any authenticated user.
         */
        get: operations["timeline_timeline_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/timeline/hourly": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Hourly Timeline
         * @description **Access:** Any authenticated user.
         *
         *     Get hourly summary for timeline.
         */
        get: operations["hourly_timeline_timeline_hourly_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/trigger/embedding": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Create trigger embedding
         * @description **Access:** Admin role required.
         *
         *     Creates a trigger embedding for a specific trigger.
         *         Returns a success message or an error if the trigger is not found.
         */
        post: operations["create_trigger_embedding_trigger_embedding_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/trigger/embedding/{camera_name}/{name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update trigger embedding
         * @description **Access:** Admin role required.
         *
         *     Updates a trigger embedding for a specific trigger.
         *         Returns a success message or an error if the trigger is not found.
         */
        put: operations["update_trigger_embedding_trigger_embedding__camera_name___name__put"];
        post?: never;
        /**
         * Delete trigger embedding
         * @description **Access:** Admin role required.
         *
         *     Deletes a trigger embedding for a specific trigger.
         *         Returns a success message or an error if the trigger is not found.
         */
        delete: operations["delete_trigger_embedding_trigger_embedding__camera_name___name__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/triggers/status/{camera_name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get triggers status
         * @description **Access:** Admin role required.
         *
         *     Gets the status of all triggers for a specific camera.
         *         Returns a success message or an error if the camera is not found.
         */
        get: operations["get_triggers_status_triggers_status__camera_name__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get all users
         * @description **Access:** Admin role required.
         *
         *     Returns a list of all users with their usernames and roles. Requires admin role. Each user object contains the username and assigned role.
         */
        get: operations["get_users_users_get"];
        put?: never;
        /**
         * Create new user
         * @description **Access:** Admin role required.
         *
         *     Creates a new user with the specified username, password, and role. Requires admin role. Password must be at least 12 characters long.
         */
        post: operations["create_user_users_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{username}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * Delete user
         * @description **Access:** Admin role required.
         *
         *     Deletes a user by username. The built-in admin user cannot be deleted. Requires admin role. Returns success message or error if user not found.
         */
        delete: operations["delete_user_users__username__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{username}/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update user password
         * @description **Access:** Any authenticated user.
         *
         *     Updates a user's password. Users can only change their own password unless they have admin role. Requires the current password to verify identity for non-admin users. Password must be at least 12 characters long. If user changes their own password, a new JWT cookie is automatically issued. Every app signed in to the account is signed out.
         */
        put: operations["update_password_users__username__password_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/users/{username}/role": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * Update user role
         * @description **Access:** Admin role required.
         *
         *     Updates a user's role. The built-in admin user's role cannot be modified. Requires admin role. Valid roles are defined in the configuration.
         */
        put: operations["update_role_users__username__role_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/vainfo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Vainfo
         * @description **Access:** Any authenticated user.
         */
        get: operations["vainfo_vainfo_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/version": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Version
         * @description **Access:** Public — no authentication required.
         */
        get: operations["version_version_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/vlm/monitor": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Get current VLM watch job
         * @description **Access:** Admin role required.
         *
         *     Returns the current (or most recently completed) VLM watch job.
         */
        get: operations["get_vlm_monitor_vlm_monitor_get"];
        put?: never;
        /**
         * Start a VLM watch job
         * @description **Access:** Admin role required.
         *
         *     Start monitoring a camera with the vision provider. The VLM analyzes live frames until the specified condition is met, then sends a notification. Only one watch job can run at a time.
         */
        post: operations["start_vlm_monitor_vlm_monitor_post"];
        /**
         * Cancel the current VLM watch job
         * @description **Access:** Admin role required.
         *
         *     Cancels the running watch job if one exists.
         */
        delete: operations["cancel_vlm_monitor_vlm_monitor_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/vod/{camera_name}/{stream}/start/{start_ts}/end/{end_ts}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Vod Ts Stream
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns an HLS playlist pinned to one stream type (main or sub) for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.
         */
        get: operations["vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/vod/{camera_name}/start/{start_ts}/end/{end_ts}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Vod Ts
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns an HLS playlist for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.
         */
        get: operations["vod_ts_vod__camera_name__start__start_ts__end__end_ts__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/vod/{year_month}/{day}/{hour}/{camera_name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Vod Hour No Timezone
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns an HLS playlist for the specified date-time on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.
         */
        get: operations["vod_hour_no_timezone_vod__year_month___day___hour___camera_name__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/vod/{year_month}/{day}/{hour}/{camera_name}/{tz_name}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Vod Hour
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns an HLS playlist for the specified date-time (with timezone) on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.
         */
        get: operations["vod_hour_vod__year_month___day___hour___camera_name___tz_name__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/vod/clip/{camera_name}/start/{start_ts}/end/{end_ts}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Vod Clip
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns an HLS playlist for a timestamp range with HLS discontinuity enabled. Append /master.m3u8 or /index.m3u8 for HLS playback.
         */
        get: operations["vod_clip_vod_clip__camera_name__start__start_ts__end__end_ts__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/vod/event/{event_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Vod Event
         * @description **Access:** Authenticated user with access to the referenced camera.
         *
         *     Returns an HLS playlist for the specified object. Append /master.m3u8 or /index.m3u8 for HLS playback.
         */
        get: operations["vod_event_vod_event__event_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** AppConfigSetBody */
        AppConfigSetBody: {
            /** Config Data */
            config_data?: {
                [key: string]: unknown;
            } | null;
            /** Replace Paths */
            replace_paths?: string[];
            /**
             * Requires Restart
             * @default 1
             */
            requires_restart: number;
            /**
             * Skip Save
             * @default false
             */
            skip_save: boolean;
            /** Update Topic */
            update_topic?: string | null;
        };
        /** AppPostLoginBody */
        AppPostLoginBody: {
            /** Password */
            password: string;
            /** User */
            user: string;
        };
        /** AppPostUsersBody */
        AppPostUsersBody: {
            /** Password */
            password: string;
            /**
             * Role
             * @default viewer
             */
            role: string | null;
            /** Username */
            username: string;
        };
        /** AppPutPasswordBody */
        AppPutPasswordBody: {
            /** Old Password */
            old_password?: string | null;
            /** Password */
            password: string;
        };
        /** AppPutRoleBody */
        AppPutRoleBody: {
            /** Role */
            role: string;
        };
        /** AppSessionResponse */
        AppSessionResponse: {
            /**
             * Created At
             * @description Unix time the app signed in
             */
            created_at: number;
            /**
             * Current
             * @description Whether this request came from this app
             */
            current: boolean;
            /** Id */
            id: string;
            /**
             * Last Used At
             * @description Unix time the app last refreshed its access token
             */
            last_used_at: number;
            /** Name */
            name: string;
        };
        /** AppTokenPasswordBody */
        AppTokenPasswordBody: {
            /**
             * Device Name
             * @description Name of the device, shown when listing signed-in apps
             */
            device_name: string;
            /** Password */
            password: string;
            /** User */
            user: string;
        };
        /** AppTokenRefreshBody */
        AppTokenRefreshBody: {
            /** Refresh Token */
            refresh_token: string;
        };
        /** AppTokenResponse */
        AppTokenResponse: {
            /** Access Token */
            access_token: string;
            /**
             * Expires In
             * @description Seconds until the access token expires
             */
            expires_in: number;
            /**
             * Refresh Token
             * @description Trade for a new access token; each trade replaces it
             */
            refresh_token: string;
            /** Role */
            role: string;
            /** Session Id */
            session_id: string;
            /**
             * Token Type
             * @default Bearer
             * @constant
             */
            token_type: "Bearer";
            /** User */
            user: string;
        };
        /** AudioTranscriptionBody */
        AudioTranscriptionBody: {
            /**
             * Event Id
             * @description ID of the event to transcribe audio for
             */
            event_id: string;
        };
        /** BatchExportBody */
        BatchExportBody: {
            /**
             * Export case ID
             * @description Existing export case ID to assign all exports to. Attaching to an existing case is temporarily admin-only until case-level ACLs exist.
             */
            export_case_id?: string | null;
            /**
             * Items
             * @description List of export items. Each item has its own camera and time range.
             */
            items: components["schemas"]["BatchExportItem"][];
            /**
             * New case description
             * @description Optional description for a newly created export case
             */
            new_case_description?: string | null;
            /**
             * New case name
             * @description Name of a new export case to create when export_case_id is omitted
             */
            new_case_name?: string | null;
            /**
             * Recorded stream to export
             * @description Which recorded stream every item in the batch is exported from. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the exports to that stream.
             * @default auto
             */
            stream: components["schemas"]["ExportStreamEnum"];
        };
        /** BatchExportItem */
        BatchExportItem: {
            /** Camera name */
            camera: string;
            /**
             * Client item ID
             * @description Optional opaque client identifier echoed back in results
             */
            client_item_id?: string | null;
            /** End time */
            end_time: number;
            /**
             * Friendly name
             * @description Optional friendly name for this specific export item
             */
            friendly_name?: string | null;
            /**
             * Existing thumbnail path
             * @description Optional existing image to use as the export thumbnail
             */
            image_path?: string | null;
            /** Start time */
            start_time: number;
        };
        /**
         * BatchExportResponse
         * @description Response model for starting an export batch.
         */
        BatchExportResponse: {
            /**
             * Export Case Id
             * @description Export case ID associated with the batch
             */
            export_case_id?: string | null;
            /**
             * Export Ids
             * @description Export IDs successfully queued
             */
            export_ids: string[];
            /**
             * Results
             * @description Per-item batch export results
             */
            results: components["schemas"]["BatchExportResultModel"][];
        };
        /**
         * BatchExportResultModel
         * @description Per-item result for a batch export request.
         */
        BatchExportResultModel: {
            /**
             * Camera
             * @description Camera name for this export attempt
             */
            camera: string;
            /**
             * Client Item Id
             * @description Opaque client-supplied item identifier echoed from the request
             */
            client_item_id?: string | null;
            /**
             * Error
             * @description Validation or queueing error for this item, if any
             */
            error?: string | null;
            /**
             * Export Id
             * @description The export ID when the export was successfully queued
             */
            export_id?: string | null;
            /**
             * Item Index
             * @description Zero-based index of this result within the request items list
             */
            item_index?: number | null;
            /**
             * Status
             * @description Queue status for this camera export
             */
            status?: string | null;
            /**
             * Success
             * @description Whether the export was successfully queued
             */
            success: boolean;
        };
        /** Body_recognize_face_faces_recognize_post */
        Body_recognize_face_faces_recognize_post: {
            /** File */
            file: string;
        };
        /** Body_register_face_faces__name__register_post */
        Body_register_face_faces__name__register_post: {
            /** File */
            file: string;
        };
        /** CameraSetBody */
        CameraSetBody: {
            /**
             * Value
             * @description The value to set for the feature
             */
            value: string;
        };
        /**
         * ChaptersEnum
         * @enum {string}
         */
        ChaptersEnum: "none" | "recording_segments" | "review_items";
        /**
         * ChatCompletionRequest
         * @description Request for chat completion with tool calling.
         */
        ChatCompletionRequest: {
            /**
             * Enable Thinking
             * @description Per-request thinking toggle. None means use the provider default. Ignored by providers that do not expose a per-request thinking switch.
             */
            enable_thinking?: boolean | null;
            /**
             * Max Tool Iterations
             * @description Maximum number of tool call iterations (default: 5)
             * @default 5
             */
            max_tool_iterations: number;
            /**
             * Messages
             * @description List of messages in the conversation
             */
            messages: components["schemas"]["ChatMessage"][];
            /**
             * Stream
             * @description If true, stream the final assistant response in the body as newline-delimited JSON.
             * @default false
             */
            stream: boolean;
            /**
             * Tool Decisions
             * @description Decisions for tool calls that paused for approval, keyed by tool call ID. Send these with the conversation chain returned alongside an approval request; rejected calls are reported to the model as declined instead of being executed.
             */
            tool_decisions?: {
                [key: string]: "approve" | "reject";
            };
        };
        /**
         * ChatMessage
         * @description A single message in a chat conversation.
         */
        ChatMessage: {
            /**
             * Content
             * @description Message content. Usually a string, but may be a multimodal content list (e.g. text + image_url) or null for assistant turns that only request tool calls.
             */
            content?: unknown | null;
            /**
             * Name
             * @description For tool messages, the tool name
             */
            name?: string | null;
            /**
             * Role
             * @description Message role: 'user', 'assistant', 'system', or 'tool'
             */
            role: string;
            /**
             * Tool Call Id
             * @description For tool messages, the ID of the tool call
             */
            tool_call_id?: string | null;
            /**
             * Tool Calls
             * @description For assistant messages replayed from prior turns, the OpenAI-format tool calls the model previously requested. Replaying these verbatim keeps the conversation prefix byte-for-byte identical so the model server's prompt cache hits on follow-up turns.
             */
            tool_calls?: {
                [key: string]: unknown;
            }[] | null;
        };
        /** DayReview */
        DayReview: {
            /**
             * Day
             * Format: date-time
             */
            day: string;
            /** Reviewed Alert */
            reviewed_alert: number;
            /** Reviewed Detection */
            reviewed_detection: number;
            /** Total Alert */
            total_alert: number;
            /** Total Detection */
            total_detection: number;
        };
        /**
         * DebugReplayStartBody
         * @description Request body for starting a debug replay session.
         */
        DebugReplayStartBody: {
            /** Source camera name */
            camera: string;
            /** End timestamp */
            end_time: number;
            /** Start timestamp */
            start_time: number;
        };
        /**
         * DebugReplayStartFromExportBody
         * @description Request body for starting a debug replay session from an export.
         */
        DebugReplayStartFromExportBody: {
            /** Export id */
            export_id: string;
        };
        /**
         * DebugReplayStartResponse
         * @description Response for starting a debug replay session.
         */
        DebugReplayStartResponse: {
            /** Job Id */
            job_id: string;
            /** Replay Camera */
            replay_camera: string;
            /** Success */
            success: boolean;
        };
        /**
         * DebugReplayStatusResponse
         * @description Response for debug replay status.
         *
         *     Returns only session-presence fields. Startup progress and error
         *     details flow through the job_state WebSocket topic via the
         *     debug_replay job (see frigate.jobs.debug_replay); the
         *     Replay page subscribes there with useJobStatus("debug_replay").
         */
        DebugReplayStatusResponse: {
            /** Active */
            active: boolean;
            /** End Time */
            end_time?: number | null;
            /**
             * Live Ready
             * @default false
             */
            live_ready: boolean;
            /** Replay Camera */
            replay_camera?: string | null;
            /** Source Camera */
            source_camera?: string | null;
            /** Start Time */
            start_time?: number | null;
        };
        /**
         * DebugReplayStopResponse
         * @description Response for stopping a debug replay session.
         */
        DebugReplayStopResponse: {
            /** Success */
            success: boolean;
        };
        /** DeleteFaceImagesBody */
        DeleteFaceImagesBody: {
            /**
             * Ids
             * @description List of image filenames to delete from the face folder
             */
            ids: string[];
        };
        /**
         * DetectionHardware
         * @description A kind of detection hardware, and every unit of it that was found.
         */
        DetectionHardware: {
            /**
             * Unit count
             * @description How many units were found.
             */
            count: number;
            /**
             * Detector type
             * @description The detector that drives this hardware.
             */
            detector: string;
            /**
             * Hardware key
             * @description Stable identifier for this kind of hardware.
             */
            key: string;
            /**
             * Hardware name
             * @description Human readable name for this kind of hardware.
             */
            name: string;
            /**
             * Units
             * @description Each physical piece of this hardware that was found.
             */
            units: components["schemas"]["HardwareUnit"][];
            /**
             * Unlimited detectors
             * @description Whether this hardware can run more inference processes than there are units.
             */
            unlimited: boolean;
        };
        /** EventCreateResponse */
        EventCreateResponse: {
            /** Event Id */
            event_id: string;
            /** Message */
            message: string;
            /** Success */
            success: boolean;
        };
        /** EventMultiDeleteResponse */
        EventMultiDeleteResponse: {
            /** Deleted Events */
            deleted_events: string[];
            /** Not Found Events */
            not_found_events: string[];
            /** Success */
            success: boolean;
        };
        /** EventResponse */
        EventResponse: {
            /** Camera */
            camera: string;
            /** Data */
            data: {
                [key: string]: unknown;
            };
            /** Detector Type */
            detector_type: string | null;
            /** End Time */
            end_time: number | null;
            /** False Positive */
            false_positive: boolean | null;
            /** Has Clip */
            has_clip: boolean;
            /** Has Snapshot */
            has_snapshot: boolean;
            /** Id */
            id: string;
            /** Label */
            label: string;
            /** Model Hash */
            model_hash: string | null;
            /** Model Type */
            model_type: string | null;
            /** Plus Id */
            plus_id: string | null;
            /** Retain Indefinitely */
            retain_indefinitely: boolean;
            /** Start Time */
            start_time: number;
            /** Sub Label */
            sub_label: string | null;
            /** Thumbnail */
            thumbnail: string | null;
            /** Zones */
            zones: string[];
        };
        /** EventsAttributesBody */
        EventsAttributesBody: {
            /** Selected classification attributes for the event */
            attributes?: string[];
        };
        /** EventsCreateBody */
        EventsCreateBody: {
            /**
             * Draw
             * @default {}
             */
            draw: {
                [key: string]: unknown;
            } | null;
            /**
             * Duration
             * @default 30
             */
            duration: number | null;
            /**
             * Include Recording
             * @default true
             */
            include_recording: boolean | null;
            /** Pre Capture */
            pre_capture?: number | null;
            /**
             * Score
             * @default 0
             */
            score: number | null;
            /** Sub Label */
            sub_label?: string | null;
        };
        /** EventsDeleteBody */
        EventsDeleteBody: {
            /** The event IDs to delete */
            event_ids: string[];
        };
        /** EventsDescriptionBody */
        EventsDescriptionBody: {
            /** The description of the event */
            description: string | null;
        };
        /** EventsEndBody */
        EventsEndBody: {
            /** End Time */
            end_time?: number | null;
        };
        /** EventsLPRBody */
        EventsLPRBody: {
            /** Recognized License Plate */
            recognizedLicensePlate: string;
            /** Score for recognized license plate */
            recognizedLicensePlateScore?: number | null;
        };
        /** EventsSubLabelBody */
        EventsSubLabelBody: {
            /** Camera this object is detected on. */
            camera?: string | null;
            /** Sub label */
            subLabel: string;
            /** Score for sub label */
            subLabelScore?: number | null;
        };
        /** EventUploadPlusResponse */
        EventUploadPlusResponse: {
            /** Plus Id */
            plus_id: string;
            /** Success */
            success: boolean;
        };
        /**
         * ExportBulkDeleteBody
         * @description Request body for bulk deleting exports.
         */
        ExportBulkDeleteBody: {
            /** Ids */
            ids: string[];
        };
        /**
         * ExportBulkReassignBody
         * @description Request body for bulk reassigning exports to a case.
         */
        ExportBulkReassignBody: {
            /**
             * Export Case Id
             * @description Case ID to assign to, or null to unassign from current case
             */
            export_case_id?: string | null;
            /** Ids */
            ids: string[];
        };
        /**
         * ExportCaseCreateBody
         * @description Request body for creating a new export case.
         */
        ExportCaseCreateBody: {
            /**
             * Description
             * @description Optional description of the export case
             */
            description?: string | null;
            /**
             * Name
             * @description Friendly name of the export case
             */
            name: string;
        };
        /**
         * ExportCaseModel
         * @description Model representing a single export case.
         */
        ExportCaseModel: {
            /**
             * Created At
             * @description Unix timestamp when the export case was created
             */
            created_at: number;
            /**
             * Description
             * @description Optional description of the export case
             */
            description?: string | null;
            /**
             * Id
             * @description Unique identifier for the export case
             */
            id: string;
            /**
             * Name
             * @description Friendly name of the export case
             */
            name: string;
            /**
             * Updated At
             * @description Unix timestamp when the export case was last updated
             */
            updated_at: number;
        };
        /**
         * ExportCaseUpdateBody
         * @description Request body for updating an existing export case.
         */
        ExportCaseUpdateBody: {
            /**
             * Description
             * @description Updated description of the export case
             */
            description?: string | null;
            /**
             * Name
             * @description Updated friendly name of the export case
             */
            name?: string | null;
        };
        /**
         * ExportJobModel
         * @description Model representing a queued or running export job.
         */
        ExportJobModel: {
            /**
             * Camera
             * @description Camera associated with this export job
             */
            camera: string;
            /**
             * Current Step
             * @description Current execution step (queued, preparing, encoding, encoding_retry, finalizing)
             * @default queued
             */
            current_step: string;
            /**
             * End Time
             * @description Unix timestamp when execution completed
             */
            end_time?: number | null;
            /**
             * Error Message
             * @description Error message for failed jobs
             */
            error_message?: string | null;
            /**
             * Export Case Id
             * @description ID of the export case this export belongs to
             */
            export_case_id?: string | null;
            /**
             * Id
             * @description Unique identifier for the export job
             */
            id: string;
            /**
             * Job Type
             * @description Job type
             */
            job_type: string;
            /**
             * Name
             * @description Friendly name for the export
             */
            name?: string | null;
            /**
             * Progress Percent
             * @description Progress percentage of the current step (0.0 - 100.0)
             * @default 0
             */
            progress_percent: number;
            /**
             * Request End Time
             * @description Requested export end time
             */
            request_end_time: number;
            /**
             * Request Start Time
             * @description Requested export start time
             */
            request_start_time: number;
            /**
             * Results
             * @description Result metadata for completed jobs
             */
            results?: {
                [key: string]: unknown;
            } | null;
            /**
             * Start Time
             * @description Unix timestamp when execution started
             */
            start_time?: number | null;
            /**
             * Status
             * @description Current job status
             */
            status: string;
        };
        /**
         * ExportModel
         * @description Model representing a single export.
         */
        ExportModel: {
            /**
             * Camera
             * @description Camera name associated with this export
             */
            camera: string;
            /**
             * Date
             * @description Unix timestamp when the export was created
             */
            date: number;
            /**
             * Export Case Id
             * @description ID of the export case this export belongs to
             */
            export_case_id?: string | null;
            /**
             * Id
             * @description Unique identifier for the export
             */
            id: string;
            /**
             * In Progress
             * @description Whether the export is currently being processed
             */
            in_progress: boolean;
            /**
             * Name
             * @description Friendly name of the export
             */
            name: string;
            /**
             * Thumb Path
             * @description File path to the export thumbnail
             */
            thumb_path: string;
            /**
             * Video Path
             * @description File path to the exported video
             */
            video_path: string;
        };
        /** ExportRecordingsBody */
        ExportRecordingsBody: {
            /**
             * Chapter mode
             * @description Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.
             */
            chapters?: components["schemas"]["ChaptersEnum"] | null;
            /**
             * Export case ID
             * @description ID of the export case to assign this export to
             */
            export_case_id?: string | null;
            /** Image Path */
            image_path?: string;
            /** Friendly name */
            name?: string | null;
            /**
             * Playback source
             * @default recordings
             */
            source: components["schemas"]["PlaybackSourceEnum"];
            /**
             * Recorded stream to export
             * @description Which recorded stream to export. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the export to that stream alone.
             * @default auto
             */
            stream: components["schemas"]["ExportStreamEnum"];
        };
        /** ExportRecordingsCustomBody */
        ExportRecordingsCustomBody: {
            /**
             * CPU Fallback
             * @description If true, retry export without hardware acceleration if the initial export fails.
             * @default false
             */
            cpu_fallback: boolean;
            /**
             * Export case ID
             * @description ID of the export case to assign this export to
             */
            export_case_id?: string | null;
            /**
             * FFmpeg input arguments
             * @description Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.
             */
            ffmpeg_input_args?: string | null;
            /**
             * FFmpeg output arguments
             * @description Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.
             */
            ffmpeg_output_args?: string | null;
            /** Image Path */
            image_path?: string;
            /** Friendly name */
            name?: string;
            /**
             * Playback source
             * @default recordings
             */
            source: components["schemas"]["PlaybackSourceEnum"];
        };
        /** ExportRenameBody */
        ExportRenameBody: {
            /** Friendly name */
            name: string;
        };
        /**
         * ExportStreamEnum
         * @description Which recorded stream an export should be built from.
         *
         *     ``auto`` keeps the merged timeline: main where it exists, sub filling
         *     the gaps main has already aged out of. Pinning to one stream trades
         *     that coverage for a uniform source, which is always a plain stream
         *     copy since nothing hands off mid-export.
         * @enum {string}
         */
        ExportStreamEnum: "auto" | "main" | "sub";
        /**
         * Extension
         * @enum {string}
         */
        Extension: "webp" | "png" | "jpg" | "jpeg";
        /**
         * FaceRecognitionResponse
         * @description Response model for face recognition endpoint.
         *
         *     Returns the result of attempting to recognize a face from an uploaded image.
         */
        FaceRecognitionResponse: {
            /**
             * Face Name
             * @description The recognized face name if successful
             */
            face_name?: string | null;
            /**
             * Score
             * @description Confidence score of the recognition (0-1)
             */
            score?: number | null;
            /**
             * Success
             * @description Whether the face recognition was successful
             */
            success: boolean;
        };
        /**
         * FacesResponse
         * @description Response model for the get_faces endpoint.
         *
         *     Returns a mapping of face names to lists of image filenames.
         *     Each face name corresponds to a directory in the faces folder,
         *     and the list contains the names of image files for that face.
         *
         *     Example:
         *         {
         *             "john_doe": ["face1.webp", "face2.jpg"],
         *             "jane_smith": ["face3.png"]
         *         }
         */
        FacesResponse: {
            [key: string]: string[];
        };
        /** GenAIProbeBody */
        GenAIProbeBody: {
            /** Api Key */
            api_key?: string | null;
            /** Base Url */
            base_url?: string | null;
            /** Name */
            name?: string | null;
            provider: components["schemas"]["GenAIProviderEnum"];
            /** Provider Options */
            provider_options?: {
                [key: string]: unknown;
            };
        };
        /**
         * GenAIProviderEnum
         * @enum {string}
         */
        GenAIProviderEnum: "openai" | "azure_openai" | "gemini" | "ollama" | "llamacpp";
        /** GenerateObjectExamplesBody */
        GenerateObjectExamplesBody: {
            /**
             * Label
             * @description Object label to collect examples for (e.g., 'person', 'car')
             */
            label: string;
            /**
             * Model Name
             * @description Name of the classification model
             */
            model_name: string;
        };
        /** GenerateStateExamplesBody */
        GenerateStateExamplesBody: {
            /**
             * Cameras
             * @description Dictionary mapping camera names to normalized crop coordinates in [x1, y1, x2, y2] format (values 0-1)
             */
            cameras: {
                [key: string]: [
                    number,
                    number,
                    number,
                    number
                ];
            };
            /**
             * Model Name
             * @description Name of the classification model
             */
            model_name: string;
        };
        /** GenericResponse */
        GenericResponse: {
            /** Message */
            message: string;
            /** Success */
            success: boolean;
        };
        /**
         * HardwareUnit
         * @description One physical piece of hardware.
         */
        HardwareUnit: {
            /**
             * Device string
             * @description The value to put in a model's devices list, for example 'edgetpu:pci:1'.
             */
            device: string;
            /**
             * Unit label
             * @description How to identify this unit among others of the same kind, for example 'PCIe 1'.
             */
            label: string;
        };
        /** HTTPValidationError */
        HTTPValidationError: {
            /** Detail */
            detail?: components["schemas"]["ValidationError"][];
        };
        /**
         * HwaccelFamily
         * @description A kind of hardware decoding, and the presets that drive it.
         */
        HwaccelFamily: {
            /**
             * Family key
             * @description Stable identifier for this kind of hardware decoding.
             */
            key: string;
            /**
             * Presets
             * @description The ffmpeg preset for each codec this family decodes, or a single 'any' preset when it decodes every codec.
             */
            presets: {
                [key: string]: string;
            };
        };
        /**
         * HwaccelRecommendation
         * @description The hardware decoding this system can do.
         */
        HwaccelRecommendation: {
            /**
             * Available families
             * @description Every family this system's hardware can use, best first.
             */
            available?: components["schemas"]["HwaccelFamily"][];
            /**
             * Recommended family
             * @description Key of the family that fits this system best, or an empty string when none does.
             */
            recommended: string;
        };
        /** Last24HoursReview */
        Last24HoursReview: {
            /** Reviewed Alert */
            reviewed_alert: number;
            /** Reviewed Detection */
            reviewed_detection: number;
            /** Total Alert */
            total_alert: number;
            /** Total Detection */
            total_detection: number;
        };
        /** MediaSyncBody */
        MediaSyncBody: {
            /**
             * Dry Run
             * @description If True, only report orphans without deleting them
             * @default true
             */
            dry_run: boolean;
            /**
             * Force
             * @description If True, bypass safety threshold checks
             * @default false
             */
            force: boolean;
            /**
             * Media Types
             * @description Types of media to sync: 'all', 'event_snapshots', 'event_thumbnails', 'review_thumbnails', 'previews', 'exports', 'recordings'
             * @default [
             *       "all"
             *     ]
             */
            media_types: string[];
            /**
             * Verbose
             * @description If True, write full orphan file list to disk
             * @default false
             */
            verbose: boolean;
        };
        /**
         * MotionSearchMetricsResponse
         * @description Metrics collected during motion search execution.
         */
        MotionSearchMetricsResponse: {
            /**
             * Fallback Full Range Segments
             * @default 0
             */
            fallback_full_range_segments: number;
            /**
             * Frames Decoded
             * @default 0
             */
            frames_decoded: number;
            /**
             * Heatmap Roi Skip Segments
             * @default 0
             */
            heatmap_roi_skip_segments: number;
            /**
             * Metadata Inactive Segments
             * @default 0
             */
            metadata_inactive_segments: number;
            /**
             * Segments Processed
             * @default 0
             */
            segments_processed: number;
            /**
             * Segments Scanned
             * @default 0
             */
            segments_scanned: number;
            /**
             * Segments With Errors
             * @default 0
             */
            segments_with_errors: number;
            /**
             * Wall Time Seconds
             * @default 0
             */
            wall_time_seconds: number;
        };
        /**
         * MotionSearchRequest
         * @description Request body for motion search.
         */
        MotionSearchRequest: {
            /**
             * End Time
             * @description End timestamp for the search range
             */
            end_time: number;
            /**
             * Max Results
             * @description Maximum number of search results to return
             * @default 25
             */
            max_results: number;
            /**
             * Min Area
             * @description Minimum change area as a percentage of the ROI
             * @default 5
             */
            min_area: number;
            /**
             * Parallel
             * @description Enable parallel scanning across segments
             * @default false
             */
            parallel: boolean;
            /**
             * Polygon Points
             * @description List of [x, y] normalized coordinates (0-1) defining the ROI polygon
             */
            polygon_points: number[][];
            /**
             * Start Time
             * @description Start timestamp for the search range
             */
            start_time: number;
            /**
             * Threshold
             * @description Pixel difference threshold (1-255)
             * @default 30
             */
            threshold: number;
        };
        /**
         * MotionSearchResult
         * @description A single search result with timestamp and change info.
         */
        MotionSearchResult: {
            /**
             * Change Percentage
             * @description Percentage of ROI area that changed
             */
            change_percentage: number;
            /**
             * Timestamp
             * @description Timestamp where change was detected
             */
            timestamp: number;
        };
        /**
         * MotionSearchStartResponse
         * @description Response when motion search job starts.
         */
        MotionSearchStartResponse: {
            /** Job Id */
            job_id: string;
            /** Message */
            message: string;
            /** Success */
            success: boolean;
        };
        /**
         * MotionSearchStatusResponse
         * @description Response containing job status and results.
         */
        MotionSearchStatusResponse: {
            /** Error Message */
            error_message?: string | null;
            /** Message */
            message: string;
            metrics?: components["schemas"]["MotionSearchMetricsResponse"] | null;
            /** Progress */
            progress?: number | null;
            /** Results */
            results?: components["schemas"]["MotionSearchResult"][] | null;
            /** Scanning Timestamp */
            scanning_timestamp?: number | null;
            /** Status */
            status: string;
            /** Success */
            success: boolean;
            /** Total Frames Processed */
            total_frames_processed?: number | null;
        };
        /**
         * PlaybackSourceEnum
         * @enum {string}
         */
        PlaybackSourceEnum: "recordings" | "preview";
        /**
         * PreviewModel
         * @description Model representing a single preview clip.
         */
        PreviewModel: {
            /**
             * Camera
             * @description Camera name for this preview
             */
            camera: string;
            /**
             * End
             * @description Unix timestamp when the preview ends
             */
            end: number;
            /**
             * Src
             * @description Path to the preview video file
             */
            src: string;
            /**
             * Start
             * @description Unix timestamp when the preview starts
             */
            start: number;
            /**
             * Type
             * @description MIME type of the preview video (video/mp4)
             */
            type: string;
        };
        /** ProfileResponse */
        ProfileResponse: {
            /**
             * Allowed Cameras
             * @description Cameras this user may see; every camera for full access
             */
            allowed_cameras: string[];
            /** Role */
            role: string;
            /** Username */
            username: string;
        };
        /**
         * RegenerateDescriptionEnum
         * @enum {string}
         */
        RegenerateDescriptionEnum: "thumbnails" | "snapshot";
        /** RemoteAccessLinkBody */
        RemoteAccessLinkBody: {
            /** Name */
            name?: string | null;
        };
        /** RenameFaceBody */
        RenameFaceBody: {
            /**
             * New Name
             * @description New name for the face
             */
            new_name: string;
        };
        /** ReviewActivityMotionResponse */
        ReviewActivityMotionResponse: {
            /** Camera */
            camera: string;
            /** Motion */
            motion: number;
            /** Start Time */
            start_time: number;
        };
        /**
         * ReviewData
         * @description What a review item contains.
         *
         *     Items saved by older versions lack the keys added since, so those are
         *     optional.
         */
        ReviewData: {
            /**
             * Audio
             * @description Audio labels heard
             */
            audio: string[];
            /** Classification State Changes */
            classification_state_changes?: {
                [key: string]: unknown;
            }[] | null;
            /**
             * Detections
             * @description Ids of the tracked objects
             */
            detections: string[];
            /**
             * Metadata
             * @description Generative AI description, once generated
             */
            metadata?: {
                [key: string]: unknown;
            } | null;
            /**
             * Objects
             * @description Labels of the tracked objects
             */
            objects: string[];
            /** Sub Labels */
            sub_labels?: string[] | null;
            /**
             * Thumb Time
             * @description Unix time of the frame used as the thumbnail
             */
            thumb_time?: number | null;
            /** Verified Objects */
            verified_objects?: string[] | null;
            /** Zones */
            zones: string[];
        };
        /** ReviewModifyMultipleBody */
        ReviewModifyMultipleBody: {
            /** Ids */
            ids: string[];
            /**
             * Reviewed
             * @default true
             */
            reviewed: boolean;
        };
        /** ReviewSegmentResponse */
        ReviewSegmentResponse: {
            /** Camera */
            camera: string;
            data: components["schemas"]["ReviewData"];
            /**
             * End Time
             * @description Unix time; null while ongoing
             */
            end_time: number | null;
            /** Id */
            id: string;
            severity: components["schemas"]["SeverityEnum"];
            /**
             * Start Time
             * @description Unix time
             */
            start_time: number;
            /** Thumb Path */
            thumb_path: string;
        };
        /** ReviewSegmentWithStatusResponse */
        ReviewSegmentWithStatusResponse: {
            /** Camera */
            camera: string;
            data: components["schemas"]["ReviewData"];
            /**
             * End Time
             * @description Unix time; null while ongoing
             */
            end_time: number | null;
            /**
             * Has Been Reviewed
             * @description Whether the requesting user marked the item reviewed
             */
            has_been_reviewed: boolean;
            /** Id */
            id: string;
            severity: components["schemas"]["SeverityEnum"];
            /**
             * Start Time
             * @description Unix time
             */
            start_time: number;
            /** Thumb Path */
            thumb_path: string;
        };
        /** ReviewSummaryResponse */
        ReviewSummaryResponse: {
            last24Hours: components["schemas"]["Last24HoursReview"];
            /** Root */
            root: {
                [key: string]: components["schemas"]["DayReview"];
            };
        };
        /** ServerInfoResponse */
        ServerInfoResponse: {
            /**
             * Api Min Version
             * @description Oldest API version an app may use with this server
             */
            api_min_version: number;
            /**
             * Api Version
             * @description Version of the API this server speaks
             */
            api_version: number;
            /**
             * Auth Enabled
             * @description Whether apps must sign in
             */
            auth_enabled: boolean;
        };
        /**
         * SeverityEnum
         * @enum {string}
         */
        SeverityEnum: "alert" | "detection";
        /**
         * StartExportResponse
         * @description Response model for starting an export.
         */
        StartExportResponse: {
            /**
             * Export Id
             * @description The export ID if successfully started
             */
            export_id?: string | null;
            /**
             * Message
             * @description Status or error message
             */
            message: string;
            /**
             * Status
             * @description Queue status for the export job
             */
            status?: string | null;
            /**
             * Success
             * @description Whether the export was started successfully
             */
            success: boolean;
        };
        /** SubmitPlusBody */
        SubmitPlusBody: {
            /**
             * Include Annotation
             * @default 1
             */
            include_annotation: number;
        };
        /**
         * ToolExecuteRequest
         * @description Request model for tool execution.
         */
        ToolExecuteRequest: {
            /** Arguments */
            arguments: {
                [key: string]: unknown;
            };
            /** Tool Name */
            tool_name: string;
        };
        /** TriggerEmbeddingBody */
        TriggerEmbeddingBody: {
            /** Data */
            data: string;
            /**
             * Threshold
             * @default 0.5
             */
            threshold: number;
            type: components["schemas"]["TriggerType"];
        };
        /**
         * TriggerType
         * @enum {string}
         */
        TriggerType: "thumbnail" | "description";
        /** ValidationError */
        ValidationError: {
            /** Context */
            ctx?: Record<string, never>;
            /** Input */
            input?: unknown;
            /** Location */
            loc: (string | number)[];
            /** Message */
            msg: string;
            /** Error Type */
            type: string;
        };
        /**
         * VLMMonitorRequest
         * @description Request model for starting a VLM watch job.
         */
        VLMMonitorRequest: {
            /** Camera */
            camera: string;
            /** Condition */
            condition: string;
            /**
             * Labels
             * @default []
             */
            labels: string[];
            /**
             * Max Duration Minutes
             * @default 60
             */
            max_duration_minutes: number;
            /**
             * Zones
             * @default []
             */
            zones: string[];
        };
        /**
         * VodStreamPreference
         * @description Stream pin for the path-segment VOD route.
         *
         *     nginx-vod derives its mapping fetch URI from the playlist URL path
         *     (query params are dropped), so the preference must be a path segment.
         * @enum {string}
         */
        VodStreamPreference: "main" | "sub";
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    is_healthy__get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
        };
    };
    mjpeg_feed__camera_name__get: {
        parameters: {
            query?: {
                bbox?: number | null;
                fps?: number;
                height?: number;
                mask?: number | null;
                motion?: number | null;
                regions?: number | null;
                timestamp?: number | null;
                zones?: number | null;
            };
            header?: never;
            path: {
                camera_name: string | null;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    label_thumbnail__camera_name___label__best_jpg_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                label: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    label_clip__camera_name___label__clip_mp4_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                label: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    label_snapshot__camera_name___label__snapshot_jpg_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                label: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    label_thumbnail__camera_name___label__thumbnail_jpg_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                label: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    grid_snapshot__camera_name__grid_jpg_get: {
        parameters: {
            query?: {
                color?: string;
                font_scale?: number;
            };
            header?: never;
            path: {
                camera_name: string | null;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    latest_frame__camera_name__latest__extension__get: {
        parameters: {
            query?: {
                bbox?: number | null;
                height?: number | null;
                mask?: number | null;
                motion?: number | null;
                paths?: number | null;
                quality?: number | null;
                regions?: number | null;
                store?: number | null;
                timestamp?: number | null;
                zones?: number | null;
            };
            header?: never;
            path: {
                camera_name: string | null;
                extension: components["schemas"]["Extension"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    submit_recording_snapshot_to_plus__camera_name__plus__frame_time__post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                frame_time: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    camera_ptz_info__camera_name__ptz_info_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    recordings__camera_name__recordings_get: {
        parameters: {
            query?: {
                after?: number | null;
                before?: number | null;
            };
            header?: never;
            path: {
                camera_name: string | null;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_snapshot_from_recording__camera_name__recordings__frame_time__snapshot__format__get: {
        parameters: {
            query?: {
                height?: number;
            };
            header?: never;
            path: {
                camera_name: string | null;
                format: "png" | "jpg";
                frame_time: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    recordings_coverage__camera_name__recordings_coverage_get: {
        parameters: {
            query: {
                after: number;
                before: number;
                timelines?: boolean;
            };
            header?: never;
            path: {
                camera_name: string | null;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    recordings_summary__camera_name__recordings_summary_get: {
        parameters: {
            query?: {
                timezone?: string;
            };
            header?: never;
            path: {
                camera_name: string | null;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    clear_region_grid__camera_name__region_grid_delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    start_motion_search__camera_name__search_motion_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MotionSearchRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MotionSearchStartResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_motion_search_status_endpoint__camera_name__search_motion__job_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                job_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MotionSearchStatusResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    cancel_motion_search_endpoint__camera_name__search_motion__job_id__cancel_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                job_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    recording_clip__camera_name__start__start_ts__end__end_ts__clip_mp4_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                end_ts: number;
                start_ts: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_get: {
        parameters: {
            query?: {
                /** @description Max cache age in seconds. Default 30 days in seconds. */
                max_cache_age?: number;
            };
            header?: never;
            path: {
                camera_name: string | null;
                end_ts: number;
                start_ts: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_get: {
        parameters: {
            query?: {
                /** @description Max cache age in seconds. Default 7 days in seconds. */
                max_cache_age?: number;
            };
            header?: never;
            path: {
                camera_name: string | null;
                end_ts: number;
                start_ts: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_audio_labels_audio_labels_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    transcribe_audio_audio_transcribe_put: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AudioTranscriptionBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    auth_auth_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Authentication Accepted (no response body) */
            202: {
                headers: {
                    /** @description Resolved role (e.g., admin, viewer, or custom) */
                    "remote-role"?: string;
                    /** @description Authenticated username or "viewer" in proxy-only mode */
                    "remote-user"?: string;
                    /** @description May include refreshed JWT cookie when applicable */
                    "Set-Cookie"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Authentication Failed */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Access Denied (proxy user resolved to a default role of 'none') */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    first_time_login_auth_first_time_login_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    list_app_sessions_auth_sessions_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppSessionResponse"][];
                };
            };
        };
    };
    remove_app_session_auth_sessions__session_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                session_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description No such app session */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    app_sign_in_auth_token_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppTokenPasswordBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppTokenResponse"];
                };
            };
            /** @description Wrong username or password */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication is disabled */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    app_refresh_auth_token_refresh_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppTokenRefreshBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppTokenResponse"];
                };
            };
            /** @description The app has to sign in again */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Authentication is disabled */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    camera_set_camera__camera_name__set__feature__put: {
        parameters: {
            query?: {
                sub_command?: string | null;
            };
            header?: never;
            path: {
                camera_name: string;
                feature: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CameraSetBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    camera_set_camera__camera_name__set__feature___sub_command__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string;
                feature: string;
                sub_command: string | null;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CameraSetBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_camera_cameras__camera_name__delete: {
        parameters: {
            query?: {
                delete_exports?: boolean;
            };
            header?: never;
            path: {
                camera_name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_export_cases_cases_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportCaseModel"][];
                };
            };
        };
    };
    create_export_case_cases_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportCaseCreateBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportCaseModel"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_export_case_cases__case_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                case_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportCaseModel"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_export_case_cases__case_id__delete: {
        parameters: {
            query?: {
                delete_exports?: boolean;
            };
            header?: never;
            path: {
                case_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_export_case_cases__case_id__patch: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                case_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportCaseUpdateBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    download_export_case_cases__case_id__download_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                case_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    categorized_object_names_categorized_object_names_get: {
        parameters: {
            query?: {
                object_type?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    chat_completion_chat_completion_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChatCompletionRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    execute_tool_chat_execute_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ToolExecuteRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_tools_chat_tools_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    delete_classification_model_classification__name__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_classification_dataset_classification__name__dataset_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_classification_category_classification__name__dataset__category__create_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                category: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_classification_dataset_images_classification__name__dataset__category__delete_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                category: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reclassify_classification_image_classification__name__dataset__category__reclassify_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                category: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    rename_classification_category_classification__name__dataset__old_category__rename_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
                old_category: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    categorize_classification_image_classification__name__dataset_categorize_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_classification_images_classification__name__train_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    train_configured_model_classification__name__train_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_classification_train_images_classification__name__train_delete_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_custom_attributes_classification_attributes_get: {
        parameters: {
            query?: {
                group_by_model?: boolean;
                object_type?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    generate_object_examples_classification_generate_examples_object_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GenerateObjectExamplesBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    generate_state_examples_classification_generate_examples_state_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GenerateStateExamplesBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    config_config_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    config_raw_config_raw_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    config_raw_paths_config_raw_paths_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    config_save_config_save_post: {
        parameters: {
            query: {
                save_option: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "text/plain": unknown;
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    config_schema_config_schema_json_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    config_set_config_set_put: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppConfigSetBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    start_debug_replay_debug_replay_start_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DebugReplayStartBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DebugReplayStartResponse"];
                };
            };
            /** @description Invalid camera or time range */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description No recordings in the requested time range */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description A replay session is already active */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    start_debug_replay_from_export_debug_replay_start_from_export_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DebugReplayStartFromExportBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DebugReplayStartResponse"];
                };
            };
            /** @description Invalid export, time range, or no recordings */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Export not found */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description A replay session is already active */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_debug_replay_status_debug_replay_status_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DebugReplayStatusResponse"];
                };
            };
        };
    };
    stop_debug_replay_debug_replay_stop_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DebugReplayStopResponse"];
                };
            };
        };
    };
    generate_description_embedding_description_generate_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EventsDescriptionBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    event_ids_event_ids_get: {
        parameters: {
            query: {
                ids: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EventResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    events_events_get: {
        parameters: {
            query?: {
                after?: number | null;
                attributes?: string | null;
                before?: number | null;
                camera?: string | null;
                cameras?: string | null;
                event_id?: string | null;
                favorites?: number | null;
                has_clip?: number | null;
                has_snapshot?: number | null;
                in_progress?: number | null;
                include_thumbnails?: number | null;
                is_submitted?: number | null;
                label?: string | null;
                labels?: string | null;
                limit?: number | null;
                max_length?: number | null;
                max_score?: number | null;
                max_speed?: number | null;
                min_length?: number | null;
                min_score?: number | null;
                min_speed?: number | null;
                offset?: number | null;
                recognized_license_plate?: string | null;
                sort?: string | null;
                sub_label?: string | null;
                sub_labels?: string | null;
                time_range?: string | null;
                timezone?: string | null;
                zone?: string | null;
                zones?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EventResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_events_events__delete: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EventsDeleteBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EventMultiDeleteResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_event_events__camera_name___label__create_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string;
                label: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["EventsCreateBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EventCreateResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    event_events__event_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EventResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_event_events__event_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_attributes_events__event_id__attributes_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EventsAttributesBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    event_clip_events__event_id__clip_mp4_get: {
        parameters: {
            query?: {
                /** @description Padding to apply to clip. */
                padding?: number;
            };
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_description_events__event_id__description_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EventsDescriptionBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    regenerate_description_events__event_id__description_regenerate_put: {
        parameters: {
            query?: {
                force?: boolean | null;
                source?: components["schemas"]["RegenerateDescriptionEnum"] | null;
            };
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    end_event_events__event_id__end_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EventsEndBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    false_positive_events__event_id__false_positive_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EventUploadPlusResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    send_to_plus_events__event_id__plus_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["SubmitPlusBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EventUploadPlusResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    event_preview_events__event_id__preview_gif_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_plate_events__event_id__recognized_license_plate_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EventsLPRBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_retain_events__event_id__retain_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_retain_events__event_id__retain_delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    event_snapshot_clean_events__event_id__snapshot_clean_webp_get: {
        parameters: {
            query?: {
                download?: boolean;
            };
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    event_snapshot_events__event_id__snapshot_jpg_get: {
        parameters: {
            query?: {
                bbox?: number | null;
                crop?: number | null;
                download?: boolean | null;
                height?: number | null;
                quality?: number | null;
                timestamp?: number | null;
            };
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_sub_label_events__event_id__sub_label_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EventsSubLabelBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    event_thumbnail_events__event_id__thumbnail__extension__get: {
        parameters: {
            query?: {
                format?: "ios" | "android";
                /** @description Max cache age in seconds. Default 30 days in seconds. */
                max_cache_age?: number;
            };
            header?: never;
            path: {
                event_id: string;
                extension: components["schemas"]["Extension"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    events_explore_events_explore_get: {
        parameters: {
            query?: {
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["EventResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    events_search_events_search_get: {
        parameters: {
            query?: {
                after?: number | null;
                attributes?: string | null;
                before?: number | null;
                cameras?: string | null;
                event_id?: string | null;
                has_clip?: boolean | null;
                has_snapshot?: boolean | null;
                include_thumbnails?: number | null;
                is_submitted?: boolean | null;
                labels?: string | null;
                limit?: number | null;
                max_score?: number | null;
                max_speed?: number | null;
                min_score?: number | null;
                min_speed?: number | null;
                offset?: number | null;
                query?: string | null;
                recognized_license_plate?: string | null;
                search_type?: string | null;
                sort?: string | null;
                sub_labels?: string | null;
                time_range?: string | null;
                timezone?: string | null;
                zones?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    events_summary_events_summary_get: {
        parameters: {
            query?: {
                has_clip?: number | null;
                has_snapshot?: number | null;
                timezone?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    export_recording_export__camera_name__start__start_time__end__end_time__post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                end_time: number;
                start_time: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportRecordingsBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StartExportResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    export_rename_export__event_id__rename_patch: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportRenameBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    export_recording_custom_export_custom__camera_name__start__start_time__end__end_time__post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                end_time: number;
                start_time: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportRecordingsCustomBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StartExportResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_exports_exports_get: {
        parameters: {
            query?: {
                cameras?: string | null;
                end_date?: number | null;
                export_case_id?: string | null;
                start_date?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportModel"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_export_exports__export_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                export_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportModel"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    export_recordings_batch_exports_batch_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchExportBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BatchExportResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_delete_exports_exports_delete_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportBulkDeleteBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    bulk_reassign_exports_exports_reassign_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportBulkReassignBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_faces_faces_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FacesResponse"];
                };
            };
        };
    };
    create_face_faces__name__create_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    deregister_faces_faces__name__delete_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DeleteFaceImagesBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reclassify_face_image_faces__name__reclassify_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    register_face_faces__name__register_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Body_register_face_faces__name__register_post"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    rename_face_faces__old_name__rename_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                old_name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RenameFaceBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    recognize_face_faces_recognize_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Body_recognize_face_faces_recognize_post"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FaceRecognitionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reclassify_face_faces_reprocess_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    train_face_faces_train__name__classify_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                name: string;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    ffmpeg_presets_ffmpeg_presets_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    ffprobe_ffprobe_get: {
        parameters: {
            query?: {
                detailed?: boolean;
                paths?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    ffprobe_snapshot_ffprobe_snapshot_get: {
        parameters: {
            query?: {
                timeout?: number;
                url?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    genai_models_genai_models_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    genai_probe_genai_probe_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GenAIProbeBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    genai_roles_genai_roles_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    go2rtc_streams_go2rtc_streams_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    go2rtc_camera_stream_go2rtc_streams__stream_name__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                stream_name: string | null;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    go2rtc_add_stream_go2rtc_streams__stream_name__put: {
        parameters: {
            query?: {
                src?: string;
            };
            header?: never;
            path: {
                stream_name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    go2rtc_delete_stream_go2rtc_streams__stream_name__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                stream_name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    go2rtc_stream_bitrate_go2rtc_streams__stream_name__bitrate_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                stream_name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    hwaccel_recommendation_hardware_hwaccel_get: {
        parameters: {
            query?: {
                codecs?: string | null;
                detector?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HwaccelRecommendation"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    probe_hardware_hardware_probe_get: {
        parameters: {
            query?: {
                refresh?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DetectionHardware"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    server_info_info_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServerInfoResponse"];
                };
            };
        };
    };
    get_active_export_jobs_jobs_export_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportJobModel"][];
                };
            };
        };
    };
    get_export_job_status_jobs_export__export_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                export_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportJobModel"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    keyframe_analysis_keyframe_analysis_get: {
        parameters: {
            query?: {
                camera?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_labels_labels_get: {
        parameters: {
            query?: {
                camera?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    login_login_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppPostLoginBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    logout_logout_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    logs_logs__service__get: {
        parameters: {
            query?: {
                download?: string | null;
                end?: number | null;
                start?: number | null;
                stream?: boolean | null;
            };
            header?: never;
            path: {
                service: "frigate" | "nginx" | "go2rtc";
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reprocess_license_plate_lpr_reprocess_put: {
        parameters: {
            query: {
                event_id: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    sync_media_media_sync_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MediaSyncBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_media_sync_current_media_sync_current_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_media_sync_status_media_sync_status__job_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                job_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    metrics_metrics_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_notices_notices_get: {
        parameters: {
            query?: {
                include_hidden?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    acknowledge_notice_notices__notice_id__acknowledge_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                notice_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    unhide_notice_notices__notice_id__hidden_delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                notice_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    mute_notice_notices__notice_id__mute_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                notice_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    unhide_all_notices_notices_hidden_delete: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_muted_checks_notices_muted_checks_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_notice_stats_notices_stats_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_vapid_pub_key_notifications_pubkey_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    register_notifications_notifications_register_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    nvinfo_nvinfo_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    onvif_probe_onvif_probe_get: {
        parameters: {
            query?: {
                auth_type?: string;
                host?: string;
                password?: string;
                port?: number;
                test?: boolean;
                username?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    plusModels_plus_models_get: {
        parameters: {
            query?: {
                filterByCurrentModelDetector?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_ts_preview__camera_name__start__start_ts__end__end_ts__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string;
                end_ts: number;
                start_ts: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PreviewModel"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_preview_frames_from_cache_preview__camera_name__start__start_ts__end__end_ts__frames_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                end_ts: number;
                start_ts: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": string[];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_thumbnail_preview__file_name__thumbnail_jpg_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                file_name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_thumbnail_preview__file_name__thumbnail_webp_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                file_name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_hour_preview__year_month___day___hour___camera_name___tz_name__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string;
                day: number;
                hour: number;
                tz_name: string;
                year_month: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PreviewModel"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    profile_profile_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProfileResponse"];
                };
            };
        };
    };
    get_active_profile_profile_active_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_profiles_profiles_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    get_recognized_license_plates_recognized_license_plates_get: {
        parameters: {
            query?: {
                split_joined?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_recordings_recordings_start__start__end__end__delete: {
        parameters: {
            query?: {
                cameras?: string | null;
                keep?: string | null;
            };
            header?: never;
            path: {
                /** @description End timestamp (unix) */
                end: number;
                /** @description Start timestamp (unix) */
                start: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_recordings_storage_usage_recordings_storage_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    all_recordings_summary_recordings_summary_get: {
        parameters: {
            query?: {
                cameras?: string | null;
                timezone?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    no_recordings_recordings_unavailable_get: {
        parameters: {
            query?: {
                after?: number;
                before?: number;
                cameras?: string;
                scale?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    }[];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reindex_embeddings_reindex_put: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
        };
    };
    get_remote_access_remote_access_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    unlink_connect_remote_access_connect_delete: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    start_connect_link_remote_access_connect_link_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RemoteAccessLinkBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    cancel_connect_link_remote_access_connect_link_delete: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    disable_tailscale_remote_access_tailscale_disable_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    enable_tailscale_remote_access_tailscale_enable_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    logout_tailscale_remote_access_tailscale_logout_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    reolink_detect_reolink_detect_get: {
        parameters: {
            query?: {
                host?: string;
                password?: string;
                username?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    restart_restart_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    review_review_get: {
        parameters: {
            query?: {
                after?: number;
                before?: number;
                cameras?: string;
                labels?: string;
                limit?: number;
                reviewed?: number;
                severity?: components["schemas"]["SeverityEnum"];
                zones?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReviewSegmentWithStatusResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    review_ids_review_ids_get: {
        parameters: {
            query: {
                ids: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReviewSegmentResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    review_preview_review__event_id__preview_get: {
        parameters: {
            query?: {
                format?: "gif" | "mp4";
            };
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_review_review__review_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                review_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReviewSegmentResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    review_clip_review__review_id__clip_mp4_get: {
        parameters: {
            query?: {
                /** @description Padding to apply to clip. */
                padding?: number;
            };
            header?: never;
            path: {
                review_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    regenerate_review_description_review__review_id__regenerate_description_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                review_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_not_reviewed_review__review_id__viewed_delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                review_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    motion_activity_review_activity_motion_get: {
        parameters: {
            query?: {
                after?: number;
                before?: number;
                cameras?: string;
                scale?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReviewActivityMotionResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_review_from_event_review_event__event_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReviewSegmentResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    generate_review_summary_review_summarize_start__start_ts__end__end_ts__post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                end_ts: number;
                start_ts: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    review_summary_review_summary_get: {
        parameters: {
            query?: {
                cameras?: string;
                labels?: string;
                timezone?: string;
                zones?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReviewSummaryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_reviews_reviews_delete_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReviewModifyMultipleBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    set_multiple_reviewed_reviews_viewed_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReviewModifyMultipleBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["GenericResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    stats_stats_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    stats_history_stats_history_get: {
        parameters: {
            query?: {
                keys?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_sub_labels_sub_labels_get: {
        parameters: {
            query?: {
                split_joined?: number | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    timeline_timeline_get: {
        parameters: {
            query?: {
                camera?: string;
                limit?: number;
                source_id?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    hourly_timeline_timeline_hourly_get: {
        parameters: {
            query?: {
                after?: number | null;
                before?: number | null;
                cameras?: string | null;
                labels?: string | null;
                limit?: number | null;
                timezone?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_trigger_embedding_trigger_embedding_post: {
        parameters: {
            query: {
                camera_name: string;
                name: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TriggerEmbeddingBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_trigger_embedding_trigger_embedding__camera_name___name__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TriggerEmbeddingBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_trigger_embedding_trigger_embedding__camera_name___name__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string;
                name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_triggers_status_triggers_status__camera_name__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: unknown;
                    };
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_users_users_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    create_user_users_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppPostUsersBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_user_users__username__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_password_users__username__password_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppPutPasswordBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_role_users__username__role_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                username: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AppPutRoleBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    vainfo_vainfo_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    version_version_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
        };
    };
    get_vlm_monitor_vlm_monitor_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    start_vlm_monitor_vlm_monitor_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VLMMonitorRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    cancel_vlm_monitor_vlm_monitor_delete: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
        };
    };
    vod_ts_stream_vod__camera_name___stream__start__start_ts__end__end_ts__get: {
        parameters: {
            query?: {
                force_discontinuity?: boolean;
            };
            header?: never;
            path: {
                camera_name: string | null;
                end_ts: number;
                start_ts: number;
                stream: components["schemas"]["VodStreamPreference"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    vod_ts_vod__camera_name__start__start_ts__end__end_ts__get: {
        parameters: {
            query?: {
                force_discontinuity?: boolean;
            };
            header?: never;
            path: {
                camera_name: string | null;
                end_ts: number;
                start_ts: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    vod_hour_no_timezone_vod__year_month___day___hour___camera_name__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                day: number;
                hour: number;
                year_month: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    vod_hour_vod__year_month___day___hour___camera_name___tz_name__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                day: number;
                hour: number;
                tz_name: string;
                year_month: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    vod_clip_vod_clip__camera_name__start__start_ts__end__end_ts__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                camera_name: string | null;
                end_ts: number;
                start_ts: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    vod_event_vod_event__event_id__get: {
        parameters: {
            query?: {
                /** @description Padding to apply to the vod. */
                padding?: number;
            };
            header?: never;
            path: {
                event_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
}
