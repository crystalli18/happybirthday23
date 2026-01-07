let currentVideo = null;

function uploadVideo(number) {
  currentVideo = document.getElementById(`video${number}`);
  document.getElementById('fileInput').click();
}

document.getElementById('fileInput').addEventListener('change', function(event) {
  const file = event.target.files[0];
  if (file && currentVideo) {
    const url = URL.createObjectURL(file);
    currentVideo.src = url;
    currentVideo.hidden = false;
    currentVideo.load();
  }
});
