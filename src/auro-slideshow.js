// Copyright (c) 2025 Alaska Airlines. All right reserved. Licensed under the Apache-2.0 license
// See LICENSE in the project root for license information.

// ---------------------------------------------------------------------

import { LitElement, nothing } from "lit";
import { html } from "lit/static-html.js";

import EmblaCarousel from "embla-carousel";
import AutoScroll from "embla-carousel-auto-scroll";
import Autoplay from "embla-carousel-autoplay";
import ClassNames from "embla-carousel-class-names";

import { AuroDependencyVersioning } from "@aurodesignsystem/auro-library/scripts/runtime/dependencyTagVersioning.mjs";
import AuroLibraryRuntimeUtils from "@aurodesignsystem/auro-library/scripts/utils/runtimeUtils.mjs";

import { AuroButton } from "@aurodesignsystem/auro-button/class";
import buttonVersion from "./buttonVersion.js";

import chevronLeft from "@alaskaairux/icons/dist/icons/interface/chevron-left.mjs";
import chevronRight from "@alaskaairux/icons/dist/icons/interface/chevron-right.mjs";
import pause from "@alaskaairux/icons/dist/icons/interface/pause.mjs";
import play from "@alaskaairux/icons/dist/icons/interface/play-filled.mjs";
import { AuroIcon } from "@aurodesignsystem/auro-icon/class";
import iconVersion from "./iconVersion.js";

import styleCss from "./styles/style.scss";

const DEFAULT_DELAY = 7000;

/**
 * A slideshow for presenting a series of images or other content in a space-saving way, with manual controls or automatic advancing.
 *
 * **Key capabilities**
 * - **Autoplay**: Set `autoplay` to move to the next slide after each `delay`.
 * - **Continuous scroll**: Set `autoScroll` to scroll the slides at a steady pace.
 * - **Navigation arrows**: Set `navigation` to show previous and next arrows when the slides are hovered.
 * - **Pagination dots**: Set `pagination` to show a dot for each slide.
 * - **Looping**: Set `loop` to return to the first slide after the last.
 * - **Full-bleed preview**: Set `fullBleed` to show parts of the previous and next slides.
 *
 * **Example**
 * ```html
 * <auro-slideshow navigation pagination>
 *   <div style="height: 480px">Slide 1</div>
 *   <div style="height: 480px">Slide 2</div>
 * </auro-slideshow>
 * ```
 *
 * @summary A customizable slideshow with autoplay, continuous scrolling, navigation arrows, and pagination dots.
 * @customElement auro-slideshow
 *
 * @slot - The slides. Each direct child element becomes one slide. {@category ui}
 * @slot ariaLabel.scroll.left - Text screen readers announce for the previous slide button. Defaults to "Previous slide". {@relevantWhen navigation} {@category a11y}
 * @slot ariaLabel.scroll.right - Text screen readers announce for the next slide button. Defaults to "Next slide". {@relevantWhen navigation} {@category a11y}
 * @slot ariaLabel.slideshow.play - Text screen readers announce for the button that starts the slideshow. Defaults to "Play slideshow". {@relevantWhen autoplay || autoScroll} {@category a11y}
 * @slot ariaLabel.slideshow.pause - Text screen readers announce for the button that pauses the slideshow. Defaults to "Pause slideshow". {@relevantWhen autoplay || autoScroll} {@category a11y}
 * @csspart prev-button - The button that goes to the previous slide, shown when `navigation` is set, except on touch devices. {@relevantWhen navigation}
 * @csspart next-button - The button that goes to the next slide, shown when `navigation` is set, except on touch devices. {@relevantWhen navigation}
 * @csspart play-pause-button - The button that plays and pauses the slideshow, shown when `autoplay` is set, or when `autoScroll` is set on a device that isn't a touch device. {@relevantWhen autoplay || autoScroll}
 */
export class AuroSlideshow extends LitElement {
  constructor() {
    super();

    this._initializeDefaults();
  }

  _initializeDefaults() {
    this.autoplay = false;
    this.delay = DEFAULT_DELAY;

    this.autoScroll = false;
    this.scrollSpeed = 0.75;
    this.startDelay = 1000;

    this.playOnInit = false;
    this.loop = false;
    this.navigation = false;
    this.pagination = false;

    this.fullBleed = false;

    /** @private */
    this.playBtnLabel = "Play slideshow";

    /** @private */
    this.isPlaying = false;

    /** @private */
    this.embla = null;

    /** @private */
    this.slides = [];

    /** @private */
    this.isHovered = false;

    /**
     * @private
     * Tracks whether playback is off because it hasn't started or because the user stopped it. Hovering over the slideshow doesn't change it, so playback resumes when the pointer leaves only if this is false.
     */
    this.isStopped = true;

    /** @private */
    this.runtimeUtils = new AuroLibraryRuntimeUtils();

    const versioning = new AuroDependencyVersioning();

    /** @private */
    this.buttonTag = versioning.generateTag(
      "auro-button",
      buttonVersion,
      AuroButton,
    );

    /** @private */
    this.iconTag = versioning.generateTag("auro-icon", iconVersion, AuroIcon);
  }

  /**
   * Registers the custom element with the browser.
   * @param {string} [name="auro-slideshow"] - The name of the element that you want to register.
   * @example
   * AuroSlideshow.register("custom-slideshow") // registers <custom-slideshow/>
   */
  static register(name = "auro-slideshow") {
    AuroLibraryRuntimeUtils.prototype.registerComponent(name, AuroSlideshow);
  }

  static get styles() {
    return [styleCss];
  }

  static get properties() {
    return {
      /**
       * Adds a play and pause button and moves to the next slide after each `delay`. The slideshow starts playing on page load only when `playOnInit` is also set.
       * @category behavior
       */
      autoplay: {
        type: Boolean,
        reflect: true,
      },
      /**
       * Scrolls the slides at a steady pace instead of stopping on each slide, and adds a play and pause button. The slideshow starts scrolling on page load only when `playOnInit` is also set. Doesn't apply on touch devices (those with a coarse primary pointer), and `autoplay` takes priority when both are set.
       * @category behavior
       */
      autoScroll: {
        attribute: "autoscroll",
        type: Boolean,
        reflect: true,
      },
      /**
       * Starts playback when the slideshow loads. Applies only when `autoplay` or `autoScroll` is set.
       * @relevantWhen autoplay || autoScroll
       * @category behavior
       */
      playOnInit: {
        attribute: "playoninit",
        type: Boolean,
        reflect: true,
      },
      /**
       * Sets how long each slide shows before the slideshow moves to the next one, in milliseconds. Applies only when `autoplay` is set.
       * @type {number | `${number}`}
       * @relevantWhen autoplay
       * @default 7000
       * @category behavior
       */
      delay: {
        type: Number,
        reflect: true,
      },
      /**
       * Sets how fast the slides scroll, in pixels per frame. Use a higher number to scroll faster. Applies only when `autoScroll` is set.
       * @type {number | `${number}`}
       * @relevantWhen autoScroll
       * @default 0.75
       * @category behavior
       */
      scrollSpeed: {
        attribute: "scrollspeed",
        type: Number,
        reflect: true,
      },
      /**
       * Sets how long the slideshow waits before it starts or resumes scrolling, in milliseconds. Applies only when `autoScroll` is set.
       * @type {number | `${number}`}
       * @relevantWhen autoScroll
       * @default 1000
       * @category behavior
       */
      startDelay: {
        attribute: "startdelay",
        type: Number,
        reflect: true,
      },
      /**
       * Goes back to the first slide after the last slide instead of stopping at the end. When `loop` isn't set, `autoplay` and `autoScroll` stop on the last slide.
       * @category behavior
       */
      loop: {
        type: Boolean,
        reflect: true,
      },
      /**
       * Shows previous and next arrow buttons when the slides are hovered. When `loop` isn't set, the arrow for a direction is hidden at the first or last slide. The arrows don't appear on touch devices, where the primary pointer is coarse.
       * @category ui
       */
      navigation: {
        type: Boolean,
        reflect: true,
      },
      /**
       * Shows a dot for each slide, with a wider dot for the current slide. When `autoplay` is set, the current dot also shows a progress bar.
       * @category ui
       */
      pagination: {
        type: Boolean,
        reflect: true,
      },
      /**
       * @private
       */
      isPlaying: {
        type: Boolean,
        attribute: false,
      },
      /**
       * Stretches the slideshow to the full width of the browser window, so parts of the previous and next slides show beside the current slide. Each slide stays as wide as the slideshow's container. The slideshow's parent element must have `overflow-x: hidden`.
       * @category ui
       */
      fullBleed: {
        attribute: "fullbleed",
        type: Boolean,
        reflect: true,
      },
    };
  }

  get _slot() {
    return this.shadowRoot.querySelector("slot:not([name])");
  }

  get _playBtn() {
    return this.shadowRoot.querySelector(".play-pause");
  }

  get _prevBtn() {
    return this.shadowRoot.querySelector(".scroll-prev");
  }

  get _nextBtn() {
    return this.shadowRoot.querySelector(".scroll-next");
  }

  get _dotsNode() {
    return this.shadowRoot.querySelector(".embla__dots");
  }

  get _progressNode() {
    return this.shadowRoot.querySelector(".embla__progress");
  }

  get _slideshowWrapperNode() {
    return this.shadowRoot.querySelector(".slideshow-wrapper");
  }

  get _slideshowPaddingSize() {
    return (
      Number.parseFloat(
        getComputedStyle(this._slideshowWrapperNode).paddingLeft,
      ) || 0
    );
  }

  // ========== PUBLIC METHODS =================

  /**
   * Starts automatic playback. Does nothing unless `autoplay` or `autoScroll` is set.
   */
  play() {
    if (this.autoplay) {
      this.embla?.plugins()?.autoplay?.play();
    } else if (this.autoScroll) {
      this.embla?.plugins()?.autoScroll?.play();
    }
  }

  /**
   * Stops automatic playback. Does nothing unless `autoplay` or `autoScroll` is set.
   */
  stop() {
    if (this.autoplay) {
      this.embla?.plugins()?.autoplay?.stop();
    } else if (this.autoScroll) {
      this.embla?.plugins()?.autoScroll?.stop();
    }
  }

  /**
   * Scrolls to the previous slide.
   */
  scrollPrev() {
    this.embla.scrollPrev();
  }

  /**
   * Scrolls to the next slide.
   */
  scrollNext() {
    this.embla.scrollNext();
  }

  // ========== PRIVATE METHODS =================

  /**
   * Gets the function that returns the distance in pixels from the left edge of the browser window to where the content of the slideshow wrapper starts, after its left padding, or `0` when `fullBleed` isn't set. Embla uses it to align the first slide when `fullBleed` is set.
   * @private
   * @returns {() => number} The function that returns the distance in pixels.
   */
  get _customAlign() {
    if (!this.fullBleed) return () => 0;

    if (this._slideshowWrapperNode) {
      return () =>
        this._slideshowWrapperNode.getBoundingClientRect().left +
        this._slideshowPaddingSize;
    }

    return () => 0;
  }

  /**
   * Sets the `--slideshow-width` CSS custom property on the host element to the width of the slideshow wrapper.
   * @private
   * @returns {void}
   */
  _createWidthProp = () => {
    if (this._slideshowWrapperNode) {
      const { width } = this._slideshowWrapperNode.getBoundingClientRect();

      this.style.setProperty("--slideshow-width", `${width}px`);
    }
  };

  /**
   * @private
   * Creates the Embla carousel with the options and plugins that the slideshow's attributes call for, and adds the event listeners for the features that are turned on.
   */
  initializeEmbla() {
    const emblaNode = this.shadowRoot.querySelector(".embla");
    const options = {
      loop: this.loop,
      align: this.fullBleed ? this._customAlign : "start",
      inViewThreshold: 0.5
    };

    const classNamesOptions = {
      snapped: "active",
      inView: "in-view",
      loop: "",
      draggable: "",
      dragging: "",
    };

    const autoplayOptions = {
      playOnInit: this.playOnInit,
      // Autoplay treats a non-number delay as a function. Convert a numeric
      // string set on the property (for example by React 19) to a number, and
      // use the default when delay is unset, such as after removing the
      // attribute, instead of letting null become 0.
      delay: this.delay == null ? DEFAULT_DELAY : Number(this.delay),
      stopOnLastSnap: !this.loop,
    };

    const autoscrollOptions = {
      playOnInit: this.playOnInit,
      speed: this.scrollSpeed,
      startDelay: this.startDelay,
    };

    const plugins = [ClassNames(classNamesOptions)];

    // Prevent both autoplay and autoScroll from being used simultaneously.
    if (this.autoplay && this.autoScroll) {
      console.warn(
        "Autoplay and AutoScroll are not meant to be used together. AutoScroll has been disabled.",
      );
      this.autoScroll = false;
    }
    if (this.autoplay) {
      plugins.push(Autoplay(autoplayOptions));
    }
    if (this.autoScroll && !this.isTouchDevice()) {
      plugins.push(AutoScroll(autoscrollOptions));
    }

    // Initialize Embla instance
    this.embla = EmblaCarousel(emblaNode, options, plugins);

    if (this.pagination) {
      this.addDotBtnsAndClickHandlers(
        this.embla,
        this._dotsNode,
        this.stopOnInteraction,
      );
    }

    if (this.navigation && !this.isTouchDevice()) {
      this.embla
        .on("select", this.toggleNavBtnsState)
        .on("init", this.toggleNavBtnsState)
        .on("reInit", this.toggleNavBtnsState);
    }

    if (this.autoplay) {
      this.embla
        .on("autoplay:stop", this.togglePlayButtonOnStop)
        .on("autoplay:play", this.togglePlayButtonOnPlay)
        .on("init", this.syncPlayState);
    }

    if (this.autoScroll && !this.isTouchDevice()) {
      this.embla
        .on("autoScroll:stop", this.togglePlayButtonOnStop)
        .on("autoScroll:play", this.togglePlayButtonOnPlay)
        .on("init", this.syncPlayState);
    }

    if (this.fullBleed) {
      this.embla
        .on("init", this._createWidthProp)
        .on("resize", this._createWidthProp);
    }
  }

  /**
   * @private
   * Collects the slides from the default slot and gives each one the `embla__slide` class and a `keydown` listener. Sets `tabindex` to `0` on the first slide and `-1` on the others, then moves the slides into the Embla container.
   */
  updateSlides() {
    if (this._slot) {
      this.slides = Array.from(this._slot.assignedElements());

      this.slides.forEach((element, index) => {
        element.classList.add("embla__slide");
        element.addEventListener("keydown", this.handleKeydown);
        if (index === 0) {
          element.setAttribute("tabindex", "0");
        } else {
          element.setAttribute("tabindex", "-1");
        }
      });

      // Attach slides to the Embla instance
      const emblaContainer = this.shadowRoot.querySelector(".embla__container");
      emblaContainer.replaceChildren(...this.slides);
    }
  }

  // ========== PRIVATE HELPER METHODS =================

  /**
   * @private
   * Called when the selected slide changes. Sets the `tabindex` attribute to `0` on the active slide and `-1` on the other slides, so only the active slide is reachable with the Tab key.
   */
  toggleTabIndex = () => {
    const activeSlide = this.slides[this.embla.selectedScrollSnap()];
    this.slides.forEach((slide) => {
      slide.setAttribute("tabindex", "-1");
    });
    activeSlide.setAttribute("tabindex", "0");
  };

  /**
   * @private
   * Called when playback stops, or when Embla initializes without playback running. Sets the play button to its stopped state: shows the play icon and names the button with the `ariaLabel.slideshow.play` slot text, or "Play slideshow" when the slot is empty.
   */
  togglePlayButtonOnStop = () => {
    this.isPlaying = false;
    this.playBtnLabel = this.runtimeUtils.getSlotText(this, "ariaLabel.slideshow.play") || "Play slideshow";
  };

  /**
   * @private
   * Called when playback starts, or when Embla initializes with playback running. Sets the play button to its playing state: shows the pause icon and names the button with the `ariaLabel.slideshow.pause` slot text, or "Pause slideshow" when the slot is empty.
   */
  togglePlayButtonOnPlay = () => {
    this.isPlaying = true;
    this.playBtnLabel = this.runtimeUtils.getSlotText(this, "ariaLabel.slideshow.pause") || "Pause slideshow";
  };

  /**
   * @private
   * Called when Embla initializes. Matches the play button state to the active plugin. Embla emits `init` after the plugin has
   * already started playing on load, so `init` can't be treated as stopped.
   */
  syncPlayState = () => {
    const plugins = this.embla?.plugins();
    const plugin = plugins?.autoplay || plugins?.autoScroll;

    if (plugin?.isPlaying()) {
      this.togglePlayButtonOnPlay();
    } else {
      this.togglePlayButtonOnStop();
    }
  };

  /**
   * @private
   * Called when the selected slide changes, and when Embla initializes or reinitializes. Adds the `disabled` attribute to the previous or next button when the slideshow can't scroll in that direction, such as at the first or last slide when `loop` isn't set, and removes it otherwise.
   */
  toggleNavBtnsState = () => {
    if (this.embla.canScrollPrev()) {
      this._prevBtn.removeAttribute("disabled");
    } else {
      this._prevBtn.setAttribute("disabled", "");
    }

    if (this.embla.canScrollNext()) {
      this._nextBtn.removeAttribute("disabled");
    } else {
      this._nextBtn.setAttribute("disabled", "");
    }
  };

  /**
   * @private
   * Stops `autoplay` or `autoScroll` playback when the user interacts with the navigation controls or pagination dots.
   */
  stopOnInteraction = () => {
    if (this.isPlaying) {
      this.stop();
      this.togglePlayButtonOnStop();
      this.isStopped = true;
    }
  };

  /**
   * @private
   * Checks whether the primary pointer is coarse, as on a touch screen.
   * @returns {boolean} True if the primary pointer is coarse; false otherwise.
   */
  isTouchDevice() {
    return window.matchMedia("(pointer: coarse)").matches;
  }

  // ========== EVENT HANDLERS =================

  /**
   * @private
   * Called when the slides in the default slot change. Updates the slides and initializes or reinitializes Embla.
   */
  handleSlotChange() {
    this.updateSlides();

    if (this.embla) {
      this.embla.reInit();
    } else {
      this.initializeEmbla();
    }

    // add event listener to embla instance to toggle tabindex on active slide whenever slide is changed
    this.embla.on("select", this.toggleTabIndex);

    // Set isPlaying to true if autoplay or autoScroll is enabled
    // this ensures that the play button label is set correctly on page load
    if (this.autoplay || (this.autoScroll && !this.isTouchDevice())) {
      this.isPlaying = true;
      if (this.playOnInit) this.isStopped = false;
    }
  }

  /**
   * @private
   * Called when the previous or next button is clicked. Scrolls to the previous or next slide, then stops automatic playback if it's running.
   * @param {string} direction - The direction to scroll, either `prev` or `next`.
   */
  handleNavClick(direction) {
    if (direction === "prev") {
      this.scrollPrev();
    }
    if (direction === "next") {
      this.scrollNext();
    }
    this.stopOnInteraction();
  }

  /**
   * @private
   * Called when a key is pressed on a slide. Scrolls to the previous slide on the left arrow key and to the next slide on the right arrow key, then moves focus to the active slide.
   * @param {KeyboardEvent} event - The `keydown` event triggered by the user.
   */
  handleKeydown = (event) => {
    const focusActiveSlide = () => {
      // Timeout added for UX optimization
      setTimeout(() => {
        const activeSlide = this.slides[this.embla?.selectedScrollSnap()];
        activeSlide?.focus();
      }, 200);
    };
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      this.scrollPrev();
      focusActiveSlide();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      this.scrollNext();
      focusActiveSlide();
    }
  };

  /**
   * @private
   * Called when the play and pause button is clicked. Stops automatic playback if it's playing, and starts it otherwise.
   */
  handlePlayClick() {
    if (this.isPlaying) {
      this.stop();
      this.togglePlayButtonOnStop();
      this.isStopped = true;
    } else {
      this.play();
      this.togglePlayButtonOnPlay();
      this.isStopped = false;
    }
  }

  /**
   * @private
   * Called when the mouse pointer enters the slideshow container. Stops automatic playback if it's playing, and remembers that hovering stopped it.
   */
  handleMouseEnter = () => {
    if (this.isPlaying) {
      this.stop();
      this.isHovered = true;
    }
  };

  /**
   * @private
   * Called when the mouse pointer leaves the slideshow container. Resumes automatic playback only if hovering the slideshow stopped it.
   */
  handleMouseLeave = () => {
    if (!this.isPlaying && !this.isStopped && this.isHovered) {
      this.play();
      this.isHovered = false;
    }
  };

  // ========== DOTS AND PROGRESS BAR METHODS =================

  /**
   * @private
   * Adds dot buttons and click handlers for pagination.
   */
  addDotBtnsAndClickHandlers = (emblaApi, dotsNode) => {
    let dotNodes = [];

    const addDotBtnsWithClickHandlers = () => {
      const dots = emblaApi.scrollSnapList().map((_, index) => {
        const button = document.createElement("button");
        button.className = "embla__dot";
        button.type = "button";
        button.tabIndex = -1;
        button.setAttribute("aria-label", `Go to slide ${index + 1}`); // TODO: localization - Don't need to address now since pagination bullets are not focusable
        button.addEventListener(
          "click",
          () => {
            emblaApi.scrollTo(index);
            this.stopOnInteraction();
          },
          false,
        );
        return button;
      });

      dotsNode.replaceChildren(...dots);
      dotNodes = dots;
    };

    // 'stopped' class adds fill color to progress dot when not playing
    const toggleProgressStopped = () => {
      const selected = emblaApi.selectedScrollSnap();
      if (dotNodes[selected]) {
        dotNodes[selected].classList.toggle("stopped", !this.isPlaying);
      }
    };

    const toggleDotBtnsActive = () => {
      const previous = emblaApi.previousScrollSnap();
      const selected = emblaApi.selectedScrollSnap();

      if (this.autoplay) {
        const progressBar = document.createElement("div");
        progressBar.className = "embla__progress__bar";

        if (dotNodes[previous]) {
          dotNodes[previous].className = "embla__dot";
          dotNodes[previous].replaceChildren();
        }

        if (dotNodes[selected]) {
          dotNodes[selected].className = "embla__progress";
          dotNodes[selected].replaceChildren(progressBar);
          if (!this.isPlaying) {
            dotNodes[selected].classList.add("stopped");
          }
        }

        this.addAutoplayProgressListeners(this.embla, this._progressNode);

        emblaApi
          .on("autoplay:play", toggleProgressStopped) // Removes fill color when autoplay starts
          .on("autoplay:stop", toggleProgressStopped); // Adds fill color when autoplay stops (temp solution until paused state is implemented)
      } else {
        if (dotNodes[previous]) {
          dotNodes[previous].classList.remove("embla__dot--selected");
        }
        if (dotNodes[selected]) {
          dotNodes[selected].classList.add("embla__dot--selected");
        }
      }
    };

    emblaApi
      .on("init", addDotBtnsWithClickHandlers)
      .on("reInit", addDotBtnsWithClickHandlers)
      .on("init", toggleDotBtnsActive)
      .on("reInit", toggleDotBtnsActive)
      .on("select", toggleDotBtnsActive);

    return () => {
      dotsNode.replaceChildren();
    };
  };

  /**
   * @private
   * Adds listeners that update the progress bar animation to match the `autoplay` timer.
   */
  addAutoplayProgressListeners = (emblaApi, progressNode) => {
    const progressBarNode = progressNode.querySelector(".embla__progress__bar");

    let animationName = "";
    let timeoutId = 0;
    let rafId = 0;

    const startProgress = (emblaApi) => {
      this._progressNode.classList.remove("embla__progress--paused");
      const autoplay = emblaApi?.plugins()?.autoplay;
      if (!autoplay) return;

      const timeUntilNext = autoplay.timeUntilNext();
      if (timeUntilNext === null) return;

      if (!animationName) {
        const style = window.getComputedStyle(progressBarNode);
        animationName = style.animationName;
      }

      progressBarNode.style.animationName = "none";
      progressBarNode.style.transform = "translate3d(0,0,0)";

      rafId = window.requestAnimationFrame(() => {
        timeoutId = window.setTimeout(() => {
          progressBarNode.style.animationName = animationName;
          progressBarNode.style.animationDuration = `${timeUntilNext}ms`;
        }, 0);
      });
    };

    const stopProgress = (emblaApi) => {
      this._progressNode.classList.add("embla__progress--paused");
      const autoplay = emblaApi?.plugins()?.autoplay;
      if (!autoplay) return;
    };

    emblaApi
      .on("autoplay:timerset", startProgress)
      .on("autoplay:timerstopped", stopProgress)
      .emit("autoplay:timerset"); // starts progress animation for playOnInit

    return () => {
      emblaApi
        .off("autoplay:timerset", startProgress)
        .off("autoplay:timerstopped", stopProgress);
    };
  };

  // ========== LIFECYCLE METHODS =================

  disconnectedCallback() {
    super.disconnectedCallback();

    // Clean up event listeners and Embla instance
    if (this.embla) {
      this.embla.off("select", this.toggleTabIndex);

      if (this.navigation && !this.isTouchDevice()) {
        this.embla
          .off("select", this.toggleNavBtnsState)
          .off("init", this.toggleNavBtnsState)
          .off("reInit", this.toggleNavBtnsState);
      }

      if (this.autoplay) {
        this.embla
          .off("autoplay:stop", this.togglePlayButtonOnStop)
          .off("autoplay:play", this.togglePlayButtonOnPlay);
      }

      if (this.autoScroll && !this.isTouchDevice()) {
        this.embla
          .off("autoScroll:stop", this.togglePlayButtonOnStop)
          .off("autoScroll:play", this.togglePlayButtonOnPlay);
      }

      this.embla.destroy();
      this.embla = null;
    }

    // Remove all slides
    this.slides.forEach((slide) => {
      slide.removeEventListener("keydown", this.handleKeydown);
    });
    this.slides = [];
  }

  // ========== RENDER METHODS =================

  /**
   * Creates the HTML for an icon from SVG content.
   * @private
   * @param {string} svgContent - The SVG content to embed in the icon.
   * @param {boolean} [hideIcon=false] - If true, hides the icon. If false, shows it.
   * @returns {import("lit").TemplateResult} The template for the icon element that contains the SVG.
   */
  generateIconHtml(svgContent, hideIcon) {
    const dom = new DOMParser().parseFromString(svgContent, "text/html");
    const svg = dom.body.firstChild;
    svg.setAttribute("slot", "svg");

    return html`<${this.iconTag} style="--ds-auro-icon-size: inherit" customColor customSvg ?hidden="${hideIcon}">${svg}</${this.iconTag}>`;
  }

  /**
   * Generates the HTML for the navigation controls (previous and next buttons).
   * @private
   * @returns {import("lit").TemplateResult} The template for the previous and next buttons.
   */
  renderNavigationControls() {
    return html`
      <${this.buttonTag} 
        aria-label="${this.runtimeUtils.getSlotText(this, "ariaLabel.scroll.left") || "Previous slide"}" 
        class="scroll-prev"
        shape="circle"
        appearance="inverse"
        size="lg"
        @click=${() => this.handleNavClick("prev")}
        part="prev-button">
        ${this.generateIconHtml(chevronLeft.svg)}
      </${this.buttonTag}>
      <${this.buttonTag} 
        aria-label="${this.runtimeUtils.getSlotText(this, "ariaLabel.scroll.right") || "Next slide"}"
        class="scroll-next"
        shape="circle"
        appearance="inverse"
        size="lg"
        @click=${() => this.handleNavClick("next")}
        part="next-button">
        ${this.generateIconHtml(chevronRight.svg)}
      </${this.buttonTag}>`;
  }

  /** @private */
  renderPlayButton() {
    return html`
    <${this.buttonTag} 
      aria-label="${this.playBtnLabel}"
      class="play-pause"
      shape="circle"
      @click=${() => this.handlePlayClick()}
      part="play-pause-button"
      >
        ${this.generateIconHtml(play.svg, this.isPlaying)}
        ${this.generateIconHtml(pause.svg, !this.isPlaying)}
    </${this.buttonTag}>
    `;
  }

  /**
   * Generates the HTML for the pagination container, which holds the play button and the pagination dots.
   * Renders the play button when `autoplay` is set, or when `autoScroll` is set on a device that isn't a touch device.
   * Renders the dots when `pagination` is set.
   * @private
   */
  renderPaginationContainer() {
    return html`
      <div class="pagination-container">
        ${this.autoplay || (this.autoScroll && !this.isTouchDevice()) ? this.renderPlayButton() : nothing}
        ${this.pagination ? html`<div class="embla__dots"></div>` : nothing}
      </div>
    `;
  }

  render() {
    return html`
      <!-- Hidden slots for aria labels -->
      <slot name="ariaLabel.scroll.left" hidden @slotchange="${this.requestUpdate}"></slot>
      <slot name="ariaLabel.scroll.right" hidden @slotchange="${this.requestUpdate}"></slot>
      <slot name="ariaLabel.slideshow.play" hidden @slotchange="${this.requestUpdate}"></slot>
      <slot name="ariaLabel.slideshow.pause" hidden @slotchange="${this.requestUpdate}"></slot>

      <div class="container">
        <div class="slideshow-wrapper">
          ${this.navigation && !this.isTouchDevice() ? this.renderNavigationControls() : nothing}
          <div class="embla">
            <div class="embla__container" @mouseenter=${this.handleMouseEnter} @mouseleave=${this.handleMouseLeave}>
              <slot @slotchange=${this.handleSlotChange}></slot>
            </div>
          </div>
        </div>
        ${
          this.pagination ||
          this.autoplay ||
          (this.autoScroll && !this.isTouchDevice())
            ? this.renderPaginationContainer()
            : nothing
        }
      </div>
    `;
  }
}
