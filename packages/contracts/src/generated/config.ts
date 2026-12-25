/* Generated from schema/frigate-config.schema.json by packages/contracts/scripts/generate.ts. Do not edit. */

export type EnrichmentsDeviceEnum = "GPU" | "CPU";
export type AudioTranscriptionModelEnum = "whisper";
export type ModelSizeEnum = "small" | "large";
export type BirdseyeModeEnum = "continuous" | "motion" | "all_objects" | "alerts" | "detections";
export type CameraRoleEnum = "audio" | "record" | "record_sub" | "detect";
export type ZoomingModeEnum = "disabled" | "absolute" | "relative";
export type RetainModeEnum = "all" | "motion" | "active_objects";
export type ChaptersEnum = "none" | "recording_segments" | "review_items";
export type RecordQualityEnum = "very_low" | "low" | "medium" | "high" | "very_high";
/**
 * How review frames are presented to the GenAI provider.
 */
export type ReviewFrameModeEnum = "frames" | "annotated_frames";
/**
 * Image source options for GenAI Review.
 */
export type ImageSourceEnum = "preview" | "recordings";
/**
 * Writing style presets for GenAI review descriptions.
 */
export type ReviewResponseStyleEnum = "default" | "natural" | "concise" | "detailed";
export type TriggerAction = "notification" | "sub_label" | "attribute";
export type TriggerType = "thumbnail" | "description";
export type TimestampEffectEnum = "solid" | "shadow";
export type TimestampPositionEnum = "tl" | "tr" | "bl" | "br";
export type CameraTypeEnum = "generic" | "lpr";
export type ObjectClassificationType = "sub_label" | "attribute";
export type GenAIProviderEnum = "openai" | "azure_openai" | "gemini" | "ollama" | "llamacpp";
export type GenAIRoleEnum = "chat" | "descriptions" | "embeddings" | "transcribe";
export type LogLevel = "debug" | "info" | "warning" | "error" | "critical";
export type InputDTypeEnum = "float" | "float_denorm" | "int";
export type PixelFormatEnum = "rgb" | "bgr" | "yuv";
export type InputTensorEnum = "nchw" | "nhwc" | "hwnc" | "hwcn";
export type ModelTypeEnum = "dfine" | "rfdetr" | "ssd" | "yolox" | "yolonas" | "yolo-generic";
export type SemanticSearchModelEnum = "jinav1" | "jinav2";
export type TimeFormatEnum = "browser" | "12hour" | "24hour";
export type UnitSystemEnum = "imperial" | "metric";

export interface FrigateConfig {
  /**
   * Settings for audio-based event detection for all cameras; can be overridden per-camera.
   */
  audio: AudioConfig;
  /**
   * Settings for live and speech audio transcription used for events and live captions.
   */
  audio_transcription: AudioTranscriptionConfig;
  /**
   * Authentication and session-related settings including cookie and rate limit options.
   */
  auth: AuthConfig;
  /**
   * Settings for the Birdseye composite view that composes multiple camera feeds into a single layout.
   */
  birdseye: BirdseyeConfig;
  /**
   * Configuration for named camera groups used to organize cameras in the UI.
   */
  camera_groups: {
    [k: string]: CameraGroupConfig;
  };
  /**
   * Cameras
   */
  cameras: {
    [k: string]: CameraConfig;
  };
  /**
   * Settings for classification models used to refine object labels or state classification.
   */
  classification: ClassificationConfig;
  /**
   * Settings for the SQLite database used by Frigate to store tracked object and recording metadata.
   */
  database: DatabaseConfig;
  /**
   * Settings for the detection/detect role used to run object detection and initialize trackers.
   */
  detect: DetectConfig;
  /**
   * Key/value pairs of environment variables to set for the Frigate process in Home Assistant OS. Non-HAOS users must use Docker environment variable configuration instead.
   */
  environment_vars: {
    [k: string]: string;
  };
  /**
   * Settings for face detection and recognition for all cameras; can be overridden per-camera.
   */
  face_recognition: FaceRecognitionConfig;
  /**
   * FFmpeg settings including binary path, args, hwaccel options, and per-role output args.
   */
  ffmpeg: FfmpegConfig;
  /**
   * Settings for integrated generative AI providers used to generate object descriptions and review summaries.
   */
  genai: {
    [k: string]: GenAIConfig;
  };
  /**
   * Settings for the integrated go2rtc restreaming service used for live stream relaying and translation.
   */
  go2rtc: RestreamConfig;
  /**
   * Settings to control the jsmpeg live stream resolution and quality. This does not affect restreamed cameras that use go2rtc for live view.
   */
  live: CameraLiveConfig;
  /**
   * Controls default log verbosity and per-component log level overrides.
   */
  logger: LoggerConfig;
  /**
   * License plate recognition settings including detection thresholds, formatting, and known plates.
   */
  lpr: LicensePlateRecognitionConfig;
  /**
   * Object detection models and the hardware each one runs on. Cameras pick a model by matching their detect.scene against a model's scene, falling back to the 'default' model.
   */
  models: ModelConfig[];
  /**
   * Default motion detection settings applied to cameras unless overridden per-camera.
   */
  motion?: MotionConfig | null;
  /**
   * Settings for connecting and publishing telemetry, snapshots, and event details to an MQTT broker.
   */
  mqtt: MqttConfig;
  /**
   * Network-related settings such as IPv6 enablement for Frigate endpoints.
   */
  networking: NetworkingConfig;
  /**
   * Settings to enable and control notifications for all cameras; can be overridden per-camera.
   */
  notifications: NotificationConfig;
  /**
   * Object tracking defaults including which labels to track and per-object filters.
   */
  objects: ObjectConfig;
  /**
   * Named profile definitions with friendly names. Camera profiles must reference names defined here.
   */
  profiles: {
    [k: string]: ProfileDefinitionConfig;
  };
  /**
   * Settings for integrating Frigate behind a reverse proxy that passes authenticated user headers.
   */
  proxy: ProxyConfig;
  /**
   * Recording and retention settings applied to cameras unless overridden per-camera.
   */
  record: RecordConfig;
  /**
   * Settings that control alerts, detections, and GenAI review summaries used by the UI and storage.
   */
  review: ReviewConfig;
  /**
   * When enabled, start Frigate in safe mode with reduced features for troubleshooting.
   */
  safe_mode: boolean;
  /**
   * Settings for Semantic Search which builds and queries object embeddings to find similar items.
   */
  semantic_search: SemanticSearchConfig;
  /**
   * Settings for API-generated snapshots of tracked objects for all cameras; can be overridden per-camera.
   */
  snapshots: SnapshotsConfig;
  /**
   * System telemetry and stats options including GPU and network bandwidth monitoring.
   */
  telemetry: TelemetryConfig;
  /**
   * Styling options for in-feed timestamps applied to debug view and snapshots.
   */
  timestamp_style: TimestampStyleConfig;
  /**
   * TLS settings for Frigate's web endpoints (port 8971).
   */
  tls: TlsConfig;
  /**
   * User interface preferences such as timezone, time/date formatting, and units.
   */
  ui: UIConfig;
  /**
   * Numeric or string version of the active configuration to help detect migrations or format changes.
   */
  version?: string | null;
}
export interface AudioConfig {
  /**
   * Enable or disable audio event detection for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Indicates whether audio detection was originally enabled in the static config file.
   */
  enabled_in_config?: boolean | null;
  /**
   * Per-audio-type filter settings such as confidence thresholds used to reduce false positives.
   */
  filters?: {
    [k: string]: AudioFilterConfig;
  } | null;
  /**
   * Overrides or remapping entries to merge into the standard audio labelmap.
   */
  labelmap: {
    [k: string]: string;
  };
  /**
   * List of audio event types to detect (for example: bark, fire_alarm, speech, yell).
   */
  listen: string[];
  /**
   * Amount of seconds without the configured audio type before the audio event is ended.
   */
  max_not_heard: number;
  /**
   * Minimum RMS volume threshold required to run audio detection; lower values increase sensitivity (e.g., 200 high, 500 medium, 1000 low).
   */
  min_volume: number;
  /**
   * Number of threads to use for audio detection processing.
   */
  num_threads: number;
}
export interface AudioFilterConfig {
  /**
   * Minimum confidence threshold for the audio event to be counted.
   */
  threshold: number;
}
export interface AudioTranscriptionConfig {
  /**
   * Device key (CPU/GPU) to run the transcription model on. Only NVIDIA CUDA GPUs are currently supported for transcription.
   */
  device: EnrichmentsDeviceEnum & string;
  /**
   * Enable or disable automatic audio transcription for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Language code used for transcription/translation (for example 'en' for English), or 'auto' to let the model detect it. See https://whisper-api.com/docs/languages/ for supported language codes.
   */
  language: string;
  /**
   * Enable streaming live transcription for audio as it is received.
   */
  live_enabled?: boolean | null;
  /**
   * The transcription backend: 'whisper' for Frigate's built-in local models, or the name of a GenAI provider with the transcribe role.
   */
  model?: AudioTranscriptionModelEnum | string | null;
  /**
   * Model size to use for offline audio event transcription.
   */
  model_size: ModelSizeEnum & string;
}
export interface AuthConfig {
  /**
   * When true the UI may show a help link on the login page informing users how to sign in after an admin password reset.
   */
  admin_first_time_login?: boolean | null;
  /**
   * Name of the cookie used to store the JWT token for native authentication.
   */
  cookie_name: string;
  /**
   * Set the secure flag on the auth cookie; should be true when using TLS.
   */
  cookie_secure: boolean;
  /**
   * Enable native authentication for the Frigate UI.
   */
  enabled: boolean;
  /**
   * Rate limiting rules for failed login attempts to reduce brute-force attacks.
   */
  failed_login_rate_limit?: string | null;
  /**
   * Number of PBKDF2-SHA256 iterations to use when hashing user passwords.
   */
  hash_iterations: number;
  /**
   * When a session is within this many seconds of expiring, refresh it back to full length.
   */
  refresh_time: number;
  /**
   * If true, reset the admin user's password on startup and print the new password in logs.
   */
  reset_admin_password: boolean;
  /**
   * Map roles to camera lists. An empty list grants access to all cameras for the role.
   */
  roles: {
    [k: string]: string[];
  };
  /**
   * Session duration in seconds for JWT-based sessions.
   */
  session_length: number;
  /**
   * List of trusted proxy IPs used when determining client IP for rate limiting.
   */
  trusted_proxies: string[];
}
export interface BirdseyeConfig {
  /**
   * Enable or disable the Birdseye view feature.
   */
  enabled: boolean;
  /**
   * Output height (pixels) of the composed Birdseye frame.
   */
  height: number;
  /**
   * Frames-per-second to resend the last composed Birdseye frame when idle; set to 0 to disable.
   */
  idle_heartbeat_fps: number;
  /**
   * Seconds of inactivity after which a camera will stop being shown in Birdseye.
   */
  inactivity_threshold: number;
  /**
   * Layout options for the Birdseye composition.
   */
  layout: BirdseyeLayoutConfig;
  /**
   * Activity types that include cameras in Birdseye.
   */
  modes: BirdseyeModeEnum[];
  /**
   * Encoding quality for the Birdseye mpeg1 feed (1 highest quality, 31 lowest).
   */
  quality: number;
  /**
   * Re-stream the Birdseye output as an RTSP feed; enabling this will keep Birdseye running continuously.
   */
  restream: boolean;
  /**
   * Output width (pixels) of the composed Birdseye frame.
   */
  width: number;
}
export interface BirdseyeLayoutConfig {
  /**
   * Maximum number of cameras to display at once in Birdseye; shows the most recent cameras.
   */
  max_cameras?: number | null;
  /**
   * Scaling factor used by the layout calculator (range 1.0 to 5.0).
   */
  scaling_factor: number;
}
export interface CameraGroupConfig {
  /**
   * Array of camera names included in this group.
   */
  cameras: string | string[];
  /**
   * Icon used to represent the camera group in the UI.
   */
  icon: string;
  /**
   * Numeric order used to sort camera groups in the UI; larger numbers appear later.
   */
  order: number;
}
export interface CameraConfig {
  /**
   * Settings for audio-based event detection for this camera.
   */
  audio: AudioConfig;
  /**
   * Settings for live and speech audio transcription used for events and live captions.
   */
  audio_transcription: CameraAudioTranscriptionConfig;
  /**
   * How long to wait for the image with the highest confidence score.
   */
  best_image_timeout: number;
  /**
   * Settings for the Birdseye composite view that composes multiple camera feeds into a single layout.
   */
  birdseye: BirdseyeCameraConfig;
  /**
   * Settings for the detection/detect role used to run object detection and initialize trackers.
   */
  detect: DetectConfig;
  /**
   * Enabled
   */
  enabled: boolean;
  /**
   * Keep track of original state of camera.
   */
  enabled_in_config?: boolean | null;
  /**
   * Settings for face detection and recognition for this camera.
   */
  face_recognition: CameraFaceRecognitionConfig;
  /**
   * Camera stream inputs and FFmpeg options, including binary path, args, hwaccel, and per-role output args.
   */
  ffmpeg: CameraFfmpegConfig;
  /**
   * Camera friendly name used in the Frigate UI
   */
  friendly_name?: string | null;
  /**
   * Settings used by the Web UI to control live stream selection, resolution and quality.
   */
  live: CameraLiveConfig;
  /**
   * License plate recognition settings including detection thresholds, formatting, and known plates.
   */
  lpr: CameraLicensePlateRecognitionConfig;
  /**
   * Default motion detection settings for this camera.
   */
  motion?: MotionConfig;
  /**
   * MQTT image publishing settings.
   */
  mqtt: CameraMqttConfig;
  /**
   * Camera name is required
   */
  name?: string | null;
  /**
   * Settings to enable and control notifications for this camera.
   */
  notifications: NotificationConfig;
  /**
   * Object tracking defaults including which labels to track and per-object filters.
   */
  objects: ObjectConfig;
  /**
   * ONVIF connection and PTZ autotracking settings for this camera.
   */
  onvif: OnvifConfig;
  /**
   * Named config profiles with partial overrides that can be activated at runtime.
   */
  profiles: {
    [k: string]: CameraProfileConfig;
  };
  /**
   * Recording and retention settings for this camera.
   */
  record: RecordConfig;
  /**
   * Settings that control alerts, detections, and GenAI review summaries used by the UI and storage for this camera.
   */
  review: ReviewConfig;
  /**
   * Settings for semantic search which builds and queries object embeddings to find similar items.
   */
  semantic_search: CameraSemanticSearchConfig;
  /**
   * Settings for API-generated snapshots of tracked objects for this camera.
   */
  snapshots: SnapshotsConfig;
  /**
   * Styling options for timestamps applied to snapshots and Debug view.
   */
  timestamp_style: TimestampStyleConfig;
  /**
   * Camera Type
   */
  type: CameraTypeEnum & string;
  /**
   * Display ordering and visibility for this camera in the UI. Ordering affects the default dashboard. For more granular control, use camera groups.
   */
  ui: CameraUiConfig;
  /**
   * URL to visit the camera directly from system page
   */
  webui_url?: string | null;
  /**
   * Zones allow you to define a specific area of the frame so you can determine whether or not an object is within a particular area.
   */
  zones: {
    [k: string]: ZoneConfig;
  };
}
export interface CameraAudioTranscriptionConfig {
  /**
   * Enable or disable manually triggered audio event transcription.
   */
  enabled: boolean;
  enabled_in_config?: boolean | null;
  /**
   * Enable streaming live transcription for audio as it is received.
   */
  live_enabled?: boolean | null;
}
export interface BirdseyeCameraConfig {
  /**
   * Enable or disable the Birdseye view feature.
   */
  enabled: boolean;
  /**
   * Activity types that include cameras in Birdseye.
   */
  modes: BirdseyeModeEnum[];
  /**
   * Numeric position controlling the camera's ordering in the Birdseye layout.
   */
  order: number;
}
export interface DetectConfig {
  /**
   * Milliseconds to shift detect annotations to better align timeline bounding boxes with recordings; can be positive or negative.
   */
  annotation_offset: number;
  /**
   * Enable or disable object detection for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Desired frames per second to run detection on; lower values reduce CPU usage (recommended value is 5, only set higher - at most 10 - if tracking extremely fast moving objects).
   */
  fps: number;
  /**
   * Height (pixels) of frames used for the detect stream; leave empty to use the native stream resolution.
   */
  height?: number | null;
  /**
   * Number of frames without a detection before a tracked object is considered gone.
   */
  max_disappeared?: number | null;
  /**
   * Number of consecutive detection hits required before creating a tracked object. Increase to reduce false initializations. Default value is fps divided by 2.
   */
  min_initialized?: number | null;
  /**
   * The environment this camera looks at, used to pick which of the configured models runs on it. Cameras left on 'default' run the model configured with a scene of 'default'.
   */
  scene: string;
  /**
   * Settings to detect and manage objects that remain stationary for a period of time.
   */
  stationary: StationaryConfig;
  /**
   * Width (pixels) of frames used for the detect stream; leave empty to use the native stream resolution.
   */
  width?: number | null;
}
export interface StationaryConfig {
  /**
   * Use a visual classifier to detect truly stationary objects even when bounding boxes jitter.
   */
  classifier: boolean;
  /**
   * How often (in frames) to run a detection check to confirm a stationary object.
   */
  interval?: number | null;
  /**
   * Limits how long stationary objects are tracked before being discarded.
   */
  max_frames: StationaryMaxFramesConfig;
  /**
   * Number of frames with no position change required to mark an object as stationary.
   */
  threshold?: number | null;
}
export interface StationaryMaxFramesConfig {
  /**
   * Default maximum frames to track a stationary object before stopping.
   */
  default?: number | null;
  /**
   * Per-object overrides for maximum frames to track stationary objects.
   */
  objects: {
    [k: string]: number;
  };
}
export interface CameraFaceRecognitionConfig {
  /**
   * Enable or disable face recognition.
   */
  enabled: boolean;
  /**
   * Minimum area (pixels) of a detected face box required to attempt recognition.
   */
  min_area: number;
}
export interface CameraFfmpegConfig {
  /**
   * Enable HEVC tagging for better Apple player compatibility when recording H.265.
   */
  apple_compatibility: boolean;
  /**
   * Global arguments passed to FFmpeg processes.
   */
  global_args: string | string[];
  /**
   * Default GPU index used for hardware acceleration if available.
   */
  gpu: number;
  /**
   * Hardware acceleration arguments for FFmpeg. Provider-specific presets are recommended.
   */
  hwaccel_args: string | string[];
  /**
   * Input arguments applied to FFmpeg input streams.
   */
  input_args: string | string[];
  /**
   * List of input stream definitions (paths and roles) for this camera.
   */
  inputs: CameraInput[];
  /**
   * Default output arguments used for different FFmpeg roles such as detect and record.
   */
  output_args: FfmpegOutputArgsConfig;
  /**
   * Path to the FFmpeg binary to use or a version alias ("7.0" or "8.0").
   */
  path: string;
  /**
   * Seconds to wait before attempting to reconnect a camera stream after failure. Default is 10.
   */
  retry_interval: number;
}
export interface CameraInput {
  /**
   * FFmpeg global arguments for this input stream.
   */
  global_args: string | string[];
  /**
   * Hardware acceleration arguments for this input stream.
   */
  hwaccel_args: string | string[];
  /**
   * Input arguments specific to this stream.
   */
  input_args: string | string[];
  /**
   * Camera input stream URL or path.
   */
  path: string;
  /**
   * Roles for this input stream.
   */
  roles: CameraRoleEnum[];
}
export interface FfmpegOutputArgsConfig {
  /**
   * Default output arguments for detect role streams.
   */
  detect: string | string[];
  /**
   * Default output arguments for record role streams.
   */
  record: string | string[];
  /**
   * Output arguments for record_sub role streams. The record output arguments are used when this is not set.
   */
  record_sub: string | string[];
}
export interface CameraLiveConfig {
  /**
   * Height (pixels) to render the jsmpeg live stream in the Web UI; must be <= detect stream height.
   */
  height: number;
  /**
   * Encoding quality for the jsmpeg stream (1 highest, 31 lowest).
   */
  quality: number;
  /**
   * Mapping of configured stream names to restream/go2rtc names used for live playback.
   */
  streams: {
    [k: string]: string;
  };
  /**
   * Lower-quality live streams transcoded on demand by go2rtc.
   */
  transcode: LiveTranscodeConfig;
}
export interface LiveTranscodeConfig {
  /**
   * Add lower-quality live streams that go2rtc transcodes in real time while someone is watching.
   */
  enabled: boolean;
  /**
   * One transcoded stream is added per quality.
   */
  qualities: LiveTranscodeQualityConfig[];
  /**
   * go2rtc stream to transcode. Defaults to the first live stream.
   */
  source?: string | null;
}
export interface LiveTranscodeQualityConfig {
  /**
   * Target and maximum video bitrate in kbps.
   */
  bitrate: number;
  /**
   * Output height in pixels; width follows the source aspect ratio.
   */
  height: number;
}
export interface CameraLicensePlateRecognitionConfig {
  /**
   * Enable or disable LPR on this camera.
   */
  enabled: boolean;
  /**
   * Enhancement level (0-10) to apply to plate crops prior to OCR; higher values may not always improve results, levels above 5 may only work with night time plates and should be used with caution.
   */
  enhancement: number;
  /**
   * Time in seconds after which an unseen plate is expired from the tracker (for dedicated LPR cameras only).
   */
  expire_time: number;
  /**
   * Minimum plate area (pixels) required to attempt recognition.
   */
  min_area: number;
}
export interface MotionConfig {
  /**
   * Minimum contour area in pixels required for a motion contour to be counted.
   */
  contour_area?: number | null;
  /**
   * Alpha blending factor used in frame differencing for motion calculation.
   */
  delta_alpha: number;
  /**
   * Enable or disable motion detection for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Indicates whether motion detection was enabled in the original static configuration.
   */
  enabled_in_config?: boolean | null;
  /**
   * Alpha value used when blending frames for motion preprocessing.
   */
  frame_alpha: number;
  /**
   * Height in pixels to scale frames to when computing motion.
   */
  frame_height?: number | null;
  /**
   * Apply contrast improvement to frames before motion analysis to help detection.
   */
  improve_contrast: boolean;
  /**
   * Threshold to detect and ignore brief lighting spikes (lower is more sensitive, values between 0.3 and 1.0). This does not prevent motion detection entirely; it merely causes the detector to stop analyzing additional frames once the threshold is exceeded. Motion-based recordings are still created during these events.
   */
  lightning_threshold: number;
  /**
   * Ordered x,y coordinates defining the motion mask polygon used to include/exclude areas.
   */
  mask: {
    [k: string]: MotionMaskConfig | null;
  };
  /**
   * Seconds to wait after last motion before publishing an MQTT 'off' state.
   */
  mqtt_off_delay: number;
  /**
   * If set to a value between 0.0 and 1.0, and more than this fraction of the image changes in a single frame, the detector will return no motion boxes and immediately recalibrate. This can save CPU and reduce false positives during lightning, storms, etc., but may miss real events such as a PTZ camera auto‑tracking an object. The trade‑off is between dropping a few megabytes of recordings versus reviewing a couple short clips. Leave unset (None) to disable this feature.
   */
  skip_motion_threshold?: number | null;
  /**
   * Pixel difference threshold used by the motion detector; higher values reduce sensitivity (range 1-255).
   */
  threshold: number;
}
/**
 * Configuration for a single motion mask.
 */
export interface MotionMaskConfig {
  /**
   * Ordered x,y coordinates defining the motion mask polygon used to include/exclude areas.
   */
  coordinates: string | string[];
  /**
   * Enable or disable this motion mask
   */
  enabled: boolean;
  enabled_in_config?: boolean | null;
  /**
   * A friendly name for this motion mask used in the Frigate UI
   */
  friendly_name?: string | null;
  raw_coordinates: string | string[];
}
export interface CameraMqttConfig {
  /**
   * Draw bounding boxes on images published over MQTT.
   */
  bounding_box: boolean;
  /**
   * Crop images published to MQTT to the detected object's bounding box.
   */
  crop: boolean;
  /**
   * Enable publishing image snapshots for objects to MQTT topics for this camera.
   */
  enabled: boolean;
  /**
   * Height (pixels) to resize images published over MQTT.
   */
  height: number;
  /**
   * JPEG quality for images published to MQTT (0-100).
   */
  quality: number;
  /**
   * Zones that an object must enter for an MQTT image to be published.
   */
  required_zones: string[];
  /**
   * Overlay a timestamp on images published to MQTT.
   */
  timestamp: boolean;
}
export interface NotificationConfig {
  /**
   * Cooldown (seconds) between notifications to avoid spamming recipients.
   */
  cooldown: number;
  /**
   * Email address used for push notifications or required by certain notification providers.
   */
  email?: string | null;
  /**
   * Enable or disable notifications for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Indicates whether notifications were enabled in the original static configuration.
   */
  enabled_in_config?: boolean | null;
}
export interface ObjectConfig {
  /**
   * Filters applied to detected objects to reduce false positives (area, ratio, confidence).
   */
  filters: {
    [k: string]: FilterConfig;
  };
  /**
   * GenAI options for describing tracked objects and sending frames for generation.
   */
  genai: GenAIObjectConfig;
  /**
   * Mask polygon used to prevent object detection in specified areas.
   */
  mask: {
    [k: string]: ObjectMaskConfig | null;
  };
  /**
   * List of object labels to track for all cameras; can be overridden per-camera.
   */
  track: string[];
}
export interface FilterConfig {
  /**
   * Polygon coordinates defining where this filter applies within the frame.
   */
  mask: {
    [k: string]: ObjectMaskConfig | null;
  };
  /**
   * Maximum bounding box area (pixels or percentage) allowed for this object type. Can be pixels (int) or percentage (float between 0.000001 and 0.99).
   */
  max_area: number;
  /**
   * Maximum width/height ratio allowed for the bounding box to qualify.
   */
  max_ratio: number;
  /**
   * Minimum bounding box area (pixels or percentage) required for this object type. Can be pixels (int) or percentage (float between 0.000001 and 0.99).
   */
  min_area: number;
  /**
   * Minimum width/height ratio required for the bounding box to qualify.
   */
  min_ratio: number;
  /**
   * Minimum single-frame detection confidence required for the object to be counted.
   */
  min_score: number;
  /**
   * Average detection confidence threshold required for the object to be considered a true positive.
   */
  threshold: number;
}
/**
 * Configuration for a single object mask.
 */
export interface ObjectMaskConfig {
  /**
   * Ordered x,y coordinates defining the object mask polygon used to include/exclude areas.
   */
  coordinates: string | string[];
  /**
   * Enable or disable this object mask
   */
  enabled: boolean;
  enabled_in_config?: boolean | null;
  /**
   * A friendly name for this object mask used in the Frigate UI
   */
  friendly_name?: string | null;
  raw_coordinates: string | string[];
}
export interface GenAIObjectConfig {
  /**
   * Save thumbnails sent to GenAI for debugging and review.
   */
  debug_save_thumbnails: boolean;
  /**
   * Enable GenAI generation of descriptions for tracked objects by default.
   */
  enabled: boolean;
  /**
   * Indicates whether GenAI was enabled in the original static config.
   */
  enabled_in_config?: boolean | null;
  /**
   * Per-object prompts to customize GenAI outputs for specific labels.
   */
  object_prompts: {
    [k: string]: string;
  };
  /**
   * List of object labels to send to GenAI by default.
   */
  objects: string | string[];
  /**
   * Default prompt template used when generating descriptions with GenAI.
   */
  prompt: string;
  /**
   * Zones that must be entered for objects to qualify for GenAI description generation.
   */
  required_zones: string | string[];
  /**
   * Defines when frames should be sent to GenAI (on end, after updates, etc.).
   */
  send_triggers: GenAIObjectTriggerConfig;
  /**
   * Use object snapshots instead of thumbnails for GenAI description generation.
   */
  use_snapshot: boolean;
}
export interface GenAIObjectTriggerConfig {
  /**
   * Send a request to GenAI after a specified number of significant updates for the tracked object.
   */
  after_significant_updates?: number | null;
  /**
   * Send a request to GenAI when the tracked object ends.
   */
  tracked_object_end: boolean;
}
export interface OnvifConfig {
  /**
   * Automatically track moving objects and keep them centered in the frame using PTZ camera movements.
   */
  autotracking: PtzAutotrackConfig;
  /**
   * Host (and optional scheme) for the ONVIF service for this camera.
   */
  host: string;
  /**
   * Ignore time synchronization differences between camera and Frigate server for ONVIF communication.
   */
  ignore_time_mismatch: boolean;
  /**
   * Password for ONVIF authentication.
   */
  password?: string | null;
  /**
   * Port number for the ONVIF service.
   */
  port: number;
  /**
   * Specific ONVIF media profile to use for PTZ control, matched by token or name. If not set, the first profile with valid PTZ configuration is selected automatically.
   */
  profile?: string | null;
  /**
   * Skip TLS verification and disable digest auth for ONVIF (unsafe; use in safe networks only).
   */
  tls_insecure: boolean;
  /**
   * Username for ONVIF authentication; some devices require admin user for ONVIF.
   */
  user?: string | null;
}
export interface PtzAutotrackConfig {
  /**
   * Measure PTZ motor speeds on startup to improve tracking accuracy. Frigate will update config with movement_weights after calibration.
   */
  calibrate_on_startup: boolean;
  /**
   * Enable or disable automatic PTZ camera tracking of detected objects.
   */
  enabled: boolean;
  /**
   * Internal field to track whether autotracking was enabled in configuration.
   */
  enabled_in_config?: boolean | null;
  /**
   * Calibration values automatically generated by camera calibration. Do not modify manually.
   */
  movement_weights?: string | string[] | null;
  /**
   * Objects must enter one of these zones before autotracking begins.
   */
  required_zones: string[];
  /**
   * ONVIF preset name configured in camera firmware to return to after tracking ends.
   */
  return_preset: string;
  /**
   * Wait this many seconds after losing tracking before returning camera to preset position.
   */
  timeout: number;
  /**
   * List of object types that should trigger autotracking.
   */
  track: string[];
  /**
   * Control zoom level on tracked objects. Lower values keep more scene in view; higher values zoom in closer but may lose tracking. Values between 0.1 and 0.75.
   */
  zoom_factor: number;
  /**
   * Control zoom behavior: disabled (pan/tilt only), absolute (most compatible), or relative (concurrent pan/tilt/zoom).
   */
  zooming: ZoomingModeEnum & string;
}
/**
 * A named profile containing partial camera config overrides.
 *
 * Sections set to None inherit from the camera's base config.
 * Sections that are defined get Pydantic-validated, then only
 * explicitly-set fields are used as overrides via exclude_unset.
 */
export interface CameraProfileConfig {
  audio?: AudioConfig | null;
  birdseye?: BirdseyeCameraConfig | null;
  detect?: DetectConfig | null;
  enabled?: boolean | null;
  face_recognition?: CameraFaceRecognitionConfig | null;
  lpr?: CameraLicensePlateRecognitionConfig | null;
  motion?: MotionConfig | null;
  notifications?: NotificationConfig | null;
  objects?: ObjectConfig | null;
  record?: RecordConfig | null;
  review?: ReviewConfig | null;
  snapshots?: SnapshotsConfig | null;
  zones?: {
    [k: string]: ZoneConfig;
  } | null;
}
export interface RecordConfig {
  /**
   * Recording retention settings for alert events including pre/post capture durations.
   */
  alerts: EventsConfig;
  /**
   * Number of days to retain recordings regardless of tracked objects or motion. Set to 0 if you only want to retain recordings of alerts and detections.
   */
  continuous: RecordRetainConfig;
  /**
   * Recording retention settings for detection events including pre/post capture durations.
   */
  detections: EventsConfig;
  /**
   * Enable or disable recording for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Indicates whether recording was enabled in the original static configuration.
   */
  enabled_in_config?: boolean | null;
  /**
   * Minutes between cleanup passes that remove expired recording segments.
   */
  expire_interval: number;
  /**
   * Settings used when exporting recordings such as timelapse and hardware acceleration.
   */
  export: RecordExportConfig;
  /**
   * Number of days to retain recordings triggered by motion regardless of tracked objects. Set to 0 if you only want to retain recordings of alerts and detections.
   */
  motion: RecordRetainConfig;
  /**
   * Settings controlling the quality of recording previews shown in the UI.
   */
  preview: RecordPreviewConfig;
  /**
   * Settings for recording a second, lower quality stream.
   */
  sub: RecordSubConfig;
}
export interface EventsConfig {
  /**
   * Number of seconds after the detection event to include in the recording.
   */
  post_capture: number;
  /**
   * Number of seconds before the detection event to include in the recording.
   */
  pre_capture: number;
  /**
   * Retention settings for recordings of detection events.
   */
  retain: ReviewRetainConfig;
}
export interface ReviewRetainConfig {
  /**
   * Number of days to retain recordings of detection events.
   */
  days: number;
  /**
   * Mode for retention: all (save all segments), motion (save segments with motion), or active_objects (save segments with active objects).
   */
  mode: RetainModeEnum & string;
}
export interface RecordRetainConfig {
  /**
   * Days to retain recordings.
   */
  days: number;
}
export interface RecordExportConfig {
  chapters: ChaptersEnum & string;
  /**
   * Hardware acceleration args to use for export/transcode operations.
   */
  hwaccel_args: string | string[];
  /**
   * Maximum number of export jobs to process at the same time.
   */
  max_concurrent: number;
}
export interface RecordPreviewConfig {
  /**
   * Preview quality level (very_low, low, medium, high, very_high).
   */
  quality: RecordQualityEnum & string;
}
export interface RecordSubConfig {
  /**
   * Retention settings for sub stream recordings of alerts.
   */
  alerts: ReviewRetainConfig;
  /**
   * Number of days to retain sub stream recordings regardless of tracked objects or motion.
   */
  continuous: RecordRetainConfig;
  /**
   * Retention settings for sub stream recordings of detections.
   */
  detections: ReviewRetainConfig;
  /**
   * Enable recording of a second, lower quality stream for adaptive quality playback and extended retention.
   */
  enabled: boolean;
  /**
   * Number of days to retain sub stream recordings triggered by motion.
   */
  motion: RecordRetainConfig;
}
export interface ReviewConfig {
  /**
   * Settings for which tracked objects generate alerts and how alerts are retained.
   */
  alerts: AlertsConfig;
  /**
   * Settings for which tracked objects generate detections (non-alert) and how detections are retained.
   */
  detections: DetectionsConfig;
  /**
   * Controls use of generative AI for producing descriptions and summaries of review items.
   */
  genai: GenAIReviewConfig;
}
/**
 * Configure alerts
 */
export interface AlertsConfig {
  /**
   * Seconds to wait after no alert-causing activity before cutting off an alert.
   */
  cutoff_time: number;
  /**
   * Enable or disable alert generation for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Tracks whether alerts were originally enabled in the static configuration.
   */
  enabled_in_config?: boolean | null;
  /**
   * List of object labels that qualify as alerts (for example: car, person).
   */
  labels: string[];
  /**
   * Zones that an object must enter to be considered an alert; leave empty to allow any zone.
   */
  required_zones: string | string[];
}
/**
 * Configure detections
 */
export interface DetectionsConfig {
  /**
   * Seconds to wait after no detection-causing activity before cutting off a detection.
   */
  cutoff_time: number;
  /**
   * Enable or disable detection events for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Tracks whether detections were originally enabled in the static configuration.
   */
  enabled_in_config?: boolean | null;
  /**
   * List of object labels that qualify as detection events.
   */
  labels?: string[] | null;
  /**
   * Zones that an object must enter to be considered a detection; leave empty to allow any zone.
   */
  required_zones: string | string[];
}
export interface GenAIReviewConfig {
  /**
   * Custom prompt describing what is and is not suspicious activity to provide context for GenAI summaries.
   */
  activity_context_prompt: string;
  /**
   * A list of additional concerns or notes the GenAI should consider when evaluating activity on this camera.
   */
  additional_concerns: string[];
  /**
   * Use GenAI to generate descriptions for alert items.
   */
  alerts: boolean;
  /**
   * Save thumbnails that are sent to the GenAI provider for debugging and review.
   */
  debug_save_thumbnails: boolean;
  /**
   * Use GenAI to generate descriptions for detection items.
   */
  detections: boolean;
  /**
   * Enable or disable GenAI-generated descriptions and summaries for review items.
   */
  enabled: boolean;
  /**
   * Tracks whether GenAI review was originally enabled in the static configuration.
   */
  enabled_in_config?: boolean | null;
  /**
   * How frames are presented to the model. 'frames' sends the prompt followed by the frames, which suits models that track a sequence well on their own. 'annotated_frames' labels each frame and interleaves notes derived from object tracking, which helps models that lose track of activity that repeats or reverses.
   */
  frame_mode: ReviewFrameModeEnum & string;
  /**
   * Source of images sent to GenAI ('preview' or 'recordings'); 'recordings' uses higher quality frames but more tokens.
   */
  image_source: ImageSourceEnum & string;
  /**
   * Preferred language to request from the GenAI provider for generated responses.
   */
  preferred_language?: string | null;
  /**
   * Writing style preset for generated review descriptions. Presets adjust the tone and level of detail of the user-facing title, summary, and scene description; 'default' leaves the built-in prompt unchanged.
   */
  response_style: ReviewResponseStyleEnum & string;
}
export interface SnapshotsConfig {
  /**
   * Draw bounding boxes for tracked objects on snapshots from API.
   */
  bounding_box: boolean;
  /**
   * Crop snapshots from API to the detected object's bounding box.
   */
  crop: boolean;
  /**
   * Enable or disable saving snapshots for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Height (pixels) to resize snapshots from API to; leave empty to preserve original size.
   */
  height?: number | null;
  /**
   * Encode quality for saved snapshots (0-100).
   */
  quality: number;
  /**
   * Zones an object must enter for a snapshot to be saved.
   */
  required_zones: string[];
  /**
   * Retention settings for snapshots including default days and per-object overrides.
   */
  retain: RetainConfig;
  /**
   * Overlay a timestamp on snapshots from API.
   */
  timestamp: boolean;
}
export interface RetainConfig {
  /**
   * Default number of days to retain snapshots.
   */
  default: number;
  /**
   * Per-object overrides for snapshot retention days.
   */
  objects: {
    [k: string]: number;
  };
}
export interface ZoneConfig {
  /**
   * Polygon coordinates that define the zone area. Can be a comma-separated string or a list of coordinate strings. Coordinates should be relative (0-1) or absolute (legacy).
   */
  coordinates: string | string[];
  /**
   * Optional real-world distances for each side of the zone quadrilateral, used for speed or distance calculations. Must have exactly 4 values if set.
   */
  distances?: string | string[] | null;
  /**
   * Enable or disable this zone. Disabled zones are ignored at runtime.
   */
  enabled: boolean;
  enabled_in_config?: boolean | null;
  /**
   * Filters to apply to objects within this zone. Used to reduce false positives or restrict which objects are considered present in the zone.
   */
  filters: {
    [k: string]: FilterConfig;
  };
  /**
   * A user-friendly name for the zone, displayed in the Frigate UI. If not set, a formatted version of the zone name will be used.
   */
  friendly_name?: string | null;
  /**
   * Number of consecutive frames an object must be detected in the zone before it is considered present. Helps filter out transient detections.
   */
  inertia: number;
  /**
   * Number of seconds an object must remain in the zone to be considered as loitering. Set to 0 to disable loitering detection.
   */
  loitering_time: number;
  /**
   * List of object types (from labelmap) that can trigger this zone. Can be a string or a list of strings. If empty, all objects are considered.
   */
  objects: string | string[];
  /**
   * Minimum speed (in real-world units if distances are set) required for an object to be considered present in the zone. Used for speed-based zone triggers.
   */
  speed_threshold?: number | null;
}
export interface CameraSemanticSearchConfig {
  /**
   * Actions and matching criteria for camera-specific semantic search triggers.
   */
  triggers: {
    [k: string]: TriggerConfig;
  };
}
export interface TriggerConfig {
  /**
   * List of actions to execute when trigger matches (notification, sub_label, attribute).
   */
  actions: TriggerAction[];
  /**
   * Text phrase or thumbnail ID to match against tracked objects.
   */
  data: string;
  /**
   * Enable or disable this semantic search trigger.
   */
  enabled: boolean;
  /**
   * Optional friendly name displayed in the UI for this trigger.
   */
  friendly_name?: string | null;
  /**
   * Minimum similarity score (0-1) required to activate this trigger.
   */
  threshold: number;
  /**
   * Type of trigger: 'thumbnail' (match against image) or 'description' (match against text).
   */
  type: TriggerType & string;
}
export interface TimestampStyleConfig {
  /**
   * RGB color values for the timestamp text (all values 0-255).
   */
  color: ColorConfig;
  /**
   * Visual effect for the timestamp text (none, solid, shadow).
   */
  effect?: TimestampEffectEnum | null;
  /**
   * Datetime format string used for timestamps (Python datetime format codes).
   */
  format: string;
  /**
   * Position of the timestamp on the image (tl/tr/bl/br).
   */
  position: TimestampPositionEnum & string;
  /**
   * Line thickness of the timestamp text.
   */
  thickness: number;
}
export interface ColorConfig {
  /**
   * Blue component (0-255) for timestamp color.
   */
  blue: number;
  /**
   * Green component (0-255) for timestamp color.
   */
  green: number;
  /**
   * Red component (0-255) for timestamp color.
   */
  red: number;
}
export interface CameraUiConfig {
  /**
   * Toggle whether this camera is visible on the default All Cameras live dashboard. The camera remains available everywhere else in the UI, including camera groups and settings.
   */
  dashboard: boolean;
  /**
   * Numeric order used to sort the camera in the UI (default dashboard and lists); larger numbers appear later.
   */
  order: number;
  /**
   * Toggle whether this camera is visible in review (the review page and its camera filter, motion review, and the history view).
   */
  review: boolean;
}
export interface ClassificationConfig {
  /**
   * Settings specific to bird classification models.
   */
  bird: BirdClassificationConfig;
  /**
   * Configuration for custom classification models used for objects or state detection.
   */
  custom: {
    [k: string]: CustomClassificationConfig;
  };
}
export interface BirdClassificationConfig {
  /**
   * Enable or disable bird classification.
   */
  enabled: boolean;
  /**
   * Minimum classification score required to accept a bird classification.
   */
  threshold: number;
}
export interface CustomClassificationConfig {
  /**
   * Enable or disable the custom classification model.
   */
  enabled: boolean;
  /**
   * Identifier for the custom classification model to use.
   */
  name?: string | null;
  object_config?: CustomClassificationObjectConfig | null;
  /**
   * How many classification attempts to save for recent classifications UI.
   */
  save_attempts?: number | null;
  state_config?: CustomClassificationStateConfig | null;
  /**
   * Score threshold used to change the classification state.
   */
  threshold: number;
}
export interface CustomClassificationObjectConfig {
  /**
   * Classification type applied: 'sub_label' (adds sub_label) or other supported types.
   */
  classification_type: ObjectClassificationType & string;
  /**
   * List of object types to run object classification on.
   */
  objects: string[];
}
export interface CustomClassificationStateConfig {
  /**
   * Per-camera crop and settings for running state classification.
   */
  cameras: {
    [k: string]: CustomClassificationStateCameraConfig;
  };
  /**
   * Interval (seconds) between periodic classification runs for state classification.
   */
  interval?: number | null;
  /**
   * If true, run classification when motion is detected within the specified crop.
   */
  motion: boolean;
}
export interface CustomClassificationStateCameraConfig {
  /**
   * Crop coordinates to use for running classification on this camera.
   */
  crop: number[];
}
export interface DatabaseConfig {
  /**
   * Filesystem path where the Frigate SQLite database file will be stored.
   */
  path: string;
}
export interface FaceRecognitionConfig {
  /**
   * Adjust confidence scores based on image blur to reduce false positives for poor quality faces.
   */
  blur_confidence_filter: boolean;
  /**
   * Minimum detection confidence required to consider a face detection valid.
   */
  detection_threshold: number;
  /**
   * This is an override, to target a specific device. See https://onnxruntime.ai/docs/execution-providers/ for more information
   */
  device?: string | null;
  /**
   * Enable or disable face recognition for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Minimum area (pixels) of a detected face box required to attempt recognition.
   */
  min_area: number;
  /**
   * Minimum number of face recognitions required before applying a recognized sub-label to a person.
   */
  min_faces: number;
  /**
   * Model size to use for face embeddings (small/large); larger may require GPU.
   */
  model_size: ModelSizeEnum & string;
  /**
   * Face embedding distance threshold to consider two faces a match.
   */
  recognition_threshold: number;
  /**
   * Number of face recognition attempts to retain for recent recognition UI.
   */
  save_attempts: number;
  /**
   * Distance threshold below which a face is considered a potential match (higher = stricter).
   */
  unknown_score: number;
}
export interface FfmpegConfig {
  /**
   * Enable HEVC tagging for better Apple player compatibility when recording H.265.
   */
  apple_compatibility: boolean;
  /**
   * Global arguments passed to FFmpeg processes.
   */
  global_args: string | string[];
  /**
   * Default GPU index used for hardware acceleration if available.
   */
  gpu: number;
  /**
   * Hardware acceleration arguments for FFmpeg. Provider-specific presets are recommended.
   */
  hwaccel_args: string | string[];
  /**
   * Input arguments applied to FFmpeg input streams.
   */
  input_args: string | string[];
  /**
   * Default output arguments used for different FFmpeg roles such as detect and record.
   */
  output_args: FfmpegOutputArgsConfig;
  /**
   * Path to the FFmpeg binary to use or a version alias ("7.0" or "8.0").
   */
  path: string;
  /**
   * Seconds to wait before attempting to reconnect a camera stream after failure. Default is 10.
   */
  retry_interval: number;
}
/**
 * Primary GenAI Config to define GenAI Provider.
 */
export interface GenAIConfig {
  /**
   * API key required by some providers (can also be set via environment variables).
   */
  api_key?: string | null;
  /**
   * Base URL for self-hosted or compatible providers (for example an Ollama instance).
   */
  base_url?: string | null;
  /**
   * The model to use from the provider for generating descriptions or summaries.
   */
  model: string;
  /**
   * The GenAI provider to use (for example: ollama, gemini, openai).
   */
  provider: GenAIProviderEnum;
  /**
   * Additional provider-specific options to pass to the GenAI client.
   */
  provider_options: {
    [k: string]: unknown;
  };
  /**
   * GenAI roles (chat, descriptions, embeddings, transcribe); one provider per role. Only chat, descriptions, and embeddings are granted by default; transcribe must be listed explicitly.
   */
  roles: GenAIRoleEnum[];
  /**
   * Runtime options passed to the provider for each inference call.
   */
  runtime_options: {
    [k: string]: unknown;
  };
}
export interface RestreamConfig {
  [k: string]: unknown;
}
export interface LoggerConfig {
  /**
   * Default global log verbosity (debug, info, warning, error).
   */
  default: LogLevel & string;
  /**
   * Per-component log level overrides to increase or decrease verbosity for specific modules.
   */
  logs: {
    [k: string]: LogLevel;
  };
}
export interface LicensePlateRecognitionConfig {
  /**
   * Save plate crop images for debugging LPR performance.
   */
  debug_save_plates: boolean;
  /**
   * Detection confidence threshold to begin running OCR on a suspected plate.
   */
  detection_threshold: number;
  /**
   * This is an override, to target a specific device. See https://onnxruntime.ai/docs/execution-providers/ for more information
   */
  device?: string | null;
  /**
   * Enable or disable license plate recognition for all cameras; can be overridden per-camera.
   */
  enabled: boolean;
  /**
   * Enhancement level (0-10) to apply to plate crops prior to OCR; higher values may not always improve results, levels above 5 may only work with night time plates and should be used with caution.
   */
  enhancement: number;
  /**
   * Optional regex to validate recognized plate strings against an expected format.
   */
  format?: string | null;
  /**
   * List of plates or regexes to specially track or alert on.
   */
  known_plates?: {
    [k: string]: string[];
  } | null;
  /**
   * Number of character mismatches allowed when comparing detected plates to known plates.
   */
  match_distance: number;
  /**
   * Minimum plate area (pixels) required to attempt recognition.
   */
  min_area: number;
  /**
   * Minimum number of characters a recognized plate must contain to be considered valid.
   */
  min_plate_length: number;
  /**
   * Model size used for text detection/recognition. Most users should use 'small'.
   */
  model_size: ModelSizeEnum & string;
  /**
   * Confidence threshold required for recognized plate text to be attached as a sub-label.
   */
  recognition_threshold: number;
  /**
   * Regex replacement rules used to normalize detected plate strings before matching.
   */
  replace_rules: ReplaceRule[];
}
export interface ReplaceRule {
  pattern: string;
  replacement: string;
}
export interface ModelConfig {
  /**
   * Mapping from object labels to attribute labels used to attach metadata (for example 'car' -> ['license_plate']).
   */
  attributes_map: {
    [k: string]: string[];
  };
  /**
   * Hardware this model runs on, as '<detector>' or '<detector>:<device>' (for example 'edgetpu:pci:0' or 'openvino:GPU'). Listing the same device more than once runs additional inference processes on it.
   */
  devices: string[];
  /**
   * Height of the model input tensor in pixels.
   */
  height: number;
  /**
   * Data type of the model input tensor (for example 'float32').
   */
  input_dtype: InputDTypeEnum & string;
  /**
   * Pixel colorspace expected by the model: 'rgb', 'bgr', or 'yuv'.
   */
  input_pixel_format: PixelFormatEnum & string;
  /**
   * Tensor format expected by the model: 'nhwc' or 'nchw'.
   */
  input_tensor: InputTensorEnum & string;
  /**
   * Overrides or remapping entries to merge into the standard labelmap.
   */
  labelmap: {
    [k: string]: string;
  };
  /**
   * Path to a labelmap file that maps numeric classes to string labels for the detector.
   */
  labelmap_path?: string | null;
  /**
   * Detector model architecture type (ssd, yolox, yolonas, yolo-generic, rfdetr, dfine) used by some detectors for optimization.
   */
  model_type: ModelTypeEnum & string;
  /**
   * Path to a custom detection model file (or plus://<model_id> for Frigate+ models).
   */
  path?: string | null;
  /**
   * A name for the camera environment this model is used for, such as 'thermal'. Cameras select a model by setting detect.scene to a matching value, and the 'default' model is used by any camera that does not set one.
   */
  scene: string;
  /**
   * Width of the model input tensor in pixels.
   */
  width: number;
}
export interface MqttConfig {
  /**
   * Client identifier used when connecting to the MQTT broker; should be unique per instance.
   */
  client_id: string;
  /**
   * Enable or disable MQTT integration for state, events, and snapshots.
   */
  enabled: boolean;
  /**
   * Hostname or IP address of the MQTT broker.
   */
  host: string;
  /**
   * Optional MQTT password; can be provided via environment variables or secrets.
   */
  password?: string | null;
  /**
   * Port of the MQTT broker (usually 1883 for plain MQTT).
   */
  port: number;
  /**
   * Quality of Service level for MQTT publishes/subscriptions (0, 1, or 2).
   */
  qos: number;
  /**
   * Interval in seconds for publishing system and camera stats to MQTT.
   */
  stats_interval: number;
  /**
   * Path to CA certificate for TLS connections to the broker (for self-signed certs).
   */
  tls_ca_certs?: string | null;
  /**
   * Client certificate path for TLS mutual authentication; do not set user/password when using client certs.
   */
  tls_client_cert?: string | null;
  /**
   * Private key path for the client certificate.
   */
  tls_client_key?: string | null;
  /**
   * Allow insecure TLS connections by skipping hostname verification (not recommended).
   */
  tls_insecure?: boolean | null;
  /**
   * MQTT topic prefix for all Frigate topics; must be unique if running multiple instances.
   */
  topic_prefix: string;
  /**
   * Optional MQTT username; can be provided via environment variables or secrets.
   */
  user?: string | null;
}
export interface NetworkingConfig {
  /**
   * IPv6-specific settings for Frigate network services.
   */
  ipv6: IPv6Config;
  /**
   * Configuration for internal and external listening ports. This is for advanced users. For the majority of use cases it's recommended to change the ports section of your Docker compose file.
   */
  listen: ListenConfig;
}
export interface IPv6Config {
  /**
   * Enable IPv6 support for Frigate services (API and UI) where applicable.
   */
  enabled: boolean;
}
export interface ListenConfig {
  /**
   * External listening port for Frigate (default 8971).
   */
  external: number | string;
  /**
   * Internal listening port for Frigate (default 5000).
   */
  internal: number | string;
}
/**
 * Defines a named profile with a human-readable display name.
 *
 * The dict key is the machine name used internally; friendly_name
 * is the label shown in the UI and API responses.
 */
export interface ProfileDefinitionConfig {
  /**
   * Display name for this profile shown in the UI.
   */
  friendly_name: string;
}
export interface ProxyConfig {
  /**
   * Optional secret checked against the X-Proxy-Secret header to verify trusted proxies.
   */
  auth_secret?: string | null;
  /**
   * Default role assigned to proxy-authenticated users when no role mapping applies. Set to 'none' to deny access to unmapped users.
   */
  default_role?: string | null;
  /**
   * Map incoming proxy headers to Frigate user and role fields for proxy-based auth.
   */
  header_map: HeaderMappingConfig;
  /**
   * URL to redirect users to when logging out via the proxy.
   */
  logout_url?: string | null;
  /**
   * Character used to split multiple values provided in proxy headers.
   */
  separator?: string | null;
}
export interface HeaderMappingConfig {
  /**
   * Header containing the authenticated user's role or groups from the upstream proxy.
   */
  role?: string;
  /**
   * Map upstream group values to Frigate roles (for example map admin groups to the admin role).
   */
  role_map?: {
    [k: string]: string[];
  } | null;
  /**
   * Header containing the authenticated username provided by the upstream proxy.
   */
  user?: string;
}
export interface SemanticSearchConfig {
  /**
   * This is an override, to target a specific device. See https://onnxruntime.ai/docs/execution-providers/ for more information
   */
  device?: string | null;
  /**
   * Enable or disable the semantic search feature.
   */
  enabled: boolean;
  /**
   * The embeddings model to use for semantic search (for example 'jinav1'), or the name of a GenAI provider with the embeddings role.
   */
  model?: SemanticSearchModelEnum | string | null;
  /**
   * Select model size; 'small' runs on CPU and 'large' typically requires GPU.
   */
  model_size: ModelSizeEnum & string;
  /**
   * Trigger a full reindex of historical tracked objects into the embeddings database.
   */
  reindex?: boolean | null;
}
export interface TelemetryConfig {
  /**
   * List of network interface name prefixes to monitor for bandwidth statistics.
   */
  network_interfaces: string[];
  /**
   * Options to enable/disable collection of various system and GPU statistics.
   */
  stats: StatsConfig;
  /**
   * Enable an outbound check to detect if a newer Frigate version is available.
   */
  version_check: boolean;
}
export interface StatsConfig {
  /**
   * Enable collection of AMD GPU statistics if an AMD GPU is present.
   */
  amd_gpu_stats: boolean;
  /**
   * PCI bus address or DRM device path (e.g. /dev/dri/card1) used to pin Intel GPU stats to a specific device when multiple are present.
   */
  intel_gpu_device?: string | null;
  /**
   * Enable collection of Intel GPU statistics if an Intel GPU is present.
   */
  intel_gpu_stats: boolean;
  /**
   * Enable per-process network bandwidth monitoring for camera ffmpeg processes and detectors (requires capabilities).
   */
  network_bandwidth: boolean;
}
export interface TlsConfig {
  /**
   * Enable TLS for Frigate's web UI and API on the configured TLS port.
   */
  enabled: boolean;
}
export interface UIConfig {
  /**
   * Time format to use in the UI (browser, 12hour, or 24hour).
   */
  time_format: TimeFormatEnum & string;
  /**
   * Optional timezone to display across the UI (defaults to browser local time if unset).
   */
  timezone?: string | null;
  /**
   * Unit system for display (metric or imperial) used in the UI and MQTT.
   */
  unit_system: UnitSystemEnum & string;
}
