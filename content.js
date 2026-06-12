function lizzofy() {

  let images = document.getElementsByTagName('img');
  let lizzoUrl = chrome.runtime.getURL("lizzo.png");

  for (let img of images) {
    if (img.src !== lizzoUrl) {
      img.src = lizzoUrl;
      img.srcset = lizzoUrl; 
    }
  }
}

lizzofy();
setInterval(lizzofy, 1000);
