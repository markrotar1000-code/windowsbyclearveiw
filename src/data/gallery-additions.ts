import landscapedTriple from '../assets/work/gallery-landscaped-triple.jpg';
import gardenChimney from '../assets/work/gallery-garden-chimney.jpg';
import gardenGrids from '../assets/work/gallery-garden-grids.jpg';
import blueTransoms from '../assets/work/gallery-blue-transoms.jpg';
import woodSide from '../assets/work/gallery-wood-side.jpg';
import woodWindow from '../assets/work/gallery-wood-window.jpg';
import brightSunroom from '../assets/work/gallery-bright-sunroom.jpg';
import cornerRoom from '../assets/work/gallery-corner-room.jpg';
import emptyCorner from '../assets/work/gallery-empty-corner.jpg';
import kitchenPair from '../assets/work/gallery-kitchen-pair.jpg';
import kitchenCorner from '../assets/work/gallery-kitchen-corner.jpg';
import deckView from '../assets/work/gallery-deck-view.jpg';
import patioSlider from '../assets/work/tan-siding-patio-slider.jpg';
import darkHouseSliderBlueSky from '../assets/work/gallery-dark-house-slider-blue-sky.jpg';
import darkFrameSliderTanDeck from '../assets/work/gallery-dark-frame-slider-tan-deck.jpg';
import tallWindowSidingCorner from '../assets/work/gallery-tall-window-siding-corner.jpg';
import tallWindowsBlackFrames from '../assets/work/gallery-tall-windows-black-frames.jpg';
import greenTrimEntrySkylight from '../assets/work/gallery-green-trim-entry-skylight.jpg';
import darkHouseSquareSlider from '../assets/work/gallery-dark-house-square-slider.jpg';
import tealWallGardenSlider from '../assets/work/gallery-teal-wall-garden-slider.jpg';
import kitchenSliderPergola from '../assets/work/gallery-kitchen-slider-pergola.jpg';
import tanSidingDoubleHungPair from '../assets/work/gallery-tan-siding-double-hung-pair.jpg';

/**
 * The sliding glass door shown on the home page's "Sliding glass doors" tile and as the
 * /sliding-glass-doors hero background (2026-10-11 batch, docs/GALLERY-PHOTOS-2026-10-11.md).
 *
 * Keith confirmed on 2026-10-11 that this batch is Clearview jobs. The door is also the first photo in
 * the /sliding-glass-doors "Finished patio door installs" grid. It still lives here, not in workPhotos,
 * on purpose: workPhotos feeds the gallery's "From the street" group (it is already shown, near the
 * top, in "More photos"), the replacement page and the featured lists, and a second copy would show it
 * twice on /gallery. Captions and alt text describe what is visible; the job's scope is not known.
 * A person visible through the glass was retouched out (see the doc).
 */
export const patioSliderPhoto = {
  image: patioSlider,
  alt: 'Sliding glass door with a white frame and one panel slid partly open, on a tan lap-siding house above a paver patio',
  caption: 'Sliding glass door onto the patio',
};

// Gallery-only additions: existing workPhotos, service-page selections and hero stay intact.
// Captions describe what is in the picture; none of them claim a scope of work or a job type.
// Ordered by strength, not by batch (re-ranked 2026-10-11 so the best photos lead the gallery; the
// 12 from 2026-10-07 and the 10 from 2026-10-11 are mixed). Keep the best exteriors first on a
// phone and a 3-across desktop: the first six are what a visitor sees without scrolling.
// Tune the larger full-photo downloads individually to keep them below 1 MB.
export const galleryAdditions = [
  // Strongest exteriors first, varied so no two neighbours look alike. The door is the site's only clear sliding glass door.
  { image: blueTransoms, alt: 'Tall white-trimmed windows with rectangular transoms on a blue-sided home', caption: 'Tall windows with transoms', fullPhotoOptions: { quality: 83 } },
  patioSliderPhoto,
  { image: landscapedTriple, alt: 'White three-panel window on a light-sided home above a landscaped garden', caption: 'Three-panel window above the garden' },
  { image: gardenChimney, alt: 'White-trimmed window beside a brick chimney, green siding and blue hydrangeas', caption: 'Garden window beside the chimney' },
  { image: darkHouseSliderBlueSky, alt: 'White-framed sliding window on a dark-painted house under a clear blue sky, beside a tall evergreen shrub', caption: 'Sliding window on a dark house', fullPhotoOptions: { quality: 78 } },
  { image: gardenGrids, alt: 'Gridded white window on a light-sided home surrounded by green shrubs under a blue sky', caption: 'Gridded window and garden view', fullPhotoOptions: { quality: 80 } },
  // Then the remaining exteriors and details.
  { image: darkFrameSliderTanDeck, alt: 'Dark bronze-framed sliding window on tan lap siding beside a downspout, above a painted deck', caption: 'Dark-framed slider above the deck' },
  { image: woodWindow, alt: 'Wide white three-panel window beneath an exposed timber roof on a wood-sided home', caption: 'Three-panel window beneath timber beams' },
  { image: greenTrimEntrySkylight, alt: 'Front entry of a cream lap-siding house with green trim, a white-framed window beside the door, a skylight on the roof and trimmed shrubs under a blue sky', caption: 'Window beside the front entry', fullPhotoOptions: { quality: 83 } },
  { image: woodSide, alt: 'White-trimmed windows along a wood-sided home beside a green garden', caption: 'Windows on a wood-sided home', fullPhotoOptions: { width: 2048, quality: 74 } },
  { image: darkHouseSquareSlider, alt: 'White-trimmed square sliding window centered on a dark-painted wall beneath a roof overhang, with a tall evergreen behind', caption: 'Square slider on a dark wall' },
  { image: tallWindowsBlackFrames, alt: 'Looking up at black-framed windows on a tall tan lap-siding wall, a two-part window above a large picture window, under a blue sky', caption: 'Black-framed windows on a tall wall' },
  { image: tallWindowSidingCorner, alt: 'Tall narrow dark-framed window at the corner of a tan lap-siding house, beside a wider sliding window and a white deck', caption: 'Tall window at the siding corner' },
  { image: tanSidingDoubleHungPair, alt: 'Pair of white two-sash windows with wide trim on tan lap siding under a gray sky', caption: 'Window pair on tan siding' },
  // Bright, tidy interiors last; the ones with clutter at the bottom.
  { image: brightSunroom, alt: 'Bright sitting room with a large window between two narrow windows and a vaulted ceiling', caption: 'Light-filled sitting room' },
  { image: tealWallGardenSlider, alt: 'White-framed sliding window with wide trim on a deep teal interior wall, looking out at a rose shrub and a neighboring wall', caption: 'Slider from inside, garden view' },
  { image: cornerRoom, alt: 'White-trimmed windows around the corner of an empty room with a gray carpet', caption: 'Windows around the room', fullPhotoOptions: { quality: 83 } },
  { image: deckView, alt: 'White-trimmed window seen from inside a room overlooking a covered deck and green trees', caption: 'Looking out onto the deck' },
  { image: kitchenSliderPergola, alt: 'White-framed sliding window above a kitchen sink on a yellow wall, looking out to a green lawn and a wood pergola', caption: 'Kitchen slider with a backyard view' },
  { image: kitchenCorner, alt: 'White corner windows above a kitchen sink and dark wood cabinets', caption: 'Corner windows above the kitchen sink' },
  { image: kitchenPair, alt: 'White-trimmed tall window beside a wider window in a light-colored kitchen', caption: 'Kitchen windows from inside' },
  { image: emptyCorner, alt: 'Two white-trimmed windows meeting at the corner of a room with a wood floor', caption: 'Corner windows and natural light' },
];

/**
 * The home page's "Recent work" grid (Keith, 2026-10-11: show the newer images there).
 *
 * It takes the strongest photos from the two newest batches (2026-10-07 and 2026-10-11) straight from
 * the top of `galleryAdditions`, so it follows the gallery's best-first order and picks up new
 * additions on its own. Six fill a 3-across desktop and a 2-across phone with no orphan tile. The door
 * is left out: the home page already shows it on the "Sliding glass doors" tile. Photos here carry a
 * caption only, no kind label ("Finished result" and the like), because the scope of each job is not
 * known; see the note above `patioSliderPhoto`.
 */
export const RECENT_WORK_COUNT = 6;
export const recentWorkPhotos = galleryAdditions
  .filter((photo) => photo !== patioSliderPhoto)
  .slice(0, RECENT_WORK_COUNT);
