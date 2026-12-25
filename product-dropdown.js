document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll(".nav-dropdown > .nav-products-link, .sf-nav-dropdown > .sf-products-link").forEach(function(link){
    link.addEventListener("click",function(event){
      var parent=link.parentElement;
      var mobile=window.matchMedia("(max-width: 980px)").matches;
      if(mobile && !parent.classList.contains("sf-menu-open")){
        event.preventDefault();
        parent.classList.add("sf-menu-open");
        link.setAttribute("aria-expanded","true");
      }
    });
  });
  document.addEventListener("click",function(event){
    document.querySelectorAll(".nav-dropdown.sf-menu-open,.sf-nav-dropdown.sf-menu-open").forEach(function(menu){
      if(!menu.contains(event.target)){
        menu.classList.remove("sf-menu-open");
        var a=menu.querySelector("a[aria-haspopup]");
        if(a)a.setAttribute("aria-expanded","false");
      }
    });
  });
});