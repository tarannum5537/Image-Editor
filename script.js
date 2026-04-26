document.querySelectorAll('input[type="range"]').forEach((slider) => {
  slider.addEventListener("input", () => {
    const val = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
    slider.style.setProperty("--val", `${val}%`);
  });
  slider.dispatchEvent(new Event("input"));
});



// filters functionality

const Canvas = document.querySelector("canvas");
const ImageInput = document.querySelector("#upload-btn");
const Reset = document.querySelector(".reset-btn");
const downloadBtn = document.querySelector(".download-btn");
const ctx = Canvas.getContext("2d");

let file = null;
let image = null

const filters = {
  brightness: { value: 100, unit: "%" },
  contrast: { value: 100, unit: "%" },
  saturation: { value: 100, unit: "%" },
  hue: { value: 0, unit: "deg" },
  blur: { value: 0, unit: "px" },
  grayscale: { value: 0, unit: "%" },
  sepia: { value: 0, unit: "%" },
  opacity: { value: 100, unit: "%" },
};

const inputs = document.querySelectorAll('input[type="range"]');

inputs.forEach((input) => {
  input.addEventListener("input", (event) => {
    const name = event.target.name;
    filters[name].value = event.target.value;
    console.log(filters[name]);

    applyFilters();
  });
});

ImageInput.addEventListener("change", (e) => {
  file = e.target.files[0];
  const main = document.querySelector(".main");
  Canvas.style.display = "block";
  main.style.display = "none";
  const img = new Image();
  img.src = URL.createObjectURL(file);



  img.onload = () => {
    image = img
    Canvas.width = img.width;
    Canvas.height = img.height;
    ctx.drawImage(img, 0, 0);
     
  };

 
});

function applyFilters() {
  ctx.clearRect(0, 0, Canvas.width, Canvas.height);
  ctx.filter = `brightness(${filters.brightness.value}${filters.brightness.unit}) 
contrast(${filters.contrast.value}${filters.contrast.unit}) 
saturate(${filters.saturation.value}${filters.saturation.unit}) 
hue-rotate(${filters.hue.value}${filters.hue.unit}) 
blur(${filters.blur.value}${filters.blur.unit}) 
grayscale(${filters.grayscale.value}${filters.grayscale.unit}) 
sepia(${filters.sepia.value}${filters.sepia.unit}) 
opacity(${filters.opacity.value}${filters.opacity.unit})`

ctx.drawImage(image, 0, 0);
}

// Reset functionality

Reset.addEventListener("click", () => {
  filters.brightness.value = 100
  filters.contrast.value = 100
  filters.saturation.value = 100
  filters.hue.value = 0
  filters.blur.value = 0
  filters.grayscale.value = 0
  filters.sepia.value = 0
  filters.opacity.value = 100


inputs.forEach(input => {
  input.value = filters[input.id]?.value  // name → id ✅
    const val = ((input.value - input.min) / (input.max - input.min)) * 100
    input.style.setProperty("--val", `${val}%`)
})

  // 3. canvas reset
  applyFilters()

})

// Presets functionality

const presets = {
  drama: {
    brightness: 90,
    contrast: 110,
    saturation: 80,
    // ...tere filters
  },
  soft: {
    brightness: 105,
    contrast: 95,
    saturation: 110,
  },
  faded: {
    brightness: 100,
    contrast: 85,
    saturation: 70,
  },
  noir: {
    brightness: 85,
    contrast: 130,
    saturation: 0,
  },
  golden: {
    brightness: 110,
    contrast: 105,
    saturation: 130,
  },
  arctic: {
    brightness: 100,
    contrast: 110,
    saturation: 60,
  },
};

function sel(card) {

  document.querySelectorAll('.card').forEach(c => c.classList.remove('active'));
  card.classList.add('active');

  const presetName = card.dataset.preset;
  const preset = presets[presetName];


  Object.keys(preset).forEach(filterName => {
    filters[filterName].value = preset[filterName];
  });

  applyFilters();
}


// Download functionality

downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "filtered-image.png";
  link.href = Canvas.toDataURL();
  link.click();
});