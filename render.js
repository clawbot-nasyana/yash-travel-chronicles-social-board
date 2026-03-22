// Concepts data
const concepts = {
  "varieties": [
    {
      "name": "Earth & Adventure",
      "description": "Warm, grounded aesthetic celebrating global exploration with earthy brown tones",
      "posts": [
        {
          "id": 1,
          "layout": "STAT_BIG_NUMBER",
          "content": {
            "stat": "50+",
            "label": "DESTINATIONS",
            "subtext": "Curated experiences across 6 continents"
          },
          "ratio": "1:1"
        },
        {
          "id": 2,
          "layout": "QUOTE_TESTIMONIAL",
          "content": {
            "quote": "Yash Travels turned our dream trip to Japan into reality. Every detail was perfect!",
            "author": "Priya Sharma",
            "title": "Adventure Seeker"
          },
          "ratio": "4:5"
        },
        {
          "id": 3,
          "layout": "SERVICE_3_BULLETS",
          "content": {
            "title": "YOUR JOURNEY, OUR EXPERTISE",
            "bullets": [
              "Personalized itineraries crafted just for you",
              "24/7 local support wherever you travel",
              "Handpicked stays & authentic experiences"
            ]
          },
          "ratio": "1:1"
        }
      ]
    },
    {
      "name": "Luxe & Wanderlust",
      "description": "Sophisticated luxury travel aesthetic with refined typography and premium feel",
      "posts": [
        {
          "id": 4,
          "layout": "STAT_BIG_NUMBER",
          "content": {
            "stat": "12,000+",
            "label": "HAPPY TRAVELERS",
            "subtext": "Memories made, stories shared, dreams fulfilled"
          },
          "ratio": "4:5"
        },
        {
          "id": 5,
          "layout": "QUOTE_TESTIMONIAL",
          "content": {
            "quote": "The safari they planned exceeded every expectation. Truly once-in-a-lifetime.",
            "author": "Marcus & Elena",
            "title": "Wildlife Enthusiasts"
          },
          "ratio": "1:1"
        },
        {
          "id": 6,
          "layout": "SERVICE_3_BULLETS",
          "content": {
            "title": "DISCOVER THE EXTRAORDINARY",
            "bullets": [
              "Exclusive access to hidden gems & local secrets",
              "Seamless logistics from takeoff to touchdown",
              "Sustainable travel that respects our planet"
            ]
          },
          "ratio": "4:5"
        }
      ]
    },
    {
      "name": "Bold & Boundless",
      "description": "Confident, adventurous spirit with strong contrasts and dynamic energy",
      "posts": [
        {
          "id": 7,
          "layout": "STAT_BIG_NUMBER",
          "content": {
            "stat": "15",
            "label": "YEARS OF WANDERLUST",
            "subtext": "Crafting unforgettable journeys since 2011"
          },
          "ratio": "1:1"
        },
        {
          "id": 8,
          "layout": "QUOTE_TESTIMONIAL",
          "content": {
            "quote": "From booking to boarding, Yash Travels made everything effortless. Can't wait for our next trip!",
            "author": "The Chen Family",
            "title": "Frequent Flyers"
          },
          "ratio": "4:5"
        }
      ]
    }
  ]
};

const clientSlug = 'yash-travel-chronicles';
let currentRatio = '1:1';

// Render tiles
function renderTiles() {
  const grid = document.getElementById('tilesGrid');
  grid.innerHTML = '';
  
  let postIndex = 0;
  concepts.varieties.forEach((variety, varietyIndex) => {
    variety.posts.forEach((post) => {
      postIndex++;
      const wrapper = document.createElement('div');
      wrapper.className = 'tile-wrapper';
      
      const tile = document.createElement('div');
      tile.className = `tile ${getLayoutClass(post.layout)}`;
      tile.dataset.ratio = currentRatio;
      tile.dataset.postId = post.id;
      tile.id = `tile-${post.id}`;
      
      // Render content based on layout
      tile.innerHTML = renderContent(post);
      
      // Add logo
      const logo = document.createElement('div');
      logo.className = 'tile-logo';
      logo.textContent = 'YASH TRAVELS';
      tile.appendChild(logo);
      
      // Download button
      const downloadBtn = document.createElement('button');
      downloadBtn.className = 'download-tile-btn';
      downloadBtn.textContent = 'Download PNG';
      downloadBtn.onclick = () => downloadTile(post.id);
      
      wrapper.appendChild(tile);
      wrapper.appendChild(downloadBtn);
      grid.appendChild(wrapper);
    });
  });
}

function getLayoutClass(layout) {
  const classes = {
    'STAT_BIG_NUMBER': 'stat-big-number',
    'QUOTE_TESTIMONIAL': 'quote-testimonial',
    'SERVICE_3_BULLETS': 'service-3-bullets'
  };
  return classes[layout] || '';
}

function renderContent(post) {
  const content = post.content;
  
  switch (post.layout) {
    case 'STAT_BIG_NUMBER':
      return `
        <div class="stat">${content.stat}</div>
        <div class="label">${content.label}</div>
        <div class="subtext">${content.subtext}</div>
      `;
    
    case 'QUOTE_TESTIMONIAL':
      return `
        <div class="quote-mark">"</div>
        <div class="quote-text">"${content.quote}"</div>
        <div class="author">— ${content.author}</div>
        <div class="title">${content.title}</div>
      `;
    
    case 'SERVICE_3_BULLETS':
      return `
        <div class="title">${content.title}</div>
        <div class="bullets">
          ${content.bullets.map(bullet => `<div class="bullet">${bullet}</div>`).join('')}
        </div>
      `;
    
    default:
      return '';
  }
}

// Ratio toggle
function setupRatioToggle() {
  const buttons = document.querySelectorAll('.ratio-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentRatio = btn.dataset.ratio;
      updateTileRatios();
    });
  });
}

function updateTileRatios() {
  const tiles = document.querySelectorAll('.tile');
  tiles.forEach(tile => {
    tile.dataset.ratio = currentRatio;
  });
}

// Download single tile
async function downloadTile(postId) {
  const tile = document.getElementById(`tile-${postId}`);
  if (!tile) return;
  
  showToast('Generating image...');
  
  try {
    await document.fonts.ready;
    
    const canvas = await html2canvas(tile, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#1a1a1a',
      width: tile.offsetWidth,
      height: tile.offsetHeight
    });
    
    const link = document.createElement('a');
    link.download = `yash-travels_post-${String(postId).padStart(2, '0')}_${currentRatio.replace(':', '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    showToast('Downloaded!');
  } catch (error) {
    console.error('Download failed:', error);
    showToast('Download failed. Try again.');
  }
}

// Download all tiles
async function downloadAll() {
  const button = document.getElementById('downloadAll');
  button.disabled = true;
  button.textContent = 'Generating...';
  
  showToast('Creating ZIP archive...');
  
  try {
    await document.fonts.ready;
    
    const zip = new JSZip();
    const tiles = document.querySelectorAll('.tile');
    
    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      const postId = tile.dataset.postId;
      
      const canvas = await html2canvas(tile, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#1a1a1a',
        width: tile.offsetWidth,
        height: tile.offsetHeight
      });
      
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      zip.file(`yash-travels_post-${String(postId).padStart(2, '0')}_${currentRatio.replace(':', '-')}.png`, blob);
    }
    
    const content = await zip.generateAsync({ type: 'blob' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(content);
    link.download = `yash-travels-social-posts-${currentRatio.replace(':', '-')}.zip`;
    link.click();
    
    showToast('All posts downloaded!');
  } catch (error) {
    console.error('Download all failed:', error);
    showToast('Download failed. Try again.');
  } finally {
    button.disabled = false;
    button.textContent = 'Download All';
  }
}

// Toast notification
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Initialize
renderTiles();
setupRatioToggle();

// Download all button
document.getElementById('downloadAll').addEventListener('click', downloadAll);

// Expose downloadTile globally
window.downloadTile = downloadTile;