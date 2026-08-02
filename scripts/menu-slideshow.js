var counter = 1;

function next(){
	var slideshow = document.getElementById("slideshow");
	if(counter != 4){
		counter++;
	}
	else {
		counter = 1;
	}
	slideshow.src = "images/"+counter+".jpg";
}

function prev(){
	var slideshow = document.getElementById("slideshow");
	if(counter != 1){
		counter--;
	}
	else {
		counter = 4;
	}
	slideshow.src = "images/"+counter+".jpg";
}

setInterval(next,2000);


 document.getElementById("menuBtn").addEventListener("click", function () {
            document.getElementById("sideMenu").classList.add("active");
        });

        document.getElementById("closeMenu").addEventListener("click", function () {
            document.getElementById("sideMenu").classList.remove("active");
        });

        function login() {
            alert("Login functionality coming soon!");
        }