Full_image=document.querySelector(".parent1")
del=document.querySelector(".delete")
del.onclick=function(){
  Full_image.style.display="none";
}
img=document.querySelector(".Full_image img")
t=document.querySelector(".Full_image .description .title")
b=document.querySelector(".summary")
function openFullImage(src,title,brief){
Full_image.style.display="block";
img.src=src;
t.innerHTML=title;
b.innerHTML=brief;

}