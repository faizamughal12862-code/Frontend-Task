let imgs= document.querySelectorAll('.gallery-img');
let lightBox= document.getElementById('lightBoxid');
let lightimg= document.getElementById('lightBox-img');
let closeBtn= document.getElementById('closeBtn');
let prevBtn= document.getElementById('prevBtn');
let nextBtn= document.getElementById('nextBtn');


let currentIndex = 0;
imgs.forEach(function(img, index) {
    img.addEventListener('click', function() {
       currentIndex= index;
       console.log(currentIndex);
       lightimg.src= img.src;
       lightBox.style.display='flex';
    });
});

closeBtn.addEventListener('click', function(){
    lightBox.style.display='none';
})

nextBtn.addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % imgs.length;
    lightimg.src = imgs[currentIndex].src;
});

prevBtn.addEventListener('click', function() {
    currentIndex = (currentIndex - 1 + imgs.length) % imgs.length;
    lightimg.src = imgs[currentIndex].src;
});