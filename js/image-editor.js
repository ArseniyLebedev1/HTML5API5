const imageInput = document.getElementById("imageInput")
const imageCanvas = document.getElementById("imageCanvas")
const imgCtx = imageCanvas.getContext("2d")
const brightness = document.getElementById("brightness")

let image = new Image()

imageInput.addEventListener("change", e => {
  const file = e.target.files[0]
  image.src = URL.createObjectURL(file)

  image.onload = () => {
    imgCtx.filter = "brightness(100%)"
    imgCtx.drawImage(image, 0, 0, imageCanvas.width, imageCanvas.height)
  }
})

brightness.addEventListener("input", () => {
  imgCtx.filter = `brightness(${brightness.value}%)`
  imgCtx.drawImage(image, 0, 0, imageCanvas.width, imageCanvas.height)
})
