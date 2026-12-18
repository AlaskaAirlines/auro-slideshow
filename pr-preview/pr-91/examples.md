## Basic

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
<auro-slideshow navigation>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5">
</div>    
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow navigation&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt;    
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Property and attribute examples

### Autoplay

Set `autoplay` to add a play and pause button, so users can stop and start the slideshow.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/autoplay.html) -->
<!-- The below content is automatically added from ./../apiExamples/autoplay.html -->
<auro-slideshow autoplay playOnInit loop navigation>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5">
</div>
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/autoplay.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/autoplay.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow autoplay playOnInit loop navigation&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt;
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Autoscroll

Set `autoScroll` to add a play and pause button. Unlike `autoplay`, the slideshow doesn't stop on each slide. It scrolls at a steady pace and stops when someone hovers over the slides, moves keyboard focus to a slide, drags the slides, or uses a control.

Using a `pagination` dot or a `navigation` arrow stops the slideshow. 

`autoScroll` doesn't work on touch devices, where the primary pointer is coarse.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/autoscroll.html) -->
<!-- The below content is automatically added from ./../apiExamples/autoscroll.html -->
<auro-slideshow navigation autoScroll playOnInit loop>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5">
</div> 
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/autoscroll.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/autoscroll.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow navigation autoScroll playOnInit loop&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt; 
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Delay

To change how long each slide shows, set `delay` on an `autoplay` slideshow to a number of milliseconds. The default is 7000, so each slide shows for 7 seconds.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/delay.html) -->
<!-- The below content is automatically added from ./../apiExamples/delay.html -->
<auro-slideshow autoplay delay="2000" navigation>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5">
</div>
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/delay.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/delay.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow autoplay delay="2000" navigation&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt;
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Full-bleed preview

Set `fullBleed` to show parts of the previous and next slides beside the current slide. The slideshow stretches to the full width of the browser window.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/full-bleed.html) -->
<!-- The below content is automatically added from ./../apiExamples/full-bleed.html -->
<auro-slideshow fullBleed autoplay navigation loop>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5">
</div>
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/full-bleed.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/full-bleed.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow fullBleed autoplay navigation loop&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt;
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Loop

When `loop` is set, the slideshow goes back to the first slide after the last slide. When `loop` isn't set and `autoplay` or `autoScroll` is set, the slideshow stops on the last slide.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/loop.html) -->
<!-- The below content is automatically added from ./../apiExamples/loop.html -->
<auro-slideshow pagination navigation loop>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5">
</div>
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/loop.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/loop.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow pagination navigation loop&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt;
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Navigation

Set `navigation` to add previous and next arrow buttons that let users move through the slides. The arrows appear only when the slides are hovered.

When `loop` isn't set, the arrow for a direction is hidden at the first or last slide.

The arrows don't appear on touch devices, where the primary pointer is coarse.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/navigation.html) -->
<!-- The below content is automatically added from ./../apiExamples/navigation.html -->
<auro-slideshow navigation>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5">
</div>
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/navigation.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/navigation.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow navigation&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt;
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Pagination

Set `pagination` to show a dot for each slide. The current slide's dot is wider and filled, to match the progress bar.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/pagination.html) -->
<!-- The below content is automatically added from ./../apiExamples/pagination.html -->
<auro-slideshow pagination>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5">
</div>
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/pagination.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/pagination.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow pagination&gt;
&lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1"&gt;
&lt;/div&gt;
&lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2"&gt;
&lt;/div&gt;
&lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3"&gt;
&lt;/div&gt;
&lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4"&gt;
&lt;/div&gt;
&lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5"&gt;
&lt;/div&gt;
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Play on init

Set `playOnInit` to start playing when the page loads. It applies only when `autoplay` or `autoScroll` is set. Without it, the slideshow starts playing only when the user clicks the play button or the `play()` method is called.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/playoninit.html) -->
<!-- The below content is automatically added from ./../apiExamples/playoninit.html -->
<auro-slideshow autoScroll playOnInit loop navigation>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5">
</div> 
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/playoninit.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/playoninit.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow autoScroll playOnInit loop navigation&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt; 
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Scroll speed

To change how fast an `autoScroll` slideshow moves, set `scrollSpeed` to a number of pixels per frame. The default is 0.75. Use a higher number to scroll faster. The number doesn't need to be whole.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/scrollspeed.html) -->
<!-- The below content is automatically added from ./../apiExamples/scrollspeed.html -->
<auro-slideshow navigation autoScroll scrollSpeed="2.88" loop>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5">
</div> 
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/scrollspeed.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/scrollspeed.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow navigation autoScroll scrollSpeed="2.88" loop&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt; 
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Start delay

To change how long an `autoScroll` slideshow waits before it starts or resumes scrolling, set `startDelay` to a number of milliseconds. The default is 1000, which is 1 second.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/startdelay.html) -->
<!-- The below content is automatically added from ./../apiExamples/startdelay.html -->
<auro-slideshow navigation autoScroll startDelay="200" loop>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5">
</div> 
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/startdelay.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/startdelay.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow navigation autoScroll startDelay="200" loop&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt; 
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Slot examples

### Slots for aria labels

To change the text screen readers announce for the slideshow controls, use these slots:
- `ariaLabel.scroll.left`: Previous slide button
- `ariaLabel.scroll.right`: Next slide button
- `ariaLabel.slideshow.play`: Play slideshow button
- `ariaLabel.slideshow.pause`: Pause slideshow button

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/slots_aria-label.html) -->
<!-- The below content is automatically added from ./../apiExamples/slots_aria-label.html -->
<auro-slideshow autoplay navigation>
<span slot="ariaLabel.scroll.left">Show previous slide</span>
<span slot="ariaLabel.scroll.right">Show next slide</span>
<span slot="ariaLabel.slideshow.play">Play the slideshow</span>
<span slot="ariaLabel.slideshow.pause">Pause the slideshow</span>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px">
<img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5">
</div>
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/slots_aria-label.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/slots_aria-label.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow autoplay navigation&gt;
  &lt;span slot="ariaLabel.scroll.left"&gt;Show previous slide&lt;/span&gt;
  &lt;span slot="ariaLabel.scroll.right"&gt;Show next slide&lt;/span&gt;
  &lt;span slot="ariaLabel.slideshow.play"&gt;Play the slideshow&lt;/span&gt;
  &lt;span slot="ariaLabel.slideshow.pause"&gt;Pause the slideshow&lt;/span&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/1000/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt;
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Common usage patterns

### Full-bleed and autoscroll preview

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/full-bleed-autoscroll.html) -->
<!-- The below content is automatically added from ./../apiExamples/full-bleed-autoscroll.html -->
<auro-slideshow fullBleed navigation autoScroll playOnInit loop>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4">
</div>
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5">
</div> 
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=6" alt="Random image 6">
</div> 
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=7" alt="Random image 7">
</div> 
<div style="height: 480px; max-width: 400px;">
<img style="object-fit: cover;" src="https://picsum.photos/400/480?random=8" alt="Random image 8">
</div> 
</auro-slideshow>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/full-bleed-autoscroll.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/full-bleed-autoscroll.html -->

<pre class="language-html"><code class="language-html">&lt;auro-slideshow fullBleed navigation autoScroll playOnInit loop&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=1" alt="Random image 1"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=2" alt="Random image 2"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=3" alt="Random image 3"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=4" alt="Random image 4"&gt;
  &lt;/div&gt;
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=5" alt="Random image 5"&gt;
  &lt;/div&gt; 
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=6" alt="Random image 6"&gt;
  &lt;/div&gt; 
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=7" alt="Random image 7"&gt;
  &lt;/div&gt; 
  &lt;div style="height: 480px; max-width: 400px;"&gt;
    &lt;img style="object-fit: cover;" src="https://picsum.photos/400/480?random=8" alt="Random image 8"&gt;
  &lt;/div&gt; 
&lt;/auro-slideshow&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
