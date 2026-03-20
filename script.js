// AUDIO SYSTEM
var audio = document.getElementById('bg-audio');
var audioIndicator = document.getElementById('audio-indicator');
var startOverlay = document.getElementById('start-overlay');
var audioStarted = false;
var audioEnabled = true;

// Check if audio is available
function checkAudio() {
  return audio && audio.readyState >= 2;
}

// Update indicator
function updateIndicator(playing) {
  if (playing) {
    audioIndicator.classList.remove('paused');
    audioIndicator.classList.add('playing', 'visible');
    audioIndicator.querySelector('.audio-text').textContent = 'Musique';
  } else {
    audioIndicator.classList.remove('playing');
    audioIndicator.classList.add('paused', 'visible');
    audioIndicator.querySelector('.audio-text').textContent = 'Pause';
  }
}

// Start audio
function startAudio() {
  if (!audioEnabled || audioStarted) return;
  
  audio.volume = 0.4;
  audio.play().then(function() {
    audioStarted = true;
    updateIndicator(true);
    startOverlay.classList.remove('active');
    setTimeout(function() {
      startOverlay.style.display = 'none';
    }, 600);
  }).catch(function(e) {
    console.log('Audio play failed:', e);
    audioEnabled = false;
    startOverlay.classList.remove('active');
  });
}

// Show start overlay after preloader
setTimeout(function() {
  if (!audioStarted && audioEnabled) {
    startOverlay.classList.add('active');
  }
}, 3000);

// Touch/click anywhere to start
startOverlay.addEventListener('click', function(e) {
  e.preventDefault();
  startAudio();
});

document.addEventListener('click', function(e) {
  if (!audioStarted && audioEnabled && e.target !== startOverlay) {
    startAudio();
  }
});

// Scroll to start
var scrollThreshold = 50;
var scrollTriggered = false;
window.addEventListener('scroll', function() {
  if (!scrollTriggered && (window.scrollY > scrollThreshold || window.pageYOffset > scrollThreshold)) {
    scrollTriggered = true;
    if (!audioStarted && audioEnabled) {
      startAudio();
    }
  }
}, {passive: true});

// Toggle audio on indicator click
audioIndicator.addEventListener('click', function() {
  if (!audioStarted) {
    startAudio();
  } else {
    if (audio.paused) {
      audio.play();
      updateIndicator(true);
    } else {
      audio.pause();
      updateIndicator(false);
    }
  }
});

// Handle audio errors
audio.addEventListener('error', function() {
  console.log('Audio failed to load');
  audioEnabled = false;
  audioIndicator.style.display = 'none';
  startOverlay.classList.remove('active');
});

// PARTICLES
var cv=document.getElementById("cv"),c=cv.getContext("2d");
function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();
window.addEventListener("resize",rs);
var pal=["rgba(139,195,74,","rgba(156,204,101,","rgba(255,183,77,","rgba(255,214,165,"];
function mp(){return{x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.3+.4,vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2,col:pal[Math.floor(Math.random()*pal.length)],a:Math.random()*.35+.08,da:(Math.random()-.5)*.003}}
var pts=[];for(var i=0;i<70;i++)pts.push(mp());
function draw(){
  c.clearRect(0,0,cv.width,cv.height);
  pts.forEach(function(p){
    p.x+=p.vx;p.y+=p.vy;p.a+=p.da;
    if(p.a<.04||p.a>.5)p.da*=-1;
    if(p.x<0||p.x>cv.width||p.y<0||p.y>cv.height){var n=mp();p.x=n.x;p.y=n.y;}
    c.beginPath();c.arc(p.x,p.y,p.r,0,Math.PI*2);
    c.fillStyle=p.col+p.a+")";c.fill();
  });
  for(var i=0;i<pts.length;i++)for(var j=i+1;j<pts.length;j++){
    var dx=pts[i].x-pts[j].x,dy=pts[i].y-pts[j].y,d=Math.sqrt(dx*dx+dy*dy);
    if(d<100){c.beginPath();c.strokeStyle="rgba(255,255,255,"+(0.02*(1-d/100))+")";c.lineWidth=.4;c.moveTo(pts[i].x,pts[i].y);c.lineTo(pts[j].x,pts[j].y);c.stroke();}
  }
  requestAnimationFrame(draw);
}
draw();

// SCROLL REVEAL
var ob=new IntersectionObserver(function(e){
  e.forEach(function(x){if(x.isIntersecting)x.target.classList.add("vis")});
},{threshold:.12});
document.querySelectorAll(".rv,.rl,.rr").forEach(function(el){ob.observe(el)});

// CARD TILT
document.querySelectorAll(".pc").forEach(function(card){
  card.addEventListener("mousemove",function(e){
    var r=card.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    card.style.transform="perspective(1000px) rotateX("+(y*-9)+"deg) rotateY("+(x*9)+"deg) scale(1.02)";
    card.style.transition="transform .08s linear";
  });
  card.addEventListener("mouseleave",function(){
    card.style.transform="";card.style.transition="transform .5s cubic-bezier(.23,1,.32,1)";
  });
});

// CHOICE
function choose(t){
  var s=t==="valeurs";
  var el=document.getElementById("rmsg");
  el.textContent=s?'"Je reste fidèle à ce que je suis devenu."':'"Je reste à table, même si nos assiettes sont différentes."';
  el.style.color=s?"var(--lav)":"var(--pink)";
  el.style.opacity=0;
  document.body.style.background=s?"radial-gradient(ellipse at center,rgba(139,195,74,.07),#060606 65%)":"radial-gradient(ellipse at center,rgba(255,183,77,.07),#060606 65%)";
  setTimeout(function(){el.style.opacity=1},80);
  setTimeout(function(){document.body.style.background=""},4000);
}