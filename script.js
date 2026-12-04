const categories = document.querySelectorAll(".options");

categories.forEach(category =>{

    category.addEventListener("click", () => {
        console.log(category.dataset.category);
});
});

categories.forEach(category =>{
    category.addEventListener("click", function() {
       
         if(category.dataset.category ==="Science"){
           
                document.getElementById("science-activities").style.display="block";
                 document.getElementById("main-content").style.display="none";
         }
         else if(category.dataset.category ==="History"){

            document.getElementById("history-activities").style.display="block";
            document.getElementById("main-content").style.display="none";
         }
         else if(category.dataset.category ==="Geography"){
            document.getElementById("geography-all").style.display="block";
            document.getElementById("main-content").style.display="none";
         }
         else if(category.dataset.category ==="Sports"){
            document.getElementById("sports-all").style.display="block";
            document.getElementById("main-content").style.display="none";
         }

});     
});

