$(document).ready(function () {
  let lightbox;
  const baseOptions = {
    rowHeight: 285,
    margins: 10,
    lastRow: "nojustify",
    captions: false
  };

  function initLightbox() {
    if (lightbox) {
      lightbox.destroy();
    }

    lightbox = GLightbox({
      selector: '#gallery .gallery-item:not(.filtered-out) .glightbox',
      loop: false,
      touchNavigation: true,
      closeButton: true,
      autoplayVideos: false,
      preload: false,
      zoomable: false
    });
  }


  function filterGallery() {
    const selectedAuthors = $(".author-filter:checked")
      .map(function () {
        return this.value.toLowerCase();
      })
      .get();

    const selectedTags = $(".tag-filter:checked")
      .map(function () {
        return this.value.toLowerCase();
      })
      .get();

    $("#gallery > .gallery-item").each(function () {
      const author = ($(this).attr("data-author") || "")
        .toLowerCase()
        .trim();

      const tags = ($(this).attr("data-tags") || "")
        .toLowerCase()
        .split(",")
        .map(tag => tag.trim())
        .filter(Boolean);

      const authorMatch = selectedAuthors.length === 0 || selectedAuthors.includes(author);

      const tagMatch = selectedTags.every(tag => tags.includes(tag));

      const matches = authorMatch && tagMatch;

      $(this).toggleClass("filtered-out", !matches);
    });

    // Mark matching images
    const $items = $("#gallery > .gallery-item");

    $items.removeClass("gallery-match");

    $items.not(".filtered-out").addClass("gallery-match");

    // Rebuild
    $("#gallery").justifiedGallery("destroy");

    $("#gallery").justifiedGallery({
      ...baseOptions,
      filter: ".gallery-match"
    });

    initLightbox();
  }

  // Assign Functions
  $(".author-filter").on("change", filterGallery);
  $(".tag-filter").on("change", filterGallery);

  $("#clear-filters").on("click", function () {
    $(".author-filter").prop("checked", false);
    $(".tag-filter").prop("checked", false);
    filterGallery();
  });

  // Sorting
  const sortedItems = $("#gallery > .gallery-item").get().sort(
    (a, b) => {
      return b.dataset.date.localeCompare(a.dataset.date);
    }
  );

  $("#gallery").append(sortedItems);

  // Init
  filterGallery();

});
