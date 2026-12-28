// this is an auto generated file, do not change this manually

import { ServiceFunction, ServiceFunctionTypes } from "@hakit/core";
declare module "@hakit/core" {
  export interface CustomSupportedServices<
    T extends ServiceFunctionTypes = "target",
  > {
    homeassistant: {
      // undefined
      savePersistentStates: ServiceFunction<object, T, object>;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
      // undefined
      stop: ServiceFunction<object, T, object>;
      // undefined
      restart: ServiceFunction<object, T, object>;
      // undefined
      checkConfig: ServiceFunction<object, T, object>;
      // undefined
      updateEntity: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
        }
      >;
      // undefined
      reloadCoreConfig: ServiceFunction<object, T, object>;
      // undefined
      setLocation: ServiceFunction<
        object,
        T,
        {
          //  @example 32.87336 @constraints  number: mode: box, min: -90, max: 90, step: any
          latitude: number;
          //  @example 117.22743 @constraints  number: mode: box, min: -180, max: 180, step: any
          longitude: number;
          //  @example 120 @constraints  number: mode: box, step: any, unit_of_measurement: m
          elevation?: number;
        }
      >;
      // undefined
      reloadCustomTemplates: ServiceFunction<object, T, object>;
      // undefined
      reloadConfigEntry: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry:
          entry_id: unknown;
        }
      >;
      // undefined
      reloadAll: ServiceFunction<object, T, object>;
    };
    persistentNotification: {
      // undefined
      create: ServiceFunction<
        object,
        T,
        {
          //  @example Please check your configuration.yaml.
          message: string;
          //  @example Test notification
          title?: string;
          //  @example 1234
          notification_id?: string;
        }
      >;
      // undefined
      dismiss: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          notification_id: string;
        }
      >;
      // undefined
      dismissAll: ServiceFunction<object, T, object>;
    };
    logger: {
      // undefined
      setDefaultLevel: ServiceFunction<
        object,
        T,
        {
          //
          level?: "debug" | "info" | "warning" | "error" | "fatal" | "critical";
        }
      >;
      // undefined
      setLevel: ServiceFunction<object, T, object>;
    };
    systemLog: {
      // undefined
      clear: ServiceFunction<object, T, object>;
      // undefined
      write: ServiceFunction<
        object,
        T,
        {
          //  @example Something went wrong
          message: string;
          //
          level?: "debug" | "info" | "warning" | "error" | "critical";
          //  @example mycomponent.myplatform
          logger?: string;
        }
      >;
    };
    lovelace: {
      // undefined
      reloadResources: ServiceFunction<object, T, object>;
    };
    frontend: {
      // undefined
      setTheme: ServiceFunction<
        object,
        T,
        {
          //  @example default
          name?: string;
          //  @example default
          name_dark?: string;
        }
      >;
      // undefined
      reloadThemes: ServiceFunction<object, T, object>;
    };
    recorder: {
      // undefined
      purge: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 365, unit_of_measurement: days, step: 1, mode: slider
          keep_days?: number;
          //  @constraints  boolean:
          repack?: boolean;
          //  @constraints  boolean:
          apply_filter?: boolean;
        }
      >;
      // undefined
      purgeEntities: ServiceFunction<
        object,
        T,
        {
          //
          entity_id?: string;
          //  @example sun @constraints  object: multiple: false
          domains?: object;
          //  @example domain*.object_id* @constraints  object: multiple: false
          entity_globs?: object;
          //  @constraints  number: min: 0, max: 365, unit_of_measurement: days, step: 1, mode: slider
          keep_days?: number;
        }
      >;
      // undefined
      enable: ServiceFunction<object, T, object>;
      // undefined
      disable: ServiceFunction<object, T, object>;
      // undefined
      getStatistics: ServiceFunction<
        object,
        T,
        {
          //  @example 2025-01-01 00:00:00 @constraints  datetime:
          start_time: string;
          //  @example 2025-01-02 00:00:00 @constraints  datetime:
          end_time?: string;
          //  @example sensor.energy_consumption,sensor.temperature @constraints  statistic: multiple: true
          statistic_ids: unknown;
          //  @example hour
          period: "5minute" | "hour" | "day" | "week" | "month" | "year";
          //  @example mean,sum
          types:
            "change" | "last_reset" | "max" | "mean" | "min" | "state" | "sum";
          //  @example [object Object] @constraints  object: multiple: false
          units?: object;
        }
      >;
    };
    mediaPlayer: {
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
      // undefined
      volumeUp: ServiceFunction<object, T, object>;
      // undefined
      volumeDown: ServiceFunction<object, T, object>;
      // undefined
      mediaPlayPause: ServiceFunction<object, T, object>;
      // undefined
      mediaPlay: ServiceFunction<object, T, object>;
      // undefined
      mediaPause: ServiceFunction<object, T, object>;
      // undefined
      mediaStop: ServiceFunction<object, T, object>;
      // undefined
      mediaNextTrack: ServiceFunction<object, T, object>;
      // undefined
      mediaPreviousTrack: ServiceFunction<object, T, object>;
      // undefined
      clearPlaylist: ServiceFunction<object, T, object>;
      // undefined
      volumeSet: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 1, step: 0.01, mode: slider
          volume_level: number;
        }
      >;
      // undefined
      volumeMute: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          is_volume_muted: boolean;
        }
      >;
      // undefined
      mediaSeek: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 9223372036854776000, step: 0.01, mode: box
          seek_position: number;
        }
      >;
      // undefined
      join: ServiceFunction<
        object,
        T,
        {
          //  @example - media_player.multiroom_player2 - media_player.multiroom_player3
          group_members: string[];
        }
      >;
      // undefined
      selectSource: ServiceFunction<
        object,
        T,
        {
          //  @example video1 @constraints  state: attribute: source, multiple: false
          source: unknown;
        }
      >;
      // undefined
      selectSoundMode: ServiceFunction<
        object,
        T,
        {
          //  @example Music @constraints  state: attribute: sound_mode, multiple: false
          sound_mode?: unknown;
        }
      >;
      // undefined
      playMedia: ServiceFunction<
        object,
        T,
        {
          //  @example {'media_content_id': 'https://home-assistant.io/images/cast/splash.png', 'media_content_type': 'music'} @constraints  media: multiple: false, image_upload: false
          media: unknown;
          //
          enqueue?: "play" | "next" | "add" | "replace";
          //  @example true @constraints  boolean:
          announce?: boolean;
        }
      >;
      // undefined
      browseMedia: ServiceFunction<
        object,
        T,
        {
          //  @example music
          media_content_type?: string;
          //  @example A:ALBUMARTIST/Beatles
          media_content_id?: string | number;
        }
      >;
      // undefined
      searchMedia: ServiceFunction<
        object,
        T,
        {
          //  @example Beatles
          search_query: string;
          //  @example music
          media_content_type?: string;
          //  @example A:ALBUMARTIST/Beatles
          media_content_id?: string | number;
          //  @example album,artist
          media_filter_classes?: string;
        }
      >;
      // undefined
      shuffleSet: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          shuffle: boolean;
        }
      >;
      // undefined
      unjoin: ServiceFunction<object, T, object>;
      // undefined
      repeatSet: ServiceFunction<
        object,
        T,
        {
          //
          repeat: "off" | "all" | "one";
        }
      >;
    };
    backup: {
      // undefined
      create: ServiceFunction<object, T, object>;
      // undefined
      createAutomatic: ServiceFunction<object, T, object>;
    };
    ffmpeg: {
      // undefined
      start: ServiceFunction<
        object,
        T,
        {
          //
          entity_id?: string;
        }
      >;
      // undefined
      stop: ServiceFunction<
        object,
        T,
        {
          //
          entity_id?: string;
        }
      >;
      // undefined
      restart: ServiceFunction<
        object,
        T,
        {
          //
          entity_id?: string;
        }
      >;
    };
    camera: {
      // undefined
      enableMotionDetection: ServiceFunction<object, T, object>;
      // undefined
      disableMotionDetection: ServiceFunction<object, T, object>;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      snapshot: ServiceFunction<
        object,
        T,
        {
          //  @example /tmp/snapshot_{{ entity_id.name }}.jpg
          filename: string;
        }
      >;
      // undefined
      playStream: ServiceFunction<
        object,
        T,
        {
          //
          media_player: string;
          //
          format?: "hls";
        }
      >;
      // undefined
      record: ServiceFunction<
        object,
        T,
        {
          //  @example /tmp/snapshot_{{ entity_id.name }}.mp4
          filename: string;
          //  @constraints  number: min: 1, max: 3600, unit_of_measurement: seconds, step: 1, mode: slider
          duration?: number;
          //  @constraints  number: min: 0, max: 300, unit_of_measurement: seconds, step: 1, mode: slider
          lookback?: number;
        }
      >;
    };
    conversation: {
      // undefined
      process: ServiceFunction<
        object,
        T,
        {
          //  @example Turn all lights on
          text: string;
          //  @example NL
          language?: string;
          //  @example homeassistant @constraints  conversation_agent:
          agent_id?: string;
          //  @example my_conversation_1
          conversation_id?: string;
        }
      >;
      // undefined
      reload: ServiceFunction<
        object,
        T,
        {
          //  @example NL
          language?: string;
          //  @example homeassistant @constraints  conversation_agent:
          agent_id?: string;
        }
      >;
    };
    tts: {
      // undefined
      speak: ServiceFunction<
        object,
        T,
        {
          //
          media_player_entity_id: string;
          //  @example My name is hanna
          message: string;
          //  @constraints  boolean:
          cache?: boolean;
          //  @example ru
          language?: string;
          //  @example platform specific @constraints  object: multiple: false
          options?: object;
        }
      >;
      // undefined
      clearCache: ServiceFunction<object, T, object>;
      // Say something using text-to-speech on a media player with google_translate.
      googleTranslateSay: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //  @example My name is hanna
          message: string;
          //
          cache?: boolean;
          //  @example ru
          language?: string;
          //  @example platform specific
          options?: object;
        }
      >;
      // Say something using text-to-speech on a media player with cloud.
      cloudSay: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //  @example My name is hanna
          message: string;
          //
          cache?: boolean;
          //  @example ru
          language?: string;
          //  @example platform specific
          options?: object;
        }
      >;
    };
    googleAssistant: {
      // undefined
      requestSync: ServiceFunction<
        object,
        T,
        {
          //
          agent_user_id?: string;
        }
      >;
      // undefined
      reload: ServiceFunction<object, T, object>;
    };
    button: {
      // undefined
      press: ServiceFunction<object, T, object>;
    };
    cloud: {
      // undefined
      remoteConnect: ServiceFunction<object, T, object>;
      // undefined
      remoteDisconnect: ServiceFunction<object, T, object>;
    };
    vacuum: {
      // undefined
      start: ServiceFunction<object, T, object>;
      // undefined
      pause: ServiceFunction<object, T, object>;
      // undefined
      returnToBase: ServiceFunction<object, T, object>;
      // undefined
      cleanSpot: ServiceFunction<object, T, object>;
      // undefined
      cleanArea: ServiceFunction<
        object,
        T,
        {
          //  @constraints  area: multiple: true, reorder: true
          cleaning_area_id: unknown;
        }
      >;
      // undefined
      locate: ServiceFunction<object, T, object>;
      // undefined
      stop: ServiceFunction<object, T, object>;
      // undefined
      setFanSpeed: ServiceFunction<
        object,
        T,
        {
          //  @example low @constraints  state: attribute: fan_speed, multiple: false
          fan_speed: unknown;
        }
      >;
      // undefined
      sendCommand: ServiceFunction<
        object,
        T,
        {
          //  @example set_dnd_timer
          command: string;
          //  @example { 'key': 'value' } @constraints  object: multiple: false
          params?: object;
        }
      >;
    };
    remote: {
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      turnOn: ServiceFunction<
        object,
        T,
        {
          //  @example BedroomTV
          activity?: string;
        }
      >;
      // undefined
      toggle: ServiceFunction<object, T, object>;
      // undefined
      sendCommand: ServiceFunction<
        object,
        T,
        {
          //  @example 32756745
          device?: string;
          //  @example Play @constraints  object: multiple: false
          command: object;
          //  @constraints  number: min: 0, max: 255, step: 1, mode: slider
          num_repeats?: number;
          //  @constraints  number: min: 0, max: 60, step: 0.1, unit_of_measurement: seconds, mode: slider
          delay_secs?: number;
          //  @constraints  number: min: 0, max: 60, step: 0.1, unit_of_measurement: seconds, mode: slider
          hold_secs?: number;
        }
      >;
      // undefined
      learnCommand: ServiceFunction<
        object,
        T,
        {
          //  @example television
          device?: string;
          //  @example Turn on @constraints  object: multiple: false
          command?: object;
          //
          command_type?: "ir" | "rf";
          //  @constraints  boolean:
          alternative?: boolean;
          //  @constraints  number: min: 0, max: 60, step: 5, unit_of_measurement: seconds, mode: slider
          timeout?: number;
        }
      >;
      // undefined
      deleteCommand: ServiceFunction<
        object,
        T,
        {
          //  @example television
          device?: string;
          //  @example Mute @constraints  object: multiple: false
          command: object;
        }
      >;
    };
    fan: {
      // undefined
      turnOn: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          percentage?: number;
          //  @example auto @constraints  state: attribute: preset_mode, multiple: false
          preset_mode?: unknown;
        }
      >;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
      // undefined
      increaseSpeed: ServiceFunction<
        object,
        T,
        {
          //
          additional_fields?: object;
        }
      >;
      // undefined
      decreaseSpeed: ServiceFunction<
        object,
        T,
        {
          //
          additional_fields?: object;
        }
      >;
      // undefined
      oscillate: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          oscillating: boolean;
        }
      >;
      // undefined
      setDirection: ServiceFunction<
        object,
        T,
        {
          //
          direction: "forward" | "reverse";
        }
      >;
      // undefined
      setPercentage: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          percentage: number;
        }
      >;
      // undefined
      setPresetMode: ServiceFunction<
        object,
        T,
        {
          //  @example auto @constraints  state: attribute: preset_mode, multiple: false
          preset_mode: unknown;
        }
      >;
    };
    climate: {
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
      // undefined
      setHvacMode: ServiceFunction<
        object,
        T,
        {
          //  @constraints  state: hide_states: unavailable,unknown, multiple: false
          hvac_mode?: unknown;
        }
      >;
      // undefined
      setPresetMode: ServiceFunction<
        object,
        T,
        {
          //  @example away @constraints  state: attribute: preset_mode, multiple: false
          preset_mode: unknown;
        }
      >;
      // undefined
      setTemperature: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 250, step: 0.1, mode: box
          temperature?: number;
          //
          temperature_range?: object;
          //  @constraints  state: hide_states: unavailable,unknown, multiple: false
          hvac_mode?: unknown;
        }
      >;
      // undefined
      setHumidity: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 30, max: 99, unit_of_measurement: %, step: 1, mode: slider
          humidity: number;
        }
      >;
      // undefined
      setFanMode: ServiceFunction<
        object,
        T,
        {
          //  @example low @constraints  state: attribute: fan_mode, multiple: false
          fan_mode: unknown;
        }
      >;
      // undefined
      setSwingMode: ServiceFunction<
        object,
        T,
        {
          //  @example on @constraints  state: attribute: swing_mode, multiple: false
          swing_mode: unknown;
        }
      >;
      // undefined
      setSwingHorizontalMode: ServiceFunction<
        object,
        T,
        {
          //  @example on @constraints  state: attribute: swing_horizontal_mode, multiple: false
          swing_horizontal_mode: unknown;
        }
      >;
    };
    humidifier: {
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
      // undefined
      setMode: ServiceFunction<
        object,
        T,
        {
          //  @example away @constraints  state: attribute: mode, multiple: false
          mode: unknown;
        }
      >;
      // undefined
      setHumidity: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          humidity: number;
        }
      >;
    };
    lawnMower: {
      // undefined
      startMowing: ServiceFunction<object, T, object>;
      // undefined
      pause: ServiceFunction<object, T, object>;
      // undefined
      dock: ServiceFunction<object, T, object>;
      // undefined
      stop: ServiceFunction<object, T, object>;
    };
    switch: {
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
    };
    scene: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      apply: ServiceFunction<
        object,
        T,
        {
          //  @example light.kitchen: 'on' light.ceiling:   state: 'on'   brightness: 80  @constraints  object: multiple: false
          entities: object;
          //  @constraints  number: min: 0, max: 300, unit_of_measurement: seconds, step: 1, mode: slider
          transition?: number;
        }
      >;
      // undefined
      create: ServiceFunction<
        object,
        T,
        {
          //  @example all_lights
          scene_id: string;
          //  @example light.tv_back_light: 'on' light.ceiling:   state: 'on'   brightness: 200  @constraints  object: multiple: false
          entities?: object;
          //  @example - light.ceiling - light.kitchen
          snapshot_entities?: string;
        }
      >;
      // undefined
      delete: ServiceFunction<object, T, object>;
      // undefined
      turnOn: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 300, unit_of_measurement: seconds, step: 1, mode: slider
          transition?: number;
        }
      >;
    };
    waterHeater: {
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      setAwayMode: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          away_mode: boolean;
        }
      >;
      // undefined
      setTemperature: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 250, step: 0.5, mode: box, unit_of_measurement: °
          temperature: number;
          //  @example eco @constraints  state: hide_states: unavailable,unknown, multiple: false
          operation_mode?: unknown;
        }
      >;
      // undefined
      setOperationMode: ServiceFunction<
        object,
        T,
        {
          //  @example eco @constraints  state: hide_states: unavailable,unknown, multiple: false
          operation_mode: unknown;
        }
      >;
    };
    update: {
      // undefined
      install: ServiceFunction<
        object,
        T,
        {
          //  @example 1.0.0
          version?: string;
          //  @constraints  boolean:
          backup?: boolean;
        }
      >;
      // undefined
      skip: ServiceFunction<object, T, object>;
      // undefined
      clearSkipped: ServiceFunction<object, T, object>;
    };
    alarmControlPanel: {
      // undefined
      alarmDisarm: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
      // undefined
      alarmArmHome: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
      // undefined
      alarmArmAway: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
      // undefined
      alarmArmNight: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
      // undefined
      alarmArmVacation: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
      // undefined
      alarmArmCustomBypass: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
      // undefined
      alarmTrigger: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
    };
    aiTask: {
      // undefined
      generateData: ServiceFunction<
        object,
        T,
        {
          //  @example home summary
          task_name: string;
          //  @example Generate a funny notification that the garage door was left open
          instructions: string;
          //
          entity_id?: string;
          //  @example { 'name': { 'selector': { 'text': }, 'description': 'Name of the user', 'required': 'True' } } }, 'age': { 'selector': { 'number': }, 'description': 'Age of the user' } } @constraints  object: multiple: false
          structure?: object;
          //  @constraints  media: accept: *, multiple: true, image_upload: false
          attachments?: unknown;
        }
      >;
      // undefined
      generateImage: ServiceFunction<
        object,
        T,
        {
          //  @example picture of a dog
          task_name: string;
          //  @example Generate a high quality square image of a dog on transparent background
          instructions: string;
          //
          entity_id: string;
          //  @constraints  media: accept: *, multiple: true, image_upload: false
          attachments?: unknown;
        }
      >;
      // undefined
      evaluate: ServiceFunction<
        object,
        T,
        {
          //  @example Check delivery
          task_name: string;
          //
          entity_id?: string;
          //  @example Your package was left at the front door. @constraints  object: multiple: false
          state?: object;
          //  @example {'delivered': {'type': 'noul', 'instructions': 'Has the package arrived?'}} @constraints  object: multiple: false
          questions: object;
          //  @constraints  media: accept: *, multiple: true, image_upload: false
          attachments?: unknown;
        }
      >;
      // undefined
      clearImages: ServiceFunction<
        object,
        T,
        {
          //  @example 30 @constraints  number: min: 1, max: 3650, mode: box, unit_of_measurement: days, step: 1
          days?: number;
        }
      >;
    };
    siren: {
      // undefined
      turnOn: ServiceFunction<
        object,
        T,
        {
          //  @example fire
          tone?: string;
          //  @example 0.5 @constraints  number: min: 0, max: 1, step: 0.05, mode: slider
          volume_level?: number;
          //  @example 15
          duration?: string;
        }
      >;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
    };
    assistSatellite: {
      // undefined
      announce: ServiceFunction<
        object,
        T,
        {
          //  @example Time to wake up!
          message?: string;
          //  @constraints  media: accept: audio/*, multiple: false, image_upload: false
          media_id?: unknown;
          //  @constraints  boolean:
          preannounce?: boolean;
          //  @constraints  media: accept: audio/*, multiple: false, image_upload: false
          preannounce_media_id?: unknown;
        }
      >;
      // undefined
      startConversation: ServiceFunction<
        object,
        T,
        {
          //  @example You left the lights on in the living room. Turn them off?
          start_message?: string;
          //  @constraints  media: accept: audio/*, multiple: false, image_upload: false
          start_media_id?: unknown;
          //
          extra_system_prompt?: string;
          //  @constraints  boolean:
          preannounce?: boolean;
          //  @constraints  media: accept: audio/*, multiple: false, image_upload: false
          preannounce_media_id?: unknown;
        }
      >;
      // undefined
      askQuestion: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //  @example What kind of music would you like to play?
          question?: string;
          //  @constraints  media: accept: audio/*, multiple: false, image_upload: false
          question_media_id?: unknown;
          //  @constraints  boolean:
          preannounce?: boolean;
          //  @constraints  media: accept: audio/*, multiple: false, image_upload: false
          preannounce_media_id?: unknown;
          //  @constraints  object: label_field: sentences, description_field: id, multiple: true, translation_key: answers, fields: [object Object]
          answers?: object;
        }
      >;
    };
    light: {
      // undefined
      turnOn: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 300, unit_of_measurement: seconds, step: 1, mode: slider
          transition?: number;
          //  @example [255, 100, 100] @constraints  color_rgb:
          rgb_color?: [number, number, number];
          //  @constraints  color_temp: unit: kelvin, min: 2000, max: 6500
          color_temp_kelvin?: number;
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          brightness_pct?: number;
          //  @constraints  number: min: -100, max: 100, unit_of_measurement: %, step: 1, mode: slider
          brightness_step_pct?: number;
          //  @constraints  state: attribute: effect, multiple: false
          effect?: unknown;
          //
          additional_fields?: object;
        }
      >;
      // undefined
      turnOff: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 300, unit_of_measurement: seconds, step: 1, mode: slider
          transition?: number;
          //
          additional_fields?: object;
        }
      >;
      // undefined
      toggle: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 300, unit_of_measurement: seconds, step: 1, mode: slider
          transition?: number;
          //  @example [255, 100, 100] @constraints  color_rgb:
          rgb_color?: [number, number, number];
          //  @constraints  color_temp: unit: kelvin, min: 2000, max: 6500
          color_temp_kelvin?: number;
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          brightness_pct?: number;
          //  @constraints  state: attribute: effect, multiple: false
          effect?: unknown;
          //
          additional_fields?: object;
        }
      >;
    };
    valve: {
      // undefined
      openValve: ServiceFunction<object, T, object>;
      // undefined
      closeValve: ServiceFunction<object, T, object>;
      // undefined
      setValvePosition: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          position: number;
        }
      >;
      // undefined
      stopValve: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
    };
    select: {
      // undefined
      selectFirst: ServiceFunction<object, T, object>;
      // undefined
      selectLast: ServiceFunction<object, T, object>;
      // undefined
      selectNext: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          cycle?: boolean;
        }
      >;
      // undefined
      selectOption: ServiceFunction<
        object,
        T,
        {
          //  @example 'Item A' @constraints  state: hide_states: unavailable,unknown, multiple: false
          option: unknown;
        }
      >;
      // undefined
      selectPrevious: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          cycle?: boolean;
        }
      >;
    };
    lock: {
      // undefined
      unlock: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
      // undefined
      lock: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
      // undefined
      open: ServiceFunction<
        object,
        T,
        {
          //  @example 1234
          code?: string;
        }
      >;
    };
    cover: {
      // undefined
      openCover: ServiceFunction<
        object,
        T,
        {
          //  @example fast @constraints  state: attribute: speed, multiple: false
          speed?: unknown;
        }
      >;
      // undefined
      closeCover: ServiceFunction<
        object,
        T,
        {
          //  @example fast @constraints  state: attribute: speed, multiple: false
          speed?: unknown;
        }
      >;
      // undefined
      setCoverPosition: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          position: number;
          //  @example fast @constraints  state: attribute: speed, multiple: false
          speed?: unknown;
        }
      >;
      // undefined
      stopCover: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
      // undefined
      openCoverTilt: ServiceFunction<object, T, object>;
      // undefined
      closeCoverTilt: ServiceFunction<object, T, object>;
      // undefined
      stopCoverTilt: ServiceFunction<object, T, object>;
      // undefined
      setCoverTiltPosition: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          tilt_position: number;
        }
      >;
      // undefined
      toggleCoverTilt: ServiceFunction<object, T, object>;
    };
    imageProcessing: {
      // undefined
      scan: ServiceFunction<object, T, object>;
    };
    notify: {
      // undefined
      sendMessage: ServiceFunction<
        object,
        T,
        {
          //
          message: string;
          //
          title?: string;
        }
      >;
      // undefined
      persistentNotification: ServiceFunction<
        object,
        T,
        {
          //  @example The garage door has been open for 10 minutes.
          message: string;
          //  @example Your Garage Door Friend
          title?: string;
          //  @example platform specific @constraints  object: multiple: false
          data?: object;
        }
      >;
      // This notification action is provided by a notification integration or notification group. To change where notifications are sent or which options are available, update that integration or group.
      mobileAppRensIphone: ServiceFunction<
        object,
        T,
        {
          //  @example The garage door has been open for 10 minutes.
          message: string;
          //  @example Your Garage Door Friend
          title?: string;
          //  @example platform specific
          target?: object;
          //  @example platform specific
          data?: object;
        }
      >;
      // This notification action is provided by a notification integration or notification group. To change where notifications are sent or which options are available, update that integration or group.
      mobileAppGalaxyWatch5Yr0H: ServiceFunction<
        object,
        T,
        {
          //  @example The garage door has been open for 10 minutes.
          message: string;
          //  @example Your Garage Door Friend
          title?: string;
          //  @example platform specific
          target?: object;
          //  @example platform specific
          data?: object;
        }
      >;
      // This notification action is provided by a notification integration or notification group. To change where notifications are sent or which options are available, update that integration or group.
      mobileAppXiaomiPad5: ServiceFunction<
        object,
        T,
        {
          //  @example The garage door has been open for 10 minutes.
          message: string;
          //  @example Your Garage Door Friend
          title?: string;
          //  @example platform specific
          target?: object;
          //  @example platform specific
          data?: object;
        }
      >;
      // This notification action is provided by a notification integration or notification group. To change where notifications are sent or which options are available, update that integration or group.
      mobileAppPixel5: ServiceFunction<
        object,
        T,
        {
          //  @example The garage door has been open for 10 minutes.
          message: string;
          //  @example Your Garage Door Friend
          title?: string;
          //  @example platform specific
          target?: object;
          //  @example platform specific
          data?: object;
        }
      >;
      // This notification action is provided by a notification integration or notification group. To change where notifications are sent or which options are available, update that integration or group.
      mobileAppPixel9: ServiceFunction<
        object,
        T,
        {
          //  @example The garage door has been open for 10 minutes.
          message: string;
          //  @example Your Garage Door Friend
          title?: string;
          //  @example platform specific
          target?: object;
          //  @example platform specific
          data?: object;
        }
      >;
      // This notification action is provided by a notification integration or notification group. To change where notifications are sent or which options are available, update that integration or group.
      notify: ServiceFunction<
        object,
        T,
        {
          //  @example The garage door has been open for 10 minutes.
          message: string;
          //  @example Your Garage Door Friend
          title?: string;
          //  @example platform specific
          target?: object;
          //  @example platform specific
          data?: object;
        }
      >;
      // This notification action is provided by a notification integration or notification group. To change where notifications are sent or which options are available, update that integration or group.
      googleAssistantSdk: ServiceFunction<
        object,
        T,
        {
          //  @example The garage door has been open for 10 minutes.
          message: string;
          //  @example Your Garage Door Friend
          title?: string;
          //  @example platform specific
          target?: object;
          //  @example platform specific
          data?: object;
        }
      >;
      // This notification action is provided by a notification integration or notification group. To change where notifications are sent or which options are available, update that integration or group.
      lgC8: ServiceFunction<
        object,
        T,
        {
          //  @example The garage door has been open for 10 minutes.
          message: string;
          //  @example Your Garage Door Friend
          title?: string;
          //  @example platform specific
          target?: object;
          //  @example platform specific
          data?: object;
        }
      >;
    };
    number: {
      // undefined
      setValue: ServiceFunction<
        object,
        T,
        {
          //  @example 42
          value: string;
        }
      >;
    };
    timer: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      start: ServiceFunction<
        object,
        T,
        {
          //  @example 00:01:00 or 60 @constraints  duration: enable_second: true
          duration?: {
            hours?: number;
            days?: number;
            minutes?: number;
            seconds?: number;
          };
        }
      >;
      // undefined
      pause: ServiceFunction<object, T, object>;
      // undefined
      cancel: ServiceFunction<object, T, object>;
      // undefined
      finish: ServiceFunction<object, T, object>;
      // undefined
      change: ServiceFunction<
        object,
        T,
        {
          //  @example 00:01:00, 60 or -60 @constraints  duration: allow_negative: true, enable_second: true
          duration: {
            hours?: number;
            days?: number;
            minutes?: number;
            seconds?: number;
          };
        }
      >;
    };
    logbook: {
      // undefined
      log: ServiceFunction<
        object,
        T,
        {
          //  @example Kitchen
          name: string;
          //  @example is being used
          message: string;
          //
          entity_id?: string;
          //  @example light
          domain?: string;
        }
      >;
    };
    script: {
      // Sets Tado presence mode to away when nobody in the household is home.
      1638709314016: ServiceFunction<object, T, object>;
      //
      castCameraToDrivewayMonitor: ServiceFunction<object, T, object>;
      //
      turnOffAllLights: ServiceFunction<object, T, object>;
      //
      ventilationOnFullSpeed: ServiceFunction<object, T, object>;
      //
      turnVentilationOff: ServiceFunction<object, T, object>;
      //
      goodMorning: ServiceFunction<object, T, object>;
      //
      showHaSettingsOnTablet: ServiceFunction<object, T, object>;
      //
      toggleGarageDoor: ServiceFunction<object, T, object>;
      //
      stopStreamingCamera: ServiceFunction<object, T, object>;
      // Resolves ventilation request helpers. Priority: shower > toilet > off.
      applyMechanicalVentilation: ServiceFunction<object, T, object>;
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
    };
    group: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      set: ServiceFunction<
        object,
        T,
        {
          //  @example test_group
          object_id: string;
          //  @example My test group
          name?: string;
          //  @example mdi:camera @constraints  icon:
          icon?: string;
          //  @example domain.entity_id1, domain.entity_id2
          entities?: string;
          //  @example domain.entity_id1, domain.entity_id2
          add_entities?: string;
          //  @example domain.entity_id1, domain.entity_id2
          remove_entities?: string;
          //  @constraints  boolean:
          all?: boolean;
        }
      >;
      // undefined
      remove: ServiceFunction<
        object,
        T,
        {
          //  @example test_group @constraints  object: multiple: false
          object_id: object;
        }
      >;
    };
    counter: {
      // undefined
      increment: ServiceFunction<object, T, object>;
      // undefined
      decrement: ServiceFunction<object, T, object>;
      // undefined
      reset: ServiceFunction<object, T, object>;
      // undefined
      setValue: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: -9223372036854776000, max: 9223372036854776000, mode: box, step: 1
          value: number;
        }
      >;
    };
    time: {
      // undefined
      setValue: ServiceFunction<
        object,
        T,
        {
          //  @example 22:15 @constraints  time:
          time: string;
        }
      >;
    };
    image: {
      // undefined
      snapshot: ServiceFunction<
        object,
        T,
        {
          //  @example /tmp/image_snapshot.jpg
          filename: string;
        }
      >;
    };
    zone: {
      // undefined
      reload: ServiceFunction<object, T, object>;
    };
    inputBoolean: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      turnOff: ServiceFunction<object, T, object>;
      // undefined
      toggle: ServiceFunction<object, T, object>;
    };
    inputButton: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      press: ServiceFunction<object, T, object>;
    };
    inputNumber: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      setValue: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 9223372036854776000, step: 0.001, mode: box
          value: number;
        }
      >;
      // undefined
      increment: ServiceFunction<object, T, object>;
      // undefined
      decrement: ServiceFunction<object, T, object>;
    };
    inputSelect: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      selectFirst: ServiceFunction<object, T, object>;
      // undefined
      selectLast: ServiceFunction<object, T, object>;
      // undefined
      selectNext: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          cycle?: boolean;
        }
      >;
      // undefined
      selectOption: ServiceFunction<
        object,
        T,
        {
          //  @example 'Item A' @constraints  state: hide_states: unavailable,unknown, multiple: false
          option: unknown;
        }
      >;
      // undefined
      selectPrevious: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          cycle?: boolean;
        }
      >;
      // undefined
      setOptions: ServiceFunction<
        object,
        T,
        {
          //  @example ['Item A', 'Item B', 'Item C']
          options: string;
        }
      >;
    };
    deviceTracker: {
      // undefined
      see: ServiceFunction<
        object,
        T,
        {
          //  @example FF:FF:FF:FF:FF:FF
          mac?: string;
          //  @example phonedave
          dev_id?: string;
          //  @example Dave
          host_name?: string;
          //  @example home
          location_name?: string;
          //  @example [51.509802, -0.086692] @constraints  object: multiple: false
          gps?: object;
          //  @constraints  number: min: 0, mode: box, unit_of_measurement: m, step: 1
          gps_accuracy?: number;
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          battery?: number;
        }
      >;
    };
    person: {
      // undefined
      reload: ServiceFunction<object, T, object>;
    };
    weather: {
      // undefined
      getForecasts: ServiceFunction<
        object,
        T,
        {
          //
          type: "daily" | "hourly" | "twice_daily";
        }
      >;
    };
    date: {
      // undefined
      setValue: ServiceFunction<
        object,
        T,
        {
          //  @example 2022/11/01 @constraints  date:
          date: string;
        }
      >;
    };
    text: {
      // undefined
      setValue: ServiceFunction<
        object,
        T,
        {
          //  @example Hello world!
          value: string;
        }
      >;
    };
    datetime: {
      // undefined
      setValue: ServiceFunction<
        object,
        T,
        {
          //  @example 2023-10-07T21:35:22 @constraints  datetime:
          datetime: string;
        }
      >;
    };
    webrtc: {
      // undefined
      createLink: ServiceFunction<
        object,
        T,
        {
          //  @example fd0a53ca-e9ab-4e7a-86a2-441642b16ae1
          link_id: string;
          //  @example rtsp://rtsp:12345678@192.168.1.123:554/av_stream/ch0
          url?: string;
          //  @example camera.generic_stream
          entity?: string;
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: times, step: 1, mode: slider
          open_limit?: number;
          //  @constraints  number: min: 0, max: 100000, unit_of_measurement: seconds, step: 1, mode: slider
          time_to_live?: number;
        }
      >;
      // undefined
      dashCast: ServiceFunction<
        object,
        T,
        {
          //  @example media_player.mibox4
          entity_id: string;
          //  @example rtsp://rtsp:12345678@192.168.1.123:554/av_stream/ch0
          url?: string;
          //  @example camera.generic_stream
          entity?: string;
          //  @constraints  object: multiple: false
          extra?: object;
          //  @constraints  boolean:
          force?: boolean;
          //  @example http://192.168.1.123:8123
          hass_url?: string;
        }
      >;
    };
    file: {
      // undefined
      readFile: ServiceFunction<
        object,
        T,
        {
          //  @example www/my_file.json
          file_name?: string;
          //  @example JSON
          file_encoding?: "JSON" | "YAML";
        }
      >;
    };
    shoppingList: {
      // undefined
      addItem: ServiceFunction<
        object,
        T,
        {
          //  @example Beer
          name: string;
        }
      >;
      // undefined
      removeItem: ServiceFunction<
        object,
        T,
        {
          //  @example Beer
          name: string;
        }
      >;
      // undefined
      completeItem: ServiceFunction<
        object,
        T,
        {
          //  @example Beer
          name: string;
        }
      >;
      // undefined
      incompleteItem: ServiceFunction<
        object,
        T,
        {
          //  @example Beer
          name: string;
        }
      >;
      // undefined
      completeAll: ServiceFunction<object, T, object>;
      // undefined
      incompleteAll: ServiceFunction<object, T, object>;
      // undefined
      clearCompletedItems: ServiceFunction<object, T, object>;
      // undefined
      sort: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          reverse?: boolean;
        }
      >;
    };
    plex: {
      // undefined
      refreshLibrary: ServiceFunction<
        object,
        T,
        {
          //  @example My Plex Server
          server_name?: string;
          //  @example TV Shows
          library_name: string;
        }
      >;
    };
    shelly: {
      // undefined
      getKvsValue: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          //
          key: string;
        }
      >;
      // undefined
      setKvsValue: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          //
          key: string;
          //  @constraints  object: multiple: false
          value: object;
        }
      >;
      // undefined
      setCoverPositionAndTilt: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          position: number;
          //  @constraints  number: min: 0, max: 100, unit_of_measurement: %, step: 1, mode: slider
          tilt_position: number;
        }
      >;
    };
    mqtt: {
      // undefined
      publish: ServiceFunction<
        object,
        T,
        {
          //  @example /homeassistant/hello
          topic: string;
          //  @example The temperature is {{ states('sensor.temperature') }} @constraints  template:
          payload?: unknown;
          //
          publish_options?: object;
        }
      >;
      // undefined
      dump: ServiceFunction<
        object,
        T,
        {
          //  @example OpenZWave/#
          topic?: string;
          //  @constraints  number: min: 1, max: 300, unit_of_measurement: seconds, step: 1, mode: slider
          duration?: number;
        }
      >;
      // undefined
      reload: ServiceFunction<object, T, object>;
    };
    webostv: {
      // undefined
      button: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //  @example LEFT
          button: string;
        }
      >;
      // undefined
      command: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //  @example system.launcher/open
          command: string;
          //  @example target: https://www.google.com @constraints  object: multiple: false
          payload?: object;
        }
      >;
      // undefined
      selectSoundOutput: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //  @example external_speaker
          sound_output: string;
        }
      >;
    };
    sonarr: {
      // undefined
      getSeries: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: sonarr
          entry_id: unknown;
        }
      >;
      // undefined
      getEpisodes: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: sonarr
          entry_id: unknown;
          //  @constraints  number: min: 1, mode: box, step: 1
          series_id: number;
          //  @constraints  number: min: 0, mode: box, step: 1
          season_number?: number;
        }
      >;
      // undefined
      getQueue: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: sonarr
          entry_id: unknown;
          //  @constraints  number: min: 0, max: 500, mode: box, step: 1
          max_items?: number;
        }
      >;
      // undefined
      getDiskspace: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: sonarr
          entry_id: unknown;
          //
          space_unit?:
            | "bytes"
            | "kb"
            | "kib"
            | "mb"
            | "mib"
            | "gb"
            | "gib"
            | "tb"
            | "tib"
            | "pb"
            | "pib";
        }
      >;
      // undefined
      getUpcoming: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: sonarr
          entry_id: unknown;
          //  @constraints  number: min: 1, max: 30, mode: box, step: 1
          days?: number;
        }
      >;
      // undefined
      getWanted: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: sonarr
          entry_id: unknown;
          //  @constraints  number: min: 0, max: 500, mode: box, step: 1
          max_items?: number;
        }
      >;
    };
    wakeOnLan: {
      // undefined
      sendMagicPacket: ServiceFunction<
        object,
        T,
        {
          //  @example aa:bb:cc:dd:ee:ff
          mac: string;
          //  @example 11:22:33:44:55:66
          secureon_password?: string;
          //  @example 192.168.255.255
          broadcast_address?: string;
          //  @constraints  number: min: 1, max: 65535, mode: box, step: 1
          broadcast_port?: number;
        }
      >;
    };
    schedule: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      getSchedule: ServiceFunction<object, T, object>;
    };
    inputText: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      setValue: ServiceFunction<
        object,
        T,
        {
          //  @example This is an example text
          value: string;
        }
      >;
    };
    radarr: {
      // undefined
      getMovies: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: radarr
          entry_id: unknown;
        }
      >;
      // undefined
      getQueue: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: radarr
          entry_id: unknown;
          //  @constraints  number: min: 0, max: 500, mode: box, step: 1
          max_items?: number;
        }
      >;
    };
    energyzero: {
      // undefined
      getGasPrices: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: energyzero
          config_entry: unknown;
          //  @constraints  boolean:
          incl_vat: boolean;
          //  @example 2023-01-01 00:00:00 @constraints  datetime:
          start?: string;
          //  @example 2023-01-01 00:00:00 @constraints  datetime:
          end?: string;
        }
      >;
      // undefined
      getEnergyPrices: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: energyzero
          config_entry: unknown;
          //  @constraints  boolean:
          incl_vat: boolean;
          //
          price_type?: "market" | "all_in";
          //
          interval?: "hour" | "quarter";
          //  @example 2023-01-01 00:00:00 @constraints  datetime:
          start?: string;
          //  @example 2023-01-01 00:00:00 @constraints  datetime:
          end?: string;
        }
      >;
    };
    uiLovelaceMinimalist: {
      // Reload dashboard configuration for UI Lovelace Minimalist
      reload: ServiceFunction<object, T, object>;
    };
    musicAssistant: {
      // undefined
      search: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: music_assistant
          config_entry_id: unknown;
          //  @example We Are The Champions
          name: string;
          //  @example playlist
          media_type?:
            | "artist"
            | "album"
            | "audiobook"
            | "playlist"
            | "podcast"
            | "track"
            | "radio";
          //  @example Queen
          artist?: string;
          //  @example News of the world
          album?: string;
          //
          search_options?: object;
          //  @example john
          username?: string;
        }
      >;
      // undefined
      getLibrary: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: music_assistant
          config_entry_id: unknown;
          //  @example playlist
          media_type:
            | "artist"
            | "album"
            | "audiobook"
            | "playlist"
            | "podcast"
            | "track"
            | "radio";
          //  @example true @constraints  boolean:
          favorite?: boolean;
          //  @example We Are The Champions
          search?: string;
          //
          pagination?: object;
          //  @example random
          order_by?:
            | "name"
            | "name_desc"
            | "sort_name"
            | "sort_name_desc"
            | "timestamp_added"
            | "timestamp_added_desc"
            | "last_played"
            | "last_played_desc"
            | "play_count"
            | "play_count_desc"
            | "year"
            | "year_desc"
            | "position"
            | "position_desc"
            | "artist_name"
            | "artist_name_desc"
            | "random"
            | "random_play_count";
          //  @example single
          album_type?: "album" | "single" | "compilation" | "ep" | "unknown";
          //  @example true @constraints  boolean:
          album_artists_only?: boolean;
          //  @example john
          username?: string;
        }
      >;
      // undefined
      playMedia: ServiceFunction<
        object,
        T,
        {
          //  @example spotify://playlist/aabbccddeeff @constraints  object: multiple: false
          media_id: object;
          //  @example playlist
          media_type?:
            | "artist"
            | "album"
            | "audiobook"
            | "folder"
            | "playlist"
            | "podcast"
            | "track"
            | "radio";
          //  @example Queen
          artist?: string;
          //  @example News of the world
          album?: string;
          //
          enqueue?: "play" | "replace" | "next" | "replace_next" | "add";
          //  @constraints  boolean:
          radio_mode?: boolean;
          //  @example latest
          start_item?: string;
          //  @example john
          username?: string;
        }
      >;
      // undefined
      playAnnouncement: ServiceFunction<
        object,
        T,
        {
          //  @example Dinner is ready!
          message?: string;
          //  @example tts.piper
          tts_entity_id?: string;
          //  @example http://someremotesite.com/doorbell.mp3
          url?: string;
          //  @example true @constraints  boolean:
          use_pre_announce?: boolean;
          //  @example http://someremotesite.com/chime.mp3
          pre_announce_url?: string;
          //  @example 75 @constraints  number: min: 1, max: 100, step: 1, mode: slider
          announce_volume?: number;
        }
      >;
      // undefined
      transferQueue: ServiceFunction<
        object,
        T,
        {
          //
          source_player?: string;
          //  @example true @constraints  boolean:
          auto_play?: boolean;
        }
      >;
      // undefined
      getQueue: ServiceFunction<object, T, object>;
    };
    inputDatetime: {
      // undefined
      reload: ServiceFunction<object, T, object>;
      // undefined
      setDatetime: ServiceFunction<
        object,
        T,
        {
          //  @example '2019-04-20'
          date?: string;
          //  @example '05:04:20' @constraints  time:
          time?: string;
          //  @example '2019-04-20 05:04:20'
          datetime?: string;
          //  @constraints  number: min: 0, max: 9223372036854776000, mode: box, step: 1
          timestamp?: number;
        }
      >;
    };
    commandLine: {
      // undefined
      reload: ServiceFunction<object, T, object>;
    };
    forecastSolar: {
      // undefined
      getForecast: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: forecast_solar
          config_entry: unknown;
          //  @constraints  datetime:
          start?: string;
          //  @constraints  datetime:
          end?: string;
          //
          resolution?: "raw" | "hourly";
        }
      >;
    };
    zonneplanOne: {
      // Refetch statistics from a given date until now, repairing any gaps or incorrect historical values.
      fetchStatistics: ServiceFunction<
        object,
        T,
        {
          // The data endpoint to refetch statistics for. @example electricity
          endpoint: "electricity" | "gas";
          // The date to start refetching from. Accepted formats: YYYYMMDD or YYYY-MM-DD. @example 2025-01-01
          start_date: string;
          // Optionally limit the refetch to a specific connection UUID. If omitted, all matching connections are updated (see last part of statistics_id: `zonneplan_one:electricity_delivered_xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`).
          connection_uuid?: string;
        }
      >;
    };
    hue: {
      // undefined
      hueActivateScene: ServiceFunction<
        object,
        T,
        {
          //  @example Living Room
          group_name?: string;
          //  @example Energize
          scene_name?: string;
          //  @constraints  boolean:
          dynamic?: boolean;
        }
      >;
      // undefined
      activateScene: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 3600, unit_of_measurement: seconds, step: 1, mode: slider
          transition?: number;
          //  @constraints  boolean:
          dynamic?: boolean;
          //
          scene_customization?: object;
        }
      >;
    };
    roborock: {
      // undefined
      getMaps: ServiceFunction<object, T, object>;
      // undefined
      getVacuumCurrentPosition: ServiceFunction<object, T, object>;
      // undefined
      setVacuumGotoPosition: ServiceFunction<
        object,
        T,
        {
          //  @example 27500
          x: string;
          //  @example 32000
          y: string;
        }
      >;
      // undefined
      setVacuumZonedCleaning: ServiceFunction<
        object,
        T,
        {
          //  @example 28582
          x1: string;
          //  @example 21363
          y1: string;
          //  @example 27425
          x2: string;
          //  @example 22816
          y2: string;
          //  @constraints  number: min: 0, max: 2, step: 1, mode: slider
          repeats: number;
        }
      >;
    };
    trend: {
      // undefined
      reload: ServiceFunction<object, T, object>;
    };
    eufySecurity: {
      // Pull latest data from cloud and update internal state
      forceSync: ServiceFunction<object, T, object>;
      // Send a JSON message to Web Socket
      sendMessage: ServiceFunction<
        object,
        T,
        {
          // Raw message in JSON format
          message: string;
        }
      >;
      // Set Log Level of Add-on, this is needed to debug issues happening in eufy-security-ws add-on. Before calling a problematic command, set the log level (preferable to debug), execute your command and revert it back to info.
      setLogLevel: ServiceFunction<
        object,
        T,
        {
          // Log Level Option
          log_level:
            "silly" | "trace" | "debug" | "info" | "warn" | "error" | "fatal";
        }
      >;
      // Trigger Alarm for a Duration
      triggerBaseAlarmWithDuration: ServiceFunction<
        object,
        T,
        {
          // Duration in seconds @example 10 @constraints  number: min: 0, max: 300, step: 1, mode: slider
          duration: number;
        }
      >;
      // Reset Alarm for Alarm Panel
      resetAlarm: ServiceFunction<object, T, object>;
      // Arm Customer 1 for Alarm Panel
      alarmArmCustom1: ServiceFunction<object, T, object>;
      // Arm Customer 2 for Alarm Panel
      alarmArmCustom2: ServiceFunction<object, T, object>;
      // Arm Customer 3 for Alarm Panel
      alarmArmCustom3: ServiceFunction<object, T, object>;
      // Switch to geofence mode
      geofence: ServiceFunction<object, T, object>;
      // Switch to schedule mode
      schedule: ServiceFunction<object, T, object>;
      // Only supported if no doorbell device is registered at the station where the chime is to be performed
      chime: ServiceFunction<
        object,
        T,
        {
          // Ringtone ID? @example 419 @constraints  number: min: 0, max: 999999, step: 1, mode: slider
          ringtone: number;
        }
      >;
      // Reboot station
      reboot: ServiceFunction<object, T, object>;
      // Turn Alarm off for Alarm Panel
      alarmOff: ServiceFunction<object, T, object>;
      // Generate Image for Camera
      generateImage: ServiceFunction<object, T, object>;
      // Send start live stream command to camera
      startP2PLivestream: ServiceFunction<object, T, object>;
      // Send stop live stream command to camera
      stopP2PLivestream: ServiceFunction<object, T, object>;
      // Send start live stream command to camera
      startRtspLivestream: ServiceFunction<object, T, object>;
      // Send stop live stream command to camera
      stopRtspLivestream: ServiceFunction<object, T, object>;
      // Call PTZ command for supported PTZ cameras
      ptz: ServiceFunction<
        object,
        T,
        {
          // Direction Option
          direction: "ROTATE360" | "DOWN" | "UP" | "RIGHT" | "LEFT";
        }
      >;
      // Look up for supported PTZ cameras
      ptzUp: ServiceFunction<object, T, object>;
      // Look down for supported PTZ cameras
      ptzDown: ServiceFunction<object, T, object>;
      // Look left for supported PTZ cameras
      ptzLeft: ServiceFunction<object, T, object>;
      // Look right for supported PTZ cameras
      ptzRight: ServiceFunction<object, T, object>;
      // Rotate 360 degrees for supported PTZ cameras
      ptz360: ServiceFunction<object, T, object>;
      // Set a preset position for supported cameras
      presetPosition: ServiceFunction<
        object,
        T,
        {
          // Position Option @constraints  number: min: 0, max: 3, step: 1, mode: slider
          position: number;
        }
      >;
      // Save a new preset position for supported cameras
      savePresetPosition: ServiceFunction<
        object,
        T,
        {
          // Position Option @constraints  number: min: 0, max: 3, step: 1, mode: slider
          position: number;
        }
      >;
      // Delete an existing preset position for supported cameras
      deletePresetPosition: ServiceFunction<
        object,
        T,
        {
          // Position Option @constraints  number: min: 0, max: 3, step: 1, mode: slider
          position: number;
        }
      >;
      // Calibrate supported cameras
      calibrate: ServiceFunction<object, T, object>;
      // Trigger Alarm for a Duration
      triggerCameraAlarmWithDuration: ServiceFunction<
        object,
        T,
        {
          // Duration in seconds @example 10 @constraints  number: min: 0, max: 300, step: 1, mode: slider
          duration: number;
        }
      >;
      // Send quick response, this works ONLY when camera is streaming via P2P (not RTSP)
      quickResponse: ServiceFunction<
        object,
        T,
        {
          // Voice ID stored in attributes @example 419 @constraints  number: min: 0, max: 999999, step: 1, mode: slider
          voice_id: number;
        }
      >;
      // Snooze Alarm for a Duration
      snooze: ServiceFunction<
        object,
        T,
        {
          // Snooze Duration in seconds @example 10 @constraints  number: min: 0, max: 1000, step: 1, mode: slider
          snooze_time: number;
          // Will chime be snoozed? @constraints  boolean:
          snooze_chime: boolean;
          // Will motion notifications be snoozed? @constraints  boolean:
          snooze_motion: boolean;
          // Will home base be snoozed? @constraints  boolean:
          snooze_homebase: boolean;
        }
      >;
    };
    todo: {
      // undefined
      addItem: ServiceFunction<
        object,
        T,
        {
          //  @example Submit income tax return
          item: string;
          //  @example 2023-11-17 @constraints  date:
          due_date?: string;
          //  @example 2023-11-17 13:30:00 @constraints  datetime:
          due_datetime?: string;
          //  @example A more complete description of the to-do item than that provided by the summary.
          description?: string;
        }
      >;
      // undefined
      updateItem: ServiceFunction<
        object,
        T,
        {
          //  @example Submit income tax return
          item: string;
          //  @example Something else
          rename?: string;
          //  @example needs_action
          status?: "needs_action" | "completed";
          //  @example 2023-11-17 @constraints  date:
          due_date?: string;
          //  @example 2023-11-17 13:30:00 @constraints  datetime:
          due_datetime?: string;
          //  @example A more complete description of the to-do item than that provided by the summary.
          description?: string;
        }
      >;
      // undefined
      removeItem: ServiceFunction<
        object,
        T,
        {
          //  @example Submit income tax return
          item: string;
        }
      >;
      // undefined
      getItems: ServiceFunction<
        object,
        T,
        {
          //  @example needs_action
          status?: "needs_action" | "completed";
        }
      >;
      // undefined
      removeCompletedItems: ServiceFunction<object, T, object>;
    };
    googleAssistantSdk: {
      // undefined
      sendTextCommand: ServiceFunction<
        object,
        T,
        {
          //  @example turn off kitchen TV
          command?: string;
          //  @example media_player.living_room_speaker
          media_player?: string;
        }
      >;
    };
    google: {
      // undefined
      createEvent: ServiceFunction<
        object,
        T,
        {
          //  @example Bowling
          summary: string;
          //  @example Birthday bowling
          description?: string;
          //  @example 2022-03-22 20:00:00
          start_date_time?: string;
          //  @example 2022-03-22 22:00:00
          end_date_time?: string;
          //  @example 2022-03-10
          start_date?: string;
          //  @example 2022-03-11
          end_date?: string;
          //  @example 'days': 2 or 'weeks': 2 @constraints  object: multiple: false
          in?: object;
          //  @example Conference Room - F123, Bldg. 002
          location?: string;
        }
      >;
    };
    teslaFleet: {
      // undefined
      navigateToDestination: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          //  @example 1600 Amphitheatre Parkway, Mountain View, CA
          destination: string;
        }
      >;
      // undefined
      navigateToCoordinates: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          //  @example {'latitude': -27.9699373, 'longitude': 153.4081865} @constraints  location: radius: false
          gps: unknown;
        }
      >;
      // undefined
      navigateToWaypoints: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          //  @example ['ChIJVTPokywQkFQRmtVEaUZlJRA', 'ChIJQWCmo89rkFQRZQfQ6oJUz7o']
          place_ids: string;
        }
      >;
    };
    bambuLab: {
      // Send an arbitrary gcode command to the 3D printer
      sendCommand: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          // The command to send to the printer. Must have a trailing new line. @example M104 S200
          command: string;
        }
      >;
      // Print sliced 3MF file stored on the SD card
      printProjectFile: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          // Filename on SD card @example cache/filename.3mf
          filepath: string;
          //  @constraints  number: mode: box, min: 1, max: 100, step: 1
          plate: number;
          //  @constraints  boolean:
          timelapse: boolean;
          //  @constraints  boolean:
          bed_leveling: boolean;
          //  @constraints  boolean:
          flow_cali: boolean;
          //  @constraints  boolean:
          vibration_cali: boolean;
          //  @constraints  boolean:
          layer_inspect: boolean;
          //  @constraints  boolean:
          use_ams: boolean;
          // https://community.home-assistant.io/t/bambu-lab-x1-x1c-mqtt/489510/738 @example 2,-1,0
          ams_mapping: string;
        }
      >;
      // Skip objects currently being printed
      skipObjects: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          // Object IDs are available from printable objects entity attributes @example 409,1463
          objects: string;
        }
      >;
      // Move the printhead or bed
      moveAxis: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          // The axis to move. X/P/H printers, X and Y move the printhead, Z moves the bed. A1, X moves the printhead, Y the bed, Z moves the gantry. @example X
          axis: "X" | "Y" | "Z" | "Home";
          // The distance (in mm) to move the axis A negative distance moves Z up, X left, Y forward. @example 10 @constraints  number: min: -100, max: 100, step: 1, mode: slider
          distance?: number;
        }
      >;
      // Unload the filament currently loaded into the extruder
      unloadFilament: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
        }
      >;
      // Load a new filament into the extruder passed an AMS tray or an External spool entity
      loadFilament: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          // Target nozzle temperature once the filament is loaded. By default uses the midpoint between min and max temperature of the chosen filament. @example 220 @constraints  number: min: 0, max: 250, step: 1, mode: slider
          temperature?: number;
        }
      >;
      // Retry loading external filament
      retryLoadFilament: ServiceFunction<object, T, object>;
      // Once loading external filament is done, use this action to signal that to the printer.
      doneLoadFilament: ServiceFunction<object, T, object>;
      // Perform an extrusion or extraction of the loaded filament
      extrudeRetract: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          // The type of extrude action to perform @example Extrude
          type: "Extrude" | "Retract";
          // Perform extrusion or retraction if nozzle temperature is below 170ºC. @constraints  boolean:
          force?: boolean;
        }
      >;
      // Sets filament details on an AMS tray or an External spool entity
      setFilament: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          // Bambu's filament ID. E.g. GFL96 is Generic PLA Silk @example GFL96
          tray_info_idx: string;
          // RGBA value for the color. E.g. FF0000FF is opaque red. @example FF0000FF
          tray_color: string;
          // Type of filament. E.g. 'PLA' or 'PETG' @example PLA
          tray_type: string;
          // The minimum temperature that it is recommended to print this filament at. @example 220 @constraints  number: min: 160, max: 300, step: 1, mode: slider
          nozzle_temp_min: number;
          // The maximum temperature that it is recommended to print this filament at. @example 220 @constraints  number: min: 160, max: 300, step: 1, mode: slider
          nozzle_temp_max: number;
        }
      >;
      // Gets a json string with details about all known filaments
      getFilamentData: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
        }
      >;
      // Triggers the AMS to attempt to re-read the RFID tag on the current spool.
      readRfid: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
        }
      >;
      // Starts AMS filament drying.
      startFilamentDrying: ServiceFunction<
        object,
        T,
        {
          //
          device_id: string;
          // AMS 2 max is 65C. AMS HT max is 85C. @example 45 @constraints  number: min: 45, max: 85, step: 1, mode: slider
          temp: number;
          //  @constraints  boolean:
          rotate_tray: boolean;
          //  @constraints  number: min: 1, max: 24, step: 1, mode: slider
          duration: number;
        }
      >;
      // Stops AMS filament drying.
      stopFilamentDrying: ServiceFunction<
        object,
        T,
        {
          // Select the AMS 2 or AMS HT device to stop drying on.
          device_id: string;
        }
      >;
    };
    calendar: {
      // undefined
      createEvent: ServiceFunction<
        object,
        T,
        {
          //  @example Department Party
          summary: string;
          //  @example Meeting to provide technical review for 'Phoenix' design.
          description?: string;
          //  @example 2022-03-22 20:00:00 @constraints  datetime:
          start_date_time?: string;
          //  @example 2022-03-22 22:00:00 @constraints  datetime:
          end_date_time?: string;
          //  @example 2022-03-22 @constraints  date:
          start_date?: string;
          //  @example 2022-03-23 @constraints  date:
          end_date?: string;
          //  @example {'days': 2} or {'weeks': 2}
          in?: object;
          //  @example Conference Room - F123, Bldg. 002
          location?: string;
        }
      >;
      // undefined
      getEvents: ServiceFunction<
        object,
        T,
        {
          //  @example 2022-03-22 20:00:00 @constraints  datetime:
          start_date_time?: string;
          //  @example 2022-03-22 22:00:00 @constraints  datetime:
          end_date_time?: string;
          //  @constraints  duration: enable_second: true
          duration?: {
            hours?: number;
            days?: number;
            minutes?: number;
            seconds?: number;
          };
        }
      >;
    };
    tadoHijack: {
      // undefined
      manualPoll: ServiceFunction<
        object,
        T,
        {
          //
          refresh_type?:
            | "all"
            | "zone"
            | "metadata"
            | "offsets"
            | "away"
            | "capabilities"
            | "presence"
            | "timetable"
            | "schedule";
          //
          entity_id?: string;
          //  @constraints  config_entry: integration: tado_hijack
          config_entry?: unknown;
        }
      >;
      // undefined
      resumeAllSchedules: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: tado_hijack
          config_entry?: unknown;
        }
      >;
      // undefined
      turnOffAllZones: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: tado_hijack
          config_entry?: unknown;
        }
      >;
      // undefined
      boostAllZones: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: tado_hijack
          config_entry?: unknown;
        }
      >;
      // undefined
      setMode: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //
          hvac_mode: "off" | "heat" | "auto";
          //  @constraints  number: min: 1, max: 1440, unit_of_measurement: min, step: 1, mode: slider
          duration?: number;
          //
          overlay: "manual" | "next_block" | "presence";
          //  @constraints  number: min: 5, max: 30, step: 0.1, unit_of_measurement: °C, mode: slider
          temperature?: number;
          //  @constraints  boolean:
          refresh_after: boolean;
        }
      >;
      // undefined
      setModeAllZones: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: tado_hijack
          config_entry?: unknown;
          //  @constraints  boolean:
          include_heating: boolean;
          //  @constraints  boolean:
          include_ac: boolean;
          //
          hvac_mode: "off" | "heat" | "auto";
          //  @constraints  number: min: 1, max: 1440, unit_of_measurement: min, step: 1, mode: slider
          duration?: number;
          //
          overlay: "manual" | "next_block" | "presence";
          //  @constraints  number: min: 5, max: 30, step: 0.1, unit_of_measurement: °C, mode: slider
          temperature?: number;
          //  @constraints  boolean:
          refresh_after: boolean;
        }
      >;
      // undefined
      setWaterHeaterMode: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //
          operation_mode: "off" | "heat" | "auto";
          //  @constraints  number: min: 1, max: 1440, unit_of_measurement: min, step: 1, mode: slider
          duration?: number;
          //
          overlay: "manual" | "next_block" | "presence";
          //  @constraints  number: min: 30, max: 65, step: 1, unit_of_measurement: °C, mode: slider
          temperature?: number;
          //  @constraints  boolean:
          refresh_after: boolean;
        }
      >;
      // undefined
      addMeterReading: ServiceFunction<
        object,
        T,
        {
          //  @constraints  config_entry: integration: tado_hijack
          config_entry: unknown;
          //  @constraints  number: min: 0, max: 9999999, mode: box, step: 1
          reading: number;
          //  @constraints  date:
          date?: string;
        }
      >;
      // undefined
      setSchedule: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //  @constraints  boolean:
          all_days?: boolean;
          //
          days?:
            | "monday_to_sunday"
            | "monday_to_friday"
            | "monday"
            | "tuesday"
            | "wednesday"
            | "thursday"
            | "friday"
            | "saturday"
            | "sunday";
          //
          timetable?: "one_day" | "three_day" | "seven_day";
          //  @constraints  boolean:
          activate?: boolean;
          //  @constraints  object: multiple: false
          blocks?: object;
          //
          schedule_entity?: string;
          //  @constraints  boolean:
          geolocation_override?: boolean;
        }
      >;
    };
    template: {
      // undefined
      reload: ServiceFunction<object, T, object>;
    };
    zha: {
      // undefined
      permit: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 254, unit_of_measurement: seconds, step: 1, mode: slider
          duration?: number;
          //  @example 00:0d:6f:00:05:7d:2d:34
          ieee?: string;
          //  @example 00:0a:bf:00:01:10:23:35
          source_ieee?: string;
          //  @example 1234-5678-1234-5678-AABB-CCDD-AABB-CCDD-EEFF
          install_code?: string;
          //  @example Z:000D6FFFFED4163B$I:52797BF4A5084DAA8E1712B61741CA024051
          qr_code?: string;
        }
      >;
      // undefined
      remove: ServiceFunction<
        object,
        T,
        {
          //  @example 00:0d:6f:00:05:7d:2d:34
          ieee: string;
        }
      >;
      // undefined
      setZigbeeClusterAttribute: ServiceFunction<
        object,
        T,
        {
          //  @example 00:0d:6f:00:05:7d:2d:34
          ieee: string;
          //  @constraints  number: min: 1, max: 65535, mode: box, step: 1
          endpoint_id: number;
          //  @constraints  number: min: 1, max: 65535, step: 1, mode: slider
          cluster_id: number;
          //
          cluster_type?: "in" | "out";
          //  @constraints  number: min: 1, max: 65535, step: 1, mode: slider
          attribute: number;
          //  @example 1
          value: string;
          //  @example 252
          manufacturer?: string;
        }
      >;
      // undefined
      issueZigbeeClusterCommand: ServiceFunction<
        object,
        T,
        {
          //  @example 00:0d:6f:00:05:7d:2d:34
          ieee: string;
          //  @constraints  number: min: 1, max: 65535, step: 1, mode: slider
          endpoint_id: number;
          //  @constraints  number: min: 1, max: 65535, step: 1, mode: slider
          cluster_id: number;
          //
          cluster_type?: "in" | "out";
          //  @constraints  number: min: 1, max: 65535, step: 1, mode: slider
          command: number;
          //
          command_type: "client" | "server";
          //  @example [arg1, arg2, argN] @constraints  object: multiple: false
          args?: object;
          //  @constraints  object: multiple: false
          params?: object;
          //  @example 252
          manufacturer?: string;
        }
      >;
      // undefined
      issueZigbeeGroupCommand: ServiceFunction<
        object,
        T,
        {
          //  @example 546
          group: string;
          //  @constraints  number: min: 1, max: 65535, step: 1, mode: slider
          cluster_id: number;
          //
          cluster_type?: "in" | "out";
          //  @constraints  number: min: 1, max: 65535, step: 1, mode: slider
          command: number;
          //  @example [arg1, arg2, argN] @constraints  object: multiple: false
          args?: object;
          //  @example 252
          manufacturer?: string;
        }
      >;
      // undefined
      warningDeviceSquawk: ServiceFunction<
        object,
        T,
        {
          //  @example 00:0d:6f:00:05:7d:2d:34
          ieee: string;
          //  @constraints  number: min: 0, max: 1, mode: box, step: 1
          mode?: number;
          //  @constraints  number: min: 0, max: 1, mode: box, step: 1
          strobe?: number;
          //  @constraints  number: min: 0, max: 3, mode: box, step: 1
          level?: number;
        }
      >;
      // undefined
      warningDeviceWarn: ServiceFunction<
        object,
        T,
        {
          //  @example 00:0d:6f:00:05:7d:2d:34
          ieee: string;
          //  @constraints  number: min: 0, max: 6, mode: box, step: 1
          mode?: number;
          //  @constraints  number: min: 0, max: 1, mode: box, step: 1
          strobe?: number;
          //  @constraints  number: min: 0, max: 3, mode: box, step: 1
          level?: number;
          //  @constraints  number: min: 0, max: 65535, unit_of_measurement: seconds, step: 1, mode: slider
          duration?: number;
          //  @constraints  number: min: 0, max: 100, step: 10, mode: slider
          duty_cycle?: number;
          //  @constraints  number: min: 0, max: 3, mode: box, step: 1
          intensity?: number;
        }
      >;
      // undefined
      enableLockUserCode: ServiceFunction<
        object,
        T,
        {
          //  @example 1
          code_slot: string;
        }
      >;
      // undefined
      disableLockUserCode: ServiceFunction<
        object,
        T,
        {
          //  @example 1
          code_slot: string;
        }
      >;
      // undefined
      clearLockUserCode: ServiceFunction<
        object,
        T,
        {
          //  @example 1
          code_slot: string;
        }
      >;
      // undefined
      setLockUserCode: ServiceFunction<
        object,
        T,
        {
          //  @example 1
          code_slot: string;
          //  @example 1234
          user_code: string;
        }
      >;
    };
    esphome: {
      // Performs the action notification of the node ks-xiaomi-21051182g
      ksXiaomi21051182GNotification: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          message: string;
          //  @example Example text
          title: string;
          //  @example 42 @constraints  number: mode: box
          duration: number;
          //  @example Example text
          type: string;
          //  @example False
          chime: boolean;
          //  @example 12.3 @constraints  number: mode: box, step: 0.001
          scale: number;
          //  @example Example text
          icon: string;
          //  @example Example text
          chime_file: string;
          //  @example 12.3 @constraints  number: mode: box, step: 0.001
          volume: number;
          //  @example Example text
          image: string;
        }
      >;
      // Performs the action notification_dismiss of the node ks-xiaomi-21051182g
      ksXiaomi21051182GNotificationDismiss: ServiceFunction<
        object,
        T,
        {
          //  @example 42 @constraints  number: mode: box
          id: number;
        }
      >;
      // Performs the action media_player_list of the node ks-xiaomi-21051182g
      ksXiaomi21051182GMediaPlayerList: ServiceFunction<object, T, object>;
      // Performs the action media_player_set of the node ks-xiaomi-21051182g
      ksXiaomi21051182GMediaPlayerSet: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          source: string;
          //  @example Example text
          player: string;
        }
      >;
      // Performs the action launch_app of the node ks-xiaomi-21051182g
      ksXiaomi21051182GLaunchApp: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          package_name: string;
        }
      >;
      // Performs the action announce of the node ks-xiaomi-21051182g
      ksXiaomi21051182GAnnounce: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          message: string;
          //  @example Example text
          url: string;
          //  @example 12.3 @constraints  number: mode: box, step: 0.001
          volume: number;
          //  @example 42 @constraints  number: mode: box
          repeat: number;
          //  @example 12.3 @constraints  number: mode: box, step: 0.001
          repeat_pause: number;
          //  @example False
          chime: boolean;
          //  @example Example text
          chime_file: string;
          //  @example Example text
          tts_engine: string;
          //  @example Example text
          tts_language: string;
          //  @example Example text
          tts_voice: string;
          //  @example False
          audio_only: boolean;
        }
      >;
      // Performs the action announce_stop of the node ks-xiaomi-21051182g
      ksXiaomi21051182GAnnounceStop: ServiceFunction<object, T, object>;
      // Performs the action intercom_call of the node ks-xiaomi-21051182g
      ksXiaomi21051182GIntercomCall: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          kiosk: string;
        }
      >;
      // Performs the action intercom_hangup of the node ks-xiaomi-21051182g
      ksXiaomi21051182GIntercomHangup: ServiceFunction<object, T, object>;
      // Performs the action intercom_answer of the node ks-xiaomi-21051182g
      ksXiaomi21051182GIntercomAnswer: ServiceFunction<object, T, object>;
      // Performs the action intercom_decline of the node ks-xiaomi-21051182g
      ksXiaomi21051182GIntercomDecline: ServiceFunction<object, T, object>;
      // Performs the action open_url of the node ks-xiaomi-21051182g
      ksXiaomi21051182GOpenUrl: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          url: string;
          //  @example False
          hold_mode: boolean;
        }
      >;
      // Performs the action close_url of the node ks-xiaomi-21051182g
      ksXiaomi21051182GCloseUrl: ServiceFunction<object, T, object>;
      // Performs the action shizuku_command of the node ks-xiaomi-21051182g
      ksXiaomi21051182GShizukuCommand: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          command: string;
          //  @example 42 @constraints  number: mode: box
          timeout: number;
        }
      >;
      // Performs the action set_brightness of the node ks-xiaomi-21051182g
      ksXiaomi21051182GSetBrightness: ServiceFunction<
        object,
        T,
        {
          //  @example 12.3 @constraints  number: mode: box, step: 0.001
          brightness: number;
        }
      >;
      // Performs the action set_screensaver_brightness of the node ks-xiaomi-21051182g
      ksXiaomi21051182GSetScreensaverBrightness: ServiceFunction<
        object,
        T,
        {
          //  @example 12.3 @constraints  number: mode: box, step: 0.001
          brightness: number;
        }
      >;
      // Performs the action vs_wake of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsWake: ServiceFunction<
        object,
        T,
        {
          //  @example 42 @constraints  number: mode: box
          slot: number;
        }
      >;
      // Performs the action vs_cancel of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsCancel: ServiceFunction<object, T, object>;
      // Performs the action vs_show of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsShow: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          prompt: string;
          //  @example False
          speak: boolean;
          //  @example 42 @constraints  number: mode: box
          pipeline: number;
          //  @example 42 @constraints  number: mode: box
          duration: number;
        }
      >;
      // Performs the action vs_start_timer of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsStartTimer: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          name: string;
          //  @example 42 @constraints  number: mode: box
          hours: number;
          //  @example 42 @constraints  number: mode: box
          minutes: number;
          //  @example 42 @constraints  number: mode: box
          seconds: number;
        }
      >;
      // Performs the action vs_list_timers of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsListTimers: ServiceFunction<object, T, object>;
      // Performs the action vs_pause_timer of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsPauseTimer: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          timer_id: string;
        }
      >;
      // Performs the action vs_resume_timer of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsResumeTimer: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          timer_id: string;
        }
      >;
      // Performs the action vs_cancel_timer of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsCancelTimer: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          timer_id: string;
        }
      >;
      // Performs the action vs_add_time of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsAddTime: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          timer_id: string;
          //  @example 42 @constraints  number: mode: box
          hours: number;
          //  @example 42 @constraints  number: mode: box
          minutes: number;
          //  @example 42 @constraints  number: mode: box
          seconds: number;
        }
      >;
      // Performs the action vs_remove_time of the node ks-xiaomi-21051182g
      ksXiaomi21051182GVsRemoveTime: ServiceFunction<
        object,
        T,
        {
          //  @example Example text
          timer_id: string;
          //  @example 42 @constraints  number: mode: box
          hours: number;
          //  @example 42 @constraints  number: mode: box
          minutes: number;
          //  @example 42 @constraints  number: mode: box
          seconds: number;
        }
      >;
    };
    cast: {
      // undefined
      showLovelaceView: ServiceFunction<
        object,
        T,
        {
          //
          entity_id: string;
          //  @example lovelace-cast
          dashboard_path?: string;
          //  @example downstairs
          view_path: string;
        }
      >;
    };
    sonos: {
      // undefined
      snapshot: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          with_group?: boolean;
        }
      >;
      // undefined
      restore: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          with_group?: boolean;
        }
      >;
      // undefined
      setSleepTimer: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 7200, unit_of_measurement: seconds, step: 1, mode: slider
          sleep_time?: number;
        }
      >;
      // undefined
      clearSleepTimer: ServiceFunction<object, T, object>;
      // undefined
      updateAlarm: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 1, max: 1440, mode: box, step: 1
          alarm_id: number;
          //  @example 07:00 @constraints  time:
          time?: string;
          //  @constraints  number: min: 0, max: 1, step: 0.01, mode: slider
          volume?: number;
          //  @constraints  boolean:
          enabled?: boolean;
          //  @constraints  boolean:
          include_linked_zones?: boolean;
        }
      >;
      // undefined
      playQueue: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 10000, mode: box, step: 1
          queue_position?: number;
        }
      >;
      // undefined
      removeFromQueue: ServiceFunction<
        object,
        T,
        {
          //  @constraints  number: min: 0, max: 10000, mode: box, step: 1
          queue_position?: number;
        }
      >;
      // undefined
      getQueue: ServiceFunction<object, T, object>;
    };
    automation: {
      // undefined
      trigger: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          skip_condition?: boolean;
        }
      >;
      // undefined
      toggle: ServiceFunction<object, T, object>;
      // undefined
      turnOn: ServiceFunction<object, T, object>;
      // undefined
      turnOff: ServiceFunction<
        object,
        T,
        {
          //  @constraints  boolean:
          stop_actions?: boolean;
        }
      >;
      // undefined
      reload: ServiceFunction<object, T, object>;
    };
  }
  export interface CustomEntityNameContainer {
    names:
      | "conversation.home_assistant"
      | "event.backup_automatic_backup"
      | "sensor.backup_backup_manager_state"
      | "sensor.backup_next_scheduled_automatic_backup"
      | "sensor.backup_last_successful_automatic_backup"
      | "sensor.backup_last_attempted_automatic_backup"
      | "sensor.backup_last_successful_automatic_backup_size"
      | "button.synchronize_devices"
      | "sensor.time"
      | "sensor.date"
      | "sensor.date_time"
      | "sensor.date_time_utc"
      | "sensor.date_time_iso"
      | "sensor.time_date"
      | "sensor.time_utc"
      | "stt.home_assistant_cloud"
      | "tts.home_assistant_cloud"
      | "binary_sensor.remote_ui"
      | "scene.ventilation_off"
      | "scene.ventilation_setting_1"
      | "scene.ventilation_setting_2"
      | "scene.ventilation_speed_3"
      | "script.set_home_to_away_mode"
      | "script.cast_camera_to_driveway_monitor"
      | "script.turn_off_all_lights"
      | "script.ventilation_on_full_speed"
      | "script.turn_ventilation_off"
      | "script.good_morning"
      | "script.show_ha_settings_on_tablet"
      | "script.toggle_garage_door"
      | "script.stop_streaming_camera"
      | "script.apply_mechanical_ventilation"
      | "group.household_people"
      | "group.downstairs_lights"
      | "group.office_lights"
      | "group.bedroom_lights"
      | "group.garden_lights"
      | "light.bedroom_group"
      | "light.office_group"
      | "light.garden_group"
      | "light.kitchen_table_group"
      | "light.living_room_group"
      | "light.kitchen_spots"
      | "light.kitchen_group"
      | "light.living_room_spots"
      | "light.attic_group"
      | "zone.work_claire"
      | "zone.parents_rens"
      | "zone.parents_claire"
      | "zone.frontliners"
      | "zone.de_keet"
      | "input_boolean.minimalist_welcome_toggle"
      | "input_boolean.ventilation_request_shower"
      | "input_boolean.ventilation_request_toilet"
      | "input_boolean.cheapest_hour"
      | "input_boolean.tesla_automatisch_laden"
      | "input_select.airco_energie_modus"
      | "input_number.nye_tv_delay"
      | "input_number.garage_door_current_orientation"
      | "input_number.garage_door_last_orientation"
      | "input_number.cheapest_hour_average_price"
      | "input_number.tesla_laadvermogen"
      | "input_number.tesla_accucapaciteit"
      | "input_number.tesla_doelniveau"
      | "input_number.tesla_aangenomen_accuniveau"
      | "zone.home"
      | "input_select.wled_live_override"
      | "person.rens"
      | "person.claire"
      | "device_tracker.oneplus_7t_pro"
      | "device_tracker.claire_s_telefoon"
      | "device_tracker.rens_iphone"
      | "tag.217c05de_0873_415d_988f_9716201958eb"
      | "sun.sun"
      | "sensor.sun_next_dawn"
      | "sensor.sun_next_dusk"
      | "sensor.sun_next_midnight"
      | "sensor.sun_next_noon"
      | "sensor.sun_next_rising"
      | "sensor.sun_next_setting"
      | "input_text.tesla_thuislocatie_trefwoord"
      | "input_text.tesla_laadplan"
      | "binary_sensor.humidity_rising"
      | "binary_sensor.morning"
      | "binary_sensor.evening"
      | "binary_sensor.night"
      | "binary_sensor.afternoon"
      | "camera.buienradar"
      | "todo.shopping_list"
      | "weather.buienradar"
      | "ai_task.google_ai_task"
      | "conversation.google_ai_conversation"
      | "stt.google_ai_stt"
      | "tts.google_ai_tts"
      | "binary_sensor.iphone_focus"
      | "binary_sensor.renss_iphone_kiosk_mode"
      | "binary_sensor.renss_iphone_kiosk_screensaver"
      | "device_tracker.iphone"
      | "notify.renss_iphone"
      | "sensor.iphone_sim_1"
      | "sensor.iphone_battery_state"
      | "sensor.iphone_battery_level"
      | "sensor.iphone_storage"
      | "sensor.iphone_connection_type"
      | "sensor.iphone_bssid"
      | "sensor.iphone_last_update_trigger"
      | "sensor.iphone_ssid"
      | "sensor.iphone_sim_2"
      | "sensor.iphone_geocoded_location"
      | "sensor.iphone_activity"
      | "sensor.iphone_steps"
      | "sensor.iphone_distance"
      | "sensor.iphone_floors_descended"
      | "sensor.iphone_average_active_pace"
      | "sensor.iphone_floors_ascended"
      | "sensor.renss_iphone_app_version"
      | "sensor.renss_iphone_location_permission"
      | "sensor.renss_iphone_audio_output"
      | "sensor.renss_iphone_pressure"
      | "sensor.rens_iphone_current_cadence"
      | "sensor.rens_iphone_current_pace"
      | "sensor.rens_iphone_focus_name"
      | "device_tracker.galaxy_watch5_yr0h"
      | "notify.galaxy_watch5_yr0h"
      | "sensor.galaxy_watch5_yr0h_battery_level"
      | "sensor.galaxy_watch5_yr0h_battery_state"
      | "sensor.galaxy_watch5_yr0h_charger_type"
      | "device_tracker.xiaomi_pad_5"
      | "notify.xiaomi_pad_5"
      | "sensor.xiaomi_pad_5_battery_level"
      | "sensor.xiaomi_pad_5_battery_state"
      | "sensor.xiaomi_pad_5_charger_type"
      | "device_tracker.pixel_5_2"
      | "notify.pixel_5"
      | "sensor.pixel_5_battery_level"
      | "sensor.pixel_5_battery_state"
      | "sensor.pixel_5_charger_type"
      | "device_tracker.pixel_9"
      | "notify.pixel_9"
      | "sensor.pixel_9_battery_level"
      | "sensor.pixel_9_battery_state"
      | "sensor.pixel_9_charger_type"
      | "device_tracker.rens_iphone_apple_watch"
      | "button.wled_restart_2"
      | "button.woonkamer_wled_next_playlist_entry"
      | "light.wled_2"
      | "number.wled_speed_2"
      | "number.wled_intensity_2"
      | "select.wled_live_override_2"
      | "select.wled_playlist_2"
      | "select.wled_preset_2"
      | "select.wled_color_palette_2"
      | "sensor.wled_estimated_current_2"
      | "sensor.wled_led_count_2"
      | "sensor.wled_max_current_2"
      | "sensor.wled_ip"
      | "switch.wled_nightlight_2"
      | "switch.wled_sync_send_2"
      | "switch.wled_sync_receive_2"
      | "switch.woonkamer_wled_audio_reactive"
      | "switch.wled_reverse_2"
      | "switch.wled_freeze"
      | "update.wled_firmware_2"
      | "binary_sensor.zonnescherm_overheating"
      | "button.zonnescherm_reboot"
      | "cover.zonnescherm"
      | "sensor.zonnescherm_power"
      | "sensor.zonnescherm_energy"
      | "button.shelly_plus_1_reboot"
      | "event.shellyplus1_a8032ab8a210_input_0"
      | "switch.garage_door"
      | "update.shelly_plus_1_firmware_update"
      | "button.garage_rensflix_scan_clients"
      | "media_player.chromecast"
      | "remote.chromecast"
      | "media_player.lg_c8"
      | "sensor.tado_thuis_api_status"
      | "sensor.tado_thuis_home_mode"
      | "sensor.tado_thuis_tado_generation"
      | "sensor.tado_thuis_proxy_url"
      | "sensor.tado_thuis_proxy_token"
      | "sensor.tado_thuis_api_limit"
      | "sensor.tado_thuis_api_remaining"
      | "sensor.tado_thuis_outdoor_absolute_humidity"
      | "sensor.tado_thuis_quota_reset_last"
      | "sensor.tado_thuis_quota_reset_expected_window"
      | "sensor.tado_thuis_quota_reset_next"
      | "sensor.tado_thuis_quota_reset_pattern_confidence"
      | "sensor.tado_thuis_quota_reset_history_count"
      | "sensor.tado_thuis_current_zone_interval"
      | "sensor.tado_thuis_min_interval_configured"
      | "sensor.tado_thuis_min_interval_enforced"
      | "sensor.tado_thuis_reduced_polling_interval"
      | "sensor.tado_thuis_debounce_time"
      | "sensor.tado_thuis_presence_poll_interval"
      | "sensor.tado_thuis_slow_poll_interval"
      | "sensor.tado_thuis_capabilities_refresh_interval"
      | "sensor.tado_thuis_plan_refresh_max_age"
      | "sensor.tado_thuis_offset_poll_interval"
      | "sensor.tado_thuis_auto_quota_percent"
      | "sensor.tado_thuis_throttle_threshold"
      | "sensor.tado_thuis_jitter_percent"
      | "sensor.tado_thuis_reduced_polling_start"
      | "sensor.tado_thuis_reduced_polling_end"
      | "sensor.tado_thuis_suppress_redundant_calls"
      | "sensor.tado_thuis_suppress_redundant_buttons"
      | "sensor.woonkamer_heating_power"
      | "sensor.woonkamer_zone_mode"
      | "sensor.woonkamer_humidity"
      | "sensor.woonkamer_dew_point"
      | "sensor.woonkamer_mold_risk"
      | "sensor.woonkamer_next_schedule_change"
      | "sensor.zolder_next_schedule_change"
      | "sensor.woonkamer_next_schedule_temperature"
      | "sensor.zolder_next_schedule_temperature"
      | "sensor.woonkamer_next_schedule_mode"
      | "sensor.zolder_next_schedule_mode"
      | "sensor.woonkamer_next_time_block_start"
      | "sensor.zolder_next_time_block_start"
      | "sensor.tado_thuis_log_level"
      | "sensor.tado_thuis_quota_safety_reserve"
      | "sensor.tado_thuis_simulated_daily_limit"
      | "sensor.tado_thuis_outdoor_weather_entity"
      | "sensor.tado_thuis_outdoor_temp_entity"
      | "sensor.tado_thuis_outdoor_humidity_entity"
      | "sensor.tado_thuis_ventilation_ah_threshold"
      | "sensor.tado_thuis_scan_interval"
      | "sensor.tado_thuis_window_resume_batch_s"
      | "sensor.tado_thuis_offset_cal_window_settle_s"
      | "sensor.tado_thuis_offset_cal_send_cooldown_s"
      | "sensor.woonkamer_woonkamer_window_contacts"
      | "sensor.zolder_zolder_window_contacts"
      | "sensor.tado_thuis_ru1795430400_local_temperature"
      | "sensor.tado_thuis_ru1795430400_local_humidity"
      | "switch.woonkamer_woonkamer_resume_schedule_after_close"
      | "switch.zolder_zolder_resume_schedule_after_close"
      | "switch.tado_thuis_polling_active"
      | "switch.tado_thuis_reduced_polling_logic"
      | "switch.woonkamer_schedule"
      | "switch.woonkamer_dazzle_mode"
      | "switch.woonkamer_early_start"
      | "binary_sensor.tado_thuis_heating_demand"
      | "binary_sensor.woonkamer_mold_risk"
      | "binary_sensor.tado_thuis_reduced_polling_active"
      | "binary_sensor.tado_thuis_call_jitter_enabled"
      | "binary_sensor.tado_thuis_disable_polling_when_throttled"
      | "binary_sensor.tado_thuis_refresh_after_resume"
      | "binary_sensor.tado_thuis_refresh_plans_after_reset"
      | "binary_sensor.tado_thuis_full_cloud_mode"
      | "binary_sensor.tado_thuis_link_local_devices"
      | "binary_sensor.tado_thuis_proxy_local_entities"
      | "binary_sensor.tado_thuis_feature_dew_point"
      | "binary_sensor.tado_thuis_feature_mold_detection"
      | "binary_sensor.tado_thuis_fetch_extended_data"
      | "binary_sensor.tado_thuis_window_resume_batch"
      | "binary_sensor.tado_thuis_recovery_cloud_replay"
      | "binary_sensor.tado_thuis_feature_flow_temperature_optimization"
      | "binary_sensor.tado_thuis_log_version_prefix"
      | "binary_sensor.tado_smart_thermostat_ru1795430400_battery"
      | "binary_sensor.tado_smart_thermostat_ru1795430400_cloud_connection"
      | "binary_sensor.tado_ib_thuis_cloud_connection"
      | "binary_sensor.zolder_overlay"
      | "binary_sensor.zolder_power"
      | "binary_sensor.zolder_connectivity"
      | "binary_sensor.tado_thuis_presence_state"
      | "button.tado_thuis_refresh_metadata"
      | "button.tado_thuis_refresh_capabilities"
      | "button.woonkamer_woonkamer_refresh_capabilities"
      | "button.zolder_zolder_refresh_capabilities"
      | "button.tado_thuis_refresh_offsets"
      | "button.tado_thuis_refresh_away"
      | "button.tado_thuis_refresh_presence"
      | "button.tado_thuis_full_manual_poll"
      | "button.tado_thuis_resume_all_schedules"
      | "button.tado_thuis_turn_off_all_zones"
      | "button.tado_thuis_boost_all_zones"
      | "button.woonkamer_resume_schedule"
      | "button.tado_thuis_calibrate_offsets"
      | "button.woonkamer_woonkamer_calibrate_offset"
      | "button.tado_thuis_refresh_all_timetables"
      | "button.woonkamer_woonkamer_refresh_timetable"
      | "button.zolder_zolder_refresh_timetable"
      | "button.tado_thuis_refresh_all_zone_plans"
      | "button.woonkamer_woonkamer_fetch_weekly_plan"
      | "button.zolder_zolder_fetch_weekly_plan"
      | "button.tado_thuis_ru1795430400_local_identify"
      | "button.tado_thuis_ib0819992320_local_identify"
      | "number.tado_smart_thermostat_ru1795430400_temperature_offset"
      | "number.woonkamer_away_temperature"
      | "number.zolder_target_temperature"
      | "number.woonkamer_open_window_timeout"
      | "number.woonkamer_woonkamer_window_open_delay"
      | "number.zolder_zolder_window_open_delay"
      | "number.woonkamer_woonkamer_window_close_delay"
      | "number.zolder_zolder_window_close_delay"
      | "number.tado_thuis_linked_resume_delay"
      | "number.tado_thuis_offset_cal_spread_threshold"
      | "number.woonkamer_woonkamer_offset_calibration_threshold"
      | "select.tado_thuis_presence_mode"
      | "select.tado_thuis_offset_cal_interval"
      | "select.woonkamer_woonkamer_offset_auto_calibrate"
      | "select.tado_thuis_timetable_type_all_zones"
      | "select.woonkamer_woonkamer_schedule_mode"
      | "select.zolder_zolder_schedule_mode"
      | "select.woonkamer_temperature_source"
      | "select.woonkamer_humidity_source"
      | "select.woonkamer_woonkamer_window_sensor"
      | "select.woonkamer_woonkamer_remove_window_sensor"
      | "select.woonkamer_woonkamer_window_mode"
      | "select.zolder_temperature_source"
      | "select.zolder_humidity_source"
      | "select.zolder_zolder_window_sensor"
      | "select.zolder_zolder_remove_window_sensor"
      | "select.zolder_zolder_window_mode"
      | "select.tado_thuis_ru1795430400_local_temperature_display_units"
      | "climate.tado_thuis_ru1795430400_local_climate"
      | "water_heater.zolder"
      | "calendar.tado_thuis_2_zone_plan"
      | "calendar.tado_thuis_0_zone_plan"
      | "sensor.garage_rensflix"
      | "climate.henk"
      | "event.henk_notification"
      | "number.henk_sleep_timer"
      | "sensor.henk_humidity"
      | "sensor.slaapkamer_henk_filter_remaining"
      | "sensor.henk_sleep_timer"
      | "sensor.henk_schedule_turn_on"
      | "sensor.henk_schedule_turn_off"
      | "switch.henk_power"
      | "switch.henk_lighting"
      | "update.garage_rensflix_update"
      | "sensor.slaapkamer_henk_energy_today"
      | "weather.huis"
      | "sensor.henk_energy_yesterday"
      | "sensor.energyzero_today_gas_current_hour_price"
      | "sensor.energyzero_today_gas_next_hour_price"
      | "sensor.energyzero_today_energy_current_hour_price"
      | "sensor.energyzero_today_energy_next_hour_price"
      | "sensor.energyzero_today_energy_average_price"
      | "sensor.energyzero_today_energy_max_price"
      | "sensor.energyzero_today_energy_min_price"
      | "sensor.energyzero_today_energy_highest_price_time"
      | "sensor.energyzero_today_energy_lowest_price_time"
      | "sensor.energyzero_today_energy_percentage_of_max"
      | "sensor.energyzero_today_energy_hours_priced_equal_or_lower"
      | "sensor.energyzero_today_energy_all_in_current_price"
      | "sensor.energyzero_today_energy_all_in_next_price"
      | "sensor.energyzero_today_energy_all_in_average_price"
      | "sensor.energyzero_today_energy_all_in_max_price"
      | "sensor.energyzero_today_energy_all_in_min_price"
      | "sensor.henk_energy_this_month"
      | "ai_task.openai_ai_task"
      | "ai_task.openai_evaluation"
      | "conversation.chatgpt"
      | "stt.openai_stt"
      | "tts.openai_tts"
      | "calendar.kantoor_sonarr"
      | "sensor.sonarr_upcoming"
      | "switch.mini_graph_card_pre_release"
      | "switch.card_mod_pre_release"
      | "update.webrtc_camera_update"
      | "update.plex_recently_added_sensor_update"
      | "update.kiosk_mode_update_2"
      | "update.custom_icons_update"
      | "update.zonneplan_update"
      | "update.ha_mcp_manage_home_assistant_with_ai"
      | "update.tado_hijack_update"
      | "update.my_cards_bundle_update"
      | "update.bambu_lab_update"
      | "update.mini_graph_card_update"
      | "update.light_entity_card_update"
      | "update.weather_radar_card_update"
      | "update.mini_media_player_update"
      | "update.button_card_update"
      | "update.browser_mod_update"
      | "update.entso_e_transparency_platform_update"
      | "update.simple_weather_card_update"
      | "update.auto_entities_update"
      | "update.ui_lovelace_minimalist_update"
      | "update.eufy_security_update"
      | "update.mushroom_update"
      | "update.card_mod_update"
      | "update.layout_card_update"
      | "update.state_switch_update"
      | "update.virtual_battery_update"
      | "update.hass_hue_icons_update"
      | "sensor.henk_energy_last_month"
      | "media_player.nest_hub_2"
      | "media_player.woonkamer_tv_2"
      | "button.lg_webos_tv_oled55c8pla_favorite_current_song_2"
      | "media_player.lg_webos_tv_oled55c8pla_2"
      | "button.renss_macbook_pro_favorite_current_song_2"
      | "media_player.renss_macbook_pro_3"
      | "button.renss_macbook_pro_2_favorite_current_song"
      | "media_player.renss_macbook_pro_2"
      | "button.android_tv_favorite_current_song_2"
      | "media_player.android_tv_3"
      | "button.macbook_pro_van_agxeed_favorite_current_song"
      | "media_player.macbook_pro_van_agxeed"
      | "button.nest_wifi_kantoor_favorite_current_song"
      | "media_player.nest_wifi_kantoor_ma"
      | "button.nest_hub_favorite_current_song"
      | "media_player.nest_hub_ma"
      | "button.woonkamer_tv_favorite_current_song"
      | "media_player.woonkamer_tv"
      | "button.living_room_favorite_current_song_2"
      | "media_player.living_room_2"
      | "sensor.tesla_laadadvies"
      | "binary_sensor.tesla_laden_gewenst"
      | "sensor.count_lights_on"
      | "sensor.living_room_temperature"
      | "sensor.living_room_humidity"
      | "sensor.outside_temperature"
      | "sensor.outside_humidity"
      | "sensor.rain_incoming"
      | "sensor.lg_channel"
      | "sensor.date_and_time"
      | "sensor.optimaal_airco_setpoint"
      | "fan.mechanical_ventilation"
      | "cover.garage_door_cover"
      | "sensor.energy_prices"
      | "sensor.energy_production_today"
      | "sensor.energy_production_today_remaining"
      | "sensor.energy_production_tomorrow"
      | "sensor.power_highest_peak_time_today"
      | "sensor.power_highest_peak_time_tomorrow"
      | "sensor.power_production_now"
      | "sensor.energy_current_hour"
      | "sensor.energy_next_hour"
      | "sensor.cpu_temperature"
      | "binary_sensor.hue_motion_sensor_hal_motion"
      | "binary_sensor.tv_entertainment_configuration"
      | "binary_sensor.entertainmentruimte_1_entertainment_configuration"
      | "binary_sensor.hal_motion"
      | "event.niko_eetkamer_button_2"
      | "event.niko_garagedeur_button_4"
      | "event.babykamer_dimmer_button_3"
      | "event.kantoor_dimmer_button_2"
      | "event.zolder_dimmer_button_2"
      | "event.slaapkamer_dimmer_button_3"
      | "event.niko_garagedeur_button_3"
      | "event.babykamer_dimmer_button_1"
      | "event.kantoor_dimmer_button_4"
      | "event.niko_garagedeur_button_1"
      | "event.niko_eetkamer_button_4"
      | "event.zolder_dimmer_button_4"
      | "event.babykamer_dimmer_button_2"
      | "event.kantoor_dimmer_button_3"
      | "event.slaapkamer_dimmer_button_4"
      | "event.zolder_dimmer_button_3"
      | "event.babykamer_dimmer_button_4"
      | "event.niko_eetkamer_button_3"
      | "event.slaapkamer_dimmer_button_1"
      | "event.slaapkamer_dimmer_button_2"
      | "event.kantoor_dimmer_button_1"
      | "event.niko_garagedeur_button_2"
      | "event.zolder_dimmer_button_1"
      | "event.niko_eetkamer_button_1"
      | "light.hue_go_1"
      | "light.hue_filament_bulb_3"
      | "light.hue_ambiance_spot_6"
      | "light.hue_ambiance_spot_1"
      | "light.hue_ambiance_spot_4"
      | "light.hue_milliskin_spot_2"
      | "light.christmas_tree"
      | "light.hue_ambiance_spot_2"
      | "light.vloerlamp"
      | "light.lightstrip_bureau"
      | "light.hue_ambiance_spot_5"
      | "light.nachtkastje_rens"
      | "light.hue_ambiance_spot_3"
      | "light.slaapkamer_plafondlamp"
      | "light.hue_sana"
      | "light.buitenverlichting_tuin"
      | "light.hue_filament_bulb_2"
      | "light.hue_milliskin_spot_3"
      | "light.kantoor"
      | "light.garagedeur"
      | "light.hue_play_1"
      | "light.hue_filament_bulb_1"
      | "light.hue_milliskin_spot_1"
      | "light.babykamer_plafond"
      | "light.hue_impress_outdoor_wall_1"
      | "light.hue_color_lamp_1"
      | "light.nachtkastje_claire"
      | "light.hue_play_2"
      | "light.tuin"
      | "light.woonkamer"
      | "light.kantoor_2"
      | "light.keuken"
      | "light.benedenverdieping"
      | "light.slaapkamer"
      | "light.hal"
      | "light.spotjes_keuken"
      | "light.bovenverdieping"
      | "light.spotjes"
      | "light.babykamer"
      | "light.zolder"
      | "scene.babykamer_savanne_zonsondergang"
      | "scene.slaapkamer_shine"
      | "scene.benedenverdieping_tropische_schemering"
      | "scene.keuken_nachtlampje"
      | "scene.kantoor_savanne_zonsondergang"
      | "scene.bovenverdieping_savanne_zonsondergang"
      | "scene.keuken_energize"
      | "scene.benedenverdieping_nachtlampje"
      | "scene.spotjes_keuken_concentrate"
      | "scene.kantoor_concentreren"
      | "scene.slaapkamer_sleepy"
      | "scene.spotjes_tropische_schemering"
      | "scene.keuken_gedimd"
      | "scene.spotjes_lentebloesem"
      | "scene.woonkamer_romantisch"
      | "scene.slaapkamer_nachtlampje"
      | "scene.bovenverdieping_lentebloesem"
      | "scene.babykamer_concentreren"
      | "scene.hal_concentreren"
      | "scene.slaapkamer_warme_omhelzing"
      | "scene.benedenverdieping_lentebloesem"
      | "scene.babykamer_helder"
      | "scene.keuken_read"
      | "scene.spotjes_helder"
      | "scene.kantoor_gedimd"
      | "scene.slaapkamer_energize"
      | "scene.zolder_nightlight"
      | "scene.babykamer_tropische_schemering"
      | "scene.kantoor_ontspannen"
      | "scene.spotjes_arctische_dageraad"
      | "scene.hal_gedimd"
      | "scene.spotjes_lezen"
      | "scene.slaapkamer_amber_bloom"
      | "scene.kantoor_work_daytime"
      | "scene.hal_hal_scene"
      | "scene.woonkamer_nightlight"
      | "scene.slaapkamer_gedimd"
      | "scene.babykamer_energie"
      | "scene.hal_hal_gedimd"
      | "scene.slaapkamer_nighttime"
      | "scene.babykamer_lezen"
      | "scene.benedenverdieping_helder"
      | "scene.bovenverdieping_concentreren"
      | "scene.zolder_lively"
      | "scene.kantoor_nachtlampje"
      | "scene.hal_arctische_dageraad"
      | "scene.zolder_lezen"
      | "scene.zolder_nevel"
      | "scene.benedenverdieping_arctische_dageraad"
      | "scene.benedenverdieping_savanne_zonsondergang"
      | "scene.babykamer_gedimd"
      | "scene.kantoor_sunday_morning"
      | "scene.kantoor_work_nighttime"
      | "scene.bovenverdieping_gedimd"
      | "scene.spotjes_keuken_energize"
      | "scene.slaapkamer_arise"
      | "scene.kantoor_lezen"
      | "scene.zolder_tokio"
      | "scene.woonkamer_osaka"
      | "scene.slaapkamer_pensive"
      | "scene.hal_ontspannen"
      | "scene.bovenverdieping_ontspannen"
      | "scene.woonkamer_avond"
      | "scene.bovenverdieping_helder"
      | "scene.kantoor_work"
      | "scene.spotjes_ontspannen"
      | "scene.woonkamer_concentrate"
      | "scene.woonkamer_movie_scene"
      | "scene.woonkamer_night"
      | "scene.hal_nachtlampje"
      | "scene.spotjes_keuken_read"
      | "scene.tuin_helder"
      | "scene.spotjes_nachtlampje"
      | "scene.tuin_gedimd"
      | "scene.kantoor_energie"
      | "scene.babykamer_lentebloesem"
      | "scene.benedenverdieping_concentreren"
      | "scene.benedenverdieping_energie"
      | "scene.tuin_nachtlampje"
      | "scene.spotjes_savanne_zonsondergang"
      | "scene.slaapkamer_blossom"
      | "scene.slaapkamer_read"
      | "scene.slaapkamer_savanne_zonsondergang"
      | "scene.woonkamer_de_rens_scene"
      | "scene.slaapkamer_avond"
      | "scene.spotjes_keuken_rest"
      | "scene.zolder_energie"
      | "scene.woonkamer_soho"
      | "scene.slaapkamer_tropische_schemering"
      | "scene.bovenverdieping_lezen"
      | "scene.spotjes_energie"
      | "scene.slaapkamer_dreamy_dusk"
      | "scene.kantoor_precious"
      | "scene.woonkamer_relax"
      | "scene.bovenverdieping_nachtlampje"
      | "scene.woonkamer_oranje"
      | "scene.bovenverdieping_energie"
      | "scene.benedenverdieping_ontspannen"
      | "scene.keuken_concentrate"
      | "scene.hal_energie"
      | "scene.hal_lentebloesem"
      | "scene.babykamer_nachtlampje"
      | "scene.woonkamer_rest"
      | "scene.bovenverdieping_tropische_schemering"
      | "scene.spotjes_keuken_nightlight"
      | "scene.hal_lezen"
      | "scene.kantoor_tropische_schemering"
      | "scene.kantoor_helder"
      | "scene.slaapkamer_ondergaande_zon"
      | "scene.babykamer_arctische_dageraad"
      | "scene.hal_helder"
      | "scene.spotjes_gedimd"
      | "scene.hal_tropische_schemering"
      | "scene.babykamer_ontspannen"
      | "scene.woonkamer_read"
      | "scene.slaapkamer_baby_s_breath"
      | "scene.benedenverdieping_lezen"
      | "scene.zolder_concentreren"
      | "scene.bovenverdieping_arctische_dageraad"
      | "scene.spotjes_concentreren"
      | "scene.keuken_helder"
      | "scene.slaapkamer_storybook"
      | "scene.slaapkamer_ontspannen"
      | "scene.slaapkamer_unwind"
      | "scene.kantoor_arctische_dageraad"
      | "scene.woonkamer_energize"
      | "scene.kantoor_lentebloesem"
      | "scene.zolder_ontspannen"
      | "scene.benedenverdieping_gedimd"
      | "scene.keuken_relax"
      | "scene.hal_savanne_zonsondergang"
      | "scene.spotjes_keuken_relax"
      | "scene.slaapkamer_concentreren"
      | "scene.spotjes_keuken_natural_light"
      | "scene.slaapkamer_golden_hours"
      | "scene.woonkamer_natural_light"
      | "scene.slaapkamer_nature_s_colors"
      | "select.hal_hal_scene"
      | "select.babykamer_babykamer_scene"
      | "select.kantoor_kantoor_scene"
      | "select.tuin_tuin_scene"
      | "select.woonkamer_woonkamer_scene"
      | "select.zolder_zolder_scene"
      | "select.slaapkamer_slaapkamer_scene"
      | "select.keuken_keuken_scene"
      | "select.benedenverdieping_benedenverdieping_scene"
      | "select.spotjes_woonkamer_spotjes_woonkamer_scene"
      | "select.bovenverdieping_bovenverdieping_scene"
      | "select.keuken_spotjes_keuken_scene"
      | "sensor.hue_motion_sensor_hal_temperature"
      | "sensor.hue_motion_sensor_hal_light_level"
      | "sensor.babykamer_dimmer_battery_level"
      | "sensor.slaapkamer_dimmer_battery_level"
      | "sensor.hue_motion_sensor_hal_battery"
      | "sensor.kantoor_dimmer_battery_level"
      | "sensor.hue_dimmer_switch_1_battery_level"
      | "sensor.hal_illuminance"
      | "switch.hue_motion_sensor_hal_motion"
      | "switch.hue_motion_sensor_hal_illuminance"
      | "switch.automation_hal_avond"
      | "switch.automation_coming_home"
      | "switch.automation_licht_aan"
      | "switch.automation_mimic_presence"
      | "switch.automation_leaving_home"
      | "switch.automation_tuin_aan"
      | "binary_sensor.voordeur_motion_detected"
      | "binary_sensor.voordeur_person_detected"
      | "binary_sensor.garage_pet_detected"
      | "binary_sensor.garage_sound_detected"
      | "binary_sensor.garage_crying_detected"
      | "binary_sensor.voordeur_snooze"
      | "binary_sensor.garage_motion_detected"
      | "binary_sensor.garage_person_detected"
      | "binary_sensor.garage_pet_detected_2"
      | "binary_sensor.garage_sound_detected_2"
      | "binary_sensor.garage_crying_detected_2"
      | "binary_sensor.garage_snooze"
      | "binary_sensor.voordeur_debug_device"
      | "binary_sensor.garage_debug_device"
      | "binary_sensor.homebase_3_debug_station"
      | "select.voordeur_nightvision"
      | "select.voordeur_speaker_volume"
      | "select.voordeur_power_source"
      | "select.voordeur_power_working_mode"
      | "select.garage_nightvision"
      | "select.garage_speaker_volume"
      | "select.garage_power_source"
      | "select.garage_power_working_mode"
      | "select.homebase_3_guard_mode"
      | "sensor.voordeur_battery_percentage"
      | "sensor.voordeur_battery_temperature"
      | "sensor.voordeur_wifi_rssi"
      | "sensor.voordeur_wifi_signal_level"
      | "sensor.voordeur_person_name"
      | "sensor.voordeur_rtsp_stream_url"
      | "sensor.voordeur_charging_status"
      | "sensor.voordeur_snooze_time"
      | "sensor.voordeur_snooze_start_time"
      | "sensor.garage_battery_percentage"
      | "sensor.garage_battery_temperature"
      | "sensor.garage_wifi_rssi"
      | "sensor.garage_wifi_signal_level"
      | "sensor.garage_person_name"
      | "sensor.garage_rtsp_stream_url"
      | "sensor.garage_charging_status"
      | "sensor.garage_snooze_time"
      | "sensor.garage_snooze_start_time"
      | "sensor.homebase_3_current_mode"
      | "sensor.voordeur_stream_provider"
      | "sensor.voordeur_stream_url"
      | "sensor.voordeur_stream_status"
      | "sensor.voordeur_video_queue_size"
      | "sensor.garage_stream_provider"
      | "sensor.garage_stream_url"
      | "sensor.garage_stream_status"
      | "sensor.garage_video_queue_size"
      | "switch.voordeur_camera_enabled"
      | "switch.voordeur_antitheft_detection"
      | "switch.voordeur_status_led"
      | "switch.voordeur_motion_detection"
      | "switch.garage_motion_detection_type_human"
      | "switch.garage_motion_detection_type_human_recognition"
      | "switch.garage_motion_detection_type_pet"
      | "switch.garage_motion_detection_type_vehicle"
      | "switch.garage_motion_detection_type_all_other_motions"
      | "switch.voordeur_rtsp_stream"
      | "switch.voordeur_light"
      | "switch.voordeur_microphone"
      | "switch.voordeur_speaker"
      | "switch.voordeur_audio_recording"
      | "switch.garage_camera_enabled"
      | "switch.garage_antitheft_detection"
      | "switch.garage_status_led"
      | "switch.garage_motion_detection"
      | "switch.garage_motion_detection_type_human_2"
      | "switch.garage_motion_detection_type_human_recognition_2"
      | "switch.garage_motion_detection_type_pet_2"
      | "switch.garage_motion_detection_type_vehicle_2"
      | "switch.garage_motion_detection_type_all_other_motions_2"
      | "switch.garage_rtsp_stream"
      | "switch.garage_light"
      | "switch.garage_microphone"
      | "switch.garage_speaker"
      | "switch.garage_audio_recording"
      | "alarm_control_panel.homebase_3"
      | "number.voordeur_motion_detection_sensitivity"
      | "number.voordeur_light_brightness_manual"
      | "number.garage_motion_detection_sensitivity"
      | "number.garage_light_brightness_manual"
      | "number.homebase_3_prompt_volume"
      | "number.homebase_3_alarm_volume"
      | "camera.voordeur"
      | "camera.garage"
      | "button.voordeur_start_p2p_stream"
      | "button.voordeur_stop_p2p_stream"
      | "button.voordeur_start_rtsp_stream"
      | "button.voordeur_stop_rtsp_stream"
      | "button.voordeur_trigger_alarm"
      | "button.voordeur_reset_alarm"
      | "button.garage_start_p2p_stream"
      | "button.garage_stop_p2p_stream"
      | "button.garage_trigger_alarm"
      | "button.garage_reset_alarm"
      | "image.voordeur_event_image"
      | "image.garage_event_image"
      | "binary_sensor.kantoor_dcp_l2530dw_door_open"
      | "binary_sensor.kantoor_dcp_l2530dw_paper_jam"
      | "binary_sensor.kantoor_dcp_l2530dw_no_paper"
      | "binary_sensor.kantoor_dcp_l2530dw_low_toner"
      | "binary_sensor.kantoor_dcp_l2530dw_no_toner"
      | "sensor.dcp_l2530dw_status"
      | "sensor.kantoor_dcp_l2530dw_printer_status"
      | "sensor.kantoor_dcp_l2530dw_device_status"
      | "sensor.dcp_l2530dw_page_counter"
      | "sensor.dcp_l2530dw_duplex_unit_page_counter"
      | "sensor.dcp_l2530dw_drum_remaining_lifetime"
      | "sensor.dcp_l2530dw_drum_remaining_pages"
      | "sensor.dcp_l2530dw_drum_page_counter"
      | "sensor.dcp_l2530dw_black_toner_remaining"
      | "binary_sensor.radarr_health"
      | "calendar.radarr"
      | "sensor.radarr_disk_space_movies"
      | "select.home_assistant_voice_0969ee_assistant"
      | "select.home_assistant_voice_0969ee_assistant_2"
      | "select.home_assistant_voice_0969ee_finished_speaking_detection"
      | "select.home_assistant_voice_0969ee_wake_word"
      | "select.home_assistant_voice_0969ee_wake_word_2"
      | "switch.home_assistant_voice_0969ee_mute"
      | "switch.home_assistant_voice_0969ee_wake_sound"
      | "light.home_assistant_voice_0969ee_led_ring"
      | "media_player.home_assistant_voice_0969ee_media_player"
      | "update.home_assistant_voice_0969ee_home_assistant_voice_0969ee"
      | "select.home_assistant_voice_0969ee_wake_word_sensitivity"
      | "event.home_assistant_voice_0969ee_button_press"
      | "select.xiaomi_21051182g_assistant"
      | "select.xiaomi_21051182g_assistant_2"
      | "select.xiaomi_21051182g_finished_speaking_detection"
      | "select.xiaomi_21051182g_wake_word"
      | "select.xiaomi_21051182g_wake_word_2"
      | "switch.xiaomi_21051182g_screensaver_active"
      | "switch.xiaomi_21051182g_kiosk_mode"
      | "switch.xiaomi_21051182g_lockdown_mode"
      | "switch.xiaomi_21051182g_ha_kiosk_mode"
      | "switch.xiaomi_21051182g_keep_screen_on"
      | "switch.xiaomi_21051182g_remote_management"
      | "switch.xiaomi_21051182g_screensaver_brightness"
      | "switch.xiaomi_21051182g_adaptive_brightness"
      | "switch.xiaomi_21051182g_screensaver"
      | "switch.xiaomi_21051182g_screensaver_schedule"
      | "switch.xiaomi_21051182g_screensaver_widgets"
      | "switch.xiaomi_21051182g_hold_mode"
      | "switch.xiaomi_21051182g_dashboard_rotation"
      | "switch.xiaomi_21051182g_camera_enabled"
      | "switch.xiaomi_21051182g_rtsp_streaming"
      | "switch.xiaomi_21051182g_screensaver_motion_detection"
      | "switch.xiaomi_21051182g_screensaver_face_detection"
      | "switch.xiaomi_21051182g_intercom_enabled"
      | "switch.xiaomi_21051182g_vs_mute"
      | "switch.xiaomi_21051182g_vs_chimes"
      | "switch.xiaomi_21051182g_vs_stop_word"
      | "switch.xiaomi_21051182g_vs_noise_gate"
      | "switch.xiaomi_21051182g_vs_mute_timers"
      | "button.xiaomi_21051182g_postpone_screensaver"
      | "button.xiaomi_21051182g_screensaver_next_slide"
      | "button.xiaomi_21051182g_screensaver_previous_slide"
      | "button.xiaomi_21051182g_notifications_dismiss_all"
      | "button.xiaomi_21051182g_reload_page"
      | "button.xiaomi_21051182g_go_to_dashboard"
      | "button.xiaomi_21051182g_close_overlays"
      | "button.xiaomi_21051182g_clear_cache"
      | "button.xiaomi_21051182g_restart_app"
      | "button.xiaomi_21051182g_bring_to_front"
      | "button.xiaomi_21051182g_stop_alarm"
      | "button.xiaomi_21051182g_snooze_alarm"
      | "button.xiaomi_21051182g_show_music_library"
      | "button.xiaomi_21051182g_show_security"
      | "button.xiaomi_21051182g_close_camera_view"
      | "button.xiaomi_21051182g_take_camera_snapshot"
      | "button.xiaomi_21051182g_take_screenshot"
      | "text.xiaomi_21051182g_clock_background"
      | "light.xiaomi_21051182g_screen"
      | "sensor.xiaomi_21051182g_vs_timers"
      | "sensor.xiaomi_21051182g_ambient_light"
      | "sensor.xiaomi_21051182g_ambient_noise"
      | "sensor.xiaomi_21051182g_battery"
      | "sensor.xiaomi_21051182g_cpu_usage"
      | "sensor.xiaomi_21051182g_cpu_clock"
      | "sensor.xiaomi_21051182g_cpu_temperature"
      | "sensor.xiaomi_21051182g_battery_temperature"
      | "sensor.xiaomi_21051182g_ram_available"
      | "sensor.xiaomi_21051182g_ram_total"
      | "sensor.xiaomi_21051182g_internal_storage_free"
      | "sensor.xiaomi_21051182g_internal_storage_total"
      | "sensor.xiaomi_21051182g_panel_brightness"
      | "sensor.xiaomi_21051182g_voice_satellite"
      | "sensor.xiaomi_21051182g_vs_next_timer"
      | "sensor.xiaomi_21051182g_active_camera_view"
      | "sensor.xiaomi_21051182g_last_camera_snapshot"
      | "sensor.xiaomi_21051182g_last_screenshot"
      | "sensor.xiaomi_21051182g_next_alarm"
      | "sensor.xiaomi_21051182g_alarm_snoozed_until"
      | "sensor.xiaomi_21051182g_last_interaction"
      | "sensor.xiaomi_21051182g_next_screensaver"
      | "sensor.xiaomi_21051182g_current_page"
      | "sensor.xiaomi_21051182g_foreground_app"
      | "sensor.xiaomi_21051182g_device"
      | "sensor.xiaomi_21051182g_android_version"
      | "sensor.xiaomi_21051182g_android_build"
      | "sensor.xiaomi_21051182g_app_version"
      | "sensor.xiaomi_21051182g_ipv4_address"
      | "sensor.xiaomi_21051182g_ipv4_addresses_by_interface"
      | "sensor.xiaomi_21051182g_ipv6_address"
      | "sensor.xiaomi_21051182g_ipv6_addresses_by_interface"
      | "sensor.xiaomi_21051182g_app_uptime"
      | "sensor.xiaomi_21051182g_network_uptime"
      | "sensor.xiaomi_21051182g_last_seen"
      | "sensor.xiaomi_21051182g_remote_admin"
      | "update.xiaomi_21051182g_update"
      | "camera.xiaomi_21051182g_screenshot"
      | "camera.xiaomi_21051182g_camera"
      | "number.xiaomi_21051182g_volume"
      | "number.xiaomi_21051182g_screensaver_brightness_level"
      | "number.xiaomi_21051182g_screensaver_timeout"
      | "number.xiaomi_21051182g_screensaver_screen_off_after"
      | "number.xiaomi_21051182g_assistant_volume"
      | "number.xiaomi_21051182g_media_volume"
      | "number.xiaomi_21051182g_vs_wake_word_fine_tune"
      | "number.xiaomi_21051182g_vs_stop_word_fine_tune"
      | "number.xiaomi_21051182g_vs_answer_linger"
      | "number.xiaomi_21051182g_vs_announcement_linger"
      | "select.xiaomi_21051182g_camera_view"
      | "select.xiaomi_21051182g_calendar_view"
      | "select.xiaomi_21051182g_dashboard_view"
      | "select.xiaomi_21051182g_default_dashboard"
      | "select.xiaomi_21051182g_theme"
      | "select.xiaomi_21051182g_screensaver_mode"
      | "select.xiaomi_21051182g_clock_style"
      | "select.xiaomi_21051182g_camera_facing"
      | "select.xiaomi_21051182g_vs_wake_word_engine"
      | "select.xiaomi_21051182g_vs_wake_word_sensitivity"
      | "binary_sensor.xiaomi_21051182g_motion"
      | "binary_sensor.xiaomi_21051182g_alarm_ringing"
      | "binary_sensor.xiaomi_21051182g_charging"
      | "binary_sensor.xiaomi_21051182g_connectivity"
      | "sensor.neerslag_buienalarm_regen_data"
      | "sensor.neerslag_buienradar_regen_data"
      | "binary_sensor.roborock_s8_mop_attached"
      | "binary_sensor.roborock_s8_water_box_attached"
      | "binary_sensor.roborock_s8_water_shortage"
      | "binary_sensor.roborock_s8_cleaning"
      | "binary_sensor.roborock_s8_charging"
      | "binary_sensor.saros_20_set_mop_attached"
      | "binary_sensor.saros_20_set_water_box_attached"
      | "binary_sensor.saros_20_set_water_shortage"
      | "binary_sensor.saros_20_set_dock_dirty_water_box"
      | "binary_sensor.saros_20_set_dock_clean_water_box"
      | "binary_sensor.saros_20_set_dock_cleaning_fluid"
      | "binary_sensor.saros_20_set_cleaning"
      | "binary_sensor.saros_20_set_charging"
      | "button.samson_dock_resolve_dock_error"
      | "button.gert_dock_resolve_dock_error"
      | "image.roborock_s8_onderverdieping"
      | "image.roborock_s8_bovenverdieping"
      | "image.roborock_s8_badkamer"
      | "image.roborock_s8_zolder"
      | "image.saros_20_set_benedenverdieping"
      | "number.roborock_s8_volume"
      | "number.saros_20_set_volume"
      | "select.roborock_s8_mop_intensity"
      | "select.roborock_s8_mop_mode"
      | "select.roborock_s8_dock_empty_mode"
      | "select.woonkamer_roborock_s8_cleaning_mode"
      | "select.roborock_s8_selected_map"
      | "select.saros_20_set_mop_intensity"
      | "select.saros_20_set_mop_mode"
      | "select.saros_20_set_dock_empty_mode"
      | "select.saros_20_set_cleaning_mode"
      | "select.saros_20_set_selected_map"
      | "sensor.roborock_s8_main_brush_time_left"
      | "sensor.roborock_s8_side_brush_time_left"
      | "sensor.roborock_s8_filter_time_left"
      | "sensor.roborock_s8_sensor_time_left"
      | "sensor.roborock_s8_cleaning_time"
      | "sensor.roborock_s8_total_cleaning_time"
      | "sensor.roborock_s8_total_cleaning_count"
      | "sensor.roborock_s8_status"
      | "sensor.roborock_s8_cleaning_area"
      | "sensor.roborock_s8_total_cleaning_area"
      | "sensor.roborock_s8_vacuum_error"
      | "sensor.roborock_s8_battery"
      | "sensor.roborock_s8_last_clean_begin"
      | "sensor.roborock_s8_last_clean_end"
      | "sensor.roborock_s8_cleaning_progress"
      | "sensor.roborock_s8_dock_error"
      | "sensor.roborock_s8_current_room"
      | "sensor.saros_20_set_main_brush_time_left"
      | "sensor.saros_20_set_side_brush_time_left"
      | "sensor.saros_20_set_filter_time_left"
      | "sensor.saros_20_set_dock_strainer_time_left"
      | "sensor.saros_20_set_sensor_time_left"
      | "sensor.saros_20_set_cleaning_time"
      | "sensor.saros_20_set_total_cleaning_time"
      | "sensor.saros_20_set_total_cleaning_count"
      | "sensor.saros_20_set_status"
      | "sensor.saros_20_set_cleaning_area"
      | "sensor.saros_20_set_total_cleaning_area"
      | "sensor.saros_20_set_vacuum_error"
      | "sensor.saros_20_set_battery"
      | "sensor.saros_20_set_last_clean_begin"
      | "sensor.saros_20_set_last_clean_end"
      | "sensor.saros_20_set_cleaning_progress"
      | "sensor.saros_20_set_dock_dock_error"
      | "sensor.saros_20_set_dock_mop_drying_remaining_time"
      | "sensor.saros_20_set_current_room"
      | "switch.roborock_s8_child_lock"
      | "switch.roborock_s8_do_not_disturb"
      | "switch.roborock_s8_dock_dust_emptying"
      | "switch.saros_20_set_dock_child_lock"
      | "switch.saros_20_set_do_not_disturb"
      | "switch.saros_20_set_dock_dust_emptying"
      | "switch.saros_20_set_dock_mop_washing"
      | "switch.saros_20_set_dock_mop_drying"
      | "time.roborock_s8_do_not_disturb_begin"
      | "time.roborock_s8_do_not_disturb_end"
      | "time.saros_20_set_do_not_disturb_begin"
      | "time.saros_20_set_do_not_disturb_end"
      | "vacuum.roborock_s8"
      | "vacuum.saros_20_set"
      | "button.woonkamer_roborock_s8_vacuum"
      | "button.roborock_s8_pet_area_cleaning"
      | "button.roborock_s8_deep"
      | "button.roborock_s8_full_cleaning"
      | "assist_satellite.xiaomi_21051182g_assist_satellite"
      | "todo.reminders"
      | "sensor.zonneplan_current_usage"
      | "sensor.zonneplan_current_usage_measured_at"
      | "sensor.zonneplan_status_message"
      | "sensor.zonneplan_status_tip"
      | "sensor.zonneplan_sustainability_score"
      | "sensor.zonneplan_current_tariff_group"
      | "sensor.zonneplan_current_electricity_tariff"
      | "sensor.zonneplan_current_quarter_hourly_electricity_tariff"
      | "sensor.zonneplan_forcast_tariff_hour_1"
      | "sensor.zonneplan_forcast_tariff_hour_2"
      | "sensor.zonneplan_forcast_tariff_hour_3"
      | "sensor.zonneplan_forcast_tariff_hour_4"
      | "sensor.zonneplan_forcast_tariff_hour_5"
      | "sensor.zonneplan_forcast_tariff_hour_6"
      | "sensor.zonneplan_forcast_tariff_hour_7"
      | "sensor.zonneplan_forcast_tariff_hour_8"
      | "sensor.zonneplan_forcast_tariff_group_hour_1"
      | "sensor.zonneplan_forcast_tariff_group_hour_2"
      | "sensor.zonneplan_forcast_tariff_group_hour_3"
      | "sensor.zonneplan_forcast_tariff_group_hour_4"
      | "sensor.zonneplan_forcast_tariff_group_hour_5"
      | "sensor.zonneplan_forcast_tariff_group_hour_6"
      | "sensor.zonneplan_forcast_tariff_group_hour_7"
      | "sensor.zonneplan_forcast_tariff_group_hour_8"
      | "sensor.zonneplan_yield_today"
      | "sensor.zonneplan_yield_total"
      | "sensor.zonneplan_last_measured_value"
      | "sensor.zonneplan_last_measured"
      | "sensor.zonneplan_one_omvormer_inverter_firmware_version"
      | "sensor.zonneplan_one_omvormer_module_firmware_version"
      | "sensor.zonneplan_electricity_consumption_today"
      | "sensor.zonneplan_electricity_returned_today"
      | "sensor.zonneplan_electricity_delivery_costs_today"
      | "sensor.zonneplan_electricity_production_costs_today"
      | "sensor.connect_energiemeter_electricity_consumption"
      | "sensor.connect_energiemeter_electricity_production"
      | "sensor.connect_energiemeter_electricity_average"
      | "sensor.connect_energiemeter_electricity_last_measured"
      | "sensor.connect_energiemeter_electricity_last_measured_production"
      | "sensor.zonneplan_gas_consumption_today"
      | "sensor.zonneplan_gas_delivery_costs_today"
      | "sensor.connect_energiemeter_gas_last_measured"
      | "sensor.zonneplan_current_gas_tariff"
      | "sensor.zonneplan_next_gas_tariff"
      | "binary_sensor.zonneplan_one_omvormer_power_limit_active"
      | "binary_sensor.tesla_model_3_status"
      | "binary_sensor.tesla_model_3_charge_cable"
      | "binary_sensor.tesla_model_3_user_present"
      | "sensor.shift_state"
      | "sensor.speed"
      | "binary_sensor.tesla_model_3_front_driver_window"
      | "binary_sensor.tesla_model_3_front_passenger_window"
      | "binary_sensor.tesla_model_3_rear_driver_window"
      | "binary_sensor.tesla_model_3_rear_passenger_window"
      | "binary_sensor.tesla_model_3_front_driver_door"
      | "binary_sensor.tesla_model_3_rear_driver_door"
      | "binary_sensor.tesla_model_3_front_passenger_door"
      | "binary_sensor.tesla_model_3_rear_passenger_door"
      | "button.tesla_model_3_wake"
      | "button.tesla_model_3_flash_lights"
      | "button.tesla_model_3_honk_horn"
      | "button.tesla_model_3_keyless_driving"
      | "button.tesla_model_3_play_fart"
      | "button.tesla_model_3_homelink"
      | "climate.tesla_model_3_climate"
      | "cover.tesla_model_3_windows"
      | "cover.tesla_model_3_charge_port_door"
      | "cover.tesla_model_3_frunk"
      | "cover.tesla_model_3_trunk"
      | "device_tracker.tesla_model_3_location"
      | "device_tracker.tesla_model_3_route"
      | "lock.tesla_model_3_lock"
      | "lock.tesla_model_3_charge_cable_lock"
      | "media_player.tesla_model_3_media_player"
      | "number.tesla_model_3_charge_current"
      | "number.tesla_model_3_charge_limit"
      | "select.tesla_model_3_seat_heater_front_left"
      | "select.tesla_model_3_seat_heater_front_right"
      | "select.tesla_model_3_steering_wheel_heater"
      | "sensor.tesla_model_3_charging"
      | "sensor.tesla_model_3_battery_level"
      | "sensor.tesla_model_3_charge_energy_added"
      | "sensor.tesla_model_3_charger_power"
      | "sensor.tesla_model_3_charger_voltage"
      | "sensor.tesla_model_3_charger_current"
      | "sensor.tesla_model_3_charge_rate"
      | "sensor.tesla_model_3_battery_range"
      | "sensor.tesla_model_3_inside_temperature"
      | "sensor.tesla_model_3_outside_temperature"
      | "sensor.tesla_model_3_distance_to_arrival"
      | "sensor.tesla_model_3_time_to_full_charge"
      | "sensor.tesla_model_3_time_to_arrival"
      | "switch.tesla_model_3_sentry_mode"
      | "switch.tesla_model_3_auto_seat_climate_left"
      | "switch.tesla_model_3_auto_seat_climate_right"
      | "switch.tesla_model_3_auto_steering_wheel_heater"
      | "switch.tesla_model_3_defrost"
      | "switch.tesla_model_3_charge"
      | "update.tesla_model_3_update"
      | "calendar.clairebongers_gmail_com"
      | "calendar.feestdagen_in_nederland"
      | "calendar.persoonlijk_rens"
      | "calendar.gezin"
      | "calendar.family"
      | "calendar.rensknoors_gmail_com"
      | "calendar.birthdays"
      | "media_player.nest_wifi_kantoor"
      | "media_player.tv"
      | "media_player.nest_hub"
      | "sensor.woonkamer_audio_input_format"
      | "binary_sensor.woonkamer_microphone"
      | "media_player.sonos_living_room"
      | "automation.leaving_home"
      | "automation.coming_home"
      | "automation.turn_off_music_in_kitchen"
      | "automation.driveway_monitor_camera"
      | "automation.washing_machine"
      | "automation.key_reminder"
      | "automation.subwoofer_nightmode"
      | "automation.low_battery_level_detection_notification_for_all_battery_sensors"
      | "automation.lg_webos_tv_on"
      | "automation.ventilatie_aan_tijdens_douchen"
      | "automation.turn_off_hyperion_when_dimming_living_room_lights"
      | "automation.morning_routine"
      | "automation.ventilation_toilet"
      | "automation.turn_on_garden_lights_when_door_opens"
      | "automation.turn_off_garage_door_switch_in_the_night"
      | "automation.close_sunshade"
      | "automation.home_turn_on_garage_door_plug_when_manually_toggling_the_garage_door"
      | "automation.home_wallpanel_charging"
      | "automation.notify_about_failing_backups"
      | "automation.toggle_christmas_tree_lights_on_via_niko_switch"
      | "automation.toggle_front_window_cover"
      | "automation.auto_stop_sleeping_noises"
      | "automation.warn_about_open_garage_door"
      | "automation.update_airco_energie_modus"
      | "automation.sync_optimaal_setpoint_naar_airco_henk"
      | "automation.zonneplan_cheapest_consecutive_hour_price_window"
      | "automation.movie_mode"
      | "automation.tesla_laadplan_berekenen"
      | "automation.tesla_laden_volgens_plan"
      | "number.woonkamer_audio_delay"
      | "number.woonkamer_bass"
      | "number.living_room_balance"
      | "number.woonkamer_treble"
      | "number.woonkamer_sub_gain"
      | "number.woonkamer_surround_level"
      | "number.woonkamer_music_surround_level"
      | "switch.sonos_woonkamer_crossfade"
      | "switch.woonkamer_loudness"
      | "switch.woonkamer_surround_music_full_volume"
      | "switch.sonos_woonkamer_night_sound"
      | "switch.sonos_woonkamer_speech_enhancement"
      | "switch.sonos_woonkamer_subwoofer_enabled"
      | "switch.sonos_woonkamer_surround_enabled"
      | "switch.living_room_tv_autoplay"
      | "switch.living_room_ungroup_on_autoplay"
      | "button.tado_internet_bridge_ib0819992320_identify"
      | "button.tado_smart_thermostat_ru1795430400_identify"
      | "sensor.tado_smart_thermostat_ru1795430400_current_temperature"
      | "sensor.tado_smart_thermostat_ru1795430400_current_humidity"
      | "climate.tado"
      | "select.tado_smart_thermostat_ru1795430400_temperature_display_units"
      | "binary_sensor.toilet_occupancy"
      | "binary_sensor.toilet_motion"
      | "binary_sensor.door_garden_livingroom_on_off"
      | "binary_sensor.lumi_lumi_sensor_magnet_aq2_on_off"
      | "binary_sensor.door_sensor_garage_door_opening"
      | "binary_sensor.garage_door_vibration_sensor"
      | "button.sonoff_temperature_garage_identify"
      | "button.garage_door_ce78080a_identify"
      | "button.sonoff_temperature_bedroom_identify"
      | "button.smartplug_wallpanel_identify"
      | "button.texasinstruments_ti_router_identify"
      | "button.smartplug_hal_bovenverdieping_fab5090a_identify"
      | "button.sonoff_temperature_attic_identify"
      | "button.ventilation_identify"
      | "button.lumi_lumi_sensor_motion_aq2_59e17007_identify"
      | "button.door_garden_livingroom_identify"
      | "button.lumi_lumi_sensor_magnet_aq2_identify"
      | "button.smartplug_3d_printer_identify"
      | "button.smartplug_washing_machine_identify"
      | "button.texasinstruments_ti_router_identify_2"
      | "button.zigbee_router_office_identify"
      | "button.door_sensor_garage_door_identify"
      | "button.bathroom_sensor_identify"
      | "button.garage_door_vibration_sensor_identify"
      | "cover.front_window_cover"
      | "light.ventilation_on_off"
      | "number.ventilation_level_start_up_current_level"
      | "select.ventilation_on_off_startuponoff"
      | "select.smartplug_3d_printer_power_on_state"
      | "select.smartplug_3d_printer_backlight_mode"
      | "select.smartplug_washing_machine_power_on_state"
      | "select.smartplug_washing_machine_backlight_mode"
      | "sensor.garage_temperature"
      | "sensor.garage_humidity"
      | "sensor.sonoff_temperature_garage_power"
      | "sensor.bedroom_temperature"
      | "sensor.bedroom_humidity"
      | "sensor.sonoff_temperature_bedroom_power"
      | "sensor.nursery_temperature"
      | "sensor.nursery_humidity"
      | "sensor.sonoff_temperature_attic_power"
      | "sensor.lumi_lumi_sensor_motion_aq2_59e17007_power"
      | "sensor.toilet_temperature"
      | "sensor.toilet_illuminance"
      | "sensor.door_garden_livingroom_power"
      | "sensor.door_garden_livingroom_temperature"
      | "sensor.lumi_lumi_sensor_magnet_aq2_power"
      | "sensor.lumi_lumi_sensor_magnet_aq2_device_temperature"
      | "sensor.smartplug_3d_printer_summation_delivered"
      | "sensor.smartplug_3d_printer_active_power"
      | "sensor.smartplug_3d_printer_rms_current"
      | "sensor.smartplug_3d_printer_rms_voltage"
      | "sensor.smartplug_washing_machine_summation_delivered"
      | "sensor.smartplug_washing_machine_active_power"
      | "sensor.smartplug_washing_machine_rms_current"
      | "sensor.smartplug_washing_machine_rms_voltage"
      | "sensor.door_sensor_garage_door_battery"
      | "sensor.bathroom_temperature"
      | "sensor.bathroom_humidity"
      | "sensor.bathroom_sensor_battery"
      | "sensor.garage_door_vibration_sensor_battery"
      | "sensor.garage_door_vibration_sensor_device_temperature"
      | "switch.garage_door_plug"
      | "switch.smartplug_wallpanel"
      | "switch.smartplug_hal_bovenverdieping"
      | "switch.smartplug_3d_printer_child_lock"
      | "switch.smartplug_3d_printer_switch"
      | "switch.smartplug_washing_machine_child_lock"
      | "switch.smartplug_washing_machine_switch"
      | "update.garage_door_firmware"
      | "update.smartplug_wallpanel_firmware"
      | "update.smartplug_hal_bovenverdieping_firmware"
      | "update.toilet_motion_firmware"
      | "update.smartplug_3d_printer_firmware"
      | "update.smartplug_washing_machine_firmware"
      | "update.zigbee_router_office_firmware"
      | "update.front_window_cover_firmware"
      | "update.garage_door_vibration_sensor_firmware"
      | "binary_sensor.updater"
      | "media_player.google_home_mini"
      | "media_player.android_tv"
      | "switch.power_monitoring_plug"
      | "sensor.power_monitoring_plug_energy_apparentpower"
      | "sensor.power_monitoring_plug_energy_current"
      | "sensor.power_monitoring_plug_energy_factor"
      | "sensor.power_monitoring_plug_energy_power"
      | "sensor.power_monitoring_plug_energy_reactivepower"
      | "sensor.power_monitoring_plug_energy_today"
      | "sensor.power_monitoring_plug_energy_total"
      | "sensor.power_monitoring_plug_energy_totalstarttime"
      | "sensor.power_monitoring_plug_energy_voltage"
      | "sensor.power_monitoring_plug_energy_yesterday"
      | "sensor.power_monitoring_plug_last_restart_time"
      | "sensor.power_monitoring_plug_mqtt_connect_count"
      | "sensor.power_monitoring_plug_restart_reason"
      | "sensor.power_monitoring_plug_ssid"
      | "sensor.power_monitoring_plug_wifi_connect_count"
      | "fan.test_fan"
      | "sensor.030e8bf0_5c3c260a"
      | "sensor.16f2bb7b_bb8ea7b7"
      | "sensor.c7aef696_ffe591f9"
      | "sensor.1df730d8_02f1af06"
      | "sensor.7f975d4c_629d90e0"
      | "sensor.01ce87cc_a57da6d4"
      | "sensor.08febc97_d8ac530f"
      | "number.unnamed_room_bass"
      | "number.unnamed_room_treble"
      | "binary_sensor.unnamed_room_microphone"
      | "switch.unnamed_room_crossfade"
      | "switch.unnamed_room_loudness"
      | "number.unnamed_room_bass_2"
      | "number.unnamed_room_treble_2"
      | "switch.unnamed_room_crossfade_2"
      | "switch.unnamed_room_loudness_2"
      | "binary_sensor.unnamed_room_microphone_2"
      | "select.voordeur_motion_detection_type"
      | "select.garage_motion_detection_type"
      | "sensor.voordeur_days_since_last_charging"
      | "sensor.garage_days_since_last_charging"
      | "sensor.voordeur_video_codec"
      | "sensor.garage_video_codec"
      | "button.garage_start_rtsp_stream"
      | "button.garage_stop_rtsp_stream"
      | "sensor.smartplug_washing_machine_power_factor"
      | "image.roborock_s8"
      | "switch.automation_avond"
      | "sensor.front_window_cover_window_covering_type"
      | "sensor.zonneplan_one_omvormer_current_scenario"
      | "sensor.smartplug_3d_printer_power_factor"
      | "sensor.bambu_lab_p1s_active_tray"
      | "sensor.bambu_lab_p1s_active_tray_index"
      | "fan.bambu_lab_p1s_aux_fan"
      | "sensor.bambu_lab_p1s_aux_fan_speed"
      | "sensor.bambu_lab_p1s_bed_temperature"
      | "image.bambu_lab_p1s_camera"
      | "fan.bambu_lab_p1s_chamber_fan"
      | "sensor.bambu_lab_p1s_chamber_fan_speed"
      | "light.bambu_lab_p1s_chamber_light"
      | "fan.bambu_lab_p1s_cooling_fan"
      | "sensor.bambu_lab_p1s_cooling_fan_speed"
      | "sensor.bambu_lab_p1s_current_layer"
      | "sensor.bambu_lab_p1s_current_stage"
      | "sensor.bambu_lab_p1s_end_time"
      | "binary_sensor.bambu_lab_p1s_firmware_update"
      | "button.bambu_lab_p1s_force_refresh_data"
      | "sensor.bambu_lab_p1s_gcode_filename"
      | "sensor.bambu_lab_p1s_heatbreak_fan_speed"
      | "binary_sensor.bambu_lab_p1s_hms_errors"
      | "switch.bambu_lab_p1s_manual_refresh_mode"
      | "sensor.bambu_lab_p1s_mqtt_connection_mode"
      | "sensor.bambu_lab_p1s_nozzle_size"
      | "sensor.bambu_lab_p1s_nozzle_target_temperature"
      | "sensor.bambu_lab_p1s_nozzle_temperature"
      | "sensor.bambu_lab_p1s_nozzle_type"
      | "binary_sensor.bambu_lab_p1s_online"
      | "button.bambu_lab_p1s_pause_printing"
      | "sensor.bambu_lab_p1s_print_progress"
      | "sensor.bambu_lab_p1s_print_status"
      | "sensor.bambu_lab_p1s_print_type"
      | "select.bambu_lab_p1s_printing_speed"
      | "binary_sensor.bambu_lab_p1s_recording_timelapse"
      | "sensor.bambu_lab_p1s_remaining_time"
      | "button.bambu_lab_p1s_resume_printing"
      | "sensor.bambu_lab_p1s_speed_profile"
      | "sensor.bambu_lab_p1s_start_time"
      | "button.bambu_lab_p1s_stop_printing"
      | "sensor.bambu_lab_p1s_target_bed_temperature"
      | "sensor.bambu_lab_p1s_task_name"
      | "sensor.bambu_lab_p1s_total_layer_count"
      | "sensor.bambu_lab_p1s_total_usage"
      | "sensor.bambu_lab_p1s_wi_fi_signal"
      | "sensor.bambu_lab_ams_humidity_index"
      | "sensor.bambu_lab_ams_tray_1"
      | "sensor.bambu_lab_ams_tray_2"
      | "sensor.bambu_lab_ams_tray_3"
      | "sensor.bambu_lab_ams_tray_4"
      | "sensor.bambu_lab_external_spool_external_spool"
      | "binary_sensor.bambu_lab_p1s_print_error"
      | "camera.bambu_lab_p1s_camera"
      | "number.bambu_lab_p1s_nozzle_target_temperature"
      | "number.bambu_lab_p1s_bed_target_temperature"
      | "switch.bambu_lab_p1s_enable_camera"
      | "switch.bambu_lab_p1s_use_image_sensor_camera"
      | "sensor.bambu_lab_p1s_ip_address"
      | "image.bambu_lab_p1s_cover_image"
      | "image.bambu_lab_p1s_pick_image"
      | "sensor.bambu_lab_p1s_printable_objects"
      | "sensor.bambu_lab_p1s_skipped_objects"
      | "sensor.bambu_lab_p1s_print_length"
      | "sensor.bambu_lab_p1s_print_weight"
      | "switch.bambu_lab_p1s_load_model_data_from_printer"
      | "sensor.bambu_lab_p1s_print_bed_type"
      | "sensor.bambu_lab_p1s_gcode_file_downloaded"
      | "switch.bambu_lab_p1s_save_gcode_file_in_ha"
      | "binary_sensor.bambu_lab_p1s_extruder_filament_state"
      | "assist_satellite.home_assistant_voice_0969ee_assist_satellite"
      | "sensor.bambu_lab_p1s_sd_card_status"
      | "binary_sensor.bambu_lab_p1s_developer_lan_mode"
      | "binary_sensor.bambu_lab_p1s_mqtt_encryption_firmware"
      | "binary_sensor.bambu_lab_external_spool_active"
      | "button.google_home_mini_favorite_current_song"
      | "media_player.google_home_mini_ma"
      | "sensor.bambu_lab_p1s_model_download"
      | "binary_sensor.bambu_lab_p1s_hybrid_mqtt_blocks_control"
      | "binary_sensor.roborock_s8_dock_dirty_water_box"
      | "binary_sensor.roborock_s8_dock_clean_water_box"
      | "input_boolean.airco_henk_sync_override"
      | "timer.airco_henk_sync_override"
      | "automation.airco_henk_sync_override_timer"
      | "input_number.airco_henk_override_temperature"
      | "automation.airco_henk_sync_override_temperatuur"
      | "select.tado_thuis_ru1795430400_local_tado_smart_thermostat_ru1795430400_temperature_display_units"
      | "media_player.nest_wifi_kantoor_2"
      | "media_player.google_home_mini_2"
      | "media_player.plex_plex_for_android_tv_woonkamer_tv"
      | "media_player.plex_sonn790_plex_for_ios_ipad"
      | "media_player.plex_archilles392_plex_for_samsung_tv_2024"
      | "input_text.tesla_agenda_tag_zonder_auto"
      | "input_boolean.tesla_handmatig_laden"
      | "automation.tesla_handmatig_laden_herkennen"
      | "scene.movie_mode_restore";
  }
}
