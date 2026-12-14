const userId = 'jainkatmusic';
const playlistId = 'PLULFbKi_4ElI';
const url = `https://www.youtube.com/embed/videoseries?list=${playlistId}`;
const width = 560;
const height = 315;
const title="Most Popular Youtube Videos";
const allowFullscreen=true;
const frameborder="0";
const allowed="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
const referrerpolicy="strict-origin-when-cross-origin";

// Build the iframe HTML string
const iframeHTML = `<iframe width="${width}" height="${height}" src="${url}" title="${title}" frameborder="${frameborder}" allow="${allowed}" referrerpolicy="${referrerpolicy}" ${allowFullscreen ? 'allowfullscreen' : ''}></iframe>`;

// Insert the iframe into the container
const container = document.getElementById('youtube-container');
container.innerHTML = iframeHTML;
